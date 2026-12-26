/* 儲存層（storage adapter）
   引擎和畫面只透過 Save.load() / Save.save() / Save.clear() 存取進度，不直接碰 localStorage 或 Firebase。

   兩種模式：
   - 登入學校 Google 帳號：進度存在 Firestore 的 progress/{uid}（每人一份，只有自己能讀寫，規則見 firestore.rules），
     這台裝置另外留一份副本（xk-cloud-{uid}），網路斷了也能繼續玩，下次連上再補存。
     共用 iPad 的訪客模式一登出就清空，所以進度一定要在雲端。
     同一個人可能同時開著兩台裝置（學校 iPad 沒關、回家用電腦）：存檔不是整份蓋過去，而是「逐關逐題合併」，
     每次寫入前先讀雲端那一份、合在一起再寫（transaction），所以兩邊做的都留得住。合併規則見 merge()。
   - 先不登入（訪客）：跟以前一樣只存在這台裝置（xk-practice-v1）。
     登入後如果這台裝置還留著訪客進度，不會自動併進帳號（共用的電腦上那份可能是別人玩的）：
     畫面用 guestLeft 看有沒有、問過本人，再呼叫 takeGuest(是不是我的)。
   - 開站時沒網路：Firebase 沒載到，先用這台裝置的副本玩（user.offline）。網路回來（online 事件、回到分頁、下一次存檔）
     會補連一次，連上就和雲端合併。sw.js 會把 Firebase 的程式放進快取，所以通常沒網路也載得到。

   Firebase 的程式從 gstatic 載入（只有要登入的人才下載，約 420 KB）。設定碼本來就是公開的，安全靠資料庫規則。
   寫入次數有限（免費方案每天 2 萬次），所以不是每答一題就寫：最多每 15 秒寫一次，過關、切到背景、登出時馬上寫。

   2026-12-02 修正（雲端規則從 11/10 起一直沒發布，所有讀寫都被拒絕，學生登出後進度就不見了）：
   - 這台裝置有「還沒確定存上雲端」的進度時，登出前會先試著存；存不上去，登出會被擋下來問一次，
     就算仍要登出，這台的副本也會留著，下次在這台用同一個帳號登入就會補存（以前會直接刪掉）。
   - 開站時讀不到雲端（沒網路或被拒絕），這台的副本只要有進度就算「還沒存」（以前當成已經存好）。
   - 被資料庫規則拒絕（permission-denied）時，Save.problem 會變成 'denied'，畫面要明白告訴學生（以前看起來像沒網路）。

   進度格式（v1）：
   {
     v: 1,
     reset: 1731000000000,                         // 上次按「清除進度」的時間（沒清過就沒有這一欄）；合併時比較新的那次清除算數
     books: {
       mn6: {
         exp: 70,                                  // 總 EXP（由各題 first 算出來，存一份方便老師端讀）
         badges: { "0": 1731000000000 },           // 已得島章：島索引 → 取得時間
         levels: {
           "mn6-01": {
             done: true, doneAt: 1731000000000,    // 7 題都答對過
             star: true, starAt: 1731000000000,    // 精熟（一次闖關裡第一次就答對 5 題以上；沒有就沒這兩欄，規則見 engine.js）
             q: [ { first: true, ok: true, hints: 2 }, ... ]   // 每題：first＝第一次作答是否答對（null＝還沒答）、ok＝答對過、hints＝看提示次數；第一次答錯的另外有 fix: { n, at }（錯題複習，規則見 engine.js）
           }
         }
       }
     },
     daily: {                                      // 每日修練場（2026-12-11，規則和欄位說明見 engine.js「每日修練場」）
       runs: { "6a:20434": { at, q: [...], r: { mn6: [6, 4] } } },   // 一天一款教材一筆
       upto: { mn6: { z: 3, at } }                 // 學校教到第幾單元
     },
     pet: {                                        // 寵物（2026-12-21，畫面在 js/rpg.js）；長多大不存，從作答紀錄算
       pick: { id: "bear", at },                   // 選了哪一隻、什麼時候選的
       paths: { bear: { id: "forest", at } },      // 每隻寵物選的「長大的路」
       shiny: { mn6: at }                          // 哪幾本書全部精熟、變成閃亮版
     }
   }
   雲端文件：{ email, name, json: 上面的進度（JSON 字串）, at: 這台裝置存檔的時間（毫秒）, updatedAt: 伺服器時間 } */
(function () {
  const KEY = 'xk-practice-v1';     // 訪客進度
  const CACHE = 'xk-cloud-';        // 登入後的本機副本：xk-cloud-{uid} → { at, s }
  const LAST = 'xk-user';           // 上次登入的人（離線時用，也用來判斷要不要先載入 Firebase）
  const GUEST = 'xk-guest';         // 選了「先不登入」
  const NOT_MINE = 'xk-guest-no';   // 登入後看到訪客進度、回答「不是我玩的」的人（uid 清單）；訪客進度有變動就清空，下次再問
  const FB = 'https://www.gstatic.com/firebasejs/13.1.0/';
  const CONFIG = {
    apiKey: 'AIzaSyBOFh8QwApwzpRQoK4Bu8dY1xCSNIw7AAY',
    authDomain: 'xikou-studio-83723.firebaseapp.com',
    projectId: 'xikou-studio-83723',
    storageBucket: 'xikou-studio-83723.firebasestorage.app',
    messagingSenderId: '430569869846',
    appId: '1:430569869846:web:ecf439776627ed921fdb37',
  };
  const ALLOW = /@(st\.)?skps\.tp\.edu\.tw$/i;   // 學生 st.skps.tp.edu.tw、老師 skps.tp.edu.tw
  const TEACHER = /@skps\.tp\.edu\.tw$/i;
  const COL = 'progress';
  const WAIT = 15000;

  const empty = () => ({ v: 1, books: {} });
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* 私密模式：只留在記憶體 */ } },
    del(k) { try { localStorage.removeItem(k); } catch { /* 略過 */ } },
  };
  const json = (raw) => { try { return JSON.parse(raw); } catch { return null; } };
  const valid = (d) => (d && d.v === 1 && d.books ? d : null);
  const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);

  /* 兩份進度合在一起（哪一份放前面結果都一樣，合幾次也一樣）：
     - 每一題：答對過（ok）有一邊是就是；第一次就答對（first）有一邊是 true 就算 true；提示次數取多的。
       錯題複習（fix）：時間比較新的那一次算數；時間一樣就取練對次數少的。
     - 每一關：有一邊過關就是過關，過關時間取早的；精熟（star）也一樣。徽章：有一邊拿到就有，時間取早的。
     - EXP 由合併後的 first 重新算（規則同 engine.js 的 recalcExp）。
     - 清除進度：reset 比較新的那一份整份算數，另一份（清除之前的舊進度）丟掉。
     回傳全新的物件，不會動到 a、b。 */
  const EXP_PER_Q = 10;             // 和 engine.js 的 EXP_PER_Q 一樣
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const keys = (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])];
  const early = (a, b) => (a && b ? Math.min(a, b) : a || b || 0);
  // 內容一樣嗎（不管欄位順序）
  const canon = (x) => JSON.stringify(x, (_, v) => (v && typeof v === 'object' && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
  const mergeFix = (x, y) => (!x ? y : !y ? x : x.at !== y.at ? (x.at > y.at ? x : y) : x.n <= y.n ? x : y);
  function mergeQ(x, y) {
    if (!x || !y) return clone(x || y);
    const first = x.first === true || y.first === true ? true : x.first === false || y.first === false ? false : null;
    const out = { ...y, ...x, first, ok: !!(x.ok || y.ok), hints: Math.max(x.hints || 0, y.hints || 0) };
    const f = mergeFix(x.fix, y.fix);
    if (f) out.fix = clone(f);
    return out;
  }
  function mergeLevel(x, y) {
    if (!x || !y) return clone(x || y);
    const xq = x.q || [], yq = y.q || [], q = [];
    for (let i = 0; i < Math.max(xq.length, yq.length); i++) q.push(mergeQ(xq[i], yq[i]));
    const done = !!(x.done || y.done);
    const out = { ...y, ...x, done, doneAt: done ? early(x.done && x.doneAt, y.done && y.doneAt) : 0, q };
    if (x.star || y.star) { out.star = true; out.starAt = early(x.star && x.starAt, y.star && y.starAt); }
    return out;
  }
  function mergeBook(x, y) {
    const out = x && y ? { ...y, ...x, badges: {}, levels: {} } : clone(x || y);
    if (x && y) {
      for (const z of keys(x.badges, y.badges)) out.badges[z] = early((x.badges || {})[z], (y.badges || {})[z]) || 1;
      for (const id of keys(x.levels, y.levels)) out.levels[id] = mergeLevel((x.levels || {})[id], (y.levels || {})[id]);
    }
    let n = 0;
    for (const l of Object.values(out.levels || {})) for (const q of l.q || []) if (q.first === true) n++;
    out.exp = n * EXP_PER_Q;
    return out;
  }
  /* 每日修練場：同一天同一款教材兩邊都做完，算一筆（取先做完的那一筆；時間一樣取內容比較短的＝已經精簡過的）；
     「教到第幾單元」取設定時間新的。兩邊都沒有就不加這一欄。 */
  const smaller = (x, y) => { const a = canon(x), b = canon(y); return a.length !== b.length ? (a.length < b.length ? x : y) : a <= b ? x : y; };
  const pickRun = (x, y) => (!x || !y ? x || y : x.at !== y.at ? (x.at < y.at ? x : y) : smaller(x, y));
  const pickUpto = (x, y) => (!x || !y ? x || y : x.at !== y.at ? (x.at > y.at ? x : y) : smaller(x, y));
  function mergeDaily(x, y) {
    if (!x || !y) return x || y ? clone(x || y) : undefined;
    const out = {}, runs = {}, upto = {};
    for (const k of keys(x.runs, y.runs)) runs[k] = clone(pickRun((x.runs || {})[k], (y.runs || {})[k]));
    for (const k of keys(x.upto, y.upto)) upto[k] = clone(pickUpto((x.upto || {})[k], (y.upto || {})[k]));
    if (Object.keys(runs).length) out.runs = runs;
    if (Object.keys(upto).length) out.upto = upto;
    return out;
  }
  /* 寵物：選哪一隻、長大的路取比較晚選的；閃亮版有一邊有就有，時間取早的。兩邊都沒有就不加這一欄。 */
  function mergePet(x, y) {
    if (!x || !y) return x || y ? clone(x || y) : undefined;
    const out = {}, paths = {}, shiny = {};
    if (x.pick || y.pick) out.pick = clone(pickUpto(x.pick, y.pick));
    for (const k of keys(x.paths, y.paths)) paths[k] = clone(pickUpto((x.paths || {})[k], (y.paths || {})[k]));
    for (const k of keys(x.shiny, y.shiny)) shiny[k] = early((x.shiny || {})[k], (y.shiny || {})[k]) || 1;
    if (Object.keys(paths).length) out.paths = paths;
    if (Object.keys(shiny).length) out.shiny = shiny;
    return out;
  }
  function mergeBooks(a, b) {
    const out = {};
    for (const id of keys(a, b)) out[id] = mergeBook(a[id], b[id]);
    return out;
  }
  function merge(a, b) {
    const ra = a.reset || 0, rb = b.reset || 0;
    if (ra !== rb) return clone(ra > rb ? a : b);
    const out = { ...b, ...a, books: mergeBooks(a.books, b.books) };
    const d = mergeDaily(a.daily, b.daily);
    if (d) out.daily = d; else delete out.daily;
    const p = mergePet(a.pet, b.pet);
    if (p) out.pet = p; else delete out.pet;
    return out;
  }
  const same = (a, b) => canon(a) === canon(b);

  let fb = null, booting = null;
  let user = null;          // { uid, email, name, offline? }
  let memory = null;        // 最新的進度（localStorage 不能用時至少這次記得）
  let dirty = false, timer = 0, pushing = null;
  let synced = 0;           // 上次和雲端對過的時間
  let onChange = null;      // 雲端有別台裝置的新進度時通知畫面
  let googleToken = '';     // 老師頁讀 Classroom 的通行證（見 signIn）
  let problem = null;       // 雲端存檔的問題：null 沒問題、'offline' 連不上、'denied' 被資料庫規則拒絕
  let onProblem = null;
  function setProblem(e) {
    const p = !e ? null : e.code === 'permission-denied' ? 'denied' : 'offline';
    if (p === problem) return;
    problem = p;
    if (onProblem) { try { onProblem(p); } catch (x) { console.warn(x); } }
  }
  // 這份進度裡有沒有答對過的題目、或選過寵物（都沒有的話，沒存上雲端也沒有損失）
  const hasProgress = (s) => !!s && (!!s.pet || Object.values(s.books || {}).some((b) => Object.values((b && b.levels) || {}).some((l) => (l.q || []).some((x) => x && x.ok))));

  function boot() {
    if (fb) return Promise.resolve(fb);
    if (!booting) {
      booting = timeout(Promise.all([
        import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore-lite.js'),
      ]), 15000).then(([app, A, F]) => {
        const a = app.initializeApp(CONFIG);
        fb = { auth: A.getAuth(a), db: F.getFirestore(a), A, F };
        return fb;
      }).catch((e) => { booting = null; throw e; });
    }
    return booting;
  }

  const who = (u) => ({ uid: u.uid, email: u.email || '', name: u.displayName || (u.email || '').split('@')[0] });

  async function accept(u) {
    if (!u) { user = null; return null; }
    if (!ALLOW.test(u.email || '')) {
      await fb.A.signOut(fb.auth).catch(() => {});
      const e = new Error('不是學校帳號'); e.code = 'domain'; e.email = u.email; throw e;
    }
    user = who(u);
    ls.set(LAST, JSON.stringify(user));
    ls.del(GUEST);
    return user;
  }

  function readLocal() {
    if (!user) return valid(json(ls.get(KEY))) || memory || empty();
    const c = json(ls.get(CACHE + user.uid));
    return c && valid(c.s) ? c : null;
  }

  // 這台裝置上的訪客進度有多少：{ done 過關關數, ok 答對題數, exp }；沒有答對過任何一題就當作沒有
  function guestSum() {
    const g = valid(json(ls.get(KEY)));
    if (!g) return null;
    let done = 0, ok = 0, exp = 0;
    for (const b of Object.values(g.books)) {
      for (const l of Object.values((b && b.levels) || {})) {
        if (l.done) done++;
        for (const x of l.q || []) { if (x && x.ok) ok++; if (x && x.first === true) exp += EXP_PER_Q; }
      }
    }
    return ok ? { done, ok, exp } : null;
  }

  /* 開站時沒連上登入服務（user.offline）：補連一次。Firebase 載到了、而且登入著的還是同一個人，才算連上。
     連不上就維持原狀（繼續用這台的副本），之後還會再試。 */
  let reconnecting = null;
  function reconnect() {
    if (!reconnecting) {
      const u = user;
      reconnecting = (async () => {
        try {
          await boot();
          await timeout(fb.auth.authStateReady(), 10000);
          const cu = fb.auth.currentUser;
          if (user === u && cu && cu.uid === u.uid) { user = who(cu); ls.set(LAST, JSON.stringify(user)); }
        } catch (e) { console.warn('還連不上登入服務', e); }
        reconnecting = null;
      })();
    }
    return reconnecting;
  }

  /* 和雲端對一次：讀雲端那一份 → 和這台的合併 → 有新東西才寫回去（讀和寫包在同一個 transaction，
     兩台裝置剛好同時寫也不會互相蓋掉）。雲端有這台沒有的進度，就併進這台並通知畫面。
     pull＝這台沒有要存的東西也去對一次（回到分頁時用）。 */
  async function push(pull) {
    pull = pull === true;
    clearTimeout(timer); timer = 0;
    if (user && user.offline && (dirty || pull)) await reconnect();
    if (pushing) { await pushing; if (!dirty && !pull) return true; }
    if ((!dirty && !pull) || !user || !fb || user.offline || !memory) return !dirty;
    const had = dirty;        // 只是回到分頁對一次（沒有東西要存）的話，失敗了不用記成「還沒存」
    dirty = false;
    const u = user, ref = fb.F.doc(fb.db, COL, u.uid);
    pushing = fb.F.runTransaction(fb.db, async (tx) => {
      const snap = await tx.get(ref);
      const theirs = snap.exists() ? valid(json(snap.data().json)) : null;
      const s = theirs ? merge(memory, theirs) : clone(memory);
      if (!theirs || !same(s, theirs)) {
        tx.set(ref, { email: u.email, name: u.name, json: JSON.stringify(s), at: Date.now(), updatedAt: fb.F.serverTimestamp() });
      }
      return s;
    }).then((s) => {
      synced = Date.now();
      setProblem(null);
      if (user !== u || !memory) return true;                // 這段時間已經登出了
      const m = merge(memory, s);                            // memory 在等待時可能又多答了幾題，再合一次
      if (!same(m, memory)) {
        memory = m;
        ls.set(CACHE + u.uid, JSON.stringify({ at: Date.now(), s: m }));
        if (onChange) { try { onChange(m); } catch (e) { console.warn(e); } }
      }
      return true;
    }, (e) => {
      console.warn('雲端存檔失敗，稍後再試', e);
      setProblem(e);
      if (had) dirty = true;
      if (dirty && !timer) timer = setTimeout(push, WAIT * 2);
      return false;
    });
    const ok = await pushing;
    pushing = null;
    return ok;
  }

  // 切到背景（換 App、關螢幕、登出 iPad 前）就先存；回到這個分頁時，隔了一分鐘以上就和雲端對一次（可能在別台裝置玩過）
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (dirty) push(); }
    else if (user && Date.now() - synced > 60000) push(true);
  });
  addEventListener('pagehide', () => { if (dirty) push(); });
  // 網路回來：不管有沒有東西要存都對一次（開站時沒網路的話，這台的副本可能比雲端多，雲端也可能有別台的新進度）
  addEventListener('online', () => { if (user) push(true); });

  window.Save = {
    /* 開站時呼叫：判斷有沒有登入。上次登入過，或還沒選過「先不登入」，才載入 Firebase。 */
    async init() {
      const last = json(ls.get(LAST));
      if (!last && ls.get(GUEST) === '1') return null;
      try {
        await boot();
        await timeout(fb.auth.authStateReady(), 10000);
        return await accept(fb.auth.currentUser);
      } catch (e) {
        if (e.code === 'domain') return null;
        console.warn('連不上登入服務', e);
        if (last && last.uid) { user = { ...last, offline: true }; return user; }   // 沒網路：先用這台裝置的副本
        return null;
      }
    },
    prepare: boot,                       // 登入畫面先把 Firebase 載好，按鈕按下去才不會被擋彈出視窗
    get user() { return user; },
    get guest() { return ls.get(GUEST) === '1'; },
    set onChange(f) { onChange = f; },   // f(進度)：雲端有別台裝置的新進度，已經併進來了
    get problem() { return problem; },   // 雲端存檔的問題：null、'offline'、'denied'
    set onProblem(f) { onProblem = f; }, // f(問題)：問題出現或解除時通知畫面
    useGuest() { ls.set(GUEST, '1'); },
    leaveGuest() { ls.del(GUEST); },

    /* 登入了，而這台裝置還留著沒登入時玩的進度、這個人也還沒回答過是不是他的 → { done, ok, exp }；否則 null。 */
    get guestLeft() {
      if (!user) return null;
      const no = json(ls.get(NOT_MINE));
      if (Array.isArray(no) && no.includes(user.uid)) return null;
      return guestSum();
    },
    /* 回答訪客進度是不是自己的。mine＝true：逐題併進帳號、存上雲端、刪掉訪客那份。
       false：那份留在這台裝置（給真正玩的人），記下這個人已經答過。回傳現在的進度。 */
    async takeGuest(mine) {
      const g = valid(json(ls.get(KEY)));
      if (!user || !g) return memory;
      if (!mine) {
        const no = json(ls.get(NOT_MINE));
        ls.set(NOT_MINE, JSON.stringify([...new Set([...(Array.isArray(no) ? no : []), user.uid])]));
        return memory;
      }
      const mine0 = memory || empty();
      const s = { ...mine0, books: mergeBooks(mine0.books, g.books) };
      const d = mergeDaily(mine0.daily, g.daily);
      if (d) s.daily = d;
      // 帳號裡已經選過的寵物和路不換掉（成年後的路本來就不能改），沒選過的才用訪客選的
      const mp = mine0.pet || {}, p = mergePet(mine0.pet, g.pet);
      if (p) {
        if (mp.pick) p.pick = mp.pick;
        if (mp.paths) p.paths = { ...p.paths, ...mp.paths };
        s.pet = p;
      }
      ls.del(KEY); ls.del(NOT_MINE);
      await this.save(s, { now: true });
      return s;
    },

    /* 登入只用「另開分頁／視窗」。2026-12-18 拿掉「被擋就改成整頁跳轉」：網站在 github.io、登入頁在 firebaseapp.com，
       iPad 和新版 Chrome 不讓兩邊共用暫存資料，跳轉回來一定登不進去（會看到「由於缺少初始狀態，無法處理請求」）。
       上一次還沒完成就再呼叫一次：Firebase 會取消上一次（auth/cancelled-popup-request）、關掉卡住的那個分頁。
       scopes＝另外要的 Google 權限（老師頁讀 Classroom 用），拿到的通行證放在 Save.googleToken，只留在記憶體、約一小時過期。 */
    async signIn(scopes) {
      await boot();
      const p = new fb.A.GoogleAuthProvider();
      p.setCustomParameters(scopes && user ? { login_hint: user.email } : { prompt: 'select_account' });
      for (const s of scopes || []) p.addScope(s);
      const r = await fb.A.signInWithPopup(fb.auth, p);
      const u = await accept(r.user);
      if (scopes) { const c = fb.A.GoogleAuthProvider.credentialFromResult(r); googleToken = (c && c.accessToken) || ''; }
      return u;
    },
    get googleToken() { return googleToken; },

    /* 登出：先把進度存上雲端，再清掉這台裝置上這個人的資料。
       沒存成功就回傳 'unsaved'（畫面問過）；force＝仍要登出，這時這台的副本留著，下次在這台用同一個帳號登入會補存。 */
    async signOut(force) {
      const saved = !(user && dirty) || await timeout(push(), 8000).catch(() => false);
      if (!saved && !force) return 'unsaved';
      if (fb) await fb.A.signOut(fb.auth).catch(() => {});
      if (user && saved) ls.del(CACHE + user.uid);
      ls.del(LAST);
      user = null; memory = null; dirty = false; googleToken = '';
      return 'ok';
    },

    async load() {
      if (!user) return (memory = readLocal());
      const local = readLocal();
      let cloud = null, cloudOk = false;
      if (fb && !user.offline) {
        try {
          const snap = await timeout(fb.F.getDoc(fb.F.doc(fb.db, COL, user.uid)), 10000);
          cloudOk = true;
          if (snap.exists()) {
            const d = snap.data();
            const s = valid(json(d.json));
            if (s) cloud = { at: d.at || 0, s };
          }
        } catch (e) { console.warn('讀不到雲端進度，先用這台裝置的副本', e); setProblem(e); }
      }
      // 雲端和這台的副本合在一起（這台可能有上次離線玩的、雲端可能有別台裝置玩的）
      const s = cloud && local ? merge(cloud.s, local.s) : cloud ? cloud.s : local ? local.s : empty();
      // 這台裝置的訪客進度不在這裡併（見 guestLeft / takeGuest）
      // 雲端沒有、或合併後比雲端多：補存上去。讀不到雲端時，這台的副本有進度就算「還沒存」
      dirty = cloudOk ? !cloud || !same(s, cloud.s) : hasProgress(s);
      if (cloudOk) { synced = Date.now(); setProblem(null); }
      memory = s;
      ls.set(CACHE + user.uid, JSON.stringify({ at: Date.now(), s }));
      if (dirty && cloudOk) push();
      else if (dirty && !timer) timer = setTimeout(push, WAIT * 2);   // 讀不到雲端：過一下再試
      return s;
    },

    /* opt.now：馬上存上雲端（過關時） */
    async save(state, opt = {}) {
      memory = state;
      if (!user) { ls.set(KEY, JSON.stringify(state)); ls.del(NOT_MINE); return; }
      ls.set(CACHE + user.uid, JSON.stringify({ at: Date.now(), s: state }));
      dirty = true;
      if (opt.now) push();
      else if (!timer) timer = setTimeout(push, WAIT);
    },

    /* ---------- 題目回報（2026-12-11，借鏡任務書第 7 項；2026-12-12 打開給大家） ----------
       學生在詳解下面按「這題怪怪的」、選一個原因 → 存到 Firestore 的 reports（不存學生的名字和帳號）。
       只有登入學校帳號才能送（訪客模式的 iPad 登出就清空，存在這台老師也看不到）。規則見 firestore.rules。
       r＝{ book, title, level, q, stem, answer, reason, mode }。成功回傳 true；沒登入、沒網路、被規則拒絕就丟出錯誤。 */
    async report(r) {
      if (user && user.offline) await reconnect();
      if (!user || !fb || user.offline) { const e = new Error('沒有登入'); e.code = 'no-user'; throw e; }
      await timeout(fb.F.addDoc(fb.F.collection(fb.db, 'reports'), { ...r, at: fb.F.serverTimestamp() }), 10000);
      return true;
    },
    /* 老師回報頁（reports.html）用：讀全部的回報（新的在前，最多 500 筆）、刪掉處理好的。只有老師帳號（skps.tp.edu.tw）讀得到。 */
    async reports() {
      await boot();
      const F = fb.F, snap = await timeout(F.getDocs(F.query(F.collection(fb.db, 'reports'), F.orderBy('at', 'desc'), F.limit(500))), 15000);
      return snap.docs.map((d) => { const x = d.data(); return { ...x, id: d.id, at: x.at && x.at.toMillis ? x.at.toMillis() : 0 }; });
    },
    async dropReports(ids) {
      await boot();
      await Promise.all(ids.map((id) => fb.F.deleteDoc(fb.F.doc(fb.db, 'reports', id))));
    },

    /* ---------- 老師頁（teacher.html，2026-12-19） ----------
       只有老師帳號（skps.tp.edu.tw，加上 staff 名單裡的管理員）讀得到，規則見 firestore.rules 的 classes 和 progress。
       班級＝Classroom 的一門課：{ id, name, section, by 誰建立的, members: [{ email, name }], open 「我們班」有沒有打開給學生看, at 更新時間 } */
    /* 這個帳號的身分：{ teacher 能不能看老師頁, all 能不能列出整個網域的課程, staff 在不在管理員名單（全校總覽 admin.html 用） }。
       教師網域的帳號都是老師；另外看資料庫的 staff 名單（學校管理員，只能在 Firebase 控制台加，見 firestore.rules）。 */
    async role() {
      if (!user) return { teacher: false, all: false, staff: false };
      const teacher = TEACHER.test(user.email);
      try {
        await boot();
        const snap = await timeout(fb.F.getDoc(fb.F.doc(fb.db, 'staff', user.email)), 10000);
        return snap.exists() ? { teacher: true, all: snap.data().all === true, staff: true } : { teacher, all: false, staff: false };
      } catch (e) {
        if (teacher || e.code === 'permission-denied') return { teacher, all: false, staff: e.code === 'permission-denied' ? false : null };   // null＝沒連上，不知道在不在名單
        throw e;                                       // 連不上網路，不能說人家不是老師
      }
    },
    async classes() {
      await boot();
      const snap = await timeout(fb.F.getDocs(fb.F.collection(fb.db, 'classes')), 15000);
      return snap.docs.map((d) => { const x = d.data(); return { id: d.id, name: x.name, section: x.section, by: x.by, members: x.members || [], open: !!(x.mates && x.mates.length), at: x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : 0 }; });
    },
    // c.open＝「我們班」打開著，名單更新時 mates（哪些學生讀得到）要跟著換；c.by＝原本建立的老師：別人（例如管理員）幫忙更新名單時，班級還是算原本那位老師的
    async saveClass(c) {
      await boot();
      const members = c.members.map((m) => ({ email: m.email, name: m.name })), emails = members.map((m) => m.email);
      await timeout(fb.F.setDoc(fb.F.doc(fb.db, 'classes', c.id), {
        name: c.name, section: c.section || '', by: c.by || user.email, emails, members, mates: c.open ? emails : [], updatedAt: fb.F.serverTimestamp(),
      }), 15000);
    },
    async dropClass(id) {
      await boot();
      const F = fb.F, news = await timeout(F.getDocs(F.collection(fb.db, 'classes/' + id + '/news')), 15000);
      await timeout(Promise.all(news.docs.map((d) => F.deleteDoc(F.doc(fb.db, 'classes/' + id + '/news', d.id)))), 15000);
      await timeout(F.deleteDoc(F.doc(fb.db, 'classes', id)), 15000);
    },
    // 「我們班」開關：打開＝全班讀得到，關掉＝沒有學生讀得到
    async openClass(c, on) {
      await boot();
      await timeout(fb.F.updateDoc(fb.F.doc(fb.db, 'classes', c.id), { mates: on ? c.members.map((m) => m.email) : [] }), 15000);
    },

    /* ---------- 我們班（學生用，2026-12-19；內容怎麼算見 js/our-class.js） ---------- */
    // 我在哪些「打開了我們班」的班級裡：[{ id, name, members }]
    async myClasses() {
      if (!user || !fb || user.offline) return [];
      const F = fb.F, snap = await timeout(F.getDocs(F.query(F.collection(fb.db, 'classes'), F.where('mates', 'array-contains', user.email))), 10000);
      return snap.docs.map((d) => { const x = d.data(); return { id: d.id, name: x.name, members: x.members || [] }; });
    },
    // 全班的好消息：[{ email, json }]
    async newsOf(id) {
      if (!fb) throw new Error('offline');
      const snap = await timeout(fb.F.getDocs(fb.F.collection(fb.db, 'classes/' + id + '/news')), 10000);
      return snap.docs.map((d) => ({ email: d.data().email, json: d.data().json }));
    },
    async saveNews(id, text) {
      if (!user || !fb || user.offline) throw new Error('offline');
      await timeout(fb.F.setDoc(fb.F.doc(fb.db, 'classes/' + id + '/news', user.uid), { email: user.email, json: text, updatedAt: fb.F.serverTimestamp() }), 10000);
    },
    /* 這些帳號的進度：Map（帳號小寫 → { s 進度, at 最後存檔 }），沒登入玩過的人不在裡面。Firestore 一次最多查 30 個帳號。
       同一個帳號有兩份（帳號刪掉重建過）時用比較新的那一份。 */
    async progressOf(emails) {
      await boot();
      const F = fb.F, out = new Map(), jobs = [];
      for (let i = 0; i < emails.length; i += 30) {
        jobs.push(timeout(F.getDocs(F.query(F.collection(fb.db, COL), F.where('email', 'in', emails.slice(i, i + 30)))), 20000));
      }
      for (const snap of await Promise.all(jobs)) {
        for (const d of snap.docs) {
          const x = d.data(), k = String(x.email || '').toLowerCase(), s = valid(json(x.json)), old = out.get(k);
          const at = x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : x.at || 0;
          if (s && (!old || at > old.at)) out.set(k, { s, at });
        }
      }
      return out;
    },
    // 全校的進度（admin.html）：[{ email, name, s, at }]，同一個帳號有兩份時用比較新的。一次讀全部，一位學生算一次讀取
    async progressAll() {
      await boot();
      const snap = await timeout(fb.F.getDocs(fb.F.collection(fb.db, COL)), 60000), out = new Map();
      for (const d of snap.docs) {
        const x = d.data(), email = String(x.email || '').toLowerCase(), s = valid(json(x.json)), old = out.get(email);
        const at = x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : x.at || 0;
        if (email && s && (!old || at > old.at)) out.set(email, { email, name: String(x.name || ''), s, at });
      }
      return [...out.values()];
    },

    /* 清除進度。登入時要記下清除的時間（reset），不然合併時會被雲端或別台裝置的舊進度補回來。 */
    async clear() {
      if (!user) { memory = null; ls.del(KEY); ls.del(NOT_MINE); return; }
      await this.save({ ...empty(), reset: Date.now() }, { now: true });
    },
  };
})();
