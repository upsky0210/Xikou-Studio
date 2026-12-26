// 四下國語的關卡外殼（沒有題目）：寫進 data/cn4b.js，題目之後由 tools/assemble.mjs 填。已經有的關卡不動。
//   node drafts/cn4b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/cn4b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — cn4b（四下國語・南一版 第八冊）
// 題目：依南一四下國語教師專用課本各課的課文、字音字形、「加油小站」和「語文天地」重點自行編寫；短文皆為原創。Claude Code 出題（2026-12-25）。
// 規劃：docs/四下國語題庫規劃書-2026-12-25.md。共 16 關（12 課＋4 個單元統整）；讀寫練功房、神奇讀卡機、閱讀搶先報不出題。
// zones：主題地名 2026-12-25 老師同意，都用現有地形。第一課課名用「炸龍」：課本的客語字（火加旁）有些手機顯示不出來。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/cn4b/cn4b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const CN4B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'cn4b', subj: '國語', pub: '南一', sem: '四下', grade: 4, qTags: ['主旨與寓意', '短文閱讀'],
  note: '題目依南一四下國語各課的學習重點自行編寫；文意題所附短文皆為原創文字，非課文原文。',
  zones: [
    { name: '文化寶盒廟埕', unit: '文化寶盒', terrain: 'temple' },
    { name: '勇氣競技場', unit: '迎向挑戰', terrain: 'arena' },
    { name: '愛心花園', unit: '愛在哪裡', terrain: 'garden' },
    { name: '奇想鍛造坊', unit: '想像起飛', terrain: 'forge' },
  ],
  levels: [],
};
const plan = [
  [0, '炸龍慶元宵', '第一課', '曉霜回苗栗過元宵節。練多音字、多義詞，還有明信片適合寫什麼。'],
  [0, '看戲', '第二課', '布袋戲和歌仔戲的心得報告。練形近字、句型和心得報告的三個部分。'],
  [0, '舞吧！小飛魚', '第三課', '蘭嶼的孩子站上國外的舞臺。練形近字、「甚至」，看懂倒敘。'],
  [0, '單元一統整', '語文天地一', '同音詞、文章的開頭，還有順敘和倒敘。'],
  [1, '蝶之生', '第四課', '一首寫蝴蝶長大的詩。練形近字、副詞，找出詩的主旨。'],
  [1, '活出生命奇蹟', '第五課', '力克．胡哲的故事。練形近字、「與其……不如……」和生動的描寫。'],
  [1, '走過就知道', '第六課', '半夜回家拿鋤頭的經驗。練同音字、相反詞，從句子讀出情緒。'],
  [1, '單元二統整', '語文天地二', '修改病句、讀傳記、鼓勵人，還有找出文章主旨。'],
  [2, '不一樣的母親花', '第七課', '各國送給母親的花。練形近字、照樣寫，用結構圖整理內容。'],
  [2, '屋頂上的小貓', '第八課', '從屋頂掉下來的小貓。練多音字、對話句改敘述句。'],
  [2, '用一公斤愛嘉明湖', '第九課', '背著一公斤土石上山。練形近字、時間詞，看顏色代表什麼。'],
  [2, '單元三統整', '語文天地三', '聽懂對話、文章的結尾，還有怎麼讀報紙。'],
  [3, '想像與發明', '第十課', '想像怎麼變成發明。練形近字、連接詞，找出主題句。'],
  [3, '小事物，大驚奇', '第十一課', '用小東西拍出大世界。練形近字、程度語詞和介紹作品。'],
  [3, '九蛙傳奇', '第十二課', '日月潭九蛙疊像的故事。練形近字、句型，用故事結構說大意。'],
  [3, '單元四統整', '語文天地四', '三種想像的方法、文房四寶，還有用網路查資料。'],
].map(([z, name, lesson, intro], i) => ({ id: 'cn4b-' + String(i + 1).padStart(2, '0'), z, name, lesson, draft: true, intro, q: [] }));
// 三關單元統整的第 6 題不是考主旨，用自己的標籤
const QTAGS = { 'cn4b-04': ['寫作順序', '短文閱讀'], 'cn4b-12': ['讀報紙', '短文閱讀'], 'cn4b-16': ['查資料', '短文閱讀'] };
for (const x of plan) if (QTAGS[x.id]) x.qTags = QTAGS[x.id];
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.push(x);
book.levels.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(file, HEAD + 'const CN4B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log('關卡：' + book.levels.map((l) => l.id.slice(5)).join(' '));
