// 六下英語 Review 1（en6b-07，課本 pp.31–34）：Unit 1～2 綜合。題目改這支再重跑：node drafts/en6b/build-R1.mjs
import { buildUnit, listen, SAY } from './build-unit.mjs';
const { q, save } = buildUnit('R1');
q('L07-Q1', '字彙：看說明選運動', '兩隊隔著高高的網子，用手把球打到對面，球不能落在自己這邊的地上。這是哪一種運動？', null, 'volleyball',
  [['badminton', '字義混淆', '羽毛球也有網子，但要拿球拍打'],
   ['table tennis', '字義混淆', '桌球的網子很矮，也要拿球拍打'],
   ['baseball', '字義混淆', '棒球場上沒有隔開兩隊的網子']],
  ['把線索找出來：有沒有網子？用什麼打？', '有網子，又不用拿球拍。', '這個字的開頭是 v。'],
  { concept: '用手把球打過高網的是 volleyball（排球）', ref: 'Unit 1 Vocabulary（課本 pp.10–11）' });
q('L07-Q2', '字彙：看句子選活動', "Tony 下個月要搭飛機去日本玩五天。選出最合適的字填入他說的話：「I'm going to ____ next month.」", null, 'take a trip',
  [['stay at home', '情境不合', '要搭飛機出國，不是待在家裡'],
   ['have a haircut', '情境不合', '出國玩五天和剪頭髮沒有關係'],
   ['have a party', '情境不合', '情境裡沒有提到派對']],
  ['先想想「搭飛機去玩五天」是什麼活動。', '選項裡只有一個是出遠門。', '這個活動的動詞不是 have，也不是 stay。'],
  { concept: 'take a trip 是旅行', ref: 'Unit 2 Vocabulary（課本 p.23）' });
q('L07-Q3', '句型：依情境提問', 'David 剛認識 Kate，想知道她平常喜歡做哪些運動。他要怎麼問？', null, 'What sports do you like to play?',
  [['What sports are you going to play?', '句型混淆', '這是問接下來打算做什麼運動，不是問平常的喜好'],
   ['What do you like to eat?', '句型混淆', '這是問喜歡吃什麼'],
   ['Where are you going to play?', '疑問詞混淆', '這是問打算在哪裡玩']],
  ['先分清楚：問的是喜好，還是接下來的計畫？', '問喜好時，句子裡會有 like to。', '再看問的是不是運動。'],
  { concept: '問平常喜歡的運動：What sports do you like to play?；be going to 用來問計畫', ref: 'Unit 1 Sentence A（課本 p.12）、Unit 2 Sentence A（課本 p.24）' });
q('L07-Q4', '文法：過去和未來', '依序選出兩個空格的字：「Peter ____ at home last night. He ____ at home tomorrow, too.」', null, 'stayed／is going to stay',
  [['is going to stay／stayed', '時態與時間詞不合', '兩個放反了，last night 是過去，tomorrow 是未來'],
   ['stays／is going to stay', '時態與時間詞不合', 'last night 是過去，要用過去式，不用 stays'],
   ['stayed／is going to stayed', '動詞形式混淆', 'be going to 後面用原形動詞，不用過去式']],
  ['先圈出兩句的時間詞。', 'last night 表示過去，tomorrow 表示未來。', 'stay 是規則動詞，過去式加 -ed；be going to 後面的動詞用原形。'],
  { concept: 'last night 表示過去，stay 是規則動詞，過去式是 stayed（不是每個動詞都加 -ed，例如 go 的過去式是 went）；tomorrow 表示未來，用 be going to 加原形動詞：is going to stay', ref: 'Unit 2 Grammar Tips（課本 p.25）' });
q('L07-Q5', '發音：長母音和短母音', '下面四個字，哪一個字的母音是短母音？可以按喇叭聽每個字。', SAY, 'hat',
  [['kite', '長短音混淆', 'i_e 念長音 i'],
   ['goat', '長短音混淆', 'oa 念長音 o'],
   ['sail', '長短音混淆', 'ai 念長音 a']],
  ['長母音聽起來像字母自己的名字。', '一個字裡有兩個母音字母時，常常念長音。', '找一找哪個字只有一個母音字母。'],
  { concept: 'hat 的 a 念短音；kite、goat、sail 都念長母音', ref: 'Review 1 Phonics Review（課本 p.34）' });
q('L07-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("Betty likes to play badminton, but she's going to study in the library today.", 0.9), 'Betty 喜歡打羽球，但今天要去圖書館讀書。',
  [['Betty 喜歡打籃球，但今天要去圖書館讀書。', '音近字', '把 badminton 聽成也是 b 開頭的 basketball'],
   ['Betty 喜歡打羽球，但今天要去同學家讀書。', '細節聽錯', '只聽到 study，沒聽清楚地點是 library'],
   ['Betty 喜歡打籃球，但今天要去同學家讀書。', '細節聽錯', '運動和地點都沒聽清楚']],
  ['句子分成兩半，but 前面說喜好，後面說計畫。', '運動的字結尾沒有 ball。', '最後的地點有很多書可以借。'],
  { concept: 'likes to play badminton 是喜歡打羽球（羽毛球）；is going to study in the library 是打算去圖書館讀書', ref: 'Review 1 Sentence Review（課本 p.31）' });
q('L07-Q7', '聽力：聽短對話', '請聽對話。Cindy 星期日要做什麼？',
  listen("Danny: Are you going to play soccer on Sunday, Cindy? Cindy: No, I'm not. I'm going to visit my grandparents. Danny: Have fun!", 0.9), '去看祖父母',
  [['和 Danny 踢足球', '對話資訊錯置', '這是 Danny 問的，Cindy 回答 No'],
   ['看足球比賽', '細節聽錯', '聽到 soccer 就選了，對話沒有說要看比賽'],
   ['帶狗去散步', '中文意思混淆', '帶狗散步是 walk the dog']],
  ["先聽 Cindy 說 Yes 還是 No。", "她說 No 以後，I'm going to 後面才是她的計畫。", '她要去看的是爸爸或媽媽的父母。'],
  { concept: "Cindy 說 I'm going to visit my grandparents.，她要去看祖父母", ref: 'Unit 2 Sentence B（課本 p.25）、More Words（課本 p.27）' });
save();
