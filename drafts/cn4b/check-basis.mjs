// 對頁碼：每題 verify.basis 引用的課本文字，要真的出現在寫的那一頁。在 repo 根目錄跑 node drafts/cn4b/check-basis.mjs
// 要有 source/_text/南一四下國語/（不上傳）；沒有就跳過。重做文字檔：python -I tools/pdf2text-pypdf.py . 南一四下國語
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const DIR = 'source/_text/南一四下國語/';
if (!existsSync(DIR)) { console.log('沒有課本文字檔，跳過對頁碼'); process.exit(0); }
// 每個課本檔第一頁是課本第幾頁
const FIRST = { '01': 6, '02': 16, '03': 24, '04': 38, '05': 46, '06': 52, '07': 68, '08': 76, '09': 84, 10: 98, 11: 106, 12: 114, 語文天地1: 32, 語文天地2: 60, 語文天地3: 92, 語文天地4: 122 };
const norm = (s) => s.replace(/[^\p{Script=Han}A-Za-z]/gu, '').replace(/(.)\1+/gu, '$1');   // 課本有些字會重疊，連續相同的字只留一個
const page = {};
for (const [k, first] of Object.entries(FIRST)) {
  const f = readdirSync(DIR).find((x) => x.includes(`課本PDF_${k}.txt`));
  readFileSync(DIR + f, 'utf8').split(/^=== 第 \d+ 頁 ===$/m).slice(1).forEach((t, i) => { page[first + i] = norm(t); });
}
let n = 0, own = 0; const bad = [];
for (const f of readdirSync('drafts/cn4b').filter((x) => /^cn4b-questions-.*\.json$/.test(x))) for (const q of JSON.parse(readFileSync(`drafts/cn4b/${f}`, 'utf8'))) {
  const b = q.verify.basis;
  if (b.startsWith('自編短文｜')) { if (!q.attachment) bad.push(`${q.id} 寫自編短文，卻沒有短文`); own++; continue; }
  const m = b.match(/^課本 p\.([\d～、]+)：([^｜]*)(｜.*)?$/);
  if (!m) { bad.push(`${q.id} 格式不對：${b}`); continue; }
  const pages = m[1].split('、').flatMap((r) => { const [a, z = a] = r.split('～').map(Number); return Array.from({ length: z - a + 1 }, (_, i) => a + i); });
  for (const s of m[2].split('；')) { n++; if (!pages.some((x) => (page[x] || '').includes(norm(s)))) bad.push(`${q.id} p.${m[1]}「${s}」→ 其他頁：${Object.keys(page).filter((x) => page[x].includes(norm(s))).join(',') || '都找不到'}`); }
}
console.log(`對了 ${n} 段課本文字（課本 ${Object.keys(page).length} 頁），另外 ${own} 題只考自編短文`); console.log(bad.length ? '對不上：\n- ' + bad.join('\n- ') : '頁碼都對');
process.exit(bad.length ? 1 : 0);
