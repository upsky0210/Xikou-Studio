// 五下國語的關卡外殼（沒有題目）：寫進 data/ck5b.js，題目之後由 tools/assemble.mjs 填。已經有的關卡不動。
//   node drafts/ck5b/add-levels.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const file = new URL('../../data/ck5b.js', import.meta.url);
const HEAD = `// 國小全科練習平台 — ck5b（五下國語・康軒版 第十冊）
// 題目：依康軒五下國語教師手冊各課的課文、字音字形、「語文讀寫」和學習地圖重點自行編寫；短文皆為原創。Claude Code 出題（2026-12-24）。
// 規劃：docs/五下國語題庫規劃書-2026-12-24.md。共 16 關（12 課＋4 個單元統整）；閱讀階梯、我會自己讀不出題。
// zones：主題地名 2026-12-24 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/ck5b/ck5b-questions-*.json 組裝，不要手改。
`;
const book = existsSync(file) ? (() => { const s = readFileSync(file, 'utf8'), k = 'const CK5B = '; return JSON.parse(s.slice(s.indexOf(k) + k.length, s.lastIndexOf('};') + 1)); })() : {
  id: 'ck5b', subj: '國語', pub: '康軒', sem: '五下', grade: 5, qTags: ['主旨與寓意', '短文閱讀'],
  note: '題目依康軒五下國語各課的學習重點自行編寫；文意題所附短文皆為原創文字，非課文原文。',
  zones: [
    { name: '機智城樓', unit: '換一個角度', terrain: 'citygate' },
    { name: '百工街角', unit: '職業任意門', terrain: 'street' },
    { name: '山海湖島', unit: '山與海的呼喚', terrain: 'isle' },
    { name: '神話宮殿', unit: '來自遠古的神話', terrain: 'palace' },
  ],
  levels: [],
};
const plan = [
  [0, '你會怎麼回答？', '第一課', '三位名人遇到尷尬的場面，怎麼用一句話化解。練多音字、詞義，分清楚故事和自己的想法。'],
  [0, '智救養馬人', '第二課', '晏子怎麼救下養馬人。練形近字，從表情和動作讀出人物的心情。'],
  [0, '真正的「聰明」', '第三課', '總是輸的小車，為什麼叫「聰明」？練多音字，從例子歸納論點。'],
  [0, '單元一統整', '學習地圖一', '擬人，還有用簡短的文字縮寫一篇文章。'],
  [1, '小記者，出動！', '第四課', '採訪急診醫師和古生物修復師。練形近字、擬定採訪問題。'],
  [1, '奇幻光芒的祕密', '第五課', '陳郁如怎麼走上寫作的路。練形近字、詞義和自問自答的作用。'],
  [1, '人「聲」就是戲', '第六課', '配音員的一天。練形近字，用音量、語速和語調表達感覺。'],
  [1, '單元二統整', '學習地圖二', '修改和潤飾文章，還有朗讀符號。'],
  [2, '題西林壁', '第七課', '蘇軾遊廬山。練多音字、注釋和讀詩的四個步驟。'],
  [2, '海洋的殺手', '第八課', '塑膠垃圾漂到無人島。練形近字、遞進句和探究事理的方法。'],
  [2, '你想做人魚嗎？', '第九課', '余光中寫給大海的詩。練多音字、詞義和問句的效果。'],
  [2, '單元三統整', '學習地圖三', '事理說明文和事物說明文，還有引用。'],
  [3, '玉米人的奇蹟', '第十課', '馬雅神話改編的廣播劇。練形近字、詞義和廣播劇的三個要素。'],
  [3, '幸福的火苗', '第十一課', '普羅米修斯為人類帶來火。練形近字、詞義，從行動看人物的特質。'],
  [3, '神農嘗百草', '第十二課', '炎帝怎麼認識草藥。練形近字、詞義，看作者怎麼塑造人物。'],
  [3, '單元四統整', '學習地圖四', '認識三類神話，還有寫想像故事的方法。'],
].map(([z, name, lesson, intro], i) => ({ id: 'ck5b-' + String(i + 1).padStart(2, '0'), z, name, lesson, draft: true, intro, q: [] }));
// 這兩關的第 6 題不是考主旨，用自己的標籤
const QTAGS = { 'ck5b-08': ['朗讀符號', '短文閱讀'], 'ck5b-16': ['情節安排', '短文閱讀'] };
for (const x of plan) if (QTAGS[x.id]) x.qTags = QTAGS[x.id];
for (const x of plan) if (!book.levels.some((l) => l.id === x.id)) book.levels.push(x);
book.levels.sort((a, b) => a.id.localeCompare(b.id));
writeFileSync(file, HEAD + 'const CK5B = ' + JSON.stringify(book, null, 1) + ';\n');
console.log('關卡：' + book.levels.map((l) => l.id.slice(5)).join(' '));
