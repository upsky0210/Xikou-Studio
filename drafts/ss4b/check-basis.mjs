// 對頁碼：每題 verify.basis 引用的課本文字，要真的出現在寫的那一頁。在 repo 根目錄跑 node drafts/ss4b/check-basis.mjs
// 要有 source/_text/翰林四下社會/（不上傳）；沒有就跳過。重做文字檔：python -I tools/pdf2text.py . 翰林四下社會
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const DIR = 'source/_text/翰林四下社會/';
if (!existsSync(DIR)) { console.log('沒有課本文字檔，跳過對頁碼'); process.exit(0); }
// [章, PDF 第幾頁, 課本第幾頁, 連續幾頁]
const MAP = [[1, 5, 12, 4], [1, 19, 16, 6], [2, 5, 24, 6], [2, 21, 30, 6], [3, 5, 38, 6], [3, 19, 44, 6], [4, 5, 52, 4], [4, 17, 56, 4], [4, 31, 60, 4], [5, 5, 66, 4], [5, 17, 70, 6], [5, 33, 76, 4], [6, 1, 80, 2], [6, 5, 82, 8], [6, 15, 90, 2]];
const norm = (s) => s.replace(/[^\p{Script=Han}A-Za-z]/gu, '').replace(/(.)\1+/gu, '$1');   // 課本標題的字會重疊，連續相同的字只留一個
const page = {};
for (const f of readdirSync(DIR)) {
  const ch = MAP.filter(([c]) => f.includes(`CH${c}`) || f.includes(`第${'一二三四五六'[c - 1]}單元`) || f.includes(`單元${c}`));
  if (!ch.length) continue;
  const parts = readFileSync(DIR + f, 'utf8').split(/^=== 第 \d+ 頁 ===$/m).slice(1);
  for (const [, pdf, book, n] of ch) for (let i = 0; i < n; i++) page[book + i] = (page[book + i] || '') + norm(parts[pdf - 1 + i] || '');
}
let n = 0; const bad = [];
for (const f of readdirSync('drafts/ss4b').filter((x) => /^ss4b-questions-.*\.json$/.test(x))) for (const q of JSON.parse(readFileSync(`drafts/ss4b/${f}`, 'utf8'))) {
  const [, p, text] = q.verify.basis.match(/^課本 p\.([\d～、]+)：([\s\S]*)$/);
  const pages = p.split('、').flatMap((r) => { const [a, b = a] = r.split('～').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
  for (const s of text.split('；')) { n++; if (!pages.some((x) => (page[x] || '').includes(norm(s)))) bad.push(`${q.id} p.${p}「${s}」→ 其他頁：${Object.keys(page).filter((x) => page[x].includes(norm(s))).join(',') || '都找不到'}`); }
}
console.log(`對了 ${n} 段課本文字，課本頁 ${Object.keys(page).length} 頁`); console.log(bad.length ? '對不上：\n- ' + bad.join('\n- ') : '頁碼都對');
process.exit(bad.length ? 1 : 0);
