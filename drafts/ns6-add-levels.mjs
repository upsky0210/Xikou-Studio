// 把六上自然單元三補的 2 關外殼（沒有題目）加進 data/ns6.js，接在第 8 關「水岸地貌」（ns6-08）後面：node drafts/ns6-add-levels.mjs
// 題目在 drafts/ns6-questions-L13-L14.json，之後用 tools/assemble.mjs 填。已經有的關卡不動。
// 代號用 13、14（不重編舊關卡），學生以前的紀錄才不會對錯關。
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('../data/ns6.js', import.meta.url);
const src = readFileSync(file, 'utf8');
const start = src.indexOf('const NS6 = ') + 'const NS6 = '.length, end = src.lastIndexOf('};') + 1;
const book = JSON.parse(src.slice(start, end));
const lv = (n, name, lesson, intro) => ({ id: 'ns6-' + n, z: 2, name, lesson, draft: true, intro, q: [] });
const plan = [
  lv(13, '曲流與牛軛湖', '單元三 活動2（2-1 河流的地形／2-2 河川曲流）', '看圖找出河流上、中、下游的景觀，分辨曲流的凹岸和凸岸，再看看河流怎麼變出牛軛湖。'),
  lv(14, '海岸地形', '單元三 活動2（2-3 海岸地形）', '認識海浪侵蝕出來的海蝕地形、泥沙和石頭堆積成的海積地形，一起想想怎麼保護這些地景。'),
];
let at = book.levels.findIndex((l) => l.id === 'ns6-08') + 1;
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.splice(at++, 0, x); else at++;
writeFileSync(file, src.slice(0, start) + JSON.stringify(book, null, 1) + src.slice(end));
console.log('關卡順序：' + book.levels.map((l) => l.id.slice(4)).join(' '));
