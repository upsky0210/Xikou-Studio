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
  [DAY - 5]: { d: 0, b: { mn5: [0, 1, 0] } } } });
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
console.log('我們班測試全部通過');
