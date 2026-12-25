// 四下國語共用：q() 寫一題，writeUnit() 檢查並輸出一個單元的題目檔。短文題把 P 放在最後一個參數。
// basis 寫「課本 p.頁碼：課本裡的一段字；另一段字｜說明」，check-basis.mjs 會到那一頁找這些字；只考自編短文的題目寫「自編短文｜說明」。
import { writeFileSync } from 'node:fs';
export const P = 'passage';
export const q = (type, stem, answer, wrong, hints, concept, basis, read, use) => ({ type, stem, answer, wrong, hints, concept, basis, read, use });
export function writeUnit(unit, lessons) {
  const out = [];
  for (const { level, passage, items, min = 180 } of lessons) {
    const id = level.split(' ')[0], n = [...passage.replace(/\s/g, '')].length;
    if (items.length !== 7 || n < min || n > 235) throw new Error(`${id}：${items.length} 題、短文 ${n} 字（要 7 題、${min}～235 字）`);
    console.log(`${id} 短文 ${n} 字`);
    items.forEach((x, i) => {
      if (x.wrong.length !== 3 || x.hints.length !== 3) throw new Error(`${id}-Q${i + 1}：干擾項或提示不是 3 個`);
      out.push({
        id: `${id}-Q${i + 1}`, level, type: x.type, stem: x.stem, attachment: x.use ? { passage } : null,
        answer: x.answer, distractors: x.wrong.map(([text, misconception]) => ({ text, misconception })), hints: x.hints,
        explanation: `正確概念：${x.concept}\n破誤：${x.wrong.map(([t, m]) => `「${t.replace(/。$/, '')}」：${m}`).join('；')}。\n回頭讀：${x.read}。`,
        verify: { kind: 'judge', basis: x.basis },
      });
    });
  }
  writeFileSync(new URL(`cn4b-questions-${unit}.json`, import.meta.url), JSON.stringify(out, null, 2) + '\n');
}
