// 四下英語的關卡外殼（沒有題目）：寫進 data/en4b.js，題目之後由 tools/assemble.mjs 填。已經有的關卡不動。
//   node drafts/en4b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/en4b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — en4b（四下英語・康軒 Wonder World 6）
// 題目：依康軒四下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-25）。
// 規劃：docs/四下英語題庫規劃書-2026-12-24.md。共 15 關；Get Ready、More to Learn、讀者劇場、交通工具延伸（課本標選讀）不出題。
// zones：主題地名 2026-12-24 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en4b/en4b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const EN4B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'en4b', subj: '英語', pub: '康軒', sem: '四下', grade: 4,
  note: '題目依康軒四下英語（Wonder World 6）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。',
  zones: [
    { name: '驚喜街角', unit: 'Unit 1 A Surprise for Jello', terrain: 'street' },
    { name: '冒險湖島', unit: 'Unit 2 City Adventure', terrain: 'isle' },
    { name: '服裝展示館', unit: 'Unit 3 Clothes Shopping for a Wedding', terrain: 'gallery' },
    { name: '失物招領廣場', unit: 'Unit 4 School Trip', terrain: 'fest' },
    { name: '地球日綠谷', unit: 'Culture & Festivals', terrain: 'eco' },
  ],
  levels: [],
};
const V = '字彙與聽力', S = '句型與文法', P = '發音與閱讀', R = '綜合複習';
const plan = [
  [0, V, 'Unit 1', '八個地點：bakery、bookstore、bank、hospital、park、post office、restaurant、supermarket。'],
  [0, S, 'Unit 1', "Where are you going? I'm going to the park. 分清楚「在哪裡、在做什麼、要去哪裡」。"],
  [0, P, 'Unit 1', 'bl、pl、gl、cl 四組開頭的音；讀短文，找出細節（Find Details）。'],
  [1, V, 'Unit 2', '八種交通工具：bike、bus、car、MRT、plane、scooter、taxi、train。'],
  [1, S, 'Unit 2', 'How can we get to the park? We can get there by bike. can 後面用原形動詞。'],
  [1, P, 'Unit 2', 'br、pr、gr、cr 四組開頭的音；讀旅行計畫，找出細節（Find Details）。'],
  [1, R, 'Review 1', 'Unit 1～2 一起複習：地點、交通工具，還有事情的先後（Sequence）。'],
  [2, V, 'Unit 3', '八種衣物：dress、skirt、sweater、T-shirt、sneakers、socks、pants、shorts。'],
  [2, S, 'Unit 3', "How much is the dress? It's nine hundred dollars. 一件用 is，一雙、一條褲子用 are。"],
  [2, P, 'Unit 3', 'tr 和 dr 兩組開頭的音；用疑問詞找出短文的重點（Question Words）。'],
  [3, V, 'Unit 4', '七種隨身物品：jacket、smartphone、umbrella、watch、key、glasses、water bottle。'],
  [3, S, 'Unit 4', "Whose jacket is it? It's Kevin's jacket. 認識 's 的兩種意思。"],
  [3, P, 'Unit 4', 'sp、st、sk 三組開頭的音；用故事地圖整理故事（Story Map）。'],
  [3, R, 'Review 2', 'Unit 3～4 一起複習：衣物、隨身物品、問價錢、問東西是誰的。'],
  [4, '世界地球日', 'Culture & Festivals', 'reduce、reuse、recycle 三個好習慣，還有每天可以做到的愛地球小事。'],
].map(([z, name, lesson, intro], i) => ({ id: 'en4b-' + String(i + 1).padStart(2, '0'), z, name, lesson, draft: true, intro, q: [] }));
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.push(x);
book.levels.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(file, HEAD + 'const EN4B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log('關卡：' + book.levels.map((l) => l.id.slice(5)).join(' '));
