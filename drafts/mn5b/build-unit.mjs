// 五下數學題目產生器的共用函式：build-U1.mjs～build-U10.mjs、build-castle.mjs 都用這支。
// q(題號, 題型, 題幹, 附件, 正解, [[干擾項, 迷思]×3], [提示×3], 詳解, 驗算提示, verify)
//   verify：calc(算式, 期望值, [[算式, 期望值]…]) 由程式重算；judge(依據, [[算式, 期望值]…]) 是概念題，依據寫課本頁碼。
// 圖用 fig(代號, 說明)：data/fig/mn5b-<代號>.svg，由 tools/make-figures-mn5b.mjs 產生。
import { writeFileSync } from 'node:fs';

export const fig = (name, alt) => ({ fig: `data/fig/mn5b-${name}.svg`, alt });
export const table = (headers, rows, cap) => (cap ? { t: [headers, ...rows], cap } : { t: [headers, ...rows] });
export const calc = (expr, expected, checks = []) => ({ kind: 'expr', expr, expected: String(expected), checks: checks.map(([a, b, n]) => (n === undefined ? [a, String(b)] : [a, String(b), n])) });
export const judge = (basis, checks = []) => ({ kind: 'judge', basis, ...(checks.length ? { checks: checks.map(([a, b, n]) => (n === undefined ? [a, String(b)] : [a, String(b), n])) } : {}) });

export function buildUnit(name) {
  const out = [];
  function q(id, type, stem, attachment, answer, d, hints, explanation, tip, verify) {
    if (d.length !== 3 || hints.length !== 3) throw new Error(`${id}：干擾項或提示不是 3 個`);
    if (!explanation || !tip || !verify) throw new Error(`${id}：少了詳解、驗算提示或 verify`);
    if (d.some((x) => x[0] === answer) || new Set(d.map((x) => x[0])).size !== 3) throw new Error(`${id}：選項重複`);
    out.push({
      id, level: id.slice(0, 3), type, stem, attachment, answer,
      distractors: d.map(([text, misconception]) => ({ text, misconception })),
      hints, explanation: `${explanation}\n驗算提示：${tip}`, verify,
    });
  }
  function save() {
    const file = `mn5b-questions-${name}.json`;
    writeFileSync(new URL(file, import.meta.url), JSON.stringify(out, null, 1) + '\n');
    console.log(`寫出 ${out.length} 題：drafts/mn5b/${file}`);
  }
  return { q, save };
}
