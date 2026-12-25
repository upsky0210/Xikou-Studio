// 五下英語 Review 1（en5b-07，課本 pp.43–46）：Unit 1～2 綜合。題目改這支再重跑：node drafts/en5b/build-R1.mjs
import { buildUnit, listen, SAY, passage } from './build-unit.mjs';
const { q, save } = buildUnit('R1');
q('L07-Q1', '字彙：依情境選時間', '今天是星期三，Helen 星期一在動物園。選出最合適的時間：「Helen was at the zoo ____.」', null, 'two days ago',
  [['yesterday', '時間算錯', '星期三的昨天是星期二'],
   ['two hours ago', '單位混淆', '她是兩「天」前在動物園，不是兩小時前'],
   ['an hour ago', '時間算錯', '一小時前還是星期三']],
  ['從星期三往回數，要數幾天才到星期一？', '數到的是「天」，不是「小時」。', '星期二是 yesterday，再往前一天呢？'],
  { concept: '從星期三往回數兩天是星期一，所以是 two days ago（兩天前）', ref: 'Unit 1 Vocabulary（課本 pp.18–19）' });
q('L07-Q2', '字彙：看說明選地點', '館裡展出恐龍的骨頭和很久以前的陶器，旁邊有牌子說明它們的歷史。參觀的人只能看，不能帶走。這是哪裡？', null, 'museum',
  [['library', '字義混淆', '圖書館主要是看書、借書的地方'],
   ['movie theater', '字義混淆', '電影院是看電影的地方'],
   ['supermarket', '字義混淆', '超市的東西可以買回家']],
  ['把線索找出來：展出什麼？可以帶走嗎？', '這裡展出古老、珍貴的東西。', '這個字的開頭和結尾都是 m。'],
  { concept: '展出古老、珍貴的物品給人參觀的地方是 museum（博物館）', ref: 'Unit 2 Vocabulary（課本 pp.32–33）' });
q('L07-Q3', '句型：was 和 were', '依序選出兩個空格的字：「Where ____ Penny two hours ago?」「She and her dad ____ at the park.」', null, 'was／were',
  [['were／was', '主詞搭配混淆', '兩個剛好放反了'],
   ['was／was', '主詞搭配混淆', 'She and her dad 是兩個人，要用 were'],
   ['were／were', '主詞搭配混淆', 'Penny 是一個人，要用 was']],
  ['先看兩句的主詞：各是幾個人？', 'Penny 是一個人；She and her dad 是兩個人。', '一個人（he、she）的過去式用哪一個？'],
  { concept: 'Penny 是一個人，用 was；She and her dad 是兩個人，用 were', ref: 'Unit 1 Grammar Tips（課本 p.22）、Review 1（課本 pp.43–46）' });
const raj = passage("Raj's Busy Saturday\nIt was a busy day! At seven at night, I was at the night market with Dev. In the morning, I was at the sports center. My team was great! At six in the evening, I was at the restaurant with my family. Oh, and at two in the afternoon, I was at the library.\n（evening 傍晚、晚上）");
q('L07-Q4', '閱讀技巧：排出先後', '依上面的短文，Raj 星期六去這些地方的先後順序是哪一個？', raj, '運動中心→圖書館→餐廳→夜市',
  [['夜市→運動中心→餐廳→圖書館', '順序混淆', '這是短文寫出來的順序，不是真正發生的先後'],
   ['運動中心→餐廳→圖書館→夜市', '順序混淆', '圖書館是下午兩點，餐廳是傍晚六點，先去的是圖書館'],
   ['圖書館→運動中心→餐廳→夜市', '順序混淆', '運動中心是早上，圖書館是下午兩點']],
  ['短文沒有照時間寫，先把每個地方的時間圈出來。', '從 in the morning 開始，再往下找比較晚的時間。', 'two in the afternoon 和 six in the evening，哪一個比較早？'],
  { concept: '早上在 sports center，下午兩點在 library，傍晚六點在 restaurant，晚上七點在 night market', ref: 'Reading Skills：Sequence（課本 p.10）、Review 1 Reading（課本 pp.43–46）', basis: '四個地方都寫了時間：早上、下午兩點、傍晚六點、晚上七點' });
q('L07-Q5', '發音：開頭的音相同', '哪一組的兩個字，開頭的音相同？可以按喇叭聽每一組。', SAY, 'phone, fish',
  [['knife, kite', '不發音的字母', 'knife 的 k 不發音，開頭念 n；kite 開頭念 k'],
   ['wrong, wet', '不發音的字母', 'wrong 的 w 不發音，開頭念 r；wet 開頭念 w'],
   ['photo, park', '拼字規則混淆', 'photo 的 ph 念 f 的音；park 開頭念 p']],
  ['不要只看拼字，要聽開頭的音。', 'kn 的 k 不發音，wr 的 w 也不發音。', 'ph 兩個字母在一起，念哪一個音？'],
  { concept: 'phone 的 ph 念 f 的音，和 fish 開頭一樣', ref: 'Unit 1 Phonics（課本 pp.26–27）、Unit 2 Phonics（課本 pp.40–41）' });
q('L07-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Alice was at the bookstore two days ago, but Bill was at home.', 0.9), 'Alice 兩天前在書店，Bill 在家。',
  [['Alice 兩小時前在書店，Bill 在家。', '時間聽錯', '聽到 two 就選了，後面是 days，不是 hours'],
   ['Alice 兩天前在家，Bill 在書店。', '人物混淆', '兩個人的地點弄反了'],
   ['Alice 兩小時前在家，Bill 在書店。', '細節聽錯', '時間和地點都弄錯了']],
  ['句子說了兩個人，分開聽。', '先聽 Alice 在哪裡，再聽時間。', '時間說的是「天」；but 後面才是 Bill。'],
  { concept: 'Alice 兩天前（two days ago）在書店，Bill 在家（at home）', ref: 'Review 1（課本 pp.43–46）' });
q('L07-Q7', '聽力：聽短對話', '請聽對話。Alice 昨天在哪裡？',
  listen("Bill: Were you at the park yesterday, Helen? Helen: No, I wasn't. I was at the movie theater. Bill: Was Alice with you? Helen: No, she wasn't. She was at the museum.", 0.9), '博物館',
  [['電影院', '對話資訊錯置', '在電影院的是 Helen，不是 Alice'],
   ['公園', '對話資訊錯置', '這是 Bill 問 Helen 的地方，Helen 回答 No'],
   ['圖書館', '中文意思混淆', '圖書館是 library，對話沒有說到']],
  ['題目問的是 Alice，不是 Helen。', '對話後半段，Helen 說的 she 是誰？', 'She was at the … 後面那個字，開頭和結尾都是 m 的音。'],
  { concept: 'Helen 說 Alice 沒有和她在一起，She was at the museum.，Alice 在博物館', ref: 'Unit 2 Sentence B（課本 p.35）' });
save();
