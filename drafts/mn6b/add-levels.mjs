// 六下數學的關卡外殼（沒有題目）：寫進 data/mn6b.js，題目由 tools/assemble.mjs 填。已經有的關卡不動。node drafts/mn6b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/mn6b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — mn6b（六下數學・南一 第十二冊）
// 題目：依南一六下數學課本各單元的學習重點自行編寫，數字和情境都是自編，沒有改作題。Claude Code 出題（2026-12-25）。
// 規劃：docs/六下數學題庫規劃書-2026-12-25.md。共 21 關（單元 19 關＋王城 2 關）。
// zones：主題地名 2026-12-25 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/mn6b/mn6b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const MN6B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'mn6b', subj: '數學', pub: '南一', sem: '六下', grade: 6,
  note: '題目依南一六下數學各單元的學習重點自行編寫，數字和情境都是自編。',
  zones: [
    { name: '四則工廠', unit: '四則混合運算', terrain: 'industry' },
    { name: '立柱宮殿', unit: '柱體的體積和表面積', terrain: 'palace' },
    { name: '溫泉綠洲', unit: '基準量和比較量', terrain: 'oasis' },
    { name: '地圖城樓', unit: '放大圖、縮圖和比例尺', terrain: 'citygate' },
    { name: '解題迷宮', unit: '怎樣解題', terrain: 'maze' },
    { name: '圓形圖氣象台', unit: '圓形圖', terrain: 'weather' },
    { name: '溪口王城', unit: '全冊總複習', terrain: 'castle', final: true },
  ],
  levels: [],
};
const plan = [
  [0, '分數四則', '單元一', '先乘除、後加減，有括號先算括號。只有加減或只有乘除時，從左往右算。'],
  [0, '小數和分數混合', '單元一', '小數和分數一起算時，先換成同一種。分數除不盡時，把小數換成分數。'],
  [0, '簡化計算', '單元一', '先看看哪些數合起來是整數，再決定怎麼算比較快。'],
  [1, '柱體的體積', '單元二', '柱體的體積＝底面積×柱高。先找出哪一個面是底面。'],
  [1, '複合形體的體積', '單元二', '可以切成幾個柱體再相加，也可以用大的減掉空的。'],
  [1, '柱體的表面積', '單元二', '表面積＝2 個底面積＋側面積。側面展開後是長方形，長是底面的周長，寬是柱高。'],
  [2, '基準量和比較量', '單元三', '被當作 1 的量是基準量。比較量÷基準量＝比值（倍）。'],
  [2, '兩量的和與差', '單元三', '把基準量當作 1，合起來是（1＋比值）倍，相差就用減的。'],
  [2, '從和或差求基準量', '單元三', '知道合起來或相差多少，先想它是基準量的幾倍，再用除法倒回去。'],
  [3, '放大圖和縮圖', '單元四', '每一條邊都放大或縮小相同的倍數，角的大小不變。'],
  [3, '認識比例尺', '單元四', '比例尺表示圖上 1 公分，實際長多少。換算以前先把單位變成一樣。'],
  [3, '比例尺的應用', '單元四', '從實際長度算圖上長度，也比一比不同比例尺的地圖。'],
  [4, '年齡問題', '單元五', '不管過了幾年，兩個人的年齡差都不變。'],
  [4, '雞兔問題', '單元五', '先假設全部都是同一種，再看看差多少，一個一個換。'],
  [4, '追趕問題', '單元五', '先算每分鐘可以追近多少，再算要追多久。'],
  [4, '流水問題', '單元五', '順流的船速＝靜水中的船速＋流速，逆流的船速＝靜水中的船速－流速。'],
  [5, '報讀圓形圖', '單元六', '整個圓代表全部，扇形愈大，占全部的比率就愈大。'],
  [5, '繪製圓形圖', '單元六', '畫圖以前，先把數量換成百分率或圓心角。'],
  [5, '統計圖的應用和可能性', '單元六', '選對統計圖，看懂資料，也想一想事情發生的可能性。'],
  [6, '王城總複習（一）', '單元一～四', '前半冊總複習：四則混合運算、柱體、基準量和比較量、比例尺。'],
  [6, '王城總複習（二）', '單元五～六', '後半冊總複習：年齡、雞兔、追趕、流水和圓形圖。'],
];
plan.forEach(([z, name, lesson, intro], i) => {
  const id = `mn6b-${String(i + 1).padStart(2, '0')}`;
  if (!book.levels.some((l) => l.id === id)) book.levels.push({ id, z, name, lesson, draft: true, intro, q: [] });
});
writeFileSync(file, HEAD + 'const MN6B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log(`data/mn6b.js：${book.levels.length} 關`);
