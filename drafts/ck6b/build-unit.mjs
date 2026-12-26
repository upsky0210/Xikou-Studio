// 六下國語共用：q() 寫一題，writeUnit() 檢查並輸出一個單元的題目檔。短文題把 P 放在最後一個參數。
import { writeFileSync } from 'node:fs';
export const P = 'passage';
export const q = (type, stem, answer, wrong, hints, concept, basis, read, use) => ({ type, stem, answer, wrong, hints, concept, basis, read, use });
export function writeUnit(unit, lessons) {
  const out = [];
  for (const { level, passage, passage2: filled, items } of lessons) {
    const id = level.split(' ')[0], n = [...passage.replace(/\s/g, '')].length;
    if (items.length !== 7 || n < 230 || n > 310) throw new Error(`${id}：${items.length} 題、短文 ${n} 字（要 7 題、230～310 字）`);
    console.log(`${id} 短文 ${n} 字`);
    items.forEach((x, i) => out.push({
      id: `${id}-Q${i + 1}`, level, type: x.type, stem: x.stem, attachment: x.use ? { passage: filled && !x.stem.includes('（　）') ? passage.replace(/（　+）/, filled) : passage } : null,
      answer: x.answer, distractors: x.wrong.map(([text, misconception]) => ({ text, misconception })), hints: x.hints,
      explanation: `正確概念：${x.concept}\n破誤：${x.wrong.map(([t, m]) => `「${t.replace(/。$/, '').replace(/「/g, '『').replace(/」/g, '』')}」：${m}`).join('；')}。\n回頭讀：${x.read}。`,
      verify: { kind: 'judge', basis: x.basis },
    }));
  }
  writeFileSync(new URL(`ck6b-questions-${unit}.json`, import.meta.url), JSON.stringify(out, null, 2) + '\n');
}
