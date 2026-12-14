// 選項露餡修正的抽驗清單（2026-12-15）：比對 git 上一版和現在的資料檔，列出每一題改前、改後的干擾項和詳解。
// 用法：node drafts/leak-fix/checklist.mjs [比對的版本，預設 HEAD] > docs/選項露餡修正抽驗清單-2026-12-15.md
import { execSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadBook } from '../../tools/lib.mjs';

const REV = process.argv[2] || 'HEAD';
const BOOKS = [['sk6', 'SK6', '六上社會'], ['ns6', 'NS6', '六上自然'], ['ss4', 'SS4', '四上社會']];
const dir = mkdtempSync(join(tmpdir(), 'leak-'));
const plain = (s) => String(s).replace(/\{\{(\d+)\/(\d+)\}\}/g, '$1/$2');
const out = [];
let total = 0;
for (const [id, g, title] of BOOKS) {
  const oldFile = join(dir, id + '.js');
  writeFileSync(oldFile, execSync(`git show ${REV}:data/${id}.js`, { encoding: 'utf8', maxBuffer: 1 << 26 }));
  const before = loadBook(oldFile, g), after = loadBook(`data/${id}.js`, g);
  const rows = [];
  after.levels.forEach((lv, li) => lv.q.forEach((q, qi) => {
    const o = before.levels[li].q[qi];
    if (JSON.stringify(o) === JSON.stringify(q)) return;
    rows.push(`### ${lv.name}（第 ${li + 1} 關）第 ${qi + 1} 題\n\n${plain(q[0])}\n\n- ✅ 正解：${plain(q[1])}\n`
      + q[2].map((d, i) => d === o[2][i] ? `- 干擾項（沒改）：${plain(d)}` : `- 干擾項：~~${plain(o[2][i])}~~ → **${plain(d)}**`).join('\n')
      + (o[3].join() !== q[3].join() ? '\n- 提示有改：' + q[3].map((h, i) => h === o[3][i] ? '' : `第 ${i + 1} 個「${h}」`).filter(Boolean).join('、') : '')
      + `\n\n> 詳解（改後）：${plain(q[4]).replace(/\n/g, ' ')}\n`);
  }));
  total += rows.length;
  out.push(`## ${title}（${rows.length} 題）\n\n${rows.join('\n')}`);
}
console.log(`# 選項露餡修正抽驗清單（2026-12-15）

老師 2026-12-15 決定先改六上社會、六上自然、四上社會。**只改干擾項**（和詳解裡說明錯誤選項的那一段、少數提示），題目和正解都沒有動。
原因和檢查方法見 \`docs/選項露餡檢查-2026-12-14.md\`。共改了 ${total} 題；刪除線是原本的干擾項，粗體是新的。

請老師看的重點：
1. 新的干擾項是不是學生真的會有的錯誤想法？有沒有哪一個其實也說得通（變成兩個答案都對）？
2. 有沒有超出課本、四年級或六年級看不懂的字？
3. 詳解裡說明錯在哪裡的那段，和新的干擾項對得上嗎？

有要改的，跟 Claude 說「第幾本、第幾關第幾題，改成…」。

${out.join('\n')}`);
