// 五下自然共用：level() 開一關，q() 寫一題，save() 輸出一個單元的題目檔。
// q(題型, 題幹, 附件, 正解, [[干擾項, trap, 錯在哪]×3], [提示×3], 正確概念, 課本頁碼, 段落, 依據：課本原文用「；」隔開，圖上看到的寫「圖：…」，習作寫「習作 N：…」)
import { writeFileSync } from 'node:fs';

export const table = (headers, rows, cap) => ({ t: [headers, ...rows], ...(cap ? { cap } : {}) });
export const list = (items, cap) => ({ list: items, ...(cap ? { cap } : {}) });
export const fig = (name, alt) => ({ fig: `data/fig/${name}.svg`, alt });

export function buildUnit(unit) {
  const out = [];
  let lv = '', n = 0;
  const level = (id) => { lv = id; n = 0; };
  function q(type, stem, attachment, answer, d, hints, concept, page, where, basis) {
    n += 1;
    const id = `${lv}-Q${n}`;
    if (d.length !== 3 || d.some((x) => x.length !== 3) || hints.length !== 3) throw new Error(`${id}：干擾項或提示不對`);
    if (hints.slice(0, 2).some((h) => h.includes(answer))) throw new Error(`${id}：前兩段提示寫出正解`);
    out.push({
      id, level: lv, type, stem, attachment, answer,
      distractors: d.map(([text, trap, misconception]) => ({ text, misconception, trap })),
      hints,
      explanation: `正確概念：${concept}\n破誤：${d.map(([t, , w]) => `「${t}」：${w}`).join('；')}。\n證據提示：回課本第 ${page} 頁，${where}。`,
      verify: { kind: 'judge', basis: `課本 p.${page}：${basis}` },
    });
  }
  function save() {
    for (const l of new Set(out.map((o) => o.level))) { const c = out.filter((o) => o.level === l).length; if (c !== 7) throw new Error(`${l} 有 ${c} 題`); }
    writeFileSync(new URL(`ns5b-questions-U${unit}.json`, import.meta.url), JSON.stringify(out, null, 1) + '\n');
    console.log(`寫出 ${out.length} 題：drafts/ns5b/ns5b-questions-U${unit}.json`);
  }
  return { level, q, save };
}
