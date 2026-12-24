// 五下英語 Unit 1 The Farewell（en5b-01～03）。題目改這支再重跑：node drafts/en5b/build-U1.mjs
// Story pp.15–17、Vocabulary pp.18–19、Sentence A p.20、Sentence B p.21、Grammar Tips p.22、Reading pp.23–25、Phonics pp.26–27
// last night 和 yesterday 不同時當選項（昨晚也是昨天）。過去式只用 was / were。
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U1');
const VOC = 'Unit 1 Vocabulary（課本 pp.18–19）', SA = 'Unit 1 Sentence A（課本 p.20）', SB = 'Unit 1 Sentence B（課本 p.21）', GT = 'Unit 1 Grammar Tips（課本 p.22）', SO = 'Unit 1 Phonics（課本 pp.26–27）';

q('L01-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的時間。', listen('an hour ago', 0.8), 'an hour ago',
  [['two hours ago', '數量聽錯', '開頭是 two，而且 hours 後面有 s 的音'],
   ['two days ago', '音近字', '結尾都有 ago，但前面說的是「天」，不是「小時」'],
   ['last night', '沒聽出結尾', '這個時間沒有 ago']],
  ['先聽開頭：說的是「一」還是「二」？', '再聽中間：說的是小時，還是天？', '開頭的 an 就是「一」，不是 two。'],
  { concept: '念的是 an hour ago（一小時前）。hour 的 h 不發音，前面用 an', ref: VOC });
q('L01-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的時間。', listen('two days ago', 0.8), 'two days ago',
  [['two hours ago', '音近字', '開頭和結尾一樣，中間說的是「小時」'],
   ['an hour ago', '音近字', '結尾都有 ago，但開頭是 an，不是 two'],
   ['yesterday', '音近字', '裡面也有 day 的音，但是沒有 ago']],
  ['先數一數，一共念了幾個字。', '念了三個字，最後一個是 ago。', '中間那個字，和 Sunday、Monday 後面的音很像。'],
  { concept: '念的是 two days ago（兩天前），中間是 days', ref: VOC });
q('L01-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('last night', 0.8), '昨天晚上',
  [['今天早上', '中文意思混淆', '今天早上是 this morning'],
   ['兩天以前', '中文意思混淆', '兩天以前是 two days ago'],
   ['一小時前', '中文意思混淆', '一小時前是 an hour ago']],
  ['一共念了兩個字，注意聽第二個字。', '第二個字和 Good night! 的後面一樣。', '前面的 last 表示「前一個」。'],
  { concept: '念的是 last night（昨天晚上）', ref: VOC });
q('L01-Q4', '字彙：看中文選英文', '「昨天」的英文是哪一個？', null, 'yesterday',
  [['today', '中文意思混淆', 'today 是今天'],
   ['two days ago', '中文意思混淆', 'two days ago 是兩天前，也就是前天'],
   ['two hours ago', '中文意思混淆', 'two hours ago 是兩小時前']],
  ['昨天是「一天前」，不是兩天前。', '這個時間只用一個英文字就能說完。', '它和 today 都有 day，但是比較長。'],
  { concept: '昨天是 yesterday，今天是 today', ref: VOC });
q('L01-Q5', '字彙：看時間表選時間', '依上面的表格，Penny 是什麼時候在書店（bookstore）？',
  table(['時間', 'Penny 在哪裡'], [['下午 3:00', 'bookstore'], ['下午 4:00', 'park'], ['下午 5:00（現在）', 'home']], 'Penny 今天下午的行程'), 'two hours ago',
  [['an hour ago', '時間算錯', '一小時前是下午 4:00，她在公園'],
   ['two days ago', '單位混淆', '表格說的都是今天下午，不是兩天前'],
   ['yesterday morning', '時間混淆', '表格說的都是今天下午，沒有寫昨天早上']],
  ['先找出現在是幾點。', '再找 bookstore 那一列是幾點。', '用現在的時間減掉那一列的時間，差幾個小時？'],
  { concept: '現在是 5:00，她 3:00 在書店，5 減 3 等於 2，是 two hours ago（兩小時前）', ref: VOC });
q('L01-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Helen was at the post office two hours ago.', 0.9), 'Helen 兩小時前在郵局。',
  [['Helen 兩天前在郵局。', '時間聽錯', '聽到 two 就選了，沒聽清楚後面是 hours'],
   ['Helen 兩小時前在公園。', '地點聽錯', '把 post office 聽成開頭也是 p 的 park'],
   ['Helen 兩天前在公園。', '細節聽錯', '時間和地點都沒聽清楚']],
  ['句子有三個重點：誰、在哪裡、什麼時候。', '地點念了兩個字，不是一個字。', '最後的時間，中間說的是「小時」還是「天」？'],
  { concept: 'post office 是郵局，two hours ago 是兩小時前', ref: SB });
q('L01-Q7', '聽力：聽短對話', '請聽對話。Penny 昨天晚上在哪裡？',
  listen('Raj: Where were you last night, Penny? Penny: I was at the supermarket with my dad. Where were you, Raj? Raj: I was at the restaurant.', 0.9), '超市',
  [['餐廳', '對話資訊錯置', '在餐廳的是 Raj，不是 Penny'],
   ['書店', '中文意思混淆', '書店是 bookstore，對話沒有說到'],
   ['購物中心', '中文意思混淆', '購物中心是 mall，對話沒有說到']],
  ['先分清楚哪一句是 Penny 說的。', 'Penny 先回答，後來才反問 Raj。', '她去的地方可以買菜、買牛奶。'],
  { concept: 'Penny 說 I was at the supermarket with my dad.，她昨晚在超市', ref: SA });

q('L02-Q1', '句型：be 動詞的過去式', '選出正確的字填入空格：「My parents ____ at the restaurant last night.」', null, 'were',
  [['was', '主詞搭配混淆', 'was 搭配 I、he、she，My parents 是兩個人'],
   ['are', '時態與時間詞不合', '主詞搭配對了，但 last night 是過去的時間'],
   ['is', '主詞和時態都混淆', '主詞和時間都不合']],
  ['先看時間：last night 是現在還是過去？', '再看主詞：My parents 是一個人還是兩個人？', '現在說 My parents are …，把 are 換成過去式。'],
  { concept: 'My parents 是兩個人，現在用 are，過去用 were；last night 是過去的時間', ref: GT });
q('L02-Q2', '句型：依回答選問句', '依照回答，選出正確的問句開頭。「____ your brother two hours ago?」「He was at the bookstore.」', null, 'Where was',
  [['Where were', '主詞搭配混淆', 'your brother 是一個人，要用 was'],
   ['When was', '疑問詞混淆', 'When 問時間，回答說的是地點'],
   ['When were', '疑問詞和主詞都混淆', '疑問詞和 be 動詞都不合']],
  ['先看回答：說的是地點還是時間？', '問地點和問時間，要用不同的疑問詞。', '再看 your brother 是一個人還是很多人。'],
  { concept: '回答說的是地點，所以用 Where 問；your brother 是一個人，過去式用 was', ref: SB });
q('L02-Q3', '句型：選出合適的回答', '有人問：「Where were Bill and John yesterday?」哪一個回答最合適？', null, 'They were at the zoo.',
  [['They are at the zoo.', '時態與時間詞不合', '問的是昨天，要用過去式'],
   ['He was at the zoo.', '人稱混淆', '問的是兩個人，不能用 He'],
   ['He is at the zoo.', '人稱和時態都混淆', '人稱和時間都不合']],
  ['先數一數，問的是幾個人。', '再看時間是 yesterday，回答要用現在式還是過去式？', 'Bill and John 可以換成「他們」。'],
  { concept: 'Bill and John 是兩個人，用 They 回答；yesterday 是過去的時間，用 were', ref: SB });
q('L02-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'I was at the mall, and they were at the park.',
  [['I were at the mall, and they was at the park.', '主詞搭配混淆', '兩個 be 動詞剛好放反了'],
   ['I was at the mall, and they was at the park.', '主詞搭配混淆', '前半句對，they 要搭配 were'],
   ['I were at the mall, and they were at the park.', '主詞搭配混淆', '後半句對，I 要搭配 was']],
  ['把句子分成兩半，一半一半檢查。', '現在式說 I am、they are，過去式各變成什麼？', 'am 的過去式和 is 的過去式一樣。'],
  { concept: 'I 的過去式 be 動詞用 was，they 用 were', ref: GT });
q('L02-Q5', '文法：現在和過去', '依序選出兩個空格的字：「Olivia ____ at the bookstore yesterday. She ____ at home now.」', null, 'was／is',
  [['is／was', '時態與時間詞不合', '兩個放反了，yesterday 是過去，now 是現在'],
   ['was／was', '時態與時間詞不合', '第二句有 now，要用現在式'],
   ['is／is', '時態與時間詞不合', '第一句有 yesterday，要用過去式']],
  ['先圈出兩句的時間。', 'yesterday 是昨天，now 是現在。', '現在用原來的 be 動詞，昨天要換成過去式。'],
  { concept: 'yesterday 是過去的時間，用 was；now 是現在，用 is', ref: GT });
q('L02-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('Where were you two days ago?', 0.9), 'I was at the zoo.',
  [["I'm at the zoo now.", '時態與時間詞不合', '問的是兩天前，不是現在'],
   ['He was at the zoo.', '人稱混淆', '問的是 you（你），不是 he（他）'],
   ["He's at the zoo now.", '人稱和時態都混淆', '問的不是他，也不是現在']],
  ['先聽開頭：問的是誰在哪裡？', '再聽結尾：問的是什麼時候？', '回答要說自己，而且要用過去式。'],
  { concept: '問 Where were you two days ago?，要說自己兩天前在哪裡：I was at the zoo.', ref: SA });
q('L02-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['時間', 'John', 'Helen'], [['last night', 'supermarket', 'home'], ['two hours ago', 'park', 'bookstore'], ['an hour ago', 'bookstore', 'park']], '他們在哪裡？'), 'Helen was at the park an hour ago.',
  [['Helen was at the park two hours ago.', '表格讀錯', '兩小時前 Helen 在 bookstore'],
   ['John was at the park an hour ago.', '表格讀錯', '一小時前 John 在 bookstore'],
   ['John was at the bookstore two hours ago.', '表格讀錯', '兩小時前 John 在 park']],
  ['先看句子說的是誰，找到那一欄。', '再看句子的時間，找到那一列。', '欄和列交叉的格子，要和句子的地點一樣。'],
  { concept: 'Helen 那一欄、an hour ago 那一列是 park，所以 Helen was at the park an hour ago. 正確', ref: SB });

q('L03-Q1', '聽力：聽音辨字尾', '請聽英文，這個字最後念出來的是哪一個音？', listen('climb', 0.8), 'm 的音',
  [['b 的音', '不發音的字母', '拼字最後有 b，但是 b 不發音'],
   ['n 的音', '音近混淆', '念 n 時嘴巴是打開的'],
   ['p 的音', '音近混淆', '念 p 時會送出一口氣']],
  ['跟著念一次，注意最後嘴巴的樣子。', '念完時，嘴脣是閉起來的。', '這個音和 mom 最後的音一樣。'],
  { concept: '念的是 climb（爬）。mb 在字尾時，這一課的例字都只念 m，b 不發音', ref: SO });
q('L03-Q2', '發音：找出開頭不同的字', '下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。', SAY, 'kite',
  [['knot', '不發音的字母', 'knot 的 k 不發音，開頭念 n，和另外兩個字一樣'],
   ['knee', '不發音的字母', 'knee 的 k 不發音，開頭念 n，和另外兩個字一樣'],
   ['knife', '不發音的字母', 'knife 的 k 不發音，開頭念 n，和另外兩個字一樣']],
  ['每個字都聽一次，只注意開頭的音。', '四個字都是 k 開頭，但不是每個 k 都會發音。', '看看哪個字的 k 後面沒有接 n。'],
  { concept: 'knot、knee、knife 的 kn 念 n，k 不發音；kite 的 k 要念出來', ref: SO });
q('L03-Q3', '發音：找出相同的開頭', '哪一個字開頭的音和 wrong 一樣？可以按喇叭聽每個字。', SAY, 'red',
  [['wet', '不發音的字母', 'wet 的 w 有發音，wrong 的 w 不發音'],
   ['leg', '音近混淆', 'l 的音要把舌尖頂在上排牙齒後面'],
   ['knee', '不發音的字母', 'knee 開頭念 n 的音']],
  ['先念 wrong，聽聽開頭是什麼音。', 'wr 在一起時，有一個字母不發音。', '不發音的是 w，剩下的字母念什麼音？'],
  { concept: 'wrong 的 wr 念 r 的音，w 不發音，和 red 開頭的音一樣', ref: SO });
q('L03-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('lamb', 0.8), 'lamb',
  [['lamp', '字尾音混淆', 'lamp 最後會念出 p 的音，lamb 的 b 不發音'],
   ['climb', '音近字', '結尾都是 mb，但開頭和母音不同'],
   ['leg', '音近字', '開頭都是 l 的音，後面不同']],
  ['先聽開頭，是 l 的音。', '再聽最後：是輕輕閉上嘴脣，還是送出一口氣？', '這個字是一種小動物，最後的字母不發音。'],
  { concept: '念的是 lamb（小羊），mb 只念 m；lamp（燈）最後要念出 p 的音', ref: SO });
const umb = passage("Where is my red umbrella? Yesterday morning, I was at the post office. The umbrella was in my hand. At noon, I was at the restaurant with my grandpa. The umbrella was under the table. At three o'clock, I was at the bookstore. It was a rainy day, but my hands were empty. Oh no! My umbrella is still at the restaurant! — Olivia\n（empty 空的）");
q('L03-Q5', '閱讀：找出事實', '依上面的短文，昨天中午，紅雨傘在哪裡？', umb, '餐廳的桌子底下',
  [['郵局的椅子上面', '細節讀錯', '在郵局時，雨傘還拿在手上'],
   ['書店的書架旁邊', '細節讀錯', '到書店時，Olivia 手上已經沒有雨傘了'],
   ['爺爺的背包裡面', '文意推論過度', '爺爺和她一起在餐廳，短文沒有提到背包']],
  ['「中午」是短文裡的哪兩個字？', '找到 At noon，再往後讀一句。', 'under the table 是什麼意思？'],
  { concept: '短文說 At noon, I was at the restaurant …. The umbrella was under the table.，中午時雨傘在餐廳的桌子底下', ref: 'Unit 1 Reading（課本 pp.23–25）' });
q('L03-Q6', '閱讀技巧：疑問詞', '看完上面的短文，有人回答：「Her grandpa.」他回答的是哪一個問題？', umb, 'Who was with Olivia at noon?',
  [['Where was Olivia at noon?', '疑問詞混淆', '這是問地點，要回答餐廳'],
   ['What was under the table?', '疑問詞混淆', '這是問東西，要回答雨傘'],
   ['When was Olivia at the bookstore?', '疑問詞混淆', '這是問時間，要回答三點']],
  ['先想：Her grandpa 說的是人、地方、東西還是時間？', '不同的疑問詞，問的是不同的事。', '找出專門用來問「人」的疑問詞。'],
  { concept: 'Her grandpa（她的爺爺）是人，要用 Who（誰）來問；Where 問地點、What 問事物、When 問時間', ref: 'Reading Skills：Question Words（課本 p.10）' });
q('L03-Q7', '故事：認識故事內容', '這題問的是課本的故事。Unit 1 的故事裡，朋友們送給 Joe 哪些東西？', null, '卡片、玩具熊和相簿',
  [['卡片、籃球和故事書', '故事細節混淆', '卡片對了，但是沒有籃球和故事書'],
   ['手工餅乾和玩具熊', '故事細節混淆', '餅乾是 Joe 送給朋友的'],
   ['手工餅乾和故事書', '故事細節混淆', '餅乾是 Joe 送的，故事裡沒有故事書']],
  ['回想 Joe 打開門時，朋友們手上拿著什麼。', 'Joe 也準備了吃的東西送給大家，不要弄反了。', '有一樣東西裡面放了很多照片。'],
  { concept: '朋友們送 Joe 卡片（card）、玩具熊（toy bear）和相簿（photo album），Joe 送大家自己做的餅乾', ref: 'Unit 1 Story（課本 p.17）' });
save();
