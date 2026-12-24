// 五下英語 Unit 2 Friends Forever（en5b-04～06）。題目改這支再重跑：node drafts/en5b/build-U2.mjs
// Story pp.29–31、Vocabulary pp.32–33、Sentence A p.34、Sentence B p.35、Grammar Tips p.36、Reading pp.37–39、Phonics pp.40–41
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U2');
const VOC = 'Unit 2 Vocabulary（課本 pp.32–33）', SA = 'Unit 2 Sentence A（課本 p.34）', SB = 'Unit 2 Sentence B（課本 p.35）', GT = 'Unit 2 Grammar Tips（課本 p.36）', SO = 'Unit 2 Phonics（課本 pp.40–41）';

q('L04-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的地點。', listen('museum', 0.8), 'museum',
  [['movie theater', '音近字', '開頭都是 m 的音，但 movie theater 是兩個字'],
   ['mall', '音近字', '開頭都是 m 的音，但 mall 只有一個音節'],
   ['supermarket', '音近字', '只聽到中間有 m 的音']],
  ['先聽開頭，再數一數有幾個音節。', '開頭是 m 的音，一共有三個音節。', '重音在第二個音節，結尾嘴脣會閉起來。'],
  { concept: '念的是 museum（博物館），有三個音節，開頭和結尾都是 m 的音', ref: VOC });
q('L04-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的地點。', listen('sports center', 0.8), 'sports center',
  [['coffee shop', '音近字', '也是兩個字，但開頭是 c 的音'],
   ['supermarket', '音近字', '開頭都是 s 的音，但它是一個字'],
   ['movie theater', '音近字', '也是兩個字，結尾都是 ter，但開頭是 m 的音']],
  ['先聽開頭，是 s 的音。', '一共念了兩個字，第二個字是「中心」。', '第一個字和運動有關。'],
  { concept: '念的是 sports center（運動中心）：sports 是運動，center 是中心', ref: VOC });
q('L04-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('library', 0.8), '圖書館',
  [['書店', '中文意思混淆', '書店是 bookstore，那裡的書是用買的'],
   ['博物館', '中文意思混淆', '博物館是 museum'],
   ['電影院', '中文意思混淆', '電影院是 movie theater']],
  ['先聽開頭，是 l 的音。', '這個地方要輕聲說話。', '在這裡，書可以借回家，不用買。'],
  { concept: '念的是 library（圖書館），可以借書', ref: VOC });
q('L04-Q4', '字彙：看中文選英文', '「電影院」的英文是哪一個？', null, 'movie theater',
  [['museum', '中文意思混淆', 'museum 是博物館，開頭也是 m'],
   ['sports center', '中文意思混淆', 'sports center 是運動中心'],
   ['night market', '中文意思混淆', 'night market 是夜市']],
  ['先想想「電影」的英文怎麼說。', '這個地方的名字有兩個字，第一個字就是「電影」。', '第一個字的開頭是 m，結尾是 ie。'],
  { concept: 'movie 是電影，movie theater 是電影院', ref: VOC });
q('L04-Q5', '字彙：看說明選地點', '傍晚以後，路邊擺滿一攤一攤的小吃和遊戲，可以吃蚵仔煎，也可以套圈圈。到了白天，攤位大多收起來了。這是哪裡？', null, 'night market',
  [['supermarket', '字義混淆', '名字裡也有 market，但它是在室內買菜的超市，白天也開'],
   ['amusement park', '字義混淆', '遊樂園也可以玩，但主要是白天開放，不是路邊的攤位'],
   ['coffee shop', '字義混淆', '咖啡店是在店裡喝咖啡，不能套圈圈']],
  ['把線索找出來：什麼時間？賣什麼？', '晚上才熱鬧，而且都是攤位。', '它的名字裡有「晚上」這個英文字。'],
  { concept: '晚上擺攤，有小吃和遊戲的地方是 night market（夜市）', ref: VOC });
q('L04-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Dev was at the library yesterday, but his mom was at the coffee shop.', 0.9), 'Dev 昨天在圖書館，他媽媽在咖啡店。',
  [['Dev 昨天在圖書館，他媽媽在運動中心。', '地點聽錯', '前半句聽對了，但沒聽清楚媽媽的地點'],
   ['Dev 昨天在博物館，他媽媽在咖啡店。', '地點聽錯', '後半句聽對了，但沒聽清楚 Dev 的地點'],
   ['Dev 昨天在博物館，他媽媽在運動中心。', '細節聽錯', '兩個地點都沒聽清楚']],
  ['句子說了兩個人，分開聽。', 'but 前面說 Dev，後面說他媽媽。', 'Dev 的地方有很多書，媽媽的地方有飲料。'],
  { concept: 'Dev 在 library（圖書館），他媽媽在 coffee shop（咖啡店）', ref: SB });
q('L04-Q7', '聽力：聽短對話', '請聽對話。Olivia 昨天在哪裡？',
  listen("John: Were you at the sports center yesterday, Olivia? Olivia: No, I wasn't. I was at the museum with my mom. John: Was it fun? Olivia: Yes, it was!", 0.9), '博物館',
  [['運動中心', '對話資訊錯置', '這是 John 問的地方，Olivia 回答 No'],
   ['電影院', '音近字', '聽到 m 的音就選了，電影院是 movie theater'],
   ['夜市', '中文意思混淆', '夜市是 night market，對話沒有說到']],
  ['先聽 Olivia 說 Yes 還是 No。', "她說 No 以後，後面那一句才是她真的去的地方。", '那裡可以看展覽，開頭是 m 的音。'],
  { concept: "Olivia 說 No, I wasn't. I was at the museum with my mom.，她昨天在博物館", ref: SA });

q('L05-Q1', '句型：簡答', "選出正確的字填入空格：「Was Raj at the coffee shop yesterday?」「No, he ____. He was at home.」", null, "wasn't",
  [["weren't", '主詞搭配混淆', "he 是一個人，不能用 weren't"],
   ["isn't", '時態混淆', '問句用 Was，回答也要用過去式'],
   ["aren't", '主詞和時態都混淆', '主詞和時間都不合']],
  ['先看問句開頭的 be 動詞是哪一個。', '回答要用和問句同一個 be 動詞，再加上「不」。', '「不」可以縮寫成 n\'t，接在 be 動詞後面。'],
  { concept: "問句用 Was，回答 No, he wasn't.。wasn't 是 was not 的縮寫", ref: SB });
q('L05-Q2', '句型：問句和簡答', '依序選出兩個空格的字：「____ Bill and Dev at the movie theater last night?」「Yes, they ____.」', null, 'Were／were',
  [['Was／was', '主詞搭配混淆', 'Bill and Dev 是兩個人，不能用 was'],
   ['Are／are', '時態與時間詞不合', 'last night 是過去的時間，不能用 are'],
   ['Were／are', '前後不一致', '問句對了，但回答也要用過去式']],
  ['先數一數，問的是幾個人。', '再看時間是 last night，要用現在式還是過去式？', '問句和回答要用同一個 be 動詞。'],
  { concept: 'Bill and Dev 是兩個人，last night 是過去的時間，問句和回答都用 were', ref: SA });
q('L05-Q3', '句型：簡答和補充', 'Helen 兩天前在運動中心。有人問：「Was Helen at the movie theater two days ago?」哪一個回答正確？', null, "No, she wasn't. She was at the sports center.",
  [['Yes, she was. She was at the sports center.', '前後不一致', '她不在電影院，不能回答 Yes'],
   ["No, she wasn't. She was at the movie theater.", '前後不一致', '說了不在，後面又說她在電影院'],
   ['Yes, she was. She was at the movie theater.', '情境不合', '她兩天前在運動中心，不在電影院']],
  ['先比一比：問的地方和她真正在的地方一樣嗎？', '不一樣，要回答 Yes 還是 No？', '後面那一句，要說出她真正在的地方。'],
  { concept: "Helen 不在電影院，先說 No, she wasn't.，再說出她真正在的地方", ref: SB });
q('L05-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, "She wasn't at the zoo, and we weren't at the park.",
  [["She weren't at the zoo, and we wasn't at the park.", '主詞搭配混淆', '兩個 be 動詞剛好放反了'],
   ["She wasn't at the zoo, and we wasn't at the park.", '主詞搭配混淆', "前半句對，we 要搭配 weren't"],
   ["She weren't at the zoo, and we weren't at the park.", '主詞搭配混淆', "後半句對，she 要搭配 wasn't"]],
  ['把句子分成兩半，一半一半檢查。', 'she 是一個人，we 是兩個人以上。', '先想肯定句：she 搭配 was，we 搭配什麼？'],
  { concept: "she 搭配 wasn't，we 搭配 weren't", ref: GT });
q('L05-Q5', '文法：時間的說法', '依序選出兩個空格的字：「We were at the night market ____. We are at the library ____.」', null, 'last Friday／now',
  [['now／last Friday', '時態與時間詞不合', '兩個放反了，were 說過去，are 說現在'],
   ['last Friday／yesterday', '時態與時間詞不合', '第二句用 are，要搭配現在的時間'],
   ['now／yesterday', '時態與時間詞不合', '兩個時間都和 be 動詞不合']],
  ['先看兩句的 be 動詞：哪一個是過去式？', 'were 要搭配過去的時間，are 要搭配現在的時間。', 'last 加上星期幾，是「上星期幾」的意思。'],
  { concept: 'last Friday（上星期五）是過去的時間，搭配 were；now（現在）搭配 are', ref: GT });
q('L05-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('Were you at the movie theater last night?', 0.9), "No, I wasn't. I was at home.",
  [["No, he wasn't. He was at home.", '人稱混淆', '問的是 you（你），不是 he（他）'],
   ["No, I'm not. I'm at home now.", '時態混淆', '問的是昨天晚上，不是現在'],
   ["No, he isn't. He's at home now.", '人稱和時態都混淆', '人稱和時間都不合']],
  ['先聽開頭：Were you … 是在問誰？', '再聽結尾：last night 是什麼時候？', '回答要說自己，而且要用過去式。'],
  { concept: "問 Were you …?，要用 I was 或 I wasn't 回答，後面再說出自己在哪裡", ref: SA });
q('L05-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['名字', '昨天在哪裡'], [['Bill', 'library'], ['Helen', 'night market'], ['Raj', 'museum'], ['Penny', 'library']], '昨天的地點'), "Bill and Penny weren't at the museum.",
  [["Raj wasn't at the museum.", '表格讀錯', 'Raj 昨天就在 museum'],
   ["Bill and Penny weren't at the library.", '表格讀錯', 'Bill 和 Penny 昨天都在 library'],
   ['Helen was at the museum.', '表格讀錯', 'Helen 昨天在 night market']],
  ['一句一句對：先找人，再看地點。', "注意句子裡有沒有 n't，有的話是說「不在」。", '說「不在」的句子，要在表格裡找到不一樣的地點才算對。'],
  { concept: "Bill 和 Penny 昨天都在 library，不在 museum，所以 Bill and Penny weren't at the museum. 正確", ref: SB });

q('L06-Q1', '聽力：聽音辨字尾', '請聽英文，這個字最後念出來的是哪一個音？', listen('laugh', 0.8), 'f 的音',
  [['g 的音', '拼字規則混淆', '拼字有 g，但這裡的 gh 不念 g'],
   ['s 的音', '音近混淆', 's 的音要從牙齒中間送氣，嘴脣不會碰到牙齒'],
   ['p 的音', '音近混淆', '念 p 時，兩片嘴脣要先閉起來']],
  ['跟著念一次，注意最後嘴巴的樣子。', '念完時，上排牙齒輕輕碰到下脣。', '這個音和 fish 開頭的音一樣。'],
  { concept: '念的是 laugh（笑）。laugh 和 cough 的 gh 都念 f 的音', ref: SO });
q('L06-Q2', '發音：找出開頭不同的字', '下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。', SAY, 'pig',
  [['phone', '拼字規則混淆', 'phone 的 ph 念 f 的音，和另外兩個字一樣'],
   ['photo', '拼字規則混淆', 'photo 的 ph 念 f 的音，和另外兩個字一樣'],
   ['fish', '拼字規則混淆', 'fish 的 f 念 f 的音，和另外兩個字一樣']],
  ['每個字都聽一次，只注意開頭的音。', '不要只看拼字，ph 在一起會變成另一個音。', '有三個字開頭都是 f 的音，找出不是的那一個。'],
  { concept: 'phone、photo 的 ph 和 fish 的 f 都念 f 的音；pig 開頭念 p 的音', ref: SO });
q('L06-Q3', '發音：找出相同的開頭', '哪一個字開頭的音和 phone 一樣？可以按喇叭聽每個字。', SAY, 'farm',
  [['park', '拼字規則混淆', 'park 的 p 單獨出現，念 p 的音'],
   ['hat', '拼字規則混淆', 'hat 開頭念 h 的音，phone 的 h 不單獨念'],
   ['very', '音近混淆', 'v 的音喉嚨會振動，phone 開頭的音不會']],
  ['先念 phone，聽聽開頭是什麼音。', 'ph 兩個字母在一起，只念一個音。', '念這個音時，上排牙齒碰到下脣，喉嚨不振動。'],
  { concept: 'phone 的 ph 念 f 的音，和 farm 開頭的音一樣', ref: SO });
q('L06-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('cough', 0.8), 'cough',
  [['coffee', '音近字', '前面聽起來很像，但 coffee 有兩個音節'],
   ['laugh', '音近字', '結尾都是 f 的音，但開頭是 l'],
   ['cup', '音近字', '開頭一樣，但結尾是 p 的音']],
  ['先聽開頭，是 c 的音。', '再數音節：這個字只有一個音節。', '最後是 f 的音。感冒時常常會這樣。'],
  { concept: '念的是 cough（咳嗽），只有一個音節，gh 念 f 的音', ref: SO });
const pho = passage("Penny's Photos\nPhoto 1: Last Saturday, my dad and I were at the museum. This is my ticket. It was 50 dollars.\nPhoto 2: It was three o'clock. We were at the coffee shop. My milk was yummy, but Dad's coffee was too hot!\nPhoto 3: It was seven o'clock. We were at the night market. The fish balls were great. Dad and I were so happy!\n（ticket 門票）");
q('L06-Q5', '閱讀：找出事實', '依上面的短文，Penny 的博物館門票多少錢？', pho, '50 元',
  [['30 元', '細節讀錯', '短文說的 three 是三點鐘，不是價錢'],
   ['70 元', '細節讀錯', '短文說的 seven 是七點鐘，不是價錢'],
   ['100 元', '文意推論過度', '短文沒有出現這個價錢']],
  ['「門票」是短文裡的哪一個字？', '找到 ticket，再往後讀一句。', '要找的數字後面有 dollars（元），不是 o\'clock。'],
  { concept: '短文說 This is my ticket. It was 50 dollars.，門票是 50 元', ref: 'Unit 2 Reading（課本 pp.37–39）' });
q('L06-Q6', '閱讀技巧：找出細節', '依上面的短文，第三張照片（Photo 3）拍的應該是哪一個畫面？', pho, '晚上，父女在夜市吃魚丸，笑得很開心',
  [['下午，父女在夜市吃魚丸，笑得很開心', '細節讀錯', '第三張是七點，下午三點是第二張'],
   ['晚上，父女在咖啡店喝飲料，笑得很開心', '細節讀錯', '時間對了，但咖啡店是第二張的地點'],
   ['下午，父女在咖啡店喝飲料，笑得很開心', '細節讀錯', '這些都是第二張照片的細節']],
  ['先找到 Photo 3 那一段，不要看別段。', '找出三個細節：時間、地點、吃什麼。', "seven o'clock、night market、fish balls 各是什麼意思？"],
  { concept: '第三張照片的細節是七點、night market（夜市）、fish balls（魚丸）和 happy（開心）', ref: 'Reading Skills：Find Details（課本 p.11）' });
q('L06-Q7', '故事：認識故事內容', '這題問的是課本的故事。Unit 2 的故事裡，大家看完照片，很想念 Joe。Amy 提議做什麼？', null, '馬上打電話給 Joe',
  [['馬上寫一張卡片給 Joe', '故事細節混淆', '卡片是 Unit 1 送給 Joe 的禮物'],
   ['馬上寄一本相簿給 Joe', '故事細節混淆', '相簿也是 Unit 1 送給 Joe 的禮物'],
   ['馬上到機場去接 Joe', '故事細節混淆', '他們兩週前在機場送 Joe 離開，不是去接他']],
  ["回想 Amy 說的話：Hey! Let's … him now!", '他們接著就等 Joe 接起來。', 'Joe 那邊是半夜三點，他正在睡覺。'],
  { concept: "Amy 說 Let's call him now!，提議馬上打電話給 Joe。那時英國是凌晨三點", ref: 'Unit 2 Story（課本 p.31）' });
save();
