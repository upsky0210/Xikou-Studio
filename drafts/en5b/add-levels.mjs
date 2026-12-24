// 五下英語的關卡外殼（沒有題目）：寫進 data/en5b.js，題目之後由 tools/assemble.mjs 填。已經有的關卡不動。
//   node drafts/en5b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/en5b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — en5b（五下英語・康軒 Wonder World 8）
// 題目：依康軒五下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-24）。
// 規劃：docs/五下英語題庫規劃書-2026-12-24.md。共 15 關；More to Learn、Reader's Theater、世界特殊職業（課本標 Optional）不出題。
// zones：主題地名 2026-12-24 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en5b/en5b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const EN5B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'en5b', subj: '英語', pub: '康軒', sem: '五下', grade: 5,
  note: '題目依康軒五下英語（Wonder World 8）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。',
  zones: [
    { name: '昨日鐘塔', unit: 'Unit 1 The Farewell', terrain: 'clocktower' },
    { name: '回憶美術館', unit: 'Unit 2 Friends Forever', terrain: 'gallery' },
    { name: '露營山林', unit: 'Unit 3 A New Friend', terrain: 'forest' },
    { name: '夢想競技場', unit: "Unit 4 Kevin's Dream Job", terrain: 'arena' },
    { name: '感恩廣場', unit: 'Culture & Festivals', terrain: 'fest' },
  ],
  levels: [],
};
const V = '字彙與聽力', S = '句型與文法', P = '發音與閱讀', R = '綜合複習';
const plan = [
  [0, V, 'Unit 1', '五種過去的時間：yesterday、last night、two days ago、two hours ago、an hour ago。'],
  [0, S, 'Unit 1', 'Where were you last night? I was at the supermarket. Where was he yesterday? 分清楚 is 和 was。'],
  [0, P, 'Unit 1', 'kn、wr、mb 裡不發音的字母；用疑問詞找出短文的重點（Question Words）。'],
  [1, V, 'Unit 2', '六個地點：library、museum、coffee shop、movie theater、night market、sports center。'],
  [1, S, 'Unit 2', "Were you at the library yesterday? Yes, I was. / No, I wasn't. 還有 last 加時間的說法。"],
  [1, P, 'Unit 2', 'f、ph、gh 都念 f 的音；看圖片說明和票根，找出細節（Find Details）。'],
  [1, R, 'Review 1', 'Unit 1～2 一起複習：過去的時間、地點、was 和 were，還有事情的先後（Sequence）。'],
  [2, V, 'Unit 3', '七種休閒活動：go camping、go hiking、go shopping、go swimming、listen to music、play basketball、watch TV。'],
  [2, S, 'Unit 3', 'What do you like to do in your free time? I like to go hiking. 分清楚 go to 和 go。'],
  [2, P, 'Unit 3', 'c 的兩種念法；從線索想出短文沒有直接說的事（Make Inferences）。'],
  [3, V, 'Unit 4', '七種職業：artist、basketball player、dentist、engineer、police officer、singer、writer。'],
  [3, S, 'Unit 4', 'What do you want to be? I want to be a writer. 還有 a 和 an、職業常見的字尾。'],
  [3, P, 'Unit 4', 'g 的兩種念法；讀短文，找出細節（Find Details）。'],
  [3, R, 'Review 2', 'Unit 3～4 一起複習：休閒活動、職業、like to 和 want to be，還有 c 和 g 的兩種念法。'],
  [4, '父親節', 'Culture & Festivals', '和爸爸一起做的事，還有皇帝企鵝、海馬、鴯鶓三種動物爸爸。'],
].map(([z, name, lesson, intro], i) => ({ id: 'en5b-' + String(i + 1).padStart(2, '0'), z, name, lesson, draft: true, intro, q: [] }));
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.push(x);
book.levels.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(file, HEAD + 'const EN5B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log('關卡：' + book.levels.map((l) => l.id.slice(5)).join(' '));
