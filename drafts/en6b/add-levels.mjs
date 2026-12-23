// 六下英語的關卡外殼（沒有題目）：寫進 data/en6b.js，題目之後由 tools/assemble.mjs 填。已經有的關卡不動。
//   node drafts/en6b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/en6b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — en6b（六下英語・康軒 Wonder World 10）
// 題目：依康軒六下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-23）。
// 規劃：docs/六下英語題庫規劃書-2026-12-23.md。共 15 關；草寫、Reader's Theater、書末 Tenses（課本標 Optional）不出題。
// zones：主題地名 2026-12-23 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en6b/en6b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const EN6B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'en6b', subj: '英語', pub: '康軒', sem: '六下', grade: 6,
  note: '題目依康軒六下英語（Wonder World 10）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。',
  zones: [
    { name: '運動競技場', unit: 'Unit 1 Sports', terrain: 'arena' },
    { name: '週末野餐林', unit: 'Unit 2 Weekend Plans', terrain: 'forest' },
    { name: '環球美食街', unit: 'Unit 3 Food Fair', terrain: 'street' },
    { name: '五味夜市', unit: 'Unit 4 Potluck', terrain: 'nightmarket' },
    { name: '世界慶典廣場', unit: 'Culture & Festivals', terrain: 'fest' },
  ],
  levels: [],
};
const V = '字彙與聽力', S = '句型與文法', P = '發音與閱讀', R = '綜合複習';
const plan = [
  [0, V, 'Unit 1', '六種球類運動：baseball、badminton、volleyball、table tennis、soccer、tennis。'],
  [0, S, 'Unit 1', "What sports do you like to play? I like to play baseball. Do you like to play …? Yes, I do. / No, I don't. 分清楚 play 和 go。"],
  [0, P, 'Unit 1', '短母音 a、e、i、o、u；讀短文，想一想作者為什麼要寫（Author\'s Purpose）。'],
  [1, V, 'Unit 2', '六種週末活動：have a haircut、have a party、have a picnic、stay at home、study in the library、take a trip。'],
  [1, S, 'Unit 2', "What are you going to do tomorrow? I'm going to have a picnic. 看時間詞，分清楚過去、現在和未來。"],
  [1, P, 'Unit 2', '長母音 a、e、i、o、u；用疑問詞 Who、What、Where、When 找出短文的重點（Question Words）。'],
  [1, R, 'Review 1', 'Unit 1～2 一起複習：運動、週末計畫、喜歡做的事和打算要做的事，還有長短母音。'],
  [2, V, 'Unit 3', '各國的食物：sushi、bibimbap、tacos、sausages；國家：Japan、South Korea、Mexico、Germany。'],
  [2, S, 'Unit 3', "What is the most famous food in Japan? Would you like to try some sushi? 分清楚 is 和 are。"],
  [2, P, 'Unit 3', 'bl／br、cl／cr、gl／gr、pl／pr 的開頭音；讀食物謎語，找出細節（Find Details）。'],
  [3, V, 'Unit 4', '五種味道：bitter、salty、sour、spicy、sweet。'],
  [3, S, 'Unit 4', "How is the bibimbap? It's spicy. How are the chips? They're salty. Is the bibimbap salty?"],
  [3, P, 'Unit 4', '兩種 th、wh／ph、sh／ch 的音；用心智圖整理食物的口感和味道（Mind Map）。'],
  [3, R, 'Review 2', 'Unit 3～4 一起複習：各國食物、味道、問想不想吃和好不好吃，還有開頭的子音。'],
  [4, '世界節慶', 'Culture & Festivals', 'first 到 tenth 的序數；潑水節、滾起司大賽、番茄大戰、亡靈節。'],
].map(([z, name, lesson, intro], i) => ({ id: 'en6b-' + String(i + 1).padStart(2, '0'), z, name, lesson, draft: true, intro, q: [] }));
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.push(x);
book.levels.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(file, HEAD + 'const EN6B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log('關卡：' + book.levels.map((l) => l.id.slice(5)).join(' '));
