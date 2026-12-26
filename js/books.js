/* 書目清單（manifest）
   一本書＝科目×年級×版本，一個資料檔。學生點進哪本書，才去下載那本書的資料檔。
   新增一本書：把資料檔放進 data/，在下面加一行。
     id      書的代號，要和資料檔裡物件的 id 一樣（例如 mn6＝數學 m、南一 n、六年級）
     title   書架上顯示的名稱
     file    資料檔路徑（相對於 index.html）
     global  資料檔裡宣告的物件名稱（例如 const MN6 = {...}）
     color   書卡左邊的色條
     shelf   放在哪一款教材（SHELVES 的 id）
     n       有題目的關數（書卡上寫「已過關 3／12 關」）
     draft   true＝還有關卡掛著草稿標誌，書卡也標「草稿・待抽驗」；草稿全部取消時一起刪掉
             n、draft 和資料檔對不上時，自動試玩（tools/smoke-test.mjs）會說 */
/* 首頁的教材（一個年級一學期一款），照這裡的順序排；下學期做好再加 5b、4b。art 是封面用的小圖（img/zone/）
   hidden: true ＝先藏著：首頁、徽章冊、老師頁都不列，知道網址（#/s/6b）的人才進得去。要開放就刪掉 hidden: true。 */
window.SHELVES = [
  { id: '6a', title: '六上教材', color: '#2f55d4', art: 'castle' },
  { id: '6b', title: '六下教材', color: '#7c3aed', art: 'nightmarket', hidden: true },   // 2026-12-23 老師：先放著，2027-01-25 或 02-01 再開放
  { id: '5a', title: '五上教材', color: '#0f8a6c', art: 'fort' },
  { id: '5b', title: '五下教材', color: '#be185d', art: 'isle', hidden: true },   // 2026-12-24 老師：先藏著，哪一天開放再問
  { id: '4a', title: '四上教材', color: '#c2410c', art: 'clocktower' },
  { id: '4b', title: '四下教材', color: '#0d9488', art: 'mountain', hidden: true },   // 2026-12-24 老師：先藏著，哪一天開放再問
  { id: '4x', title: '收起來的舊書', color: '#64748b', art: 'volcano', hidden: true, retired: true },   // 2026-12-25 舊的四上自然（照康軒課本出的）換成南一版以後放這裡；學生以前拿到的 EXP、星光、徽章還會算
];
window.openShelves = () => window.SHELVES.filter((s) => !s.hidden);
/* retired: true ＝換掉的舊書：學生不會再看到，但以前過的關還要算（我們班的能量、老師頁查以前的進度）。還沒開放的書不算在裡面。 */
window.recordShelves = () => window.SHELVES.filter((s) => !s.hidden || s.retired);
window.BOOKS = [
  { id: 'mn6', shelf: '6a', title: '六上數學', pub: '南一版', file: 'data/mn6.js', global: 'MN6', color: '#1d4ed8', n: 19 },
  { id: 'ns6', shelf: '6a', title: '六上自然', pub: '南一版', file: 'data/ns6.js', global: 'NS6', color: '#16a34a', n: 14 },
  { id: 'ck6', shelf: '6a', title: '六上國語', pub: '康軒版', file: 'data/ck6.js', global: 'CK6', color: '#dc2626', n: 12 },
  { id: 'sk6', shelf: '6a', title: '六上社會', pub: '康軒版', file: 'data/sk6.js', global: 'SK6', color: '#d97706', n: 10 },
  { id: 'en6', shelf: '6a', title: '六上英語', pub: '康軒版', file: 'data/en6.js', global: 'EN6', color: '#7c3aed', n: 15 },
  { id: 'ck6b', shelf: '6b', title: '六下國語', pub: '康軒版', file: 'data/ck6b.js', global: 'CK6B', color: '#dc2626', n: 12, draft: true },
  { id: 'en6b', shelf: '6b', title: '六下英語', pub: '康軒版', file: 'data/en6b.js', global: 'EN6B', color: '#6d28d9', n: 15, draft: true },
  { id: 'sk6b', shelf: '6b', title: '六下社會', pub: '康軒版', file: 'data/sk6b.js', global: 'SK6B', color: '#b45309', n: 10, draft: true },
  { id: 'mn6b', shelf: '6b', title: '六下數學', pub: '南一版', file: 'data/mn6b.js', global: 'MN6B', color: '#1d4ed8', n: 21, draft: true },
  { id: 'ns6b', shelf: '6b', title: '六下自然', pub: '南一版', file: 'data/ns6b.js', global: 'NS6B', color: '#15803d', n: 15, draft: true },
  { id: 'mn5', shelf: '5a', title: '五上數學', pub: '南一版', file: 'data/mn5.js', global: 'MN5', color: '#0e7490', n: 25 },
  { id: 'ck5', shelf: '5a', title: '五上國語', pub: '康軒版', file: 'data/ck5.js', global: 'CK5', color: '#be185d', n: 12 },
  { id: 'ns5', shelf: '5a', title: '五上自然', pub: '南一版', file: 'data/ns5.js', global: 'NS5', color: '#15803d', n: 18 },
  { id: 'ss5', shelf: '5a', title: '五上社會', pub: '南一版', file: 'data/ss5.js', global: 'SS5', color: '#b45309', n: 10 },
  { id: 'en5', shelf: '5a', title: '五上英語', pub: '康軒版', file: 'data/en5.js', global: 'EN5', color: '#6d28d9', n: 14 },
  { id: 'ck5b', shelf: '5b', title: '五下國語', pub: '康軒版', file: 'data/ck5b.js', global: 'CK5B', color: '#be185d', n: 16, draft: true },
  { id: 'en5b', shelf: '5b', title: '五下英語', pub: '康軒版', file: 'data/en5b.js', global: 'EN5B', color: '#6d28d9', n: 15, draft: true },
  { id: 'mn5b', shelf: '5b', title: '五下數學', pub: '南一版', file: 'data/mn5b.js', global: 'MN5B', color: '#0e7490', n: 27, draft: true },
  { id: 'ns5b', shelf: '5b', title: '五下自然', pub: '南一版', file: 'data/ns5b.js', global: 'NS5B', color: '#15803d', n: 19, draft: true },
  { id: 'ss5b', shelf: '5b', title: '五下社會', pub: '南一版', file: 'data/ss5b.js', global: 'SS5B', color: '#b45309', n: 18, draft: true },
  { id: 'en4', shelf: '4a', title: '四上英語', pub: '康軒版', file: 'data/en4.js', global: 'EN4', color: '#4f46e5', n: 14 },
  { id: 'mk4', shelf: '4a', title: '四上數學', pub: '康軒版', file: 'data/mk4.js', global: 'MK4', color: '#0369a1', n: 23 },
  { id: 'ns4a', shelf: '4a', title: '四上自然', pub: '南一版', file: 'data/ns4a.js', global: 'NS4A', color: '#65a30d', n: 20, draft: true },
  { id: 'cn4', shelf: '4a', title: '四上國語', pub: '南一版', file: 'data/cn4.js', global: 'CN4', color: '#e11d48', n: 12 },
  { id: 'ss4', shelf: '4a', title: '四上社會', pub: '翰林版', file: 'data/ss4.js', global: 'SS4', color: '#c2410c', n: 13 },
  { id: 'mk4b', shelf: '4b', title: '四下數學', pub: '康軒版', file: 'data/mk4b.js', global: 'MK4B', color: '#0369a1', n: 25, draft: true },
  { id: 'en4b', shelf: '4b', title: '四下英語', pub: '康軒版', file: 'data/en4b.js', global: 'EN4B', color: '#4f46e5', n: 15, draft: true },
  { id: 'ss4b', shelf: '4b', title: '四下社會', pub: '翰林版', file: 'data/ss4b.js', global: 'SS4B', color: '#c2410c', n: 15, draft: true },
  { id: 'cn4b', shelf: '4b', title: '四下國語', pub: '南一版', file: 'data/cn4b.js', global: 'CN4B', color: '#e11d48', n: 16, draft: true },
  { id: 'ns4b', shelf: '4b', title: '四下自然', pub: '南一版', file: 'data/ns4b.js', global: 'NS4B', color: '#15803d', n: 20, draft: true },
  { id: 'ns4', shelf: '4x', title: '四上自然（舊版）', pub: '康軒版', file: 'data/ns4.js', global: 'NS4', color: '#4d7c0f', n: 20 },   // 2026-12-25 換成 ns4a；學生以前的紀錄還在，不要刪
];
