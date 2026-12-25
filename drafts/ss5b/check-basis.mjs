// 對頁碼：每題 verify.basis 引用的課本文字，要真的出現在寫的那一頁。在 repo 根目錄跑 node drafts/ss5b/check-basis.mjs
// 要有 source/_text/南一五下社會/（不上傳）；沒有就跳過。重做文字檔：python -I tools/pdf2text.py . 南一五下社會
// 寫法：課本 p.12–13：原文；原文；圖：看圖得到的（不對文字）；習作 7：習作原文
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const DIR = 'source/_text/南一五下社會/', PRE = '115國小社會5下教師專用課本PDF_';
if (!existsSync(DIR)) { console.log('沒有課本文字檔，跳過對頁碼'); process.exit(0); }
// 這本的文字檔會漏掉一些字（社、蘭、為…），兩邊都先拿掉再比；數字常跑位，也不比
const norm = (s) => s.replace(/[^\p{Script=Han}A-Za-z]/gu, '').replace(/[社蘭為該樣神禮縣視年重糖吳]/g, '').replace(/(.)\1+/gu, '$1');
// [單元, PDF 第幾頁, 課本第幾頁, 連續幾頁]
const MAP = [[1, 1, 10, 2], [1, 5, 12, 6], [1, 15, 18, 6], [1, 27, 24, 10], [2, 1, 34, 2], [2, 5, 36, 10], [2, 21, 46, 6], [3, 1, 52, 2], [3, 5, 54, 6], [3, 17, 60, 8], [4, 1, 68, 2], [4, 5, 70, 6], [4, 15, 76, 8], [4, 27, 84, 4], [5, 1, 88, 2], [5, 5, 90, 9]];
const read = (name) => readFileSync(`${DIR}${PRE}${name}.txt`, 'utf8').split(/^=== 第 \d+ 頁 ===$/m).slice(1).map(norm);
const book = {}, work = {}, parts = {};
for (const u of [1, 2, 3, 4, 5]) parts[u] = read(`第${u}單元`);
for (const [u, pdf, p, n] of MAP) for (let i = 0; i < n; i++) book[p + i] = parts[u][pdf - 1 + i] || '';
read('習作解答+圖片資料來源').slice(0, 18).forEach((s, i) => { work[i + 6] = s; });
let n = 0, figN = 0; const bad = [];
for (const f of readdirSync('drafts/ss5b').filter((x) => /^ss5b-questions-.*\.json$/.test(x))) for (const q of JSON.parse(readFileSync(`drafts/ss5b/${f}`, 'utf8'))) {
  const [, p, text] = q.verify.basis.match(/^課本 p\.([\d–、]+)：([\s\S]*)$/);
  const pages = p.split('、').flatMap((r) => { const [a, b = a] = r.split('–').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
  const spread = [...new Set(pages.flatMap((x) => (x % 2 ? [x - 1, x] : [x, x + 1])))];   // 左右兩頁的字在文字檔裡會混在一起
  for (const s of text.split('；')) {
    if (s.startsWith('圖：')) { figN++; continue; }
    const w = s.match(/^習作 (\d+)：(.*)$/), t = norm(w ? w[2] : s), from = w ? work : book, look = w ? [+w[1]] : spread; n++;
    if (t.length < 4 || !look.some((x) => (from[x] || '').includes(t))) bad.push(`${q.id} p.${p}「${s}」→ 其他頁：${Object.keys(from).filter((x) => from[x].includes(t)).join(',') || '都找不到'}`);
  }
}
console.log(`對了 ${n} 段課本文字（另有 ${figN} 處是看圖）`); console.log(bad.length ? '對不上：\n- ' + bad.join('\n- ') : '頁碼都對');
process.exit(bad.length ? 1 : 0);
