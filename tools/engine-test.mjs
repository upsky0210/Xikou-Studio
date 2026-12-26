/* 答題規則（js/engine.js）的測試：鎖定、先看提示、精熟、徽章。
   用法：node tools/engine-test.mjs
   改了 js/engine.js 一定要跑；全部通過最後會印「規則測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const clock = { t: 1_800_000_000_000 };
const ctx = { Date: { now: () => clock.t }, Math, Array, Object };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../js/engine.js', import.meta.url), 'utf8'), ctx);
const E = ctx.Engine;

// 一本書：第 0 區兩關、第 1 區一關，每關 7 題；正解都是「對」，干擾項是 錯1～錯3
const mkLevel = (id, z) => ({ id, z, name: id, q: Array.from({ length: 7 }, (_, i) => [`${id} 第 ${i + 1} 題`, '對', ['錯1', '錯2', '錯3'], ['提示一', '提示二', '提示三'], '詳解']) });
const book = { id: 'tt', zones: ['一區', '二區'], levels: [mkLevel('L1', 0), mkLevel('L2', 0), mkLevel('L3', 1)] };
const fresh = () => ({ v: 1, books: {} });
const wait = (ms = E.LOCK_MS) => { clock.t += ms; };

/* 玩一關。plan[i]＝這一題先答錯幾次再答對（0＝第一次就答對）。回傳 finish 的結果。 */
function play(state, level, plan) {
  const run = E.startRun(state, book.id, level);
  E.enterQuestion(run);
  for (;;) {
    const i = run.index;
    for (let k = 0; k < (plan[i] || 0); k++) {
      while (E.needHint(run)) E.revealHint(state, run);
      assert.equal(E.answer(state, run, '錯' + (k + 1)).ok, false);
      wait();
    }
    while (E.needHint(run)) E.revealHint(state, run);
    assert.equal(E.answer(state, run, '對').ok, true);
    if (!E.next(run)) break;
    E.enterQuestion(run);
  }
  return E.finish(state, run, book);
}

// 1. 答錯後 2 秒內不能再選；時間到才可以
{
  const s = fresh(), run = E.startRun(s, book.id, book.levels[0]);
  E.enterQuestion(run);
  assert.equal(E.answer(s, run, '錯1').ok, false);
  const r = E.answer(s, run, '對');
  assert.equal(r.blocked, true);                               // 馬上再點：不算
  assert.equal(run.ok[0], false);
  assert.equal(s.books.tt.levels.L1.q[0].ok, false);
  wait(E.LOCK_MS - 1);
  assert.equal(E.answer(s, run, '對').blocked, true);
  wait(1);
  assert.equal(E.answer(s, run, '對').ok, true);
  assert.equal(s.books.tt.levels.L1.q[0].first, false);        // 第一次是答錯的，不加 EXP
  assert.equal(s.books.tt.exp, 0);
  console.log('1 ok  答錯後鎖 2 秒');
}
// 2. 同一題錯兩次：要先看 1 段提示；錯三次：要看過 2 段
{
  const s = fresh(), run = E.startRun(s, book.id, book.levels[0]);
  E.enterQuestion(run);
  E.answer(s, run, '錯1'); wait();
  assert.equal(E.needHint(run), false);                        // 錯一次：不用
  E.answer(s, run, '錯2'); wait();
  assert.equal(E.needHint(run), true);
  assert.equal(E.answer(s, run, '對').blocked, true);          // 沒看提示：等再久也不能選
  wait(60000);
  assert.equal(E.answer(s, run, '對').blocked, true);
  E.revealHint(s, run);
  assert.equal(E.needHint(run), false);
  E.answer(s, run, '錯3'); wait();
  assert.equal(E.needHint(run), true);                         // 錯三次：要第 2 段
  E.revealHint(s, run);
  assert.equal(E.answer(s, run, '對').ok, true);
  assert.equal(s.books.tt.levels.L1.q[0].hints, 2);
  console.log('2 ok  錯兩次要先看提示');
}
// 3. 亂點過關：過關但不精熟、沒有徽章（就算整區都這樣過）
{
  const s = fresh();
  const a = play(s, book.levels[0], [3, 3, 3, 3, 3, 3, 3]);
  assert.equal(a.newlyDone, true); assert.equal(a.star, false); assert.equal(a.firstNow, 0); assert.equal(a.need, 5);
  const b = play(s, book.levels[1], [1, 1, 1, 0, 0, 0, 0]);    // 第一次答對 4 題：差一題
  assert.equal(b.star, false); assert.equal(b.firstNow, 4); assert.equal(b.badge, null);
  assert.equal(E.islandComplete(s, book, 0), false);
  assert.deepEqual(Object.keys(s.books.tt.badges), []);
  assert.equal(E.levelSummary(s, book.id, book.levels[0]).done, true);
  assert.equal(E.levelSummary(s, book.id, book.levels[0]).star, false);
  // 再練一次（複習）：這次第一次就答對 5 題 → 精熟；EXP 不變
  const exp = s.books.tt.exp;
  const c = play(s, book.levels[0], [0, 0, 0, 0, 0, 1, 1]);
  assert.equal(c.star, true); assert.equal(c.newlyStar, true); assert.equal(c.firstNow, 5); assert.equal(c.badge, null);
  assert.equal(s.books.tt.exp, exp);
  assert.equal(s.books.tt.levels.L1.star, true);
  // 另一關也練到精熟 → 這時才拿到徽章
  const d = play(s, book.levels[1], [0, 0, 0, 0, 0, 0, 2]);
  assert.equal(d.newlyStar, true); assert.equal(d.badge, 0);
  assert.ok(s.books.tt.badges[0]);
  // 精熟之後複習考差了：不會收回
  const e = play(s, book.levels[1], [1, 1, 1, 1, 1, 1, 1]);
  assert.equal(e.star, true); assert.equal(e.newlyStar, false);
  console.log('3 ok  亂點只算過關；再練一次可以拿精熟；整區精熟才有徽章');
}
// 4. 第一次闖關就第一次答對 5 題以上：直接精熟，一關的區直接拿徽章
{
  const s = fresh();
  const r = play(s, book.levels[2], [0, 0, 1, 0, 0, 2, 0]);
  assert.equal(r.star, true); assert.equal(r.newlyStar, true); assert.equal(r.firstNow, 5); assert.equal(r.badge, 1);
  assert.equal(s.books.tt.exp, 50);
  console.log('4 ok  第一次闖關就精熟');
}
// 5. 加這條規則之前的舊進度：過關而且第一次答對題數夠 → 算精熟；不夠 → 只算過關；已有的徽章留著
{
  const lv = (firsts) => ({ done: true, doneAt: 1, q: Array.from({ length: 7 }, (_, i) => ({ first: i < firsts, ok: true, hints: 0 })) });
  const s = { v: 1, books: { tt: { exp: 0, badges: { 1: 5 }, levels: { L1: lv(6), L2: lv(2), L3: lv(1) } } } };
  assert.equal(E.levelSummary(s, book.id, book.levels[0]).star, true);
  assert.equal(E.levelSummary(s, book.id, book.levels[1]).star, false);
  assert.equal(E.islandComplete(s, book, 0), false);
  assert.equal(E.syncBadges(s, book).length, 0);
  assert.ok(s.books.tt.badges[1]);                             // 舊規則拿到的徽章不收回
  console.log('5 ok  舊進度照新規則判定，已有的徽章不收回');
}
// 6. 一關做到一半離開再回來：精熟看存檔裡每題的第一次作答
{
  const s = fresh(), level = book.levels[2];
  let run = E.startRun(s, book.id, level);
  E.enterQuestion(run);
  for (let i = 0; i < 4; i++) { E.answer(s, run, '對'); E.next(run); E.enterQuestion(run); }
  run = E.startRun(s, book.id, level);                         // 離開後重新進來：從第 5 題接著做
  assert.equal(run.index, 4);
  E.enterQuestion(run);
  E.answer(s, run, '錯1'); wait(); E.answer(s, run, '對'); E.next(run); E.enterQuestion(run);
  E.answer(s, run, '對'); E.next(run); E.enterQuestion(run);
  E.answer(s, run, '錯1'); wait(); E.answer(s, run, '對');
  assert.equal(E.next(run), false);
  const r = E.finish(s, run, book);
  assert.equal(r.firstNow, 5); assert.equal(r.star, true);
  console.log('6 ok  分兩次做完也算得出精熟');
}
// 7. 答錯之前先看過提示也一樣：錯第 2 次起，每錯一次都要再打開一段「新的」提示；3 段都打開了就不擋
{
  const s = fresh(), run = E.startRun(s, book.id, book.levels[0]);
  E.enterQuestion(run);
  E.revealHint(s, run);                                        // 一開始就先看第 1 段
  E.answer(s, run, '錯1'); wait();
  assert.equal(E.needHint(run), false);
  E.answer(s, run, '錯2'); wait();
  assert.equal(E.needHint(run), true);                         // 以前這裡不會擋（看過 1 段就算）
  E.revealHint(s, run);
  assert.equal(E.needHint(run), false);
  E.revealHint(s, run);                                        // 3 段全開
  E.answer(s, run, '錯3'); wait();
  assert.equal(E.needHint(run), false);                        // 沒有新的提示可以開：不擋
  assert.equal(E.answer(s, run, '對').ok, true);
  console.log('7 ok  先看過提示再答錯，一樣要再看新的一段');
}
// 8. 題目順序：第一次闖關照資料檔順序；重練（複習）洗牌，而且每題都會出到
{
  const s = fresh(), level = book.levels[0];
  let run = E.startRun(s, book.id, level);
  assert.deepEqual([...run.order], [0, 1, 2, 3, 4, 5, 6]);
  play(s, level, [0, 0, 0, 0, 0, 0, 0]);
  let shuffled = false;
  for (let t = 0; t < 20; t++) {
    run = E.startRun(s, book.id, level);
    assert.equal(run.review, true);
    E.enterQuestion(run);
    const seen = [run.index];
    assert.equal(E.position(run), 1);
    for (;;) { E.answer(s, run, '對'); if (!E.next(run)) break; seen.push(run.index); E.enterQuestion(run); }
    assert.deepEqual([...seen].sort(), [0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual(seen, [...run.order]);
    if (seen.join() !== '0,1,2,3,4,5,6') shuffled = true;
  }
  assert.equal(shuffled, true);
  console.log('8 ok  重練時題目順序會洗牌');
}
assert.equal(E.masterNeed(7), 5);
{
  const L = (n) => { const r = E.levelOf(n); return [r.lv, r.into, r.need]; };
  assert.deepEqual(L(0), [1, 0, 50]);
  assert.deepEqual(L(49), [1, 49, 50]);
  assert.deepEqual(L(50), [2, 0, 70]);
  assert.deepEqual(L(119), [2, 69, 70]);
  assert.deepEqual(L(120), [3, 0, 90]);
  assert.deepEqual(L(320), [5, 0, 130]);
  assert.deepEqual(L(1430), [11, 30, 250]);
  console.log('9 ok  等級：50、120、210、320… 升級');
}
// 10. 錯題複習：隔天 → 再過 3 天 → 再過 7 天 → 學會；答錯重來；不動 EXP、first、精熟；改規則前學會的仍算學會
{
  const DAY = 86400000, L1 = book.levels[0], L2 = book.levels[1];
  clock.t = Math.floor(clock.t / DAY) * DAY + 2 * 3600000;               // 台灣時間上午 10 點
  assert.deepEqual([...E.REVIEW_DAYS], [1, 3, 7]);
  const s = fresh();
  play(s, L1, [1, 0, 2, 0, 0, 0, 0]);                                    // 第 1、3 題第一次答錯
  play(s, L2, [0, 0, 0, 0, 0, 0, 1]);
  const ids = (a) => [...a].map((x) => x.level.id + '-' + x.i).join();
  const list = () => E.reviewList(s, book);
  assert.equal(E.reviewCount(s, 'tt'), 0);
  assert.equal(ids(list().later), 'L1-0,L1-2,L2-6');
  assert.equal(list().later[0].wait, 1);
  clock.t += 13 * 3600000;
  assert.equal(E.reviewCount(s, 'tt'), 0);                               // 同一天晚上 11 點：還不行
  clock.t += 2 * 3600000;
  assert.equal(E.reviewCount(s, 'tt'), 3);                               // 過了半夜：可以
  const rec = () => JSON.stringify(s.books.tt.levels.L1.q.map((q) => [q.first, q.ok, q.hints]));
  const exp = s.books.tt.exp, before = rec();
  const go = (items, plan, practice) => {
    const run = E.startReview('tt', items, practice);
    E.enterQuestion(run);
    for (;;) {
      const it = run.fix[run.index], times = plan[it.level.id + '-' + it.i] || 0;
      for (let k = 0; k < times; k++) {
        while (E.needHint(run)) E.revealHint(s, run);
        E.answer(s, run, '錯' + (k + 1));
        assert.equal(E.answer(s, run, '對').blocked, true);              // 複習也一樣鎖 2 秒
        wait();
      }
      while (E.needHint(run)) E.revealHint(s, run);
      assert.equal(E.answer(s, run, '對').gained, 0);
      if (!E.next(run)) return run;
      E.enterQuestion(run);
    }
  };
  go(list().due, {}, true);                                              // 只練剛才錯的：不算進紀錄
  assert.equal(E.reviewCount(s, 'tt'), 3);
  const r1 = go(list().due, { 'L1-2': 2 });                              // L1-2 複習時又錯
  assert.equal(ids(E.missed(r1)), 'L1-2');
  assert.equal(E.reviewCount(s, 'tt'), 0);
  assert.equal(list().later.find((x) => x.i === 0).wait, 3);
  assert.equal(list().later.find((x) => x.i === 2).wait, 1);
  clock.t += DAY;
  assert.equal(ids(list().due), 'L1-2');
  clock.t += 2 * DAY;
  assert.equal(E.reviewCount(s, 'tt'), 3);
  const r2 = go(list().due, {});                                         // 第 4 天：L1-0、L2-6 第二次，L1-2 第一次
  assert.equal([...r2.fix].filter((x) => x.learnedNow).length, 0);
  assert.equal(list().learned.length, 0);
  assert.equal(list().later.find((x) => x.i === 0).wait, 7);
  assert.equal(list().later.find((x) => x.i === 2).wait, 3);
  clock.t += 7 * DAY;
  assert.equal(E.reviewCount(s, 'tt'), 3);
  const r3 = go(list().due, {});                                         // 第 11 天：L1-0、L2-6 第三次＝學會
  assert.equal([...r3.fix].filter((x) => x.learnedNow).length, 2);
  assert.equal(ids(list().learned), 'L1-0,L2-6');
  assert.equal(list().later[0].n, 2);
  assert.equal(s.books.tt.exp, exp);
  assert.equal(rec(), before);
  assert.ok(!('' in s.books.tt.levels));                                 // 複習不會在存檔裡多出一關
  // 加規則以前的錯題（沒有 fix）直接可以練；還沒答對過的不算；一次最多 5 題
  for (const q of s.books.tt.levels.L2.q) { q.first = false; delete q.fix; }
  s.books.tt.levels.L2.q[0].ok = false;
  assert.equal(E.reviewCount(s, 'tt'), 6);
  assert.equal(E.startReview('tt', list().due).level.q.length, E.REVIEW_MAX);
  // 改規則以前（REVIEW_OLD.before 之前）練對 2 次的：當時已經學會，仍算學會，星光也照算；之後才練對 2 次的還要第三次
  const q0 = s.books.tt.levels.L2.q[1], q1 = s.books.tt.levels.L2.q[2], stars = E.starTotal(s);
  q0.fix = { n: E.REVIEW_OLD.need, at: E.REVIEW_OLD.before - DAY };
  q1.fix = { n: E.REVIEW_OLD.need, at: E.REVIEW_OLD.before + 60000 };
  assert.ok(list().learned.some((x) => x.level.id === 'L2' && x.i === 1));
  assert.ok(list().due.some((x) => x.level.id === 'L2' && x.i === 2));
  assert.equal(E.starTotal(s), stars + E.STAR.learned);
  q0.fix = { n: 1, at: E.REVIEW_OLD.before - DAY };                       // 舊的只練對 1 次：照新規則繼續練
  assert.ok(list().due.some((x) => x.level.id === 'L2' && x.i === 1));
  console.log('10 ok  錯題複習：隔天、再過 3 天、再過 7 天、學會；不動 EXP 和精熟；改規則前學會的不倒退');
}
{
  // 11. 星光：第一次就答對 2、重試答對 1、學會再 1、精熟 5、徽章 20；故意先答錯不會比較多；寵物只長大不退步
  const s = fresh();
  assert.equal(E.starTotal(s), 0);
  assert.deepEqual({ ...E.stars(s, book) }, { got: 0, max: 3 * (7 * 2 + 5) + 2 * 20 });
  play(s, book.levels[0], [0, 0, 0, 0, 0, 0, 0]);                       // L1 全部第一次就答對＝精熟
  assert.equal(E.starTotal(s), 7 * 2 + 5);
  play(s, book.levels[1], [1, 1, 1, 1, 1, 1, 1]);                       // L2 全部先錯再對：沒精熟
  assert.equal(E.starTotal(s), 19 + 7);
  const ups = s.books.tt.levels.L2.q;
  ups.forEach((q) => { q.fix = { n: E.REVIEW_DAYS.length, at: clock.t }; });   // 全部複習到學會
  assert.equal(E.starTotal(s), 19 + 7 * 2);                              // 學會以後和第一次就答對一樣多，不會更多
  play(s, book.levels[1], [0, 0, 0, 0, 0, 0, 0]);                       // 再練一次拿到精熟＋第 0 區徽章
  assert.equal(s.books.tt.badges[0] > 0, true);
  assert.equal(E.starTotal(s), 19 + 14 + 5 + 20);
  play(s, book.levels[1], [0, 0, 0, 0, 0, 0, 0]);                       // 重刷不會再加
  assert.equal(E.starTotal(s), 58);
  assert.equal(E.stars(s, book).got, 58);
  const g = E.bookPetGrowth(s, book);                                    // 滿分 97：40%＝39、80%＝78
  assert.deepEqual({ ...g }, { stage: 1, got: 58, next: 78 });
  assert.equal(E.starterGrowth(s).stage, 0);
  assert.equal(E.growth(E.STARTER_STEPS[1], E.STARTER_STEPS).stage, 2);
  assert.equal(E.growth(999, E.STARTER_STEPS).next, null);
  // 成年以後每 100 星光多一顆星；整本書全部精熟＝閃亮版
  assert.deepEqual({ ...E.rankOf(319, 320) }, { adult: false, rank: 0, into: 0, need: 100 });
  assert.deepEqual({ ...E.rankOf(320, 320) }, { adult: true, rank: 0, into: 0, need: 100 });
  assert.deepEqual({ ...E.rankOf(425, 320) }, { adult: true, rank: 1, into: 5, need: 100 });
  assert.equal(E.starterRank(s).adult, false);
  assert.equal(E.bookComplete(s, book), false);
  play(s, book.levels[2], [0, 0, 0, 0, 0, 0, 0]);                       // 最後一關也精熟
  assert.equal(E.bookComplete(s, book), true);
  assert.equal(E.starTotal(s), E.stars(s, book).max);                    // 全部精熟＝滿分
  console.log('11 ok  星光：答對、學會、精熟、徽章；不能重刷；寵物門檻；成年後升星；整本精熟');
}
{
  // 12. 每日修練場：弱的科目題數多（6、5、4、3、2）；只出過關的關；同一天再練不重複、不再加 EXP；不動 first、錯題複習
  const DAY = 86400000;
  const zones = ['一區', '二區', '三區', { name: '王城', final: true }];
  const mk = (id) => ({ id, subj: id, zones, levels: [mkLevel(id + 'L1', 0), mkLevel(id + 'L2', 1), mkLevel(id + 'L3', 2), mkLevel(id + 'L4', 3)] });
  const books = ['b1', 'b2', 'b3', 'b4', 'b5'].map(mk);
  // 每本書 4 關都過關；okN＝28 題裡第一次就答對幾題（b1 最強、b5 最弱）
  const mkState = (okN) => {
    const st = fresh();
    books.forEach((b, k) => {
      let left = okN[k];
      const levels = {};
      for (const l of b.levels) levels[l.id] = { done: true, doneAt: 1, q: l.q.map(() => { const f = left-- > 0; return { first: f, ok: true, hints: 0 }; }) };
      st.books[b.id] = { exp: okN[k] * 10, badges: {}, levels };
    });
    return st;
  };
  const s = mkState([28, 24, 20, 14, 7]);
  const count = (items) => items.reduce((m, x) => ((m[x.book.id] = (m[x.book.id] || 0) + 1), m), {});
  const p1 = E.dailyPlan(s, books);
  assert.equal(p1.items.length, 20);
  assert.deepEqual(p1.subjects.map((x) => x.book.id + ':' + x.n), ['b5:6', 'b4:5', 'b3:4', 'b2:3', 'b1:2']);
  assert.deepEqual({ ...count(p1.items) }, { b5: 6, b4: 5, b3: 4, b2: 3, b1: 2 });
  assert.equal(new Set(p1.items.map((x) => x.key)).size, 20);
  assert.equal(E.accuracy(fresh(), 'b1').rate, 0.6);                    // 沒作答的科目約算 60%
  // 做一場：第 1 題先答錯一次；不改 first、不進錯題複習、每本書的 EXP 不變；做完 +20
  const before = JSON.stringify(s.books), exp0 = E.totalExp(s);
  const runDaily = (items, wrongFirst) => {
    const run = E.startDaily('6a', items);
    E.enterQuestion(run);
    for (let k = 0; ; k++) {
      if (k === 0 && wrongFirst) { assert.equal(E.answer(s, run, '錯1').ok, false); wait(); }
      assert.equal(E.answer(s, run, '對').gained, 0);
      if (!E.next(run)) break;
      E.enterQuestion(run);
    }
    return E.finishDaily(s, run);
  };
  assert.equal(E.dailyDone(s, '6a'), false);
  const r1 = runDaily(p1.items, true);
  assert.equal(r1.first, true);
  assert.equal(r1.gained, E.DAILY_EXP);
  assert.equal(E.dailyDone(s, '6a'), true);
  assert.equal(E.dailyDone(s, '5a'), false);
  assert.equal(E.totalExp(s), exp0 + 20);
  assert.equal(E.dailyExp(s, '6a'), 20);
  assert.equal(JSON.stringify(s.books), before);                         // first、ok、hints、fix 都沒動
  const firstBook = p1.items[0].book.id;
  assert.deepEqual([...r1.bySubject[firstBook]], [count(p1.items)[firstBook], count(p1.items)[firstBook] - 1]);
  assert.equal(E.accuracy(s, 'b5').n, 28 + 6);                           // 修練場的作答也算進比例
  // 同一天再練：題目和第一場不重複；做完不加 EXP、不多記一筆
  const p2 = E.dailyPlan(s, books);
  const seen1 = new Set(p1.items.map((x) => x.key));
  assert.equal(p2.items.filter((x) => seen1.has(x.key)).length, 0);
  const r2 = runDaily(p2.items, false);
  assert.equal(r2.first, false);
  assert.equal(r2.gained, 0);
  assert.equal(E.totalExp(s), exp0 + 20);
  assert.equal(Object.keys(s.daily.runs).length, 1);
  // 沒過關的關不出；整本沒過關的科目不出，題數分給別科（7、6、4、3）
  s.books.b1.levels.b1L2.done = false;
  assert.ok(E.dailyPool(s, books[0]).every((x) => x.level.id !== 'b1L2'));
  for (const l of Object.values(s.books.b1.levels)) l.done = false;
  const p3 = E.dailyPlan(s, books);
  assert.equal(p3.items.length, 20);
  assert.equal(p3.subjects.length, 4);
  assert.deepEqual(p3.subjects.map((x) => x.n), [7, 6, 4, 3]);
  // 學校教到第 1 單元：只出第 1 單元的關，王城不出；選「全部」才出王城
  E.setDailyUpto(s, 'b5', 1);
  assert.equal(E.dailyUpto(s, 'b5'), 1);
  assert.ok(E.dailyPool(s, books[4]).every((x) => x.level.id === 'b5L1'));
  E.setDailyUpto(s, 'b5', 0);
  assert.ok(E.dailyPool(s, books[4]).some((x) => x.level.id === 'b5L4'));
  // 題目不夠 20 題：全部出；一題都沒有：空的
  const small = mkState([0, 0, 0, 0, 0]);
  for (const b of Object.values(small.books)) for (const [id, l] of Object.entries(b.levels)) if (id !== 'b3L1') l.done = false;
  assert.equal(E.dailyPlan(small, books).items.length, 7);
  assert.equal(E.dailyPlan(fresh(), books).items.length, 0);
  // 3 天前練過的題目又可以出；15 天前的紀錄只留時間，EXP 照算
  clock.t += 4 * DAY;
  const p4 = E.dailyPlan(s, books);
  assert.equal(p4.items.length, 20);
  clock.t += 11 * DAY;
  runDaily(E.dailyPlan(s, books).items, false);
  const old = Object.entries(s.daily.runs).sort((a, b) => a[1].at - b[1].at)[0][1];
  assert.deepEqual(Object.keys(old), ['at']);
  assert.equal(E.dailyExp(s), 40);
  console.log('12 ok  每日修練場：弱科多出題、只出過關的、不重複、一天一次 EXP、不動作答紀錄');
}

// 13. 每一題都答對、卻沒有記成過關（沒按「看結算」就離開，或兩台裝置合併後才到齊）：補算過關和精熟，徽章也補得到
{
  const s = fresh(), level = book.levels[0], n = level.q.length;
  const run = E.startRun(s, book.id, level);
  E.enterQuestion(run);
  for (;;) { E.answer(s, run, '對'); if (!E.next(run)) break; E.enterQuestion(run); }
  assert.equal(E.levelSummary(s, book.id, level).done, false);
  assert.equal(E.syncDone(s, book), 1);
  const sum = E.levelSummary(s, book.id, level);
  assert.equal(sum.done, true);
  assert.equal(sum.star, true);
  assert.equal(E.syncDone(s, book), 0);                       // 不會重複補
  // 還差一題沒答對：不補
  const s2 = fresh(), r2 = E.startRun(s2, book.id, level);
  E.enterQuestion(r2);
  for (let k = 0; k < n - 1; k++) { E.answer(s2, r2, '對'); E.next(r2); E.enterQuestion(r2); }
  assert.equal(E.syncDone(s2, book), 0);
  // 第一次就答對的不夠多：過關，但不是精熟
  const s3 = fresh();
  play(s3, level, level.q.map(() => 1));
  const l3 = s3.books[book.id].levels[level.id];
  l3.done = false; delete l3.star;
  assert.equal(E.syncDone(s3, book), 1);
  assert.equal(E.levelSummary(s3, book.id, level).star, false);
  assert.equal(E.zoneInfo({ zones: ['甲', '乙'], byZone: true }, 1).byZone, true);
  console.log('13 ok  全部答對卻沒記成過關：補算，不重複');
}
console.log('規則測試全部通過');
