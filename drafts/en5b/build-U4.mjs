// 五下英語 Unit 4 Kevin's Dream Job（en5b-11～13）。題目改這支再重跑：node drafts/en5b/build-U4.mjs
// Story pp.61–63、Vocabulary pp.64–65、Sentence A p.66、Sentence B p.67、Grammar Tips p.68、Reading pp.69–71、Phonics pp.72–73
// -er / -or / -ist「通常」表示職業，不說一定（water、sister 不是）。
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U4');
const VOC = 'Unit 4 Vocabulary（課本 pp.64–65）', SA = 'Unit 4 Sentence A（課本 p.66）', SB = 'Unit 4 Sentence B（課本 p.67）', GT = 'Unit 4 Grammar Tips（課本 p.68）', SO = 'Unit 4 Phonics（課本 pp.72–73）';

q('L11-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的職業。', listen('engineer', 0.8), 'engineer',
  [['singer', '音近字', '中間都有 n 的音，但 singer 只有兩個音節'],
   ['dentist', '音近字', '前面都有短音 e 的音，但開頭是 d'],
   ['police officer', '音近字', '結尾都有 r 的音，但它是兩個字，開頭是 p']],
  ['先數一數有幾個音節。', '一共有三個音節，最後一個音節念得最重。', '開頭是母音，和 egg 開頭很像。'],
  { concept: '念的是 engineer（工程師），有三個音節，重音在最後', ref: VOC });
q('L11-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的職業。', listen('singer', 0.8), 'singer',
  [['dancer', '音近字', '結尾一樣，但開頭是 d 的音'],
   ['teacher', '音近字', '結尾一樣，但開頭是 t 的音'],
   ['engineer', '音近字', '中間聽起來像，但它有三個音節']],
  ['先聽開頭，再數音節。', '開頭是 s 的音，只有兩個音節。', '把結尾的 er 拿掉，剩下的動詞是「唱歌」。'],
  { concept: '念的是 singer（歌手），sing 是唱歌', ref: VOC });
q('L11-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('dentist', 0.8), '牙醫',
  [['藝術家', '音近字', '藝術家是 artist，結尾也是 ist'],
   ['工程師', '中文意思混淆', '工程師是 engineer'],
   ['作家', '中文意思混淆', '作家是 writer']],
  ['先聽開頭，是 d 的音。', '結尾是 ist，但結尾是 ist 的職業不只一個。', '這種人會幫你檢查嘴巴裡面。'],
  { concept: '念的是 dentist（牙醫），幫人檢查和治療牙齒', ref: VOC });
q('L11-Q4', '字彙：看中文選英文', '「作家」的英文是哪一個？', null, 'writer',
  [['dentist', '中文意思混淆', 'dentist 是牙醫'],
   ['singer', '中文意思混淆', 'singer 是歌手，結尾也是 er'],
   ['artist', '中文意思混淆', 'artist 是藝術家']],
  ['先想「寫」的英文動詞是什麼。', '「寫」的英文，第一個字母不發音。', '這個字的開頭是 wr。'],
  { concept: 'write 是寫，writer 是作家', ref: VOC });
q('L11-Q5', '字彙：看說明選職業', '這個人的工作是畫油畫、捏陶土，作品常常放在美術館展覽，也有人會買回家收藏。這是哪一種職業？', null, 'artist',
  [['writer', '字義混淆', '作家的工作是寫故事或文章'],
   ['engineer', '字義混淆', '工程師的工作是設計和建造機器、橋梁或程式等'],
   ['singer', '字義混淆', '歌手的工作是唱歌']],
  ['把線索找出來：做出什麼樣的作品？', '畫和陶土作品，都是「藝術」。', '「藝術」的英文是 art，再加上職業的字尾。'],
  { concept: '創作圖畫、陶土等藝術作品的人是 artist（藝術家）', ref: VOC });
q('L11-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Raj wants to be a police officer, but Penny wants to be a dentist.', 0.9), 'Raj 想當警察，Penny 想當牙醫。',
  [['Raj 想當警察，Penny 想當藝術家。', '音近字', '把 dentist 聽成結尾也是 ist 的 artist'],
   ['Raj 想當籃球員，Penny 想當牙醫。', '細節聽錯', '後半句聽對了，但沒聽清楚 Raj 想當什麼'],
   ['Raj 想當籃球員，Penny 想當藝術家。', '細節聽錯', '兩個職業都沒聽清楚']],
  ['句子說了兩個人，分開聽。', 'Raj 的職業念了兩個字，第一個字開頭是 p 的音。', 'Penny 的職業開頭是 d 的音。'],
  { concept: 'police officer 是警察，dentist 是牙醫', ref: SB });
q('L11-Q7', '聽力：聽短對話', '請聽對話。Dev 將來想當什麼？',
  listen("Helen: You like to play basketball, Dev. Do you want to be a basketball player? Dev: No, I don't. I want to be an engineer. Helen: Cool! I want to be a singer.", 0.9), '工程師',
  [['籃球員', '對話資訊錯置', 'Dev 喜歡打籃球，但是他不想當籃球員'],
   ['歌手', '對話資訊錯置', '這是 Helen 想當的職業'],
   ['牙醫', '中文意思混淆', '牙醫是 dentist，對話沒有說到']],
  ['喜歡做的事，不一定就是想做的工作。', "Dev 先說 No，後面才說出他想當什麼。", '這個職業前面用 an，不是 a。'],
  { concept: "Dev 說 No, I don't. I want to be an engineer.，他想當工程師", ref: SB });

q('L12-Q1', '句型：想當什麼', '選出正確的字填入空格：「Olivia ____ a singer.」', null, 'wants to be',
  [['want to be', '第三人稱混淆', 'Olivia 是一個人，want 要加 s'],
   ['wants being', '動詞形式混淆', 'wants 後面要接 to，再接原形動詞 be'],
   ['want being', '第三人稱混淆', 'want 少了 s，後面也要用 to be']],
  ['先看主詞：Olivia 可以換成 I 還是 she？', '第一個動詞要跟著主詞變。', '再看後面：「想要做某事」是 want to 加上原形動詞。'],
  { concept: 'Olivia 是第三人稱單數，用 wants；「想當」是 want to be，中間要有 to', ref: SB });
q('L12-Q2', '句型：問別人想當什麼', '依序選出兩個空格的字：「What ____ your friends ____ to be?」', null, 'do／want',
  [['does／want', '第三人稱混淆', 'your friends 是很多人，不能用 does'],
   ['do／wants', '動詞形式混淆', '助動詞後面的動詞用原形，不加 s'],
   ['does／wants', '第三人稱混淆', '兩個字都用錯了']],
  ['先看問的是誰：your friends 是一個人還是很多人？', '可以換成 they，they 搭配哪一個助動詞？', '助動詞後面的動詞用原形。'],
  { concept: 'your friends 是複數，用 do；助動詞後面的動詞用原形 want', ref: SA });
q('L12-Q3', '句型：簡答和補充', 'John 想當作家，不想當歌手。有人問：「Does John want to be a singer?」哪一個回答正確？', null, "No, he doesn't. He wants to be a writer.",
  [['Yes, he does. He wants to be a writer.', '簡答不一致', '他不想當歌手，不能回答 Yes'],
   ["No, he doesn't. He wants to be a singer.", '前後不一致', '說了不想，後面卻又說想當歌手'],
   ['Yes, he does. He wants to be a singer.', '情境不合', 'John 不想當歌手']],
  ['先決定要回答 Yes 還是 No。', '後面那一句，要說出他真正想當的職業。', '他想做的工作要寫故事。'],
  { concept: "John 不想當歌手，先說 No, he doesn't.，再說 He wants to be a writer.", ref: SB });
q('L12-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'They want to be singers, and I want to be an engineer.',
  [['They want to be singer, and I want to be an engineer.', '單複數混淆', 'They 是很多人，前面又沒有 a，要用 singers'],
   ['They want to be singers, and I want to be a engineer.', '冠詞混淆', 'engineer 開頭是母音的音，前面要用 an'],
   ['They want to be singer, and I want to be a engineer.', '冠詞混淆', '職業的單複數和 a、an 都用錯了']],
  ['把句子分成兩半，一半一半檢查。', '前半句：They 是很多人，職業要不要加 s？', '後半句：engineer 開頭念的是母音，前面用 a 還是 an？'],
  { concept: 'They 是複數，職業用複數 singers；engineer 開頭是母音的音，前面用 an', ref: `${SA}、${VOC}` });
q('L12-Q5', '文法：職業的字尾', 'teach（教）加上 -er 變成 teacher（老師），sing（唱歌）加上 -er 變成 singer（歌手）。依照這個規則，paint（畫畫）變成 painter，最可能是什麼意思？', null, '畫畫的人',
  [['上課的教室', '字尾意思混淆', '-er 接在這些動詞後面，通常不是指地點'],
   ['下課的時間', '字尾意思混淆', '-er 接在這些動詞後面，通常不是指時間'],
   ['畫好的圖畫', '字尾意思混淆', '畫好的圖畫是做出來的東西，不是做這件事的人']],
  ['先看 teacher 和 singer，指的是人、地點還是東西？', '動詞加上 -er，常常表示「做這件事的……」。', '把 teacher 的「教書的＿」換成畫畫。'],
  { concept: '-er、-or、-ist 這些字尾通常表示做某種工作的人，所以 painter 是畫畫的人（畫家）。但不是每個 er 結尾的字都是，例如 water', ref: GT });
q('L12-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('What does Alice want to be?', 0.9), 'She wants to be a dentist.',
  [['I want to be a dentist.', '人稱混淆', '問的是 Alice，要用 She 回答，不是說自己'],
   ['She likes to go hiking on Sundays.', '句型混淆', '這是回答喜歡做什麼，不是想當什麼'],
   ['I like to go hiking on Sundays.', '人稱和句型都混淆', '人稱不對，回答的也不是職業']],
  ['先聽問的是誰：你，還是 Alice？', '再聽最後兩個字，問的是喜歡做的事，還是想當的職業？', '回答用 She 開頭，而且要說出職業。'],
  { concept: '問 What does Alice want to be?，要用 She wants to be 說出職業', ref: SB });
q('L12-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['名字', '喜歡做的事', '想當的職業'], [['Alice', 'write stories', 'artist'], ['Raj', 'play basketball', 'police officer'], ['Helen', 'draw pictures', 'writer']], '夢想職業小調查'), 'Raj wants to be a police officer.',
  [['Raj wants to be a basketball player.', '表格讀錯', '打籃球是他喜歡做的事，不是想當的職業'],
   ['Alice wants to be a writer.', '表格讀錯', '寫故事是她喜歡做的事，她想當 artist'],
   ['Helen wants to be an artist.', '表格讀錯', '畫圖是她喜歡做的事，她想當 writer']],
  ['句子說 wants to be，要看表格的哪一欄？', '不要看成「喜歡做的事」那一欄。', '一句一句對：先找人，再看最右邊那一欄。'],
  { concept: 'wants to be 說的是想當的職業。Raj 那一列是 police officer，所以 Raj wants to be a police officer. 正確', ref: SB });

q('L13-Q1', '聽力：聽音辨字母念法', '請聽英文。這個字是字母 g 開頭，念起來和哪一個字的開頭一樣？', listen('giant', 0.8), 'juice',
  [['goat', '軟硬音混淆', 'goat 的 g 後面接 o，念法和 giant 的 g 不同'],
   ['kite', '音近混淆', 'kite 的開頭是 k，念法和 giant 不同'],
   ['zoo', '音近混淆', 'zoo 的開頭是 z，念法和 giant 不同']],
  ['跟著念一次，注意開頭的音。', '這個字是「巨人」，g 後面接的是 i。', '把四個字都念一次，再和 giant 比一比開頭。'],
  { concept: '念的是 giant（巨人）。這一課的例字裡，g 後面接 e、i、y 時，念起來和 juice 的開頭一樣', ref: SO });
q('L13-Q2', '發音：找出開頭不同的字', '下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。', SAY, 'gym',
  [['gate', '軟硬音混淆', 'gate 的 g 念 g 的音，和另外兩個字一樣'],
   ['goat', '軟硬音混淆', 'goat 的 g 念 g 的音，和另外兩個字一樣'],
   ['gum', '軟硬音混淆', 'gum 的 g 念 g 的音，和另外兩個字一樣']],
  ['四個字都是 g 開頭，要聽念法，不要只看拼字。', '看看 g 後面接的是哪一個字母。', '這一課的例字裡，g 後面接 e、i、y 時念法會變。'],
  { concept: 'gate、goat、gum 開頭都念 g 的音；gym 的 g 後面接 y，念 j 的音', ref: SO });
q('L13-Q3', '發音：找出相同的念法', '哪一個字裡的 g，念法和 bridge 的 g 一樣？可以按喇叭聽每個字。', SAY, 'page',
  [['pig', '軟硬音混淆', 'pig 的 g 在字尾，後面沒有 e，念 g 的音'],
   ['gate', '軟硬音混淆', 'gate 的 g 後面接 a，念 g 的音'],
   ['gum', '軟硬音混淆', 'gum 的 g 後面接 u，念 g 的音']],
  ['先念 bridge，聽聽最後的音。', 'bridge 的 g 後面接的是哪一個字母？', '找一個 g 後面也接同一個字母的字。'],
  { concept: 'bridge 和 page 的 g 後面都接 e，念 j 的音', ref: SO });
q('L13-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('gum', 0.8), 'gum',
  [['gym', '軟硬音混淆', '結尾一樣，但 gym 的 g 念 j 的音，中間是短音 i'],
   ['goat', '音近字', '開頭一樣，但中間是長音 o，結尾是 t'],
   ['gate', '音近字', '開頭一樣，但中間是長音 a，結尾是 t']],
  ['先聽結尾，嘴脣是閉起來的。', '再聽開頭，g 念的是和 goat 一樣的音。', '中間的母音和 sun 一樣。'],
  { concept: '念的是 gum（口香糖），開頭是 g 的音，中間是短音 u；gym（體育館）開頭是 j 的音', ref: SO });
const lee = passage("Ms. Lee is a police officer. She works from Monday to Friday. In her free time, she likes to write stories. Her stories are about Coco, a police dog. Coco helps lost children. On Sundays, Ms. Lee is at the bookstore. She reads her stories to the children there. \"I like to help people, and I like to write, too,\" she says. \"I'm a police officer and a writer!\"\n（lost 走失的）");
q('L13-Q5', '閱讀：找出事實', '依上面的短文，Ms. Lee 星期日在書店做什麼？', lee, '念自己寫的故事給孩子聽',
  [['教孩子怎麼寫自己的故事', '細節讀錯', '短文說的是 reads her stories，不是教寫作'],
   ['帶警犬去找走失的孩子', '細節混淆', '幫助走失孩子的是故事裡的警犬 Coco'],
   ['幫忙客人找想買的新書', '文意推論過度', '短文沒有說她幫客人找書']],
  ['先找到 On Sundays 這兩個字。', '再往後讀一句：She reads …。', 'read 是念，她念的是誰的故事？念給誰聽？'],
  { concept: '短文說 She reads her stories to the children there.，她念自己寫的故事給孩子聽', ref: 'Unit 4 Reading（課本 pp.69–71）' });
q('L13-Q6', '閱讀技巧：找出細節', '依上面的短文，Ms. Lee 寫的故事，主角是誰？', lee, '一隻幫助走失孩子的警犬',
  [['一位幫助走失小狗的警察', '細節錯置', '主角是狗，幫助的是孩子，剛好說反了'],
   ['一隻在書店裡走失的小狗', '細節錯置', '走失的是孩子，書店是她念故事的地方'],
   ['一位喜歡寫故事的警察', '人物混淆', '這是 Ms. Lee 自己，不是她故事裡的主角']],
  ['找到 Her stories are about …。', 'about 後面說的就是故事的主角。', 'Coco 是什麼動物？牠會幫助誰？'],
  { concept: '短文說 Her stories are about Coco, a police dog. Coco helps lost children.，主角是幫助走失孩子的警犬 Coco', ref: 'Reading Skills：Find Details（課本 p.11）' });
q('L13-Q7', '故事：認識故事內容', '這題問的是課本的故事。Unit 4 的故事最後，Kevin 說他想當什麼樣的人？', null, '像林老師一樣的好老師',
  [['像 Amy 一樣的籃球員', '故事細節混淆', '想當籃球員的是 Amy，Kevin 最後說的不是這個'],
   ['像 Emma 一樣的作家', '故事細節混淆', '想當作家的是 Emma，Kevin 最後說的不是這個'],
   ['像 Jello 一樣的警察', '故事細節混淆', '想當警察的是 Jello，Kevin 最後說的不是這個']],
  ['故事最後，誰走進了教室？', '那時 Kevin 的數學還沒寫完。', 'Kevin 說：I want to be … just like you, Mr. Lin.'],
  { concept: 'Kevin 看到林老師走進來，說 I want to be a nice teacher just like you, Mr. Lin.', ref: 'Unit 4 Story（課本 p.63）' });
save();
