/* 「我們班」（js/our-class.js）的測試。用法：node tools/class-test.mjs
   全部通過最後會印「我們班測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ctx = { Date };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../js/our-class.js', import.meta.url), 'utf8'), ctx);
const C = ctx.OurClass, plain = (x) => JSON.parse(JSON.stringify(x));
const tw = (s) => Date.parse(s + '+08:00');
const NOW = tw('2026-12-19T16:00:00'), DAY = C.dayOf(NOW);      // 星期六
const B = ['mn5', 'ck5'];

// 1. 一週從星期一開始（台灣時間）
assert.equal(C.monday(DAY), C.dayOf(tw('2026-12-14T00:00:00')));
assert.equal(C.monday(C.dayOf(tw('2026-12-13T23:59:00'))), C.dayOf(tw('2026-12-07T08:00:00')));
assert.equal(C.monday(C.dayOf(tw('2026-12-14T00:00:00'))), C.dayOf(tw('2026-12-14T00:00:00')));

// 2. 整理自己的好消息：只有上週一到今天；沒過關、太舊的不算；內容不會有答錯的題目
const state = { v: 1, books: {
  mn5: { exp: 70, badges: { 0: tw('2026-12-19T09:00:00'), 1: tw('2026-11-01T09:00:00') }, levels: {
    a: { done: true, doneAt: tw('2026-12-19T09:00:00'), star: true, starAt: tw('2026-12-19T09:00:00'), q: [{ first: false, ok: true, hints: 3, fix: { n: 0, at: 1 } }] },
    b: { done: true, doneAt: tw('2026-12-08T09:00:00'), q: [] },
    c: { done: false, doneAt: 0, q: [{ first: false, ok: false, hints: 0 }] },
    d: { done: true, doneAt: tw('2026-12-06T23:00:00'), star: true, starAt: tw('2026-12-14T00:10:00'), q: [] } } },
}, daily: { runs: { ['5a:' + DAY]: { at: NOW }, ['5a:' + (DAY - 30)]: { at: 1 } } } };
const p = plain(C.pack(state, NOW));
assert.deepEqual(p, { v: 1, days: {
  [DAY]: { d: 1, b: { mn5: [1, 1, 1] } },
  [DAY - 11]: { d: 0, b: { mn5: [1, 0, 0] } },
  [DAY - 5]: { d: 0, b: { mn5: [0, 1, 0] } } },
  w: { [DAY - 5]: 4, [DAY - 12]: 1, [DAY - 19]: 1, [DAY - 33]: 1 } });      // 這學期每一週幾點，舊的週次也在
assert.ok(!/first|hints|fix|exp|ok/.test(JSON.stringify(p)));
assert.equal(C.mine(state, NOW), 4);      // 今天 過關＋精熟＋修練場，星期一精熟；徽章不另外加
assert.deepEqual(plain(C.pack(null, NOW)), { v: 1, days: {} });

// 3. 別人寫的內容不能全信
const rd = (o) => plain(C.read(typeof o === 'string' ? o : JSON.stringify(o), B, NOW));
for (const bad of ['', 'x', 'null', '[]', '{"v":2,"days":{}}', { v: 1 }, { v: 1, days: { [DAY]: null } }, { v: 1, days: { [DAY + 1]: { d: 1 }, [DAY - 40]: { d: 1 }, abc: { d: 1 } } },
  { v: 1, days: { [DAY]: { d: '<b>', b: { mn5: 'x', '<img>': [1, 1, 1], constructor: [1, 1, 1], ck5: [-1, 0.5, '9'] } } } }]) assert.deepEqual(rd(bad), {});
assert.deepEqual(rd({ v: 1, days: { [DAY]: { d: 99, b: { mn5: [1e9, 2, 0] } } } }), { [DAY]: { d: 3, b: { mn5: [30, 2, 0] } } });
// 玩得最兇的兩週也放得進規則的 4000 字
const full = { v: 1, days: {} };
for (let d = DAY - 13; d <= DAY; d++) full.days[d] = { d: 3, b: Object.fromEntries(Array.from({ length: 15 }, (_, i) => ['mn' + i, [9, 9, 3]])) };
full.w = Object.fromEntries(Array.from({ length: 27 }, (_, i) => [DAY - 5 - i * 7, 200]));
assert.ok(JSON.stringify(full).length < 4000, String(JSON.stringify(full).length));

// 4. 一個班：名單以外的人不算、同帳號兩份取多的、沒玩的人不列、門檻進位到 5 的倍數
const m = ['甲', '乙', '丙'].map((name) => ({ name, email: name }));
const doc = (email, days) => ({ email, json: JSON.stringify({ v: 1, days }) });
const v = plain(C.board(m, [
  doc('甲', { [DAY]: { d: 1, b: { mn5: [2, 1, 0] } }, [DAY - 7]: { d: 0, b: { ck5: [1, 0, 0] } } }),
  doc('乙', { [DAY]: { d: 0, b: { mn5: [1, 0, 0] } } }), doc('乙', { [DAY - 1]: { d: 0, b: { mn5: [1, 1, 1] } } }),
  doc('轉走的人', { [DAY]: { d: 1, b: {} } }),
], '乙', B, NOW));
assert.equal(v.week, 6); assert.equal(v.last, 1); assert.equal(v.mine, 2);
assert.deepEqual(v.goals, [5, 10, 15]); assert.equal(v.got, 1); assert.equal(v.next, 10);
assert.deepEqual(v.helpers, [{ name: '甲', me: false }, { name: '乙', me: true }]);
assert.deepEqual(v.news.map((x) => [x.name, x.ago]), [['甲', 0], ['乙', 1], ['甲', 7]]);
assert.deepEqual(v.news[0], { name: '甲', me: false, day: DAY, ago: 0, d: 1, b: [['mn5', 2, 1, 0]] });
assert.deepEqual(plain(C.goals(28)), [30, 60, 115]);
const none = plain(C.board(m, [], '甲', B, NOW));
assert.deepEqual([none.week, none.got, none.next, none.news], [0, 0, 5, []]);
const all = plain(C.board(m, [doc('甲', { [DAY]: { d: 0, b: { mn5: [15, 0, 0] } } })], '甲', B, NOW));
assert.deepEqual([all.got, all.next], [3, 0]);

// 5. 學期和每週的地點：上學期 8/1、下學期 2/1 起；一學期每週不同；代號都是畫得出來的地形
const D = (s) => C.dayOf(tw(s + 'T12:00:00'));
assert.equal(C.termStart(D('2026-12-14')), D('2026-08-03'));
assert.equal(C.termStart(D('2027-01-25')), D('2026-08-03'));
assert.equal(C.termStart(D('2027-02-01')), D('2027-02-01'));
assert.equal(C.termStart(D('2027-07-26')), D('2027-02-01'));
assert.equal(C.termStart(D('2027-08-02')), D('2027-08-02'));
for (const [a, b] of [['2026-08-03', '2027-02-01'], ['2027-02-01', '2027-08-02'], ['2027-08-02', '2028-02-07']]) {
  const seen = [];
  for (let k = D(a); k < D(b); k += 7) seen.push(C.placeOf(k));
  assert.ok(seen.length >= 26 && seen.every(Boolean) && new Set(seen).size === seen.length, a);
}
const tctx = {}; tctx.window = tctx; vm.createContext(tctx);
vm.runInContext(fs.readFileSync(new URL('../js/terrain.js', import.meta.url), 'utf8'), tctx);
for (const k of C.PLACES) assert.ok(tctx.Terrain.TERRAINS[k] && fs.existsSync(new URL(`../img/zone/${k}.webp`, import.meta.url)), k);

// 6. 旗子牆：只列升過旗的週次，全班合計；亂寫的不算；同帳號兩份取多的；這週的旗子算進合計
const MON = C.monday(DAY), wdoc = (email, w, days = {}) => ({ email, json: JSON.stringify({ v: 1, days, w }) });
const wall = plain(C.board(m, [
  wdoc('甲', { [MON - 14]: 4, [MON - 21]: 4, [MON - 28]: 9, [MON]: 99, [MON - 7]: 99, [MON + 7]: 99, [MON - 13]: 99, [MON - 700]: 99, x: 99 }, { [DAY]: { d: 0, b: { mn5: [5, 0, 0] } }, [MON - 1]: { d: 0, b: { mn5: [5, 5, 0] } } }),
  wdoc('乙', { [MON - 14]: 1, [MON - 28]: 1e9 }), wdoc('乙', {}), wdoc('丙', { [MON - 21]: -5, [MON - 35]: '9' }), wdoc('轉走的人', { [MON - 21]: 50 }),
], '甲', B, NOW));
assert.deepEqual(wall.wall.map((x) => [x.mon, x.got]), [[MON - 7, 2], [MON - 14, 1], [MON - 28, 3]]);
assert.equal(wall.got, 1); assert.equal(wall.flags, 7); assert.equal(wall.week, 5);
assert.equal(wall.place, C.placeOf(MON)); assert.equal(wall.wall[0].place, C.placeOf(MON - 7));
// 學期第一週：上週是上學期的，不上牆
const n2 = tw('2027-02-02T09:00:00');
assert.deepEqual(plain(C.board(m, [doc('甲', { [C.dayOf(n2) - 3]: { d: 0, b: { mn5: [15, 0, 0] } } })], '甲', B, n2)).wall, []);
assert.deepEqual([none.wall, none.flags], [[], 0]);
// 自己整理的好消息，過兩週以後放上看板，點數接得起來
assert.equal(plain(C.board(m, [{ email: '甲', json: JSON.stringify({ ...C.pack(state, NOW), w: { ...C.pack(state, NOW).w, [MON]: 5 } }) }], '甲', B, NOW + 14 * 86400000)).wall[0].mon, MON);
// 7. 換掉的舊書（books.js 的 retired）：以前過的關照算；還沒開放的書不算
const bctx = { window: {} }; vm.createContext(bctx);
vm.runInContext(fs.readFileSync(new URL('../js/books.js', import.meta.url), 'utf8'), bctx);
const W = bctx.window, ids = (list) => { const on = list.map((s) => s.id); return W.BOOKS.filter((b) => on.includes(b.shelf)).map((b) => b.id); };
const rec = [...ids(W.recordShelves())], pub = [...ids(W.openShelves())];
assert.ok(rec.includes('ns4') && !pub.includes('ns4') && pub.includes('ns4a') && !rec.includes('mk4b'));
assert.equal(plain(C.board(m, [doc('甲', { [DAY]: { d: 0, b: { ns4: [3, 1, 0], ns4a: [1, 0, 0], mk4b: [9, 0, 0] } } })], '甲', rec, NOW)).week, 5);
console.log('我們班測試全部通過');
