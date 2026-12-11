/* 答題規則（照題目生成規格 §2，改規則只改這個檔案）
   - 每關 7 題、四選一；選項每次進題目都重新洗牌，判定用正解「文字」比對，不用位置。
   - EXP：每題「第一次作答就答對」+10；答錯不扣、可以重試，重試答對不加；重玩已過的關也不再加。
   - 提示：每題 3 段，要依序打開；看提示不扣 EXP，但次數會記下來（給老師端做教學診斷）。
   - 過關：7 題都答對過。
   - 精熟：一次闖關裡「第一次作答就答對」5 題以上（7 題的關；題數不同照比例）。
     第一次闖關沒達到，可以「再練一次」：複習那一次第一次就答對 5 題以上也算。精熟不影響 EXP。
   - 防亂點：答錯後 2 秒內不能再選；同一題錯第 2 次起，每錯一次都要「再打開一段新的提示」才能再選
     （答錯之前就先看過的提示不算；3 段都打開了就不用再看）。2026-11-21 統一：以前是「錯 2 次要看過 1 段」，
     答錯前先看過提示的話就不會擋，看起來像有的書有規則、有的書沒有。
   - 題目順序：第一次闖關照資料檔的順序（由淺到深、素養題在最後）；過了的關重練（複習、再練一次）每次洗牌。
   - 徽章：一個區域（＝一個單元）「資料裡有題目的關」全部精熟就頒發；已經拿到的徽章不會收回。
     （目前質數礦坑只有 2 關資料；之後補關卡，這裡自然就變成整區的判定，不用改程式。）
     程式裡的變數還叫 island／badges，是 P1 留下的名字，意思就是「區域」和「徽章」。
   - 等級（2026-11-22）：全部的書 EXP 加起來算一個等級，跟著角色走。從 Lv.1 開始，
     升到 Lv.2 要 50 EXP，之後每一級多要 20（50、70、90…），累計是 50、120、210、320、450…。
     等級只是顯示，不影響答題規則；EXP 沒有扣，所以等級不會掉。
   - 錯題複習（2026-11-23）：第一次答錯、後來答對的題目，隔天可以複習；一選就對，再過 3 天複習第二次，
     再過 7 天複習第三次（2026-12-11 從「隔天、3 天」改成「隔天、3 天、7 天」）；
     每次都一選就對＝學會了。複習時答錯，從「隔天」重新開始。天數和次數只改下面的 REVIEW_DAYS。
     改規則以前就學會的題目（照當時的規則練對 2 次）仍然算學會，不會跑回複習清單，見 REVIEW_OLD。
     複習不加 EXP、不改 first，所以不影響精熟和徽章。每題的紀錄在存檔的 q[i].fix＝{ n：練對幾次, at：上次的時間 }；
     加這條規則以前的錯題沒有 fix，直接算可以複習。

   題目位置陣列：[題幹, 正解, [干擾項×3], [提示×3], 詳解, 附件?] */
(function () {
  const EXP_PER_Q = 10;
  const HINTS_PER_Q = 3;
  const LOCK_MS = 2000;             // 答錯後多久不能再選
  const MASTER_OF_7 = 5;            // 7 題裡第一次就答對幾題算精熟
  // 錯題複習的間隔（天）。[1, 3, 7]＝答錯後隔 1 天練第一次，練對後再隔 3 天練第二次、再隔 7 天練第三次；
  // 有幾個數字就要練對幾次。
  const REVIEW_DAYS = [1, 3, 7];
  /* 改規則以前的紀錄：在 before 之前就練對 need 次的題目，照當時的規則已經學會了，仍然算學會。
     以後再改 REVIEW_DAYS 的次數，把這裡換成改的時間和舊的次數（更早的舊紀錄次數一定更少，不受影響）。 */
  const REVIEW_OLD = { before: 1797001200000, need: 2 };  // 台灣時間 2026-12-11 23:00，舊規則 [1, 3]
  const REVIEW_MAX = 5;             // 一次最多複習幾題

  // 這一關要第一次就答對幾題才算精熟
  const masterNeed = (total) => Math.max(1, Math.ceil(total * MASTER_OF_7 / 7));
  /* 這一關精熟了嗎：存檔裡有 star（闖關或複習時達到），
     或是加這條規則之前就過關、而且當時第一次就答對的題數夠（舊進度不用重玩）。 */
  function isMastered(l, total) {
    if (!l) return false;
    if (l.star === true) return true;
    return !!l.done && l.q.filter((x) => x.first === true).length >= masterNeed(total || l.q.length);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 把位置陣列轉成有名字的物件，選項洗牌
  function view(q) {
    const [stem, answer, wrong, hints, explain, attach] = q;
    return { stem, answer, options: shuffle([answer, ...wrong]), hints, explain, attach: attach || null };
  }

  const playable = (level) => Array.isArray(level.q) && level.q.length > 0;

  function bookState(state, bookId) {
    if (!state.books[bookId]) state.books[bookId] = { exp: 0, badges: {}, levels: {} };
    return state.books[bookId];
  }

  function levelState(state, bookId, level) {
    const b = bookState(state, bookId);
    let l = b.levels[level.id];
    if (!l) l = b.levels[level.id] = { done: false, doneAt: 0, q: [] };
    while (l.q.length < level.q.length) l.q.push({ first: null, ok: false, hints: 0 });
    return l;
  }

  function recalcExp(state, bookId) {
    const b = bookState(state, bookId);
    let n = 0;
    for (const l of Object.values(b.levels)) for (const q of l.q) if (q.first === true) n++;
    b.exp = n * EXP_PER_Q;
    return b.exp;
  }

  /* 一次闖關：
     - 沒過的關：從第一題還沒答對的地方接著做，之前答對的保留。
     - 過了的關：複習模式，從第 1 題重新來，答對與否不影響已拿到的 EXP。 */
  function startRun(state, bookId, level) {
    const saved = levelState(state, bookId, level);
    const review = saved.done;
    const ok = review ? level.q.map(() => false) : saved.q.map((x) => x.ok);
    const idx = level.q.map((_, k) => k);
    const order = review ? shuffle(idx) : idx;   // 出題順序（存的是資料檔裡的題號）
    const first = order.find((k) => !ok[k]);
    return {
      bookId, level, review,
      ok,                                   // 這次闖關中，每題是否已答對
      order,
      index: first === undefined ? order[0] : first,   // 目前題號（資料檔裡的第幾題，0 起算）
      shown: level.q.map(() => 0),          // 這次每題打開了幾段提示
      wrongPicks: level.q.map(() => []),    // 這次每題選錯過的選項（畫面上變灰）
      shownAtWrong: level.q.map(() => 0),   // 這次每題最後一次答錯時，已經打開幾段提示
      tries: level.q.map(() => null),       // 這次每題第一次作答對不對（null＝這次還沒答；複習時用來算精熟）
      lockUntil: 0,                         // 答錯後，到這個時間之前不能再選
      expGained: 0,
      hintsUsed: 0,
      current: null,
    };
  }

  function enterQuestion(run) {
    run.current = view(run.level.q[run.index]);
    return run.current;
  }

  // 同一題錯了兩次以上：最後一次答錯之後，要再打開一段新的提示才能再選（提示都打開了就不擋）
  function needHint(run) {
    const i = run.index;
    if (run.ok[i]) return false;
    const wrong = run.wrongPicks[i].length;
    const have = Math.min(HINTS_PER_Q, (run.level.q[i][3] || []).length);
    return wrong >= 2 && run.shown[i] < have && run.shown[i] <= run.shownAtWrong[i];
  }

  // 目前這題是這次闖關的第幾題（1 起算，照出題順序）
  const position = (run) => run.order.indexOf(run.index) + 1;

  // 作答：回傳 { ok, gained }；還在鎖定、或要先看提示時回傳 { blocked: true }，不算作答
  function answer(state, run, text) {
    if (Date.now() < run.lockUntil || needHint(run)) return { ok: false, gained: 0, blocked: true };
    const ok = text === run.current.answer;
    const firstTry = run.tries[run.index] === null;
    if (firstTry) run.tries[run.index] = ok;
    let gained = 0;
    if (run.fix) {
      if (firstTry && !run.practice) markFix(state, run, ok);
    } else {
      const qState = levelState(state, run.bookId, run.level).q[run.index];
      if (qState.first === null) {
        qState.first = ok;
        if (ok) gained = EXP_PER_Q;
        else qState.fix = { n: 0, at: Date.now() };      // 進錯題複習，隔天可以練
      }
      if (ok) qState.ok = true;
    }
    if (ok) {
      run.ok[run.index] = true;
    } else {
      if (!run.wrongPicks[run.index].includes(text)) run.wrongPicks[run.index].push(text);
      run.shownAtWrong[run.index] = run.shown[run.index];
      run.lockUntil = Date.now() + LOCK_MS;
    }
    run.expGained += gained;
    if (!run.fix) recalcExp(state, run.bookId);
    return { ok, gained };
  }

  // 打開下一段提示：回傳打開後的段數；已經 3 段就不動
  function revealHint(state, run) {
    const i = run.index;
    if (run.shown[i] >= HINTS_PER_Q) return run.shown[i];
    run.shown[i]++;
    run.hintsUsed++;
    if (!run.fix) levelState(state, run.bookId, run.level).q[i].hints++;   // 複習時看提示不記進原本的紀錄
    return run.shown[i];
  }

  // 下一題：回傳 false 表示這關已經全部答對
  function next(run) {
    const n = run.order.length, at = run.order.indexOf(run.index);
    for (let step = 1; step <= n; step++) {
      const j = run.order[(at + step) % n];
      if (!run.ok[j]) { run.index = j; return true; }
    }
    return false;
  }

  /* 過關結算：回傳 { newlyDone, star, newlyStar, firstNow, need, badge }
     star＝這一關現在是不是精熟、newlyStar＝這次才拿到、firstNow＝這次第一次就答對幾題、need＝精熟要幾題、
     badge＝這次新拿到的島索引，沒有就是 null */
  function finish(state, run, book) {
    const saved = levelState(state, run.bookId, run.level);
    const total = run.level.q.length, need = masterNeed(total);
    const was = isMastered(saved, total);
    let newlyDone = false;
    if (!saved.done && saved.q.every((x) => x.ok)) {
      saved.done = true;
      saved.doneAt = Date.now();
      newlyDone = true;
    }
    // 第一次闖關看存檔裡每題的 first（可能分好幾次做完）；複習看這一次的作答
    const firstNow = run.review ? run.tries.filter((x) => x === true).length : saved.q.filter((x) => x.first === true).length;
    if (saved.done && !saved.star && firstNow >= need) { saved.star = true; saved.starAt = Date.now(); }
    const star = isMastered(saved, total);
    const b = bookState(state, run.bookId);
    const z = run.level.z;
    let badge = null;
    if (!b.badges[z] && islandComplete(state, book, z)) {
      b.badges[z] = Date.now();
      badge = z;
    }
    return { newlyDone, star, newlyStar: star && !was, firstNow, need, badge };
  }

  /* 區域資料：zones 可以只寫名稱字串（舊格式），也可以寫
     { name: '質數礦坑', unit: '質因數分解和短除法', terrain: 'mine' }，
     最後的總複習區加 final: true（集滿前面各區的徽章才開放）。 */
  function zoneInfo(book, z) {
    const raw = book.zones[z];
    const info = typeof raw === 'string' ? { name: raw } : Object.assign({}, raw);
    info.index = z;
    info.final = !!info.final;
    info.no = info.final ? null : book.zones.slice(0, z + 1).filter((x) => !(x && x.final)).length;   // 第幾單元
    return info;
  }
  const regularZones = (book) => book.zones.map((_, z) => zoneInfo(book, z)).filter((zi) => !zi.final);

  function islandLevels(book, z) { return book.levels.filter((l) => l.z === z && playable(l)); }

  // 島章判定：資料裡這座島有題目的關都精熟了（P2 補滿之後就等於全島）
  function islandComplete(state, book, z) {
    const levels = islandLevels(book, z);
    if (!levels.length) return false;
    // 這一區還有列出課名、但沒有題目的關（尚未開放）：先不發徽章
    if (book.levels.some((l) => l.z === z && !playable(l))) return false;
    const b = state.books[book.id];
    return !!b && levels.every((l) => isMastered(b.levels[l.id], l.q.length));
  }

  /* 補發徽章：同一個人在兩台裝置各過了同一區的不同關，進度合併後整區都過了，
     但兩邊結算時都還沒到齊，所以沒人領到。回傳這次補發的區域索引。 */
  function syncBadges(state, book) {
    const b = state.books[book.id];
    const got = [];
    if (!b) return got;
    book.zones.forEach((_, z) => {
      if (!b.badges[z] && islandComplete(state, book, z)) { b.badges[z] = Date.now(); got.push(z); }
    });
    return got;
  }

  function levelSummary(state, bookId, level) {
    const l = state.books[bookId] && state.books[bookId].levels[level.id];
    const total = level.q ? level.q.length : 0;
    if (!l) return { done: false, star: false, okCount: 0, firstCount: 0, hints: 0, total };
    return {
      done: l.done,
      star: isMastered(l, total),
      okCount: l.q.filter((x) => x.ok).length,
      firstCount: l.q.filter((x) => x.first === true).length,
      hints: l.q.reduce((a, x) => a + x.hints, 0),
      total,
    };
  }

  /* ---------- 錯題複習 ---------- */
  const dayOf = (ms) => Math.floor((ms + 8 * 3600000) / 86400000);      // 台灣時間的第幾天：過了半夜就算隔天
  // 這筆複習紀錄算不算學會了（包括改規則以前就學會的）
  const learnedFix = (f) => !!f && (f.n >= REVIEW_DAYS.length || (f.n >= REVIEW_OLD.need && f.at < REVIEW_OLD.before));
  /* 這一題的複習狀況：null＝不是錯題；否則 { n, learned, wait }，wait＝還要等幾天（0＝今天可以練） */
  function fixOf(q) {
    if (!q || q.first !== false || !q.ok) return null;
    const n = q.fix ? q.fix.n : 0;
    if (learnedFix(q.fix)) return { n, learned: true, wait: 0 };
    const wait = q.fix ? Math.max(0, dayOf(q.fix.at) + REVIEW_DAYS[n] - dayOf(Date.now())) : 0;
    return { n, learned: false, wait };
  }
  // 這本書今天可以複習幾題（只看存檔，不用載入題目）
  function reviewCount(state, bookId) {
    const b = state.books[bookId];
    let due = 0;
    for (const l of Object.values((b && b.levels) || {})) {
      for (const q of l.q || []) { const f = fixOf(q); if (f && !f.learned && !f.wait) due++; }
    }
    return due;
  }
  // 這本書的錯題：{ due 今天可以練, later 還沒到時間, learned 學會了 }，每個是 [{ level, i, n, wait }]
  function reviewList(state, book) {
    const b = state.books[book.id], out = { due: [], later: [], learned: [] };
    for (const level of book.levels) {
      const l = b && b.levels[level.id];
      if (!l || !playable(level)) continue;
      l.q.forEach((q, i) => {
        const f = level.q[i] && fixOf(q);
        if (f) out[f.learned ? 'learned' : f.wait ? 'later' : 'due'].push({ level, i, n: f.n, wait: f.wait });
      });
    }
    return out;
  }
  /* 開始複習：items＝要練的題目（{ level, i }）。practice＝true 是「只練剛才錯的」，不記進複習紀錄。 */
  function startReview(bookId, items, practice) {
    const pick = (practice ? items : shuffle(items).slice(0, REVIEW_MAX)).map((x) => ({ level: x.level, i: x.i, n: x.n || 0 }));
    const q = pick.map((x) => x.level.q[x.i]), idx = q.map((_, k) => k);
    return {
      bookId, level: { id: '', name: '錯題複習', z: pick[0].level.z, q }, fix: pick, practice: !!practice, review: true,
      ok: idx.map(() => false), order: idx, index: 0,
      shown: idx.map(() => 0), wrongPicks: idx.map(() => []), shownAtWrong: idx.map(() => 0), tries: idx.map(() => null),
      lockUntil: 0, expGained: 0, hintsUsed: 0, current: null,
    };
  }
  // 複習時每題的第一次作答：對了 n 加 1，錯了回到 0；都記下時間
  function markFix(state, run, ok) {
    const it = run.fix[run.index], q = levelState(state, run.bookId, it.level).q[it.i];
    q.fix = { n: ok ? (q.fix ? q.fix.n : 0) + 1 : 0, at: Date.now() };
    it.learnedNow = learnedFix(q.fix);
  }
  // 這次答錯過的題目（給「只練剛才錯的」）
  function missed(run) {
    return run.tries.map((t, i) => t !== false ? null : run.fix ? run.fix[i] : { level: run.level, i }).filter(Boolean);
  }

  /* 等級：total＝全部的書 EXP 加起來。回傳 { lv, into, need }：
     into＝這一級已經累積多少、need＝這一級總共要多少（升到下一級） */
  const LV_BASE = 50, LV_STEP = 20;
  function levelOf(total) {
    let lv = 1, left = Math.max(0, total | 0), need = LV_BASE;
    while (left >= need) { left -= need; lv++; need += LV_STEP; }
    return { lv, into: left, need };
  }

  /* 星光（寵物長大用，RPG 試玩 ?rpg=1；規則見 docs/RPG玩法規劃-2026-11-23.md 第六、八節）。
     全部從作答紀錄算出來，存檔不多存東西，兩台裝置合併也不會互相蓋掉；同一題不能重刷。
       第一次就答對 2、重試後答對 1、錯題複習到「學會」再 1、一關精熟 5、一枚徽章 20。
     書的寵物：拿到這本書滿分的 40% 變少年、80% 變成年。
     起始寵物：吃全部書的星光合計，門檻是「一本書平均滿分（約 400）」的 40%、80%，
     不跟著開了幾本書變動，所以只會長大、不會退回去。 */
  const STAR = { first: 2, retry: 1, learned: 1, star: 5, badge: 20 };
  const GROW = [0.4, 0.8];
  const STARTER_STEPS = [160, 320];
  function starsOfBookState(b) {
    let n = 0;
    if (!b) return 0;
    for (const l of Object.values(b.levels || {})) {
      for (const q of l.q || []) {
        if (q.first === true) n += STAR.first;
        else if (q.ok) n += STAR.retry + (learnedFix(q.fix) ? STAR.learned : 0);
      }
      if (isMastered(l, (l.q || []).length)) n += STAR.star;
    }
    return n + Object.keys(b.badges || {}).length * STAR.badge;
  }
  // 這本書的星光：{ got 拿到的, max 滿分 }（max 要有題目資料）
  function stars(state, book) {
    const levels = book.levels.filter(playable);
    const zones = new Set(levels.map((l) => l.z));
    const max = levels.reduce((a, l) => a + l.q.length * STAR.first + STAR.star, 0) + zones.size * STAR.badge;
    return { got: starsOfBookState(state.books[book.id]), max };
  }
  // 全部書的星光合計（只看存檔，不用載入題目）
  const starTotal = (state) => Object.values(state.books || {}).reduce((a, b) => a + starsOfBookState(b), 0);
  // 寵物長到哪一階段：0 寶寶、1 少年、2 成年。steps＝兩個門檻；next＝下一個門檻（成年了就是 null）
  function growth(got, steps) {
    const stage = got >= steps[1] ? 2 : got >= steps[0] ? 1 : 0;
    return { stage, got, next: stage < 2 ? steps[stage] : null };
  }
  const bookPetGrowth = (state, book) => { const s = stars(state, book); return growth(s.got, GROW.map((r) => Math.ceil(s.max * r))); };
  const starterGrowth = (state) => growth(starTotal(state), STARTER_STEPS);
  /* 成年以後繼續升星（2026-12-04 老師決定，學生回饋「成年後就沒有下文」）：成年門檻之後每 100 星光多一顆星，
     星星多了解鎖新動作（js/rpg.js 的 MOVES）。回傳 { adult, rank 幾顆星, into 這顆星累積了多少, need 一顆星要多少 } */
  const RANK_STEP = 100;
  function rankOf(got, adultAt) {
    if (got < adultAt) return { adult: false, rank: 0, into: 0, need: RANK_STEP };
    const over = got - adultAt;
    return { adult: true, rank: Math.floor(over / RANK_STEP), into: over % RANK_STEP, need: RANK_STEP };
  }
  const starterRank = (state) => rankOf(starTotal(state), STARTER_STEPS[1]);
  // 一本書全部精熟（有題目的每一區都精熟）：寵物變閃亮版。要有題目資料
  function bookComplete(state, book) {
    const zs = [...new Set(book.levels.filter(playable).map((l) => l.z))];
    return zs.length > 0 && zs.every((z) => islandComplete(state, book, z));
  }

  window.Engine = {
    EXP_PER_Q, HINTS_PER_Q, LOCK_MS, REVIEW_DAYS, REVIEW_OLD, REVIEW_MAX,
    STAR, STARTER_STEPS, RANK_STEP, stars, starTotal, growth, bookPetGrowth, starterGrowth, rankOf, starterRank, bookComplete,
    reviewCount, reviewList, startReview, missed,
    shuffle, view, playable, startRun, enterQuestion, answer, needHint, position, masterNeed, revealHint, next, finish,
    zoneInfo, regularZones, islandLevels, islandComplete, syncBadges, levelSummary, recalcExp, levelOf,
  };
})();
