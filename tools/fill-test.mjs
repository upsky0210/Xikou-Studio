/* 自己填答案（js/fill.js）的測試：對答案、常見錯法、按鍵。
   用法：node tools/fill-test.mjs
   全部通過最後會印「填答案測試全部通過」。 */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const load = (search) => {
  const ctx = { location: { search } };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('js/fill.js'), ctx);
  return ctx.Fill;
};
const F = load('?fill=1'), OFF = load('');
const MN6 = new Function(read('data/mn6.js') + ';return MN6')();
const books = [MN6];
const Q = (level, i) => ({ stem: level.q[i][0], answer: level.q[i][1], options: [level.q[i][1], ...level.q[i][2]] });
const num = (s) => Number(String(s).match(/\d+(\.\d+)?/)[0]);

// 1. 每一題：找得到題目、正解只有一個數、單位和資料檔一樣、選擇題的三個干擾項都有話可說
let n = 0;
for (const [id, items] of Object.entries(F.FILLS)) {
  const level = books.flatMap((b) => b.levels).find((l) => l.id === id);
  assert.ok(level, id + ' 找不到這一關');
  for (const [k, spec] of Object.entries(items)) {
    const q = Q(level, +k), at = `${id} 第 ${+k + 1} 題`;
    assert.equal(q.answer, `${spec.pre} ${F.target(q)} ${spec.unit}`.trim().replace(/^約 /, '約 '), at + '：前後的字和資料檔的正解不合');
    assert.equal(F.judge(q, String(F.target(q)), []).kind, 'ok', at);
    for (const w of q.options.slice(1)) {
      assert.equal(F.judge(q, String(num(w)), []).kind, 'no', `${at}：${w} 應該算錯`);
      assert.ok(F.note(spec, q, String(num(w))), `${at}：${w} 沒有寫要說的話`);
    }
    for (const [m, say] of Object.entries(spec.miss)) {
      assert.notEqual(Number(m), F.target(q), at);
      assert.ok(!(say.match(/\d+(\.\d+)?/g) || []).map(Number).includes(F.target(q)), `${at}：「${say}」說出了正解`);
    }
    assert.equal(OFF.of(level, +k), null, '沒加 ?fill=1 時不可以變成填答案');
    n++;
  }
  assert.equal(F.of(level, 0), null);
}

// 2. 對答案：尾巴的 0、取概數、重複填、空白、題目裡的數、小數點
const L = MN6.levels.find((l) => l.id === 'mn6-07');
const judge = (i, t, tried) => F.judge(Q(L, i), t, tried).kind;
assert.equal(judge(1, '94.20'), 'ok');
assert.equal(judge(3, '20.'), 'ok');
assert.equal(judge(1, '94'), 'round');
assert.equal(judge(2, '25.1'), 'round');
assert.equal(judge(5, '50'), 'no', '50 是題目裡的圈數，不是概數');
assert.equal(judge(1, '188.4', ['188.4']), 'again');
assert.equal(judge(1, ''), 'empty');
assert.equal(judge(1, '.'), 'empty');
assert.match(F.note(F.FILLS['mn6-07'][1], Q(L, 1), '942'), /小數點/);
assert.equal(F.note(F.FILLS['mn6-07'][1], Q(L, 1), '77'), '');
assert.equal(F.note(F.FILLS['mn6-07'][1], Q(L, 1), '0'), '');

// 3. 按鍵：一個小數點、開頭的 0、最多 8 個字
const type = (keys) => keys.reduce((t, k) => F.press(t, k), '');
assert.equal(type(['9', '4', '.', '2', '.']), '94.2');
assert.equal(type(['.', '5']), '0.5');
assert.equal(type(['0', '7']), '7');
assert.equal(type([...'1234567890']), '12345678');
assert.equal(type(['1', '2', 'back']), '1');

// 4. 要先看提示時收起鍵盤；鎖 2 秒時鍵盤不能按；答對後只剩正解
const show = (o) => F.html({ spec: F.FILLS['mn6-07'][1], q: Q(L, 1), text: '', tried: [], ...o }, String);
assert.ok(show({}).includes('fillGo'));
assert.ok(!show({ hold: true, must: true }).includes('padkey'));
assert.equal(show({ hold: true }).match(/disabled/g).length, 13);
assert.ok(show({ solved: true }).includes('94.2') && !show({ solved: true }).includes('padkey'));

console.log(`填答案的題目 ${n} 題`);
console.log('填答案測試全部通過');
