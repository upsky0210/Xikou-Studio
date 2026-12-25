// 六下數學題目產生器的共用函式：build-U1.mjs～build-U6.mjs、build-castle.mjs 都用這支。
// L(關卡編號) 開一關，之後的 q() 依序是 Q1～Q7：
// q(題型, 題幹, 附件, 正解, [[干擾項, 迷思]×3], [提示×3], 詳解, 驗算提示, verify)
//   verify：calc(算式, 期望值, [[算式, 期望值]…]) 由程式重算；judge(依據, [[算式, 期望值]…]) 是概念題，依據寫課本頁碼。
// 圖用 fig(代號, 說明)：data/fig/mn6b-<代號>.svg，由 tools/make-figures-mn6b.mjs 產生。
import { writeFileSync } from 'node:fs';
export const fig = (name, alt) => ({ fig: `data/fig/mn6b-${name}.svg`, alt });
export const table = (headers, rows, cap) => (cap ? { t: [headers, ...rows], cap } : { t: [headers, ...rows] });
export const list = (rows, cap) => (cap ? { list: rows, cap } : { list: rows });
const ck = (c) => c.map(([a, b]) => [a, String(b)]);
export const calc = (expr, expected, checks = []) => ({ kind: 'expr', expr, expected: String(expected), checks: ck(checks) });
export const judge = (basis, checks = []) => ({ kind: 'judge', basis, ...(checks.length ? { checks: ck(checks) } : {}) });
export function buildUnit(name) {
  const out = []; let lv = '', n = 0;
  const end = () => { if (lv && n !== 7) throw new Error(`L${lv} 有 ${n} 題，不是 7 題`); };
  function L(k) { end(); lv = String(k).padStart(2, '0'); n = 0; }
  function q(type, stem, attachment, answer, d, hints, explanation, tip, verify) {
    const id = `L${lv}-Q${++n}`;
    if (d.length !== 3 || hints.length !== 3) throw new Error(`${id}：干擾項或提示不是 3 個`);
    if (!explanation || !tip || !verify) throw new Error(`${id}：少了詳解、驗算提示或 verify`);
    if (d.some((x) => x[0] === answer || !x[1]) || new Set(d.map((x) => x[0])).size !== 3) throw new Error(`${id}：選項重複或沒寫迷思`);
    out.push({ id, level: `L${lv}`, type, stem, attachment, answer, distractors: d.map(([text, misconception]) => ({ text, misconception })), hints, explanation: `${explanation}\n驗算提示：${tip}`, verify });
  }
  function save() {
    end();
    const file = `mn6b-questions-${name}.json`;
    writeFileSync(new URL(file, import.meta.url), JSON.stringify(out, null, 1) + '\n');
    console.log(`寫出 ${out.length} 題：drafts/mn6b/${file}`);
  }
  return { L, q, save };
}
