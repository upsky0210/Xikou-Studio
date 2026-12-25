// 對頁碼：每題 verify.basis 引用的課本文字，要真的出現在寫的那一頁。在 repo 根目錄跑 node drafts/ns4a/check-basis.mjs
// 要有 source/_text/南一四上自然/南一/（不上傳）；沒有就跳過。重做文字檔：python -I tools/pdf2text-pypdf.py . 南一四上自然/南一
// 寫法：課本 p.12–13：原文；原文；圖：看圖得到的（不對文字）；習作 5：習作原文
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const DIR = 'source/_text/南一四上自然/南一/', PRE = '115國小自然4上教師專用課本PDF_';
if (!existsSync(DIR)) { console.log('沒有課本文字檔，跳過對頁碼'); process.exit(0); }
const norm = (s) => s.replace(/[^\p{Script=Han}A-Za-z0-9]/gu, '').replace(/[0-9]+/g, '').replace(/誗/g, '');
const book = {}, work = {};
const load = (name, to, base) => readFileSync(`${DIR}${PRE}${name}.txt`, 'utf8').split(/^=== 第 \d+ 頁 ===$/m).slice(1).forEach((s, i) => { to[i + 1 + base] = norm(s); });
load('第1單元', book, 7); load('第2單元', book, 35); load('第3單元', book, 65); load('第4單元', book, 87); load('習作', work, -1);
let n = 0, figN = 0; const bad = [];
for (const f of readdirSync('drafts/ns4a').filter((x) => /^ns4a-questions-.*\.json$/.test(x))) for (const q of JSON.parse(readFileSync(`drafts/ns4a/${f}`, 'utf8'))) {
  const [, p, text] = q.verify.basis.match(/^課本 p\.([\d–、]+)：([\s\S]*)$/);
  const pages = p.split('、').flatMap((r) => { const [a, b = a] = r.split('–').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
  const spread = [...new Set(pages.flatMap((x) => (x % 2 ? [x - 1, x] : [x, x + 1])))];   // 左右兩頁的字在文字檔裡會混在一起
  for (const s of text.split('；')) {
    if (s.startsWith('圖：')) { figN++; continue; }
    const w = s.match(/^習作 (\d+)：(.*)$/), t = norm(w ? w[2] : s), from = w ? work : book, look = w ? [+w[1]] : spread; n++;
    if (!look.some((x) => (from[x] || '').includes(t))) bad.push(`${q.id} p.${p}「${s}」→ 其他頁：${Object.keys(from).filter((x) => from[x].includes(t)).join(',') || '都找不到'}`);
  }
}
console.log(`對了 ${n} 段課本文字（另有 ${figN} 處是看圖）`); console.log(bad.length ? '對不上：\n- ' + bad.join('\n- ') : '頁碼都對');
process.exit(bad.length ? 1 : 0);
