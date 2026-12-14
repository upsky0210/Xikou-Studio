// 選項露餡檢查：不懂題目的內容，只靠「考試技巧」能猜對幾題？
// 用法：node tools/guess-test.mjs                 （書架上全部的書，印每本書的結果）
//       node tools/guess-test.mjs mn6 ck6         （只看這幾本）
//       node tools/guess-test.mjs --list          （再列出「好幾招都猜得到」的題目）
//       node tools/guess-test.mjs --blind <檔名>  （另外存一份只有選項、沒有正解的清單，給 AI 盲猜用，見文件）
// 五招（四選一，亂猜約 25%）：
//   最長：挑最長的選項（只算最長的選項有 6 個字以上的題目，和 check-data.mjs 一樣）
//   最像：挑和其他三個選項最像的那一個（干擾項常常是改正解的一兩個字）
//   沒有絕對詞：別的選項有「一定、全部、只有…」，只有一個沒有
//   跟題目重複：選項裡的字，和題目重複最多的那一個（這招有看題目，但不用懂）
//   以上皆是：有「以上皆是／都對」就挑它
// 另外算「干擾項有絕對詞」：干擾項裡有「一定、完全、再也…」而正解沒有的題目，學生用刪去法就能少掉選項。
// 一招猜對很正常；好幾招都指向正解、又沒有一招指錯，這題就算「不懂也猜得到」，要改干擾項。
import { writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { loadBook, plain } from './lib.mjs';

const args = process.argv.slice(2);
const LIST = args.includes('--list');
const bi = args.indexOf('--blind');
const BLIND = bi >= 0 ? args[bi + 1] : '';
const want = args.filter((a, i) => !a.startsWith('--') && !(bi >= 0 && i === bi + 1));

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync('js/books.js', 'utf8'), ctx);
const BOOKS = ctx.window.BOOKS.filter((b) => b.shelf && (!want.length || want.includes(b.id)));

const clean = (s) => plain(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const chars = (s) => [...clean(s).replace(/[\s，。、！？：；「」『』（）()\[\],.!?:;'"…－—\-]/g, '')];
const bigrams = (s) => { const c = chars(s), out = new Set(); for (let k = 0; k < c.length - 1; k++) out.add(c[k] + c[k + 1]); if (c.length === 1) out.add(c[0]); return out; };
const jac = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); };
const ABS = /一定|絕對|全部|所有的?|都是|都會|都不|只有|只要|永遠|從不|從此|再也|完全|唯一|任何|一律|根本|立刻|馬上|一點.{0,4}都|沒有關係|隨便|always|never|all |only /i;
const ALL_ABOVE = /以上皆是|以上都對|以上都是|都對|all of the above/i;
const COMMON = new Set([...'的是在和了有一個不也就都這那上下中為與及或之而於以']);

// 每一招：回傳猜哪個選項（0～3），沒把握就回傳 -1（不猜）
function uniqueMax(scores) {
  const mx = Math.max(...scores);
  return scores.filter((s) => s === mx).length === 1 && mx > 0 ? scores.indexOf(mx) : -1;
}
const MOVES = {
  最長: (o) => { const L = o.map((x) => chars(x).length); return Math.max(...L) >= 6 ? uniqueMax(L) : -1; },
  最像: (o) => { const g = o.map(bigrams); return uniqueMax(g.map((a, i) => g.reduce((s, b, j) => s + (i === j ? 0 : jac(a, b)), 0))); },
  沒有絕對詞: (o) => { const a = o.map((x) => ABS.test(clean(x))); return a.filter(Boolean).length >= 2 && a.filter((x) => !x).length === 1 ? a.indexOf(false) : -1; },
  跟題目重複: (o, stem) => { const s = new Set(chars(stem).filter((c) => !COMMON.has(c))); return uniqueMax(o.map((x) => new Set(chars(x)).size ? [...new Set(chars(x))].filter((c) => s.has(c)).length : 0)); },
  以上皆是: (o) => o.findIndex((x) => ALL_ABOVE.test(clean(x))),
};
const NAMES = Object.keys(MOVES);

const rows = [], flagged = [], blind = [];
let seed = 1;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (const entry of BOOKS) {
  const book = loadBook(entry.file, entry.global);
  const stat = Object.fromEntries(NAMES.map((n) => [n, { tried: 0, right: 0 }]));
  let total = 0, flaggedHere = 0, absWrong = 0;
  for (const lv of book.levels) {
    if (!Array.isArray(lv.q)) continue;
    lv.q.forEach((q, i) => {
      const [stem, ans, wrong] = q;
      if (!Array.isArray(wrong) || wrong.length !== 3) return;
      total++;
      if (!ABS.test(clean(ans)) && wrong.some((w) => ABS.test(clean(w)))) absWrong++;   // 刪去法：干擾項有絕對詞、正解沒有
      const opts = [ans, ...wrong];       // 第 0 個是正解（只在這支程式裡，猜的時候不看順序）
      const hits = [], misses = [];
      for (const n of NAMES) {
        const g = MOVES[n](opts, stem);
        if (g < 0) continue;
        stat[n].tried++;
        if (g === 0) { stat[n].right++; hits.push(n); } else misses.push(n);
      }
      if (hits.length >= 2 && !misses.length) {
        flaggedHere++;
        flagged.push({ book: entry.id, title: entry.title, level: lv.id, q: i + 1, stem: clean(stem), ans: clean(ans), wrong: wrong.map(clean), hits });
      }
      if (BLIND) {
        const order = [0, 1, 2, 3].sort(() => rand() - 0.5);
        blind.push({ id: `${entry.id}/${lv.id}/${i + 1}`, options: order.map((k) => clean(opts[k])), answer: order.indexOf(0) });
      }
    });
  }
  rows.push({ id: entry.id, title: entry.title, total, stat, flagged: flaggedHere, absWrong });
}

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
console.log('選項露餡檢查（四選一，亂猜約 25%；「猜」＝這一招有把握的題數）\n');
console.log(['書'.padEnd(8), ...NAMES.map((n) => n.padEnd(10)), '好幾招都猜得到  干擾項有絕對詞'].join(''));
for (const r of rows) {
  console.log([`${r.title}`.padEnd(6), ...NAMES.map((n) => { const s = r.stat[n]; return (s.tried ? `${pct(s.right, s.tried)}%/${s.tried}` : '－').padEnd(10); }), `${r.flagged}／${r.total}`.padEnd(14), `${pct(r.absWrong, r.total)}%`].join('  '));
}
const sum = Object.fromEntries(NAMES.map((n) => [n, rows.reduce((a, r) => ({ tried: a.tried + r.stat[n].tried, right: a.right + r.stat[n].right }), { tried: 0, right: 0 })]));
console.log(['合計'.padEnd(6), ...NAMES.map((n) => (sum[n].tried ? `${pct(sum[n].right, sum[n].tried)}%/${sum[n].tried}` : '－').padEnd(10)), `${flagged.length}／${rows.reduce((a, r) => a + r.total, 0)}`.padEnd(14), `${pct(rows.reduce((a, r) => a + r.absWrong, 0), rows.reduce((a, r) => a + r.total, 0))}%`].join('  '));
if (LIST) {
  console.log('\n好幾招都猜得到的題目：');
  for (const f of flagged) console.log(`  ${f.title} ${f.level} 第 ${f.q} 題（${f.hits.join('、')}）${f.stem.slice(0, 30)}｜正解：${f.ans}｜干擾：${f.wrong.join('／')}`);
}
if (BLIND) {
  // 給 AI 盲猜：只有選項，沒有題目、沒有正解；正解另外存在同名的 .key.json，猜完再對
  writeFileSync(BLIND, blind.map((b) => `${b.id}\t${b.options.map((o, k) => 'ABCD'[k] + '. ' + o).join('  ')}`).join('\n') + '\n');
  writeFileSync(BLIND.replace(/\.\w+$/, '') + '.key.json', JSON.stringify(Object.fromEntries(blind.map((b) => [b.id, 'ABCD'[b.answer]]))));
  console.log(`\n盲猜清單：${BLIND}（${blind.length} 題），正解另存 ${BLIND.replace(/\.\w+$/, '')}.key.json`);
}
