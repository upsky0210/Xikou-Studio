/* 花窗工坊（js/shapes.js）的測試：每一個花窗、每一組數字、每一種「加上／挖掉」的選法都試一遍。
   用法：node tools/shapes-test.mjs      全部通過最後會印「花窗測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ctx = { location: { search: '?fill=1' } };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['fill', 'shapes']) vm.runInContext(fs.readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'), ctx);
const { Shapes: S, Fill: F } = ctx;

// 面積另外用數格子的方法量（不靠程式裡的公式），誤差要很小
function measure(fig, picks) {
  const [x, y, w, h] = fig.box, N = 500;
  let n = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) n += S.layers(picks, x + w * (i + 0.5) / N, y + h * (j + 0.5) / N);
  return n * w * h / N / N;
}
// 照課本的做法另外算的面積
const HAND = {
  corner: (s) => s * s - s * s * 3.14 / 4, ring: (R, r) => (R * R - r * r) * 3.14 / 4, slice: (r) => r * r * 3.14 / 4 - r * r / 2,
  waist: (w, h) => w * h - h * h / 4 * 3.14, track: (w, h) => w * h + h * h / 4 * 3.14, tent: (r) => r * r * 3.14 / 2 - r * r,
  twin: (s, r) => s * s - r * r * 3.14 / 2, leaf: (s) => s * s - 2 * (s * s - s * s * 3.14 / 4), move: (w, h) => w * h,
};
assert.equal(Object.keys(HAND).sort().join(), [...S.ROUNDS].flat().sort().join());
let worst = 0;
for (const [id, F0] of Object.entries(S.FIGS)) for (const [k, nums] of F0.nums.entries()) {
  const fig = S.build(id, nums), at = `${id} ${nums}`, want = S.area(fig.goal);
  assert.ok(Math.abs(want - HAND[id](...nums)) < 1e-6, at + ' 面積和課本做法不同');
  assert.ok(Math.abs(measure(fig, fig.goal) - want) / want < 0.02, at + ' 圖和面積對不起來');
  assert.ok(S.check(fig, fig.goal).ok, at);
  assert.equal(new Set(fig.cards.map((p) => p.path)).size, fig.cards.length, at + ' 有兩塊一樣');
  for (const [m, say] of Object.entries(S.misses(fig.goal))) { assert.notEqual(Number(m), want, at); assert.ok(!say.includes(String(want)), at + ' 說出正解'); }
  if (k) continue;                                        // 選法和數字無關，每種花窗試一組就好
  const n = fig.cards.length, good = [];
  for (let c = 1; c < 3 ** n; c++) {
    const picks = fig.cards.map((p, i) => ({ p, s: [0, 1, -1][Math.floor(c / 3 ** i) % 3] })).filter((x) => x.s);
    const r = S.check(fig, picks);
    if (r.moved) assert.equal(id, 'move', at + ' 只有移補的花窗可以靠面積相等過關');
    if (!r.ok) { assert.ok(r.why); continue; }
    assert.ok(Math.abs(S.area(picks) - want) < 1e-6, at + ' 算對了，面積卻不同');
    good.push(picks.map((x) => (x.s > 0 ? '＋' : '－') + x.p.name + x.p.size).join(' ') + (r.moved ? '（移補）' : ''));
  }
  worst = Math.max(worst, good.length / (3 ** n - 1));
  console.log(`${id}：${3 ** n - 1} 種選法，對的 ${good.length} 種：${good.join('｜')}`);
  assert.ok(good.length >= 1 && good.length <= 3, at + ' 對的選法太多');
}
assert.ok(worst < 0.03, '亂選做對的機會要低於 3%');

// 常見錯法：說得出來；對答案用 js/fill.js
const c = S.build('corner', [8]), m = S.misses(c.goal);
assert.match(m[64], /挖掉/); assert.match(m[114.24], /加起來/); assert.match(m[50.24], /其中一塊/);
assert.match(S.misses(S.build('slice', [20]).goal)[1056], /整個圓/);
assert.equal(F.judge({ stem: '', answer: '13.76' }, '13.76', []).kind, 'ok');
assert.equal(S.check(c, [{ p: c.plus[0], s: 1 }]).why, 'extra');
assert.equal(S.check(c, [{ p: c.minus[0], s: -1 }]).why, 'hole');
const leaf = S.build('leaf', [8]);
assert.equal(S.check(leaf, leaf.goal.slice(0, 2)).why, 'twice');
for (let i = 0; i < 200; i++) { const a = S.deal([]), b = S.deal(a.map((x) => x.id)); a.forEach((x, k) => assert.notEqual(x.id, b[k].id)); }
console.log(`亂選做對的機會最高 ${(worst * 100).toFixed(1)}%`);
console.log('花窗測試全部通過');
