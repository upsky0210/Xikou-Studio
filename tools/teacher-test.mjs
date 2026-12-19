/* 老師頁統計（js/class-stats.js）的測試。用法：node tools/teacher-test.mjs
   全部通過最後會印「老師頁測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const NOW = 1_800_000_000_000, DAY = 86400000;
const ctx = { Date: { now: () => NOW } };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['engine.js', 'class-stats.js']) vm.runInContext(fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8'), ctx);
const C = ctx.ClassStats;
const plain = (x) => JSON.parse(JSON.stringify(x));

const mk = (id, z) => ({ id, z, name: id, q: Array.from({ length: 7 }, (_, i) => [`${id}-${i}`, '對', ['a', 'b', 'c'], ['1', '2', '3'], '詳解']) });
const book = { id: 'tt', zones: ['一', '二', '三'], levels: [mk('L1', 0), mk('L2', 0), mk('L3', 1), { id: 'L4', z: 2, name: '還沒出題', q: [] }] };
// firsts＝第一次就答對幾題（其他的重試後答對）
const done = (firsts, at, extra = {}) => ({ done: true, doneAt: at, q: Array.from({ length: 7 }, (_, i) => ({ first: i < firsts, ok: true, hints: 0 })), ...extra });
const half = { done: false, doneAt: 0, q: [{ first: true, ok: true, hints: 0 }, { first: false, ok: false, hints: 0 }] };
const kid = (name, levels) => ({ name, email: name, s: levels && { v: 1, books: { tt: { exp: 0, badges: {}, levels } } }, at: NOW });
const D = NOW - 5 * DAY;
const A = kid('甲', { L1: done(7, D - DAY), L2: done(3, D - DAY), L3: done(6, D + DAY) });
const B = kid('乙', { L1: done(3, D - DAY, { star: true, starAt: D + DAY }), L2: half });
const N = kid('丙', null);

// 1. 一關：過關、精熟（舊進度沒有 star 也算，時間用過關時間）、做到一半
assert.deepEqual(plain(C.cell(A.s, 'tt', book.levels[0])), { done: true, star: true, ok: 7, first: 7, total: 7, doneAt: D - DAY, starAt: D - DAY });
assert.equal(C.cell(A.s, 'tt', book.levels[1]).star, false);
assert.equal(C.cell(B.s, 'tt', book.levels[0]).starAt, D + DAY);
assert.deepEqual(plain(C.cell(B.s, 'tt', book.levels[1])), { done: false, star: false, ok: 1, first: 1, total: 7, doneAt: 0, starAt: 0 });
assert.equal(C.cell(null, 'tt', book.levels[0]).done, false);

// 2. 一本書：沒有題目的關不算；錯題只算答對過、還沒學會的
assert.deepEqual(plain(C.bookSum(A.s, book)), { levels: 3, done: 3, star: 2, wrong: 5, last: D + DAY });
assert.deepEqual(plain(C.bookSum(B.s, book)), { levels: 3, done: 1, star: 1, wrong: 4, last: D - DAY });
assert.deepEqual(plain(C.bookSum(null, book)), { levels: 3, done: 0, star: 0, wrong: 0, last: 0 });
assert.equal(C.bookSum({ v: 1, books: {} }, book).done, 0);

// 3. 檢查作業：區域、期限（剛好在期限內算完成、之後算遲交）、過關和精熟
const hw = (...a) => plain(C.homework([A, B, N], book, ...a)).map((r) => [r.got, r.late, r.need, r.ok]);
assert.deepEqual(hw([0], 0, 'done'), [[2, 0, 2, true], [1, 0, 2, false], [0, 0, 2, false]]);
assert.deepEqual(hw([0, 1], D, 'done'), [[2, 1, 3, false], [1, 0, 3, false], [0, 0, 3, false]]);
assert.deepEqual(hw([1], D + DAY, 'done')[0], [1, 0, 1, true]);
assert.deepEqual(hw([0], D, 'star'), [[1, 0, 2, false], [0, 1, 2, false], [0, 0, 2, false]]);
assert.deepEqual(hw([2], 0, 'done')[0], [0, 0, 0, false]);                    // 這一區沒有題目：不能算完成

// 4. 最多人答錯的題目：L1 第 4～7 題只有乙錯，L2 第 2 題只有乙錯、第 4～7 題只有甲錯
assert.deepEqual(plain(C.missed([A, B, N], book)), []);
const m = plain(C.missed([A, B, B, N], book, 2));
assert.deepEqual(m.map((x) => [x.no, x.i, x.wrong, x.n]), [[1, 3, 2, 3], [1, 4, 2, 3]]);

// 5. 主要教材、姓名、遮姓名、名單差異
const shelves = [{ id: '6a' }, { id: '5a' }], books = [{ id: 'x', shelf: '6a' }, { id: 'tt', shelf: '5a' }];
assert.equal(C.mainShelf([A, N], shelves, books), '5a');
assert.equal(C.mainShelf([N], shelves, books), '6a');
assert.equal(C.cleanName({ fullName: '王小明王小明' }), '王小明');
assert.equal(C.cleanName({ fullName: '王小明' }), '王小明');
assert.equal(C.cleanName({ fullName: '小明 小明', givenName: '小明', familyName: '小明' }), '小明');
assert.equal(C.cleanName(null), '');
assert.deepEqual(['王', '王明', '王小明', '歐陽小明'].map(C.maskName), ['王', '王○', '王○明', '歐○○明']);
const d = plain(C.diff([{ email: 'a' }, { email: 'b' }], [{ email: 'b' }, { email: 'c' }]));
assert.deepEqual([d.add, d.gone], [[{ email: 'c' }], [{ email: 'a' }]]);

console.log('老師頁測試全部通過');
