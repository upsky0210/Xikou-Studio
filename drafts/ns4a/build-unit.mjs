// 四上自然（南一重做版）共用：level() 開一關，q() 寫新題，keep() 沿用或改寫舊書 ns4 的題目，save() 輸出一個單元的題目檔。
// q(題型, 題幹, 附件, 正解, [[干擾項, trap, 錯在哪]×3], [提示×3], 正確概念, 課本頁碼, 段落, 依據：課本原文用「；」隔開，圖上看到的寫「圖：…」，習作寫「習作 N：…」)
// keep(舊題號, { 要改的欄位：type、stem、attachment、answer、d、hints、concept }, 課本頁碼, 段落, 依據)：沒寫的欄位照舊題。
import { writeFileSync, readFileSync } from 'node:fs';

export const table = (headers, rows, cap) => ({ t: [headers, ...rows], ...(cap ? { cap } : {}) });
export const list = (items, cap) => ({ list: items, ...(cap ? { cap } : {}) });
export const fig = (name, alt) => ({ fig: `data/fig/${name}.svg`, alt });
const OLD = {};
for (const u of [2, 3, 4]) for (const x of JSON.parse(readFileSync(new URL(`../ns4/ns4-questions-U${u}.json`, import.meta.url), 'utf8'))) OLD[x.id] = x;

export function buildUnit(unit) {
  const out = [], tally = { 新題: 0, 改寫舊題: 0, 沿用舊題: 0 };
  let lv = '', n = 0;
  const level = (id) => { lv = id; n = 0; };
  function add(from, type, stem, attachment, answer, d, hints, concept, page, where, basis, source) {
    n += 1;
    const id = `${lv}-Q${n}`;
    if (d.length !== 3 || d.some((x) => x.length !== 3) || hints.length !== 3) throw new Error(`${id}：干擾項或提示不對`);
    if (hints.slice(0, 2).some((h) => h.includes(answer))) throw new Error(`${id}：前兩段提示寫出正解`);
    tally[from.slice(0, from.indexOf(' ') > 0 ? from.indexOf(' ') : undefined)] += 1;
    out.push({
      id, level: lv, type: `${type}（${from}）`, stem, attachment, answer,
      distractors: d.map(([text, trap, misconception]) => ({ text, misconception, trap })),
      hints,
      explanation: `正確概念：${concept}\n破誤：${d.map(([t, , w]) => `「${t.replace(/「/g, '『').replace(/」/g, '』')}」：${w}`).join('；')}。\n證據提示：回課本第 ${page} 頁，${where}。`,
      verify: { kind: 'judge', basis: `課本 p.${page}：${basis}` },
      ...(source ? { source } : {}),
    });
  }
  const q = (type, stem, attachment, answer, d, hints, concept, page, where, basis) => add('新題', type, stem, attachment, answer, d, hints, concept, page, where, basis);
  function keep(oldId, o, page, where, basis) {
    const x = OLD[oldId];
    if (!x) throw new Error('找不到舊題 ' + oldId);
    if (!o.concept) throw new Error(`${oldId}：要重寫正確概念`);
    const changed = ['stem', 'attachment', 'answer', 'd'].some((k) => k in o);
    add(`${changed ? '改寫舊題' : '沿用舊題'} ${oldId}`, o.type || x.type, o.stem || x.stem, 'attachment' in o ? o.attachment : x.attachment, o.answer || x.answer,
      o.d || x.distractors.map((d) => [d.text, d.trap, d.misconception]), o.hints || x.hints, o.concept, page, where, basis, x.source);
  }
  function save() {
    for (const l of new Set(out.map((o) => o.level))) { const c = out.filter((o) => o.level === l).length; if (c !== 7) throw new Error(`${l} 有 ${c} 題`); }
    writeFileSync(new URL(`ns4a-questions-U${unit}.json`, import.meta.url), JSON.stringify(out, null, 1) + '\n');
    console.log(`寫出 ${out.length} 題：drafts/ns4a/ns4a-questions-U${unit}.json（${Object.entries(tally).map(([k, v]) => `${k} ${v}`).join('、')}）`);
  }
  return { level, q, keep, save };
}
