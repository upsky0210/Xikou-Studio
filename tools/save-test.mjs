/* 存檔層（js/save.js）的測試：不連網路，用假的 Firebase 和假的 localStorage 跑。
   用法：node tools/save-test.mjs
   改了 js/save.js 一定要跑；全部通過最後會印「存檔測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = process.argv[2] || new URL('../js/save.js', import.meta.url);
const src = fs.readFileSync(file, 'utf8')
  .replace("import(FB + 'firebase-app.js')", "__imp('app')")
  .replace("import(FB + 'firebase-auth.js')", "__imp('auth')")
  .replace("import(FB + 'firebase-firestore-lite.js')", "__imp('fs')");
assert.ok(src.includes("__imp('fs')"), 'save.js 載入 Firebase 的寫法變了，測試要跟著改');

const clock = { t: 1_800_000_000_000 };

/* 一台裝置。cloud＝{ doc } 是「雲端那一份」，兩台裝置傳同一個物件進來就是同一個帳號開兩台。 */
function setup({ email = 'kid@st.skps.tp.edu.tw', cloud = { doc: null }, store = {}, failGet = false, noBoot = false } = {}) {
  const ls = { ...store };
  const writes = [];
  const net = { reads: 0, fail: failGet, noBoot, deny: false, sent: [], queries: [], tables: {} };   // deny＝被資料庫規則拒絕（permission-denied）   // noBoot＝連 Firebase 的程式都載不到（開站時完全沒網路）
  const handlers = {}, winHandlers = {};
  const snapOf = () => { const d = cloud.doc; return { exists: () => !!d, data: () => d }; };
  let current = email ? { uid: 'u1', email, displayName: '小明' } : null;
  const mods = {
    app: { initializeApp: () => ({}) },
    auth: {
      getAuth: () => ({ authStateReady: async () => {}, get currentUser() { return current; } }),
      signOut: async () => { current = null; },
      GoogleAuthProvider: class {
        constructor() { this.scopes = []; }
        setCustomParameters() {}
        addScope(s) { this.scopes.push(s); }
        static credentialFromResult(r) { return { accessToken: r.token }; }
      },
      signInWithPopup: async (_, p) => { net.scopes = p.scopes; return net.popup || { user: { uid: 'u2', email: 'x@gmail.com' } }; },
    },
    fs: {
      getFirestore: () => ({}),
      doc: (_, c, id) => c + '/' + id,
      getDoc: async (ref) => { if (net.deny) throw Object.assign(new Error('denied'), { code: 'permission-denied' }); if (net.fail) throw new Error('offline');
        if (String(ref).startsWith('staff/')) { const d = (net.tables.staff || {})[ref.slice(6)]; return { exists: () => !!d, data: () => d }; }
        net.reads++; return snapOf(); },
      runTransaction: async (_, fn) => {
        if (net.deny) throw Object.assign(new Error('denied'), { code: 'permission-denied' });
        if (net.fail) throw new Error('offline');
        let pending = null;
        const out = await fn({
          get: async () => { net.reads++; return snapOf(); },
          set: (ref, d) => { pending = { ref, d }; },
        });
        if (pending) { cloud.doc = pending.d; writes.push(pending); }
        return out;
      },
      serverTimestamp: () => 'TS',
      collection: (_, c) => c,
      where: (f, op, v) => ({ f, op, v }),
      query: (c, w) => ({ c, w }),
      getDocs: async (x) => {
        if (net.deny) throw Object.assign(new Error('denied'), { code: 'permission-denied' });
        net.queries.push(x);
        const all = net.tables[x.c || x] || [];
        return { docs: all.filter((d) => !x.w || (x.w.op === 'array-contains' ? (d[x.w.f] || []).includes(x.w.v) : x.w.v.includes(d[x.w.f]))).map((d) => ({ id: d.id, data: () => d })) };
      },
      setDoc: async (ref, d) => { net.sent.push({ ref, d }); },
      updateDoc: async (ref, d) => { net.sent.push({ ref, d, up: true }); },
      deleteDoc: async (ref) => { net.sent.push({ ref, del: true }); },
      addDoc: async (c, d) => { if (net.deny) throw Object.assign(new Error('denied'), { code: 'permission-denied' }); net.sent.push({ c, d }); return { id: 'r' + net.sent.length }; },
    },
  };
  const timers = [];
  const doc = { visibilityState: 'visible', addEventListener: (ev, f) => { handlers[ev] = f; } };
  const ctx = {
    __imp: async (k) => { if (net.noBoot) throw new Error('offline'); return mods[k]; },
    localStorage: { getItem: (k) => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: (k) => { delete ls[k]; } },
    document: doc,
    addEventListener: (ev, f) => { winHandlers[ev] = f; },
    setTimeout: (f, ms) => { timers.push({ f, ms }); return timers.length; },
    clearTimeout() {},
    console: { warn() {} },
    Date: { now: () => clock.t },
    Promise, JSON, Error, Set, Map, Object, Math,
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  const show = (v) => { doc.visibilityState = v; handlers.visibilitychange(); };
  const fire = (ev) => winHandlers[ev]();     // window 的事件（online、pagehide）
  const signedOut = () => { current = null; };
  return { Save: ctx.Save, ls, writes, timers, net, cloud, show, fire, signedOut };
}
const tick = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0)); };
const plain = (x) => JSON.parse(JSON.stringify(x));

/* 造進度用：level(5)＝7 題都答對過、其中 5 題第一次就答對、已過關 */
const q = (first, ok = first === true, hints = 0) => ({ first, ok, hints });
const level = (firsts = 7, at = 1000) => ({ done: true, doneAt: at, q: Array.from({ length: 7 }, (_, i) => q(i < firsts, true)) });
const part = (...qs) => ({ done: false, doneAt: 0, q: [...qs, ...Array.from({ length: 7 - qs.length }, () => q(null))] });
function st(books, extra = {}) {
  const out = { v: 1, ...extra, books: {} };
  for (const [id, levels] of Object.entries(books)) {
    let n = 0;
    for (const l of Object.values(levels)) n += l.q.filter((x) => x.first === true).length;
    out.books[id] = { exp: n * 10, badges: {}, levels };
  }
  return out;
}
const cloudDoc = (s, at = 1000) => ({ doc: { email: 'kid@st.skps.tp.edu.tw', name: '小明', json: JSON.stringify(s), at, updatedAt: 'TS' } });
const cached = (s, at = 1000) => ({ 'xk-user': '{"uid":"u1","email":"kid@st.skps.tp.edu.tw","name":"小明"}', 'xk-cloud-u1': JSON.stringify({ at, s }) });
const inCloud = (t) => JSON.parse(t.cloud.doc.json);

// 1. 第一次登入、沒有雲端資料、裝置上有訪客進度 → 不自動併；回答「是我玩的」才併進帳號、寫上雲端、刪掉訪客那份
{
  const t = setup({ store: { 'xk-guest': '1', 'xk-practice-v1': JSON.stringify(st({ mn6: { 'mn6-01': level(3) } })) } });
  assert.equal(t.Save.guestLeft, null);                        // 還沒登入：不問
  assert.equal(await t.Save.init(), null);                     // 選過「先不登入」：開站不載入 Firebase
  t.Save.leaveGuest();                                         // 按了「登入學校帳號」
  assert.equal((await t.Save.init()).email, 'kid@st.skps.tp.edu.tw');
  let s = await t.Save.load(); await tick();
  assert.deepEqual(plain(s.books), {});                        // 訪客那份還沒進帳號
  assert.equal(t.writes.length, 1);                            // 雲端本來沒有：先寫一份空的
  assert.equal(t.writes[0].ref, 'progress/u1');
  assert.deepEqual(Object.keys(t.writes[0].d).sort(), ['at', 'email', 'json', 'name', 'updatedAt']);   // 規則只准這五欄
  assert.equal(typeof t.writes[0].d.at, 'number');
  assert.ok('xk-practice-v1' in t.ls);
  assert.deepEqual(plain(t.Save.guestLeft), { done: 1, ok: 7, exp: 30 });
  s = await t.Save.takeGuest(true); await tick();
  assert.equal(s.books.mn6.exp, 30);
  assert.equal(t.writes.length, 2);
  assert.equal(inCloud(t).books.mn6.exp, 30);
  assert.ok(!('xk-practice-v1' in t.ls));
  assert.equal(t.Save.guestLeft, null);
  assert.ok('xk-cloud-u1' in t.ls && 'xk-user' in t.ls);
  // 存檔：不馬上寫，15 秒後才寫；過關（now）馬上寫
  s.books.mn6.levels['mn6-02'] = part(q(true)); s.books.mn6.exp = 40;
  await t.Save.save(s);
  assert.equal(t.writes.length, 2);
  assert.equal(t.timers.at(-1).ms, 15000);
  s.books.mn6.levels['mn6-02'] = part(q(true), q(true)); s.books.mn6.exp = 50;
  await t.Save.save(s, { now: true }); await tick();
  assert.equal(t.writes.length, 3);
  assert.equal(inCloud(t).books.mn6.exp, 50);
  // 內容沒變再存一次：讀了發現一樣，不寫
  await t.Save.save(s, { now: true }); await tick();
  assert.equal(t.writes.length, 3);
  // 登出：清掉這個人的副本
  assert.equal(await t.Save.signOut(), 'ok');
  assert.ok(!('xk-cloud-u1' in t.ls) && !('xk-user' in t.ls));
  assert.equal(t.Save.user, null);
  console.log('1 ok  第一次登入：訪客進度問過才併進帳號');
}
// 2. 雲端比這台多 → 用雲端的，不寫
{
  const big = st({ mn6: { 'mn6-01': level(7), 'mn6-02': level(2) } });
  const t = setup({ cloud: cloudDoc(big, 2000), store: cached(st({ mn6: { 'mn6-01': level(7) } })) });
  await t.Save.init();
  const s = await t.Save.load(); await tick();
  assert.equal(s.books.mn6.exp, 90);
  assert.equal(t.writes.length, 0);
  console.log('2 ok  雲端比較多：用雲端的，不寫');
}
// 3. 這台比雲端多（上次離線玩）→ 合併後補寫上去
{
  const t = setup({ cloud: cloudDoc(st({ mn6: { 'mn6-01': level(1) } })), store: cached(st({ mn6: { 'mn6-01': level(1), 'mn6-02': level(6) } }), 3000) });
  await t.Save.init();
  const s = await t.Save.load(); await tick();
  assert.equal(s.books.mn6.exp, 70);
  assert.equal(t.writes.length, 1);
  assert.equal(inCloud(t).books.mn6.exp, 70);
  console.log('3 ok  這台比較多：補寫上雲端');
}
// 4. 讀不到雲端（離線）→ 用裝置副本，不寫；訪客進度先不動
{
  const t = setup({ failGet: true, store: { ...cached(st({ mn6: { 'mn6-01': level(7) } }), 3000), 'xk-practice-v1': JSON.stringify(st({ mn6: { 'mn6-01': level(1) } })) } });
  await t.Save.init();
  const s = await t.Save.load(); await tick();
  assert.equal(s.books.mn6.exp, 70);
  assert.equal(t.writes.length, 0);
  assert.ok('xk-practice-v1' in t.ls);
  console.log('4 ok  離線：用這台的副本');
}
// 5. 不是學校帳號 → 登出、不算登入
{
  const t = setup({ email: 'someone@gmail.com' });
  assert.equal(await t.Save.init(), null);
  assert.equal(t.Save.user, null);
  await assert.rejects(t.Save.signIn(), (e) => e.code === 'domain');
  console.log('5 ok  不是學校帳號：擋掉');
}
// 6. 選過「先不登入」、沒登入過 → 不載入 Firebase，訪客進度照舊
{
  const t = setup({ store: { 'xk-guest': '1', 'xk-practice-v1': JSON.stringify(st({ mn6: { 'mn6-01': level(2) } })) } });
  assert.equal(await t.Save.init(), null);
  const s = await t.Save.load();
  assert.equal(s.books.mn6.exp, 20);
  s.books.mn6.exp = 25;
  await t.Save.save(s);
  assert.equal(JSON.parse(t.ls['xk-practice-v1']).books.mn6.exp, 25);
  assert.equal(t.writes.length, 0);
  console.log('6 ok  訪客：只存在這台裝置');
}
// 7. 老師帳號可以登入
{
  const t = setup({ email: 'teacher@skps.tp.edu.tw' });
  assert.equal((await t.Save.init()).email, 'teacher@skps.tp.edu.tw');
  console.log('7 ok  老師帳號可以登入');
}
// 8. 兩台裝置同時開著（A1）：學校 iPad 沒關，回家用電腦過了三關，隔天 iPad 再答一題 → 兩邊的都要留著
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7) } }));
  const ipad = setup({ cloud }), home = setup({ cloud });
  await ipad.Save.init(); const si = await ipad.Save.load();
  await home.Save.init(); const sh = await home.Save.load();
  await tick();
  // 回家：過了三關
  Object.assign(sh.books.mn6.levels, { 'mn6-02': level(7, 5000), 'mn6-03': level(5, 6000), 'mn6-04': level(6, 7000) });
  sh.books.mn6.exp = 250; sh.books.mn6.badges = { 0: 7000 };
  await home.Save.save(sh, { now: true }); await tick();
  assert.equal(inCloud(home).books.mn6.exp, 250);
  // 隔天 iPad（畫面還是舊的）在第 5 關答對一題
  let told = null;
  ipad.Save.onChange = (s) => { told = s; };
  si.books.mn6.levels['mn6-05'] = part(q(true));
  si.books.mn6.exp = 80;
  await ipad.Save.save(si, { now: true }); await tick();
  const c = inCloud(ipad);
  assert.deepEqual(Object.keys(c.books.mn6.levels).sort(), ['mn6-01', 'mn6-02', 'mn6-03', 'mn6-04', 'mn6-05']);
  assert.equal(c.books.mn6.exp, 260);                        // 70 + 70 + 50 + 60 + 10
  assert.equal(c.books.mn6.badges[0], 7000);
  assert.ok(told, 'iPad 的畫面要收到合併後的進度');
  assert.equal(told.books.mn6.exp, 260);
  assert.ok(told.books.mn6.levels['mn6-03'].done);
  assert.equal(JSON.parse(ipad.ls['xk-cloud-u1']).s.books.mn6.exp, 260);
  // iPad 用舊畫面的進度再存一次，也不會把雲端蓋回去
  await ipad.Save.save(si, { now: true }); await tick();
  assert.equal(inCloud(ipad).books.mn6.exp, 260);
  // 家裡電腦下次打開：看得到 iPad 那一題
  const again = setup({ cloud, store: plain(home.ls) });
  await again.Save.init();
  assert.equal((await again.Save.load()).books.mn6.levels['mn6-05'].q[0].ok, true);
  console.log('8 ok  兩台裝置同時開著：兩邊的進度都留著');
}
// 9. 同一題兩邊都做過：答對過算數、第一次答對有一邊是就算、提示取多的、過關時間取早的；結果和先後順序無關
{
  const a = st({ en6: { 'en6-01': { done: false, doneAt: 0, q: [q(false, true, 2), q(false, false, 1), q(null), q(true), q(null), q(null), q(null)] } } });
  const b = st({ en6: { 'en6-01': { done: true, doneAt: 9000, q: [q(true), q(false, true, 3), q(true), q(false, true), q(true), q(true), q(true)] } }, ns6: { 'ns6-01': level(4, 100) } });
  const run = async (first, second) => {
    const cloud = cloudDoc(first);
    const t = setup({ cloud, store: cached(second) });
    await t.Save.init(); const s = await t.Save.load(); await tick();
    assert.deepEqual(plain(s), inCloud(t));
    return plain(s);
  };
  const ab = await run(a, b), ba = await run(b, a);
  const sorted = (x) => JSON.stringify(x, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v));
  assert.equal(sorted(ab), sorted(ba));
  const l = ab.books.en6.levels['en6-01'];
  assert.deepEqual(l.q[0], q(true, true, 2));
  assert.deepEqual(l.q[1], q(false, true, 3));
  assert.deepEqual(l.q[3], q(true, true, 0));
  assert.equal(l.done, true); assert.equal(l.doneAt, 9000);
  assert.equal(ab.books.en6.exp, 60);                         // 第 2 題兩邊第一次都答錯，其餘 6 題有一邊第一次就答對
  assert.equal(ab.books.ns6.exp, 40);
  console.log('9 ok  同一題兩邊都做過：逐題合併，和順序無關');
}
// 10. 清除進度：不會被雲端或另一台的舊進度補回來
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7), 'mn6-02': level(7) } }));
  const a = setup({ cloud }), b = setup({ cloud });
  await a.Save.init(); await a.Save.load();
  await b.Save.init(); const sb = await b.Save.load();
  await tick();
  clock.t += 5000;
  await a.Save.clear();
  const sa = await a.Save.load(); await tick();
  assert.deepEqual(plain(sa.books), {});
  assert.deepEqual(inCloud(a).books, {});
  assert.equal(inCloud(a).reset, clock.t);
  // 另一台還開著舊進度，回到分頁時對一次：也跟著清空
  let told = null;
  b.Save.onChange = (s) => { told = s; };
  clock.t += 120000;
  b.show('hidden'); b.show('visible'); await tick();
  assert.ok(told); assert.deepEqual(plain(told.books), {});
  assert.deepEqual(inCloud(b).books, {});
  // 清除之後的新進度照常合併
  told.books.mn6 = { exp: 10, badges: {}, levels: { 'mn6-01': part(q(true)) } };
  await b.Save.save(told, { now: true }); await tick();
  assert.equal(inCloud(b).books.mn6.exp, 10);
  assert.equal(sb.books.mn6.exp, 140);                       // 舊畫面那份物件沒被動到
  console.log('10 ok 清除進度：別台裝置的舊進度不會補回來');
}
// 11. 回到分頁：隔一分鐘以上才去雲端對一次；沒有新東西就不寫
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7) } }));
  const t = setup({ cloud }), other = setup({ cloud });
  await t.Save.init(); await t.Save.load();
  await other.Save.init(); const so = await other.Save.load();
  await tick();
  let told = 0;
  t.Save.onChange = () => { told++; };
  const reads = t.net.reads;
  clock.t += 30000;
  t.show('hidden'); t.show('visible'); await tick();
  assert.equal(t.net.reads, reads);                          // 才 30 秒：不去讀
  clock.t += 60000;
  t.show('hidden'); t.show('visible'); await tick();
  assert.equal(t.net.reads, reads + 1);
  assert.equal(told, 0); assert.equal(t.writes.length, 0);   // 雲端沒變：不通知、不寫
  so.books.mn6.levels['mn6-02'] = level(7); so.books.mn6.exp = 140;
  await other.Save.save(so, { now: true }); await tick();
  clock.t += 90000;
  t.show('hidden'); t.show('visible'); await tick();
  assert.equal(told, 1); assert.equal(t.writes.length, 0);   // 另一台有新進度：通知畫面，自己不用寫
  console.log('11 ok 回到分頁：重新和雲端對一次');
}
// 12. 寫入失敗（斷線）：資料留在這台，30 秒後再試，連上後補寫，而且先合併別台的進度
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7) } }));
  const t = setup({ cloud }), other = setup({ cloud });
  await t.Save.init(); const s = await t.Save.load();
  await other.Save.init(); const so = await other.Save.load();
  await tick();
  t.net.fail = true;
  s.books.mn6.levels['mn6-02'] = level(3); s.books.mn6.exp = 100;
  await t.Save.save(s, { now: true }); await tick();
  assert.equal(t.writes.length, 0);
  assert.equal(t.timers.at(-1).ms, 30000);
  assert.equal(JSON.parse(t.ls['xk-cloud-u1']).s.books.mn6.exp, 100);
  so.books.sk6 = { exp: 70, badges: {}, levels: { 'sk6-01': level(7) } };
  await other.Save.save(so, { now: true }); await tick();
  t.net.fail = false;
  await t.timers.at(-1).f(); await tick();
  assert.equal(inCloud(t).books.mn6.exp, 100);
  assert.equal(inCloud(t).books.sk6.exp, 70);
  console.log('12 ok 斷線後補寫：先合併再寫');
}
// 13. 回到分頁時對雲端失敗（剛好沒網路）：沒有東西要存，所以不算「還沒存」，登出不會被擋
{
  const t = setup({ cloud: cloudDoc(st({ mn6: { 'mn6-01': level(7) } })) });
  await t.Save.init(); await t.Save.load(); await tick();
  const n = t.timers.length;
  t.net.fail = true;
  clock.t += 120000;
  t.show('hidden'); t.show('visible'); await tick();
  assert.equal(t.timers.length, n);                          // 不排重試
  assert.equal(await t.Save.signOut(), 'ok');
  console.log('13 ok 回到分頁時沒網路：不影響登出');
}
// 14. 精熟（star）：有一邊精熟就是精熟；沒有精熟的關不會多出 star 欄位（不然每次存檔都被當成「雲端有新進度」）
{
  const starred = { ...level(2, 4000), star: true, starAt: 8000 };
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': starred, 'mn6-02': level(1) } }));
  const t = setup({ cloud, store: cached(st({ mn6: { 'mn6-01': level(2, 4000), 'mn6-02': level(1) } })) });
  await t.Save.init(); const s = await t.Save.load(); await tick();
  assert.equal(s.books.mn6.levels['mn6-01'].star, true);
  assert.equal(s.books.mn6.levels['mn6-01'].starAt, 8000);
  assert.ok(!('star' in s.books.mn6.levels['mn6-02']));
  assert.equal(t.writes.length, 0);
  let told = 0;
  t.Save.onChange = () => { told++; };
  s.books.mn6.levels['mn6-02'].star = true; s.books.mn6.levels['mn6-02'].starAt = 9000;
  await t.Save.save(s, { now: true }); await tick();
  assert.equal(inCloud(t).books.mn6.levels['mn6-02'].star, true);
  assert.equal(told, 0);
  console.log('14 ok 精熟也會合併');
}
// 15. 開站時完全沒網路（Firebase 載不到）→ 用這台的副本玩；網路回來補連，把這台的和雲端的合在一起
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7), 'mn6-03': level(4) } }));
  const t = setup({ cloud, noBoot: true, store: cached(st({ mn6: { 'mn6-01': level(7) } })) });
  assert.equal((await t.Save.init()).offline, true);
  const s = await t.Save.load();
  assert.equal(s.books.mn6.exp, 70);
  s.books.mn6.levels['mn6-02'] = level(5); s.books.mn6.exp = 120;
  await t.Save.save(s, { now: true }); await tick();
  assert.equal(t.writes.length, 0);
  t.fire('online'); await tick();                              // 網路其實還沒好：再試也連不上，不出錯
  assert.equal(t.Save.user.offline, true);
  assert.equal(t.writes.length, 0);
  let got = null;
  t.Save.onChange = (m) => { got = m; };
  t.net.noBoot = false;
  t.fire('online'); await tick();
  assert.ok(!t.Save.user.offline);
  assert.equal(t.writes.length, 1);
  assert.deepEqual(Object.keys(inCloud(t).books.mn6.levels).sort(), ['mn6-01', 'mn6-02', 'mn6-03']);
  assert.equal(inCloud(t).books.mn6.exp, 160);
  assert.equal(got.books.mn6.exp, 160);                        // 雲端有別台裝置的 mn6-03：併進這台並通知畫面
  assert.ok(!JSON.parse(t.ls['xk-user']).offline);
  assert.equal(await t.Save.signOut(), 'ok');
  console.log('15 ok 開站時沒網路：網路回來補連、補存');
}
// 16. 開站時沒網路、沒有新作答 → 網路回來一樣對一次；補連後發現已經不是登入狀態 → 不寫，副本留著
{
  const cloud = cloudDoc(st({ mn6: { 'mn6-01': level(7) } }));
  const t = setup({ cloud, noBoot: true, store: cached(st({ mn6: { 'mn6-01': level(7), 'mn6-02': level(2) } })) });
  await t.Save.init(); await t.Save.load();
  t.net.noBoot = false;
  t.show('hidden'); t.show('visible'); await tick();           // 回到分頁也會補連
  assert.ok(!t.Save.user.offline);
  assert.equal(inCloud(t).books.mn6.exp, 90);
  const t2 = setup({ cloud: cloudDoc(st({})), noBoot: true, store: cached(st({ mn6: { 'mn6-01': level(7) } })) });
  await t2.Save.init(); const s2 = await t2.Save.load();
  t2.signedOut();
  t2.net.noBoot = false;
  await t2.Save.save(s2, { now: true }); await tick();
  assert.equal(t2.Save.user.offline, true);
  assert.equal(t2.writes.length, 0);
  assert.ok('xk-cloud-u1' in t2.ls);
  console.log('16 ok 補連：回到分頁也會做；登入狀態不在了就不寫');
}
// 17. 訪客進度「不是我玩的」→ 不進帳號、留在這台、不再問同一個人；之後有人用訪客身分再玩，又會問
{
  const guest = st({ mn6: { 'mn6-01': level(3) } });
  const t = setup({ cloud: cloudDoc(st({ sk6: { 'sk6-01': level(7) } })), store: { 'xk-practice-v1': JSON.stringify(guest) } });
  await t.Save.init(); const s = await t.Save.load(); await tick();
  assert.ok(t.Save.guestLeft);
  const kept = await t.Save.takeGuest(false); await tick();
  assert.ok(!kept.books.mn6 && kept.books.sk6.exp === 70);
  assert.equal(t.Save.guestLeft, null);
  assert.deepEqual(JSON.parse(t.ls['xk-practice-v1']), plain(guest));
  assert.equal(t.writes.length, 0);
  assert.ok(!inCloud(t).books.mn6);
  await t.Save.save(s, { now: true }); await tick();           // 自己的存檔不會把「不用再問」清掉
  assert.equal(t.Save.guestLeft, null);
  // 重新開站（同一個人還登入著）：還是不問
  const again = setup({ cloud: t.cloud, store: { ...t.ls } });
  await again.Save.init(); await again.Save.load(); await tick();
  assert.equal(again.Save.guestLeft, null);
  // 沒登入的人在這台又玩了：下次登入的人會再被問
  const g = setup({ email: null, store: { ...t.ls, 'xk-guest': '1' } });
  delete g.ls['xk-user']; delete g.ls['xk-cloud-u1'];
  assert.equal(await g.Save.init(), null);
  const gs = await g.Save.load();
  gs.books.mn6.levels['mn6-02'] = level(7);
  await g.Save.save(gs);
  assert.ok(!('xk-guest-no' in g.ls));
  // 只答錯、沒答對過任何一題的訪客進度：不值得問
  const none = setup({ store: { 'xk-practice-v1': JSON.stringify(st({ mn6: { 'mn6-01': part(q(false, false)) } })) } });
  await none.Save.init(); await none.Save.load(); await tick();
  assert.equal(none.Save.guestLeft, null);
  console.log('17 ok 訪客進度不是我的：留在這台，不進帳號');
}
// 18. 錯題複習的紀錄（fix）：時間新的算數，和順序無關
{
  const mk = (fix) => st({ mn6: { 'mn6-01': { done: false, doneAt: 0, q: [Object.assign({ first: false, ok: true, hints: 1 }, fix ? { fix } : {})] } } });
  const got = async (a, b) => {
    const t = setup({ cloud: { doc: { email: 'kid@st.skps.tp.edu.tw', name: '小明', json: JSON.stringify(a), at: 1, updatedAt: 'TS' } },
      store: { 'xk-user': JSON.stringify({ uid: 'u1', email: 'kid@st.skps.tp.edu.tw', name: '小明' }), 'xk-cloud-u1': JSON.stringify({ at: 2, s: b }) } });
    await t.Save.init();
    const s = await t.Save.load();
    await tick();
    return plain(s).books.mn6.levels['mn6-01'].q[0].fix;
  };
  const A = { n: 1, at: 2000 }, B = { n: 0, at: 3000 }, C = { n: 2, at: 3000 };
  for (const [x, y, want] of [[A, B, B], [B, C, B], [null, A, A]]) {
    assert.deepEqual(await got(mk(x), mk(y)), want);
    assert.deepEqual(await got(mk(y), mk(x)), want);
  }
  assert.equal(await got(mk(null), mk(null)), undefined);
  console.log('18 ok 錯題複習的紀錄會合併');
}
// 19. 雲端規則把讀寫都擋掉（2026-12-02 學生進度不見的原因）：登出不能刪掉這台的進度，規則修好後補存回去
{
  const cloud = { doc: null };
  const t = setup({ cloud, store: cached(st({ mn6: { 'mn6-01': level(7), 'mn6-02': level(5) } })) });
  t.net.deny = true;
  const seen = [];
  t.Save.onProblem = (p) => seen.push(p);
  await t.Save.init();
  const s = await t.Save.load(); await tick();
  assert.equal(s.books.mn6.exp, 120);                          // 讀不到雲端：先用這台的副本
  assert.equal(t.Save.problem, 'denied');
  assert.deepEqual(seen, ['denied']);
  // 登入後什麼都沒做就登出：以前會直接刪掉副本（這就是進度不見的原因），現在要擋下來
  assert.equal(await t.Save.signOut(), 'unsaved');
  assert.ok(t.Save.user);
  // 仍要登出：副本留在這台
  assert.equal(await t.Save.signOut(true), 'ok');
  assert.equal(t.Save.user, null);
  assert.ok('xk-cloud-u1' in t.ls);
  assert.ok(!('xk-user' in t.ls));
  assert.equal(cloud.doc, null);
  // 規則修好了，同一個人在這台再登入：副本補存上雲端
  const t2 = setup({ cloud, store: { ...t.ls } });
  await t2.Save.init();
  const s2 = await t2.Save.load(); await tick();
  assert.equal(s2.books.mn6.exp, 120);
  assert.equal(inCloud(t2).books.mn6.exp, 120);
  assert.equal(t2.Save.problem, null);
  assert.equal(await t2.Save.signOut(), 'ok');
  assert.ok(!('xk-cloud-u1' in t2.ls));                        // 存好了才清掉
  // 讀不到雲端、但這台也沒有任何進度：照常登出，不用問
  const t3 = setup({ cloud: { doc: null } });
  t3.net.deny = true;
  await t3.Save.init(); await t3.Save.load(); await tick();
  assert.equal(await t3.Save.signOut(), 'ok');
  console.log('19 ok 雲端規則擋住讀寫：登出不刪進度，修好後補存');
}
// 20. 每日修練場（daily）：兩台裝置各做不同天的都留著；同一天同一款教材取先做完的；「教到第幾單元」取新設定的；和順序無關
{
  const mk = (daily) => st({ mn6: { 'mn6-01': level(5) } }, daily ? { daily } : {});
  const got = async (a, b) => {
    const t = setup({ cloud: { doc: { email: 'kid@st.skps.tp.edu.tw', name: '小明', json: JSON.stringify(a), at: 1, updatedAt: 'TS' } },
      store: { 'xk-user': JSON.stringify({ uid: 'u1', email: 'kid@st.skps.tp.edu.tw', name: '小明' }), 'xk-cloud-u1': JSON.stringify({ at: 2, s: b }) } });
    await t.Save.init();
    const s = await t.Save.load();
    await tick();
    return plain(s).daily;
  };
  const A = { runs: { '6a:100': { at: 5000, q: ['mn6/mn6-01/0'], r: { mn6: [1, 1] } }, '6a:101': { at: 9000, q: [], r: {} } }, upto: { mn6: { z: 2, at: 100 } } };
  const B = { runs: { '6a:101': { at: 8000, q: ['x'], r: { mn6: [1, 0] } }, '5a:101': { at: 8500 } }, upto: { mn6: { z: 3, at: 200 }, ck6: { z: 1, at: 50 } } };
  const want = { runs: { '6a:100': A.runs['6a:100'], '6a:101': B.runs['6a:101'], '5a:101': { at: 8500 } }, upto: { mn6: { z: 3, at: 200 }, ck6: { z: 1, at: 50 } } };
  assert.deepEqual(await got(mk(A), mk(B)), want);
  assert.deepEqual(await got(mk(B), mk(A)), want);
  assert.deepEqual(await got(mk(null), mk(A)), A);
  assert.deepEqual(await got(mk(A), mk(null)), A);
  assert.equal(await got(mk(null), mk(null)), undefined);                 // 兩邊都沒有：不會多出 daily 這一欄
  // 同一筆、時間一樣，一邊已經精簡（只留 at）：取精簡的那一邊，兩個順序結果一樣
  const C = { runs: { '6a:1': { at: 7 } } }, D = { runs: { '6a:1': { at: 7, q: ['a'], r: {} } } };
  assert.deepEqual(await got(mk(C), mk(D)), C);
  assert.deepEqual(await got(mk(D), mk(C)), C);
  console.log('20 ok 每日修練場的紀錄會合併');
}
// 21. 題目回報：登入學校帳號才送得出去，送到 reports、加上伺服器時間；沒登入丟出 no-user；被規則擋下就丟出錯誤
{
  const t = setup();
  await t.Save.init();
  await t.Save.load();
  const r = { book: 'mn6', title: '數學六上', level: 'mn6-01', q: 2, stem: '題目', answer: '答案', reason: 'answer', mode: 'play' };
  assert.equal(await t.Save.report(r), true);
  assert.deepEqual(plain(t.net.sent), [{ c: 'reports', d: { ...r, at: 'TS' } }]);
  t.net.deny = true;
  await assert.rejects(t.Save.report(r), (e) => e.code === 'permission-denied');
  const g = setup({ email: null });
  g.Save.useGuest();
  await g.Save.init();
  await assert.rejects(g.Save.report(r), (e) => e.code === 'no-user');
  assert.equal(g.net.sent.length, 0);
  console.log('21 ok 題目回報：登入才送、送到 reports');
}
// 22. 老師頁：另外要 Classroom 權限時拿得到通行證、登出就清掉；進度一次查 30 個帳號、同帳號取新的；班級存檔的欄位和規則一致
{
  const t = setup({ email: 'teacher@skps.tp.edu.tw' });
  await t.Save.init();
  t.net.popup = { user: { uid: 'u1', email: 'teacher@skps.tp.edu.tw', displayName: '老師' }, token: 'tok' };
  await t.Save.signIn();
  assert.equal(t.Save.googleToken, '');                                    // 一般登入不要 Classroom 權限
  assert.deepEqual(plain(t.net.scopes), []);
  await t.Save.signIn(['a', 'b']);
  assert.deepEqual(plain(t.net.scopes), ['a', 'b']);
  assert.equal(t.Save.googleToken, 'tok');
  const ts = (n) => ({ toMillis: () => n }), good = JSON.stringify(st({ mn6: { 'mn6-01': level(5) } }));
  t.net.tables.progress = [
    { id: 'old', email: 's1@x', json: JSON.stringify(st({})), updatedAt: ts(5) }, { id: 'new', email: 's1@x', json: good, updatedAt: ts(9) },
    { id: 'bad', email: 's2@x', json: '壞掉', updatedAt: ts(9) }, { id: 'last', email: 's35@x', json: good, updatedAt: ts(3) },
  ];
  const got = await t.Save.progressOf(Array.from({ length: 35 }, (_, i) => `s${i + 1}@x`));
  assert.deepEqual(t.net.queries.map((x) => x.w.v.length), [30, 5]);
  assert.deepEqual([...got.keys()], ['s1@x', 's35@x']);
  assert.equal(got.get('s1@x').at, 9);
  assert.equal(got.get('s1@x').s.books.mn6.exp, 50);
  assert.equal((await t.Save.progressOf([])).size, 0);
  assert.deepEqual(plain(await t.Save.progressAll()).map((x) => [x.email, x.name, x.at, x.s.books.mn6.exp]), [['s1@x', '', 9, 50], ['s35@x', '', 3, 50]]);     // 全校：同一人只留新的、壞掉的不算
  await t.Save.saveClass({ id: 'c1', name: '六年一班', members: [{ email: 's1@x', name: '甲', extra: 1 }] });
  assert.deepEqual(plain(t.net.sent[0]), { ref: 'classes/c1', d: { name: '六年一班', section: '', by: 'teacher@skps.tp.edu.tw', emails: ['s1@x'], members: [{ email: 's1@x', name: '甲' }], mates: [], updatedAt: 'TS' } });
  const rules = fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  const keysInRules = /function goodClass[\s\S]*?hasOnly\(\[([^\]]+)\]/.exec(rules)[1].match(/\w+/g);
  assert.deepEqual(Object.keys(t.net.sent[0].d).sort(), keysInRules.sort());
  t.net.tables.classes = [{ id: 'c1', ...t.net.sent[0].d, updatedAt: ts(7) }];
  assert.deepEqual(plain(await t.Save.classes()), [{ id: 'c1', name: '六年一班', section: '', by: 'teacher@skps.tp.edu.tw', members: [{ email: 's1@x', name: '甲' }], open: false, at: 7 }]);
  await t.Save.dropClass('c1');
  assert.deepEqual(plain(t.net.sent[1]), { ref: 'classes/c1', del: true });
  t.net.deny = true;
  await assert.rejects(t.Save.classes(), (e) => e.code === 'permission-denied');
  t.net.deny = false;
  await t.Save.signOut(true);
  assert.equal(t.Save.googleToken, '');
  console.log('22 ok 老師頁：班級名單和全班進度');
}
// 23. 身分：教師網域＝老師；學生帳號只有在 staff 名單裡才比照老師；連不上網路不能當成「不是老師」；管理員更新名單不搶走班級
{
  const role = async (email, staff, net = {}) => {
    const t = setup({ email });
    await t.Save.init();
    if (staff) t.net.tables.staff = { [email]: staff };
    Object.assign(t.net, net);
    return t.Save.role().then(plain);
  };
  const T = 'teacher@skps.tp.edu.tw', S = 'admin@st.skps.tp.edu.tw';
  assert.deepEqual(await role(T), { teacher: true, all: false, staff: false });
  assert.deepEqual(await role(T, { all: true }), { teacher: true, all: true, staff: true });
  assert.deepEqual(await role(S), { teacher: false, all: false, staff: false });
  assert.deepEqual(await role(S, { all: true }), { teacher: true, all: true, staff: true });
  assert.deepEqual(await role(S, { all: 'yes' }), { teacher: true, all: false, staff: true });
  assert.deepEqual(await role(S, null, { deny: true }), { teacher: false, all: false, staff: false });
  assert.deepEqual(await role(T, null, { fail: true }), { teacher: true, all: false, staff: null });
  await assert.rejects(role(S, { all: true }, { fail: true }), /offline/);
  const t = setup({ email: T });
  await t.Save.init();
  await t.Save.saveClass({ id: 'c1', name: '班', by: 'other@skps.tp.edu.tw', members: [{ email: 's1@x', name: '甲' }] });
  assert.equal(t.net.sent[0].d.by, 'other@skps.tp.edu.tw');
  console.log('23 ok 身分：老師、管理員名單');
}
// 24. 我們班：開關只改 mates；打開著更新名單會跟著換；學生只拿到打開的班；好消息的欄位和規則一致；移除班級先清掉好消息
{
  const t = setup({ email: 'teacher@skps.tp.edu.tw' });
  await t.Save.init();
  const c = { id: 'c1', name: '班', open: true, members: [{ email: 'kid@st.skps.tp.edu.tw', name: '甲' }, { email: 's2@x', name: '乙' }] };
  await t.Save.saveClass(c);
  assert.deepEqual(plain(t.net.sent[0].d.mates), ['kid@st.skps.tp.edu.tw', 's2@x']);
  await t.Save.openClass(c, true); await t.Save.openClass(c, false);
  assert.deepEqual(plain(t.net.sent.slice(1)), [{ ref: 'classes/c1', d: { mates: ['kid@st.skps.tp.edu.tw', 's2@x'] }, up: true }, { ref: 'classes/c1', d: { mates: [] }, up: true }]);
  t.net.tables['classes/c1/news'] = [{ id: 'u1', email: 's2@x', json: '{}' }];
  await t.Save.dropClass('c1');
  assert.deepEqual(plain(t.net.sent.slice(3)), [{ ref: 'classes/c1/news/u1', del: true }, { ref: 'classes/c1', del: true }]);

  const k = setup();
  await k.Save.init();
  const row = { name: '班', section: '', by: 'x', emails: c.members.map((m) => m.email), members: c.members, updatedAt: null };
  k.net.tables.classes = [{ id: 'c1', ...row, mates: row.emails }, { id: 'c2', ...row, mates: [] }, { id: 'c3', ...row }];
  assert.deepEqual(plain(await k.Save.myClasses()), [{ id: 'c1', name: '班', members: c.members }]);
  await k.Save.saveNews('c1', '{"v":1}');
  assert.deepEqual(plain(k.net.sent[0]), { ref: 'classes/c1/news/u1', d: { email: 'kid@st.skps.tp.edu.tw', json: '{"v":1}', updatedAt: 'TS' } });
  const rules = fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
  assert.deepEqual(Object.keys(k.net.sent[0].d).sort(), /function goodNews[\s\S]*?hasOnly\(\[([^\]]+)\]/.exec(rules)[1].match(/\w+/g).sort());
  k.net.tables['classes/c1/news'] = [{ id: 'u2', email: 's2@x', json: '{}', updatedAt: null }];
  assert.deepEqual(plain(await k.Save.newsOf('c1')), [{ email: 's2@x', json: '{}' }]);
  await k.Save.signOut(true);
  assert.deepEqual(plain(await k.Save.myClasses()), []);
  await assert.rejects(k.Save.saveNews('c1', '{}'), /offline/);
  console.log('24 ok 我們班：開關、好消息');
}
// 25. 寵物（pet）：存上雲端、登出清空後換一台還在；換人登入看不到上一個人的；兩台裝置取比較晚選的；併訪客進度時不換掉帳號裡選好的；清除進度後不會跑回來
{
  const home = setup();
  await home.Save.init(); const s = await home.Save.load(); await tick();
  s.pet = { pick: { id: 'bear', at: 100 }, paths: { bear: { id: 'forest', at: 200 } }, shiny: { mn6: 300 } };
  await home.Save.save(s, { now: true }); await tick();
  assert.deepEqual(inCloud(home).pet, plain(s.pet));
  assert.equal(await home.Save.signOut(), 'ok');
  assert.ok(!JSON.stringify(home.ls).includes('bear'));                    // 共用 iPad 登出後，這台不留寵物
  const next = setup({ store: plain(home.ls), cloud: { doc: null } });     // 下一個人登入（雲端是他自己的，還沒選過）
  await next.Save.init();
  assert.equal((await next.Save.load()).pet, undefined);
  const ipad = setup({ cloud: home.cloud });                               // 同一個人換一台登入
  await ipad.Save.init();
  assert.deepEqual(plain((await ipad.Save.load()).pet), plain(s.pet));

  const A = { ...st({}), pet: { pick: { id: 'bear', at: 100 }, paths: { bear: { id: 'forest', at: 5 } }, shiny: { mn6: 9 } } };
  const B = { ...st({}), pet: { pick: { id: 'magpie', at: 200 }, paths: { bear: { id: 'star', at: 4 }, magpie: { id: 'star', at: 6 } }, shiny: { mn6: 7, ns6: 8 } } };
  const want = { pick: { id: 'magpie', at: 200 }, paths: { bear: { id: 'forest', at: 5 }, magpie: { id: 'star', at: 6 } }, shiny: { mn6: 7, ns6: 8 } };
  for (const [x, y] of [[A, B], [B, A], [want && { ...st({}), pet: want }, B], [st({}), { ...st({}), pet: want }]]) {
    const c = setup({ cloud: cloudDoc(x), store: cached(y) });
    await c.Save.init();
    assert.deepEqual(plain((await c.Save.load()).pet), want);
    await tick(); assert.deepEqual(inCloud(c).pet, want);
  }

  const guest = { ...st({ mn6: { 'mn6-01': level(7) } }), pet: { pick: { id: 'pangolin', at: 999 }, paths: { bear: { id: 'star', at: 999 }, pangolin: { id: 'star', at: 999 } } } };
  const g = setup({ cloud: cloudDoc(A), store: { 'xk-practice-v1': JSON.stringify(guest) } });
  await g.Save.init(); await g.Save.load();
  const mine = plain((await g.Save.takeGuest(true)).pet);
  assert.equal(mine.pick.id, 'bear'); assert.equal(mine.paths.bear.id, 'forest'); assert.equal(mine.paths.pangolin.id, 'star');
  const g2 = setup({ store: { 'xk-practice-v1': JSON.stringify(guest) } });  // 帳號裡還沒選過：用訪客選的
  await g2.Save.init(); await g2.Save.load();
  assert.equal((await g2.Save.takeGuest(true)).pet.pick.id, 'pangolin');

  await ipad.Save.clear(); await tick();
  const old = setup({ cloud: ipad.cloud, store: cached(A) });               // 另一台還留著清除以前的副本
  await old.Save.init();
  assert.equal((await old.Save.load()).pet, undefined);

  const off = setup({ failGet: true, store: cached({ ...st({}), pet: { pick: { id: 'bear', at: 1 } } }) });   // 讀不到雲端：只選了寵物也算「還沒存」
  await off.Save.init(); await off.Save.load();
  assert.equal(await off.Save.signOut(), 'unsaved');
  console.log('25 ok 寵物：跟著帳號走');
}
console.log('存檔測試全部通過');
