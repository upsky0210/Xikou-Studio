// 四下英語 Unit 1 A Surprise for Jello（en4b-01～03）。題目改這支再重跑：node drafts/en4b/build-U1.mjs
// Story pp.17–19、Vocabulary pp.20–21、Sentence A p.22、Sentence B p.23、Learn with Boka p.24、Grammar Tips p.25、Reading pp.26–27、Phonics pp.28–29
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U1');
const VOC = 'Unit 1 Vocabulary（課本 pp.20–21）';
const SA = 'Unit 1 Sentence A（課本 p.22）', SB = 'Unit 1 Sentence B（課本 p.23）', LB = 'Unit 1 Learn with Boka（課本 p.24）', GT = 'Unit 1 Grammar Tips（課本 p.25）', PH = 'Unit 1 Phonics（課本 pp.28–29）';

q('L01-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的地點。', listen('bakery', 0.8), 'bakery',
  [['bank', '音近字', '開頭都是 ba，沒有聽完後面的音'], ['bookstore', '音近字', '只聽到開頭是 b 的音就選了'], ['park', '音近字', '把開頭的 b 聽成 p']],
  ['先聽開頭，再聽這個字的結尾。', '開頭是 b 的音，結尾的音和 happy 的結尾一樣。', '想想賣麵包和蛋糕的店，念念看是不是一樣。'],
  { concept: '念的是 bakery（麵包店），結尾的音和 happy 一樣；bank 的結尾是 k 的音', ref: VOC });
q('L01-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的地點。', listen('hospital', 0.8), 'hospital',
  [['restaurant', '音近字', '音節數差不多，沒有聽清楚開頭'], ['supermarket', '音近字', '聽到中間有 p 的音就選了'], ['bookstore', '音近字', '聽到 s 的音就選了，沒有聽清楚開頭']],
  ['先聽開頭的音。', '開頭像輕輕呼一口氣，和 happy 一樣。', '這是生病的時候會去的地方。'],
  { concept: '念的是 hospital（醫院），開頭是 h 的音', ref: VOC });
q('L01-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('post office', 0.8), '郵局',
  [['警察局', '字義混淆', '聽到 office 就想到 police officer（警察）'], ['公園', '音近字', '聽到開頭是 p 的音，以為是 park'], ['銀行', '字義混淆', '郵局和銀行都有櫃檯，把英文記混了']],
  ['先聽念了幾個字。', '念了兩個字，第一個字是 post。', '可以在這裡寄信、寄包裹。'],
  { concept: '念的是 post office（郵局）。警察是 police officer，開頭的字不一樣', ref: VOC });
q('L01-Q4', '字彙：看中文選英文', '「超級市場」的英文是哪一個？', null, 'supermarket',
  [['bookstore', '字義混淆', 'store 是商店，但 bookstore 是書店'], ['restaurant', '字義混淆', 'restaurant 是餐廳，是坐下來吃飯的地方'], ['bakery', '字義混淆', 'bakery 是麵包店，只賣麵包和蛋糕']],
  ['這個字很長，由兩個部分合起來。', '後半部的意思是「市場」。', '前半部和 superman（超人）的開頭一樣。'],
  { concept: '超級市場是 supermarket：super 加上 market（市場）', ref: VOC });
q('L01-Q5', '字彙：看情境選地點', 'Bob 的撲滿滿了。他想開一個自己的戶頭，把錢存進去。他可以去下面哪一個地方？', null, 'bank',
  [['bakery', '音近字', 'bakery 是麵包店，不能存錢'], ['bookstore', '字義混淆', 'bookstore 是書店，去那裡是花錢買書'], ['supermarket', '字義混淆', 'supermarket 是超級市場，去那裡是花錢買東西']],
  ['存錢要去哪一種地方？', '這個字很短，只有一個音節。', '開頭是 b 的音，結尾是 k 的音。'],
  { concept: '存錢、開戶頭可以去 bank（銀行）', ref: VOC });
q('L01-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("My mom is going to the park, and I'm going to the bookstore.", 0.9), '媽媽要去公園，我要去書店。',
  [['媽媽要去銀行，我要去麵包店。', '細節聽錯', '兩個地方都聽錯了'], ['媽媽要去銀行，我要去書店。', '音近字', '把 park 聽成 bank'], ['媽媽要去公園，我要去麵包店。', '音近字', '把 bookstore 聽成 bakery']],
  ['句子說了兩個人，分開聽。', 'and 前面說媽媽，and 後面說我。', '媽媽要去有很多樹的地方，我要去有很多書的地方。'],
  { concept: 'My mom is going to the park（媽媽要去公園），I\'m going to the bookstore（我要去書店）', ref: SA });
q('L01-Q7', '聽力：聽短對話', '請聽對話。Eric 正要去哪裡？',
  listen("Wendy: Hi, Eric! Are you going to the supermarket? Eric: No, I'm not. I'm going to the post office. Where are you going, Wendy? Wendy: I'm going to the restaurant.", 0.9), '郵局',
  [['超級市場', '對話資訊錯置', '這是 Wendy 先猜的地方，Eric 回答 No'], ['餐廳', '對話資訊錯置', '這是 Wendy 自己要去的地方'], ['公園', '音近字', '聽到開頭是 p 的音，以為是 park']],
  ['先分清楚哪一句是 Eric 說的。', 'Eric 先說 No，後面才說他要去的地方。', '他要去的地方可以寄信。'],
  { concept: "Eric 說 No, I'm not. I'm going to the post office.，他要去郵局", ref: SB });

q('L02-Q1', '句型：正要去某個地方', '選出正確的字填入空格：「Ren and Judy ____ to the bank.」', null, 'are going',
  [['is going', 'be 動詞混淆', 'Ren and Judy 是兩個人，不能用 is'], ['are go', '動詞形式混淆', 'are 後面的 go 要加 ing'], ['is go', 'be 動詞混淆', 'be 動詞和 go 的形式都不對']],
  ['先數一數主詞有幾個人。', 'Ren and Judy 可以換成 they。', '說「正要去」，go 的後面要加上什麼？'],
  { concept: 'Ren and Judy 是兩個人，用 are；說正要去某個地方，用 are going to', ref: SA });
q('L02-Q2', '句型：問要去哪裡', '看回答，選出正確的字填入空格：「A: ____ they going? B: They\'re going to the bookstore.」', null, 'Where are',
  [['What are', '疑問詞混淆', '回答是地點，問地點不用 What'], ['Where is', 'be 動詞混淆', '疑問詞對了，但是 they 要用 are'], ['What is', '疑問詞混淆', '疑問詞和 be 動詞都不對']],
  ['看回答，說的是東西、人，還是地點？', '問地點要用哪一個疑問詞？', 'they 要配 am、is 還是 are？'],
  { concept: '回答是地點 the bookstore，用 Where 來問；they 要用 are', ref: SA });
q('L02-Q3', '句型：回答是不是要去', 'Sally 正要去公園。有人問她：「Are you going to the hospital?」她要怎麼回答？', null, "No, I'm not. I'm going to the park.",
  [["Yes, I am. I'm going to the park.", '簡答不一致', '她不是要去醫院，不能回答 Yes'], ["No, I'm not. I'm going to the hospital.", '前後不一致', '說了不是，後面卻又說要去醫院'], ["Yes, I am. I'm going to the hospital.", '簡答不一致', '這是正要去醫院的人才會說的']],
  ['先決定要回答 Yes 還是 No。', '問的地方和她要去的地方一樣嗎？', '後面那一句要說出她真正要去的地方。'],
  { concept: "不是要去醫院，先說 No, I'm not.，再說出自己要去的地方 I'm going to the park.", ref: SB });
q('L02-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'My brother is going to the supermarket.',
  [['My brother are going to the supermarket.', 'be 動詞混淆', 'My brother 是一個人，不能用 are'], ['My brother is going the supermarket.', '漏字', 'going 和地點的中間少了 to'], ['My brother are going the supermarket.', '兩處錯誤', 'be 動詞不對，也少了 to']],
  ['My brother 可以換成 he，要配哪一個 be 動詞？', '再看 going 和地點的中間，少了什麼字？', '比比看課本的句子 I\'m going to the park.，每個字都要有。'],
  { concept: 'My brother 是一個人，用 is；going 後面要有 to，才接地點', ref: LB });
q('L02-Q5', '文法：分清楚三種問句', '有人問：「What is he doing?」哪一個是合適的回答？', null, "He's reading a book.",
  [["He's in the bookstore.", '疑問詞混淆', '這是在回答 Where is he?（他在哪裡）'], ["He's my brother.", '疑問詞混淆', '這是在回答 Who is he?（他是誰）'], ["He's nine years old.", '疑問詞混淆', '這是在回答 How old is he?（他幾歲）']],
  ['先看疑問詞：What 和 Where 問的不一樣。', '這一句問的是他「正在做什麼」。', '找一句說出動作的回答，不是說地點，也不是介紹他是誰。'],
  { concept: "What is he doing? 問正在做什麼，回答要說動作：He's reading a book.（他正在看書）", ref: GT });
q('L02-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('Where is your brother going?', 0.9), "He's going to the hospital.",
  [["I'm going to the hospital.", '人稱混淆', '問的是 your brother，不是問你自己'], ["He's in the bookstore.", '疑問詞混淆', '這是在回答他「在哪裡」，不是「要去哪裡」'], ["I'm in the bookstore.", '人稱混淆', '人不對，也沒有回答要去哪裡']],
  ['先聽問的是誰。', '問的是你的哥哥或弟弟，回答要用哪一個字開頭？', '句子的最後還有 going，問的是他正要去的地方。'],
  { concept: "Where is your brother going? 問他要去哪裡，回答 He's going to the hospital.", ref: SA });
q('L02-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['名字', '現在在哪裡', '正要去哪裡'], [['Bob', 'park', 'bakery'], ['Jane', 'bakery', 'bank'], ['David', 'bank', 'park']], '他們要去哪裡？'), 'Jane is going to the bank.',
  [['Bob is going to the park.', '表格讀錯', 'park 是 Bob 現在在的地方，他要去的是 bakery'], ['David is going to the bank.', '表格讀錯', 'bank 是 David 現在在的地方，他要去的是 park'], ['David is going to the bakery.', '表格讀錯', 'bakery 是 Bob 要去的地方，不是 David']],
  ['is going to 說的是現在在的地方，還是要去的地方？', '先找到名字那一列，再看最右邊那一欄。', '一句一句對，小心不要看成中間那一欄。'],
  { concept: 'Jane 那一列，「正要去哪裡」是 bank，所以 Jane is going to the bank. 正確', ref: GT });

q('L03-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪兩個字母？', listen('black', 0.8), 'bl',
  [['pl', '音近混淆', 'pl 開頭的 p 是氣音，像 plane'], ['gl', '音近混淆', 'gl 開頭是 g 的音，像 glad'], ['cl', '音近混淆', 'cl 開頭是 c 的音，像 clean']],
  ['四個選項的第二個字母都是 l，只要聽第一個音。', '開頭的音，兩片嘴唇先閉起來，喉嚨會振動。', '這個字是一種顏色。晚上關了燈，看到的就是這個顏色。'],
  { concept: '念的是 black（黑色的），開頭是 bl，和 block 一樣', ref: PH });
q('L03-Q2', '聽力：找出開頭不同的字', '請聽三個英文字。哪一個字的開頭和另外兩個不同？', listen('plant. clean. play.', 0.75), '第二個字',
  [['第一個字', '音近混淆', '第一個字是 plant，開頭和第三個字 play 一樣，都是 pl'], ['第三個字', '音近混淆', '第三個字是 play，開頭和第一個字 plant 一樣，都是 pl'], ['三個字都一樣', '音近混淆', '沒有聽出第二個字 clean 的開頭是 cl，不是 pl']],
  ['每個字只注意最前面的音，可以按「慢速播放」。', '跟著念念看：開頭的音，有的要先閉起嘴唇，有的不用。', '有兩個字的開頭要閉嘴唇，有一個不用。不用閉的是第幾個？'],
  { concept: '念的是 plant、clean、play。plant 和 play 的開頭是 pl，clean 的開頭是 cl', ref: PH });
q('L03-Q3', '聽力：填入開頭的字母', '請聽英文，你聽到的字是「玻璃杯」。「____ass」的空格要填哪兩個字母？', listen('glass', 0.75), 'gl',
  [['cl', '拼讀混淆', '填 cl 是 class（班級），第一個音是氣音，喉嚨不振動'], ['gr', '拼讀混淆', '填 gr 是 grass（草），第二個音要捲舌'], ['pl', '拼讀混淆', 'pl 是 plant 的開頭，第一個音要閉嘴唇']],
  ['先聽第一個音：嘴唇要不要閉起來？喉嚨有沒有振動？', '再聽第二個音：舌頭要不要捲起來？', '念第二個音的時候，舌尖會碰到上排牙齒的後面，不用捲舌。'],
  { concept: '念的是 glass（玻璃杯），開頭是 gl，和 glad 一樣', ref: PH });
q('L03-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('clay', 0.8), 'clay',
  [['play', '音近字', '後面的音一樣，開頭是 p 的音'], ['plane', '音近字', '母音很像，但開頭是 p，結尾還有 n 的音'], ['class', '音近字', '開頭一樣，後面的母音和結尾不一樣']],
  ['先聽開頭，再聽後面的母音。', '後面的母音和 day 一樣。', '開頭和 clean 一樣，可以用它捏出各種形狀。'],
  { concept: '念的是 clay（黏土）：開頭是 cl，後面的 ay 和 day 一樣', ref: PH });
const cat = passage("I'm Coco, a little cat. It's Sunday morning. Everyone is busy. Dad is going to the post office. Mom is going to the supermarket. Wendy and Bob are going to the park with a ball. Where am I going? I'm going to my bed. I like quiet Sundays!");
q('L03-Q5', '閱讀：找出事實', '依上面的短文，誰要去公園？', cat, 'Wendy and Bob',
  [['Dad and Bob', '細節讀錯', '爸爸要去的是 post office'], ['Dad and Wendy', '細節讀錯', '爸爸要去的是 post office，和 Wendy 一起去的是 Bob'], ['Mom and Bob', '細節讀錯', '媽媽要去的是 supermarket']],
  ['在短文裡找到 park 這個字。', '看 park 那一句的最前面，寫的是誰？', '那一句還說他們帶著一顆球。'],
  { concept: '短文說 Wendy and Bob are going to the park with a ball.，要去公園的是 Wendy 和 Bob', ref: 'Unit 1 Reading（課本 pp.26–27）' });
q('L03-Q6', '閱讀技巧：找出細節', '想知道「這篇短文是誰在說話」，要看哪一句？', cat, "I'm Coco, a little cat.",
  [["It's Sunday morning.", '細節混淆', '這一句說的是時間'], ['Everyone is busy.', '細節混淆', '這一句說大家都很忙，沒有說是誰在說話'], ["I'm going to my bed.", '細節混淆', '這一句說的是要去哪裡，沒有說自己是誰']],
  ['找一句介紹自己的話。', '介紹自己常常放在短文的哪裡？', '那一句說出了名字，也說出是哪一種動物。'],
  { concept: "第一句 I'm Coco, a little cat. 說出名字和身分，所以是小貓 Coco 在說話", ref: 'Reading Skills：Find Details（課本 pp.10–11）、Unit 1 Reading（課本 pp.26–27）' });
q('L03-Q7', '故事：發生了什麼事', '這題問的是課本的故事。Jello 帶小狗 Lucky 出門，本來要去公園。Lucky 把她帶到哪裡？她在那裡看到什麼？', null, '麵包店，看到她想要的蛋糕',
  [['書店，看到她想要的故事書', '故事細節混淆', '說要去書店的是 Amy，不是 Lucky'], ['麵包店，看到正在買麵包的 Amy', '故事細節混淆', '地點對了，但是她看到的是蛋糕'], ['書店，看到正在買書的 Amy', '故事細節混淆', '地點和看到的都記錯了']],
  ['那一天是 Jello 的什麼日子？', 'Jello 問：Where are you going, Lucky? 接著她看著櫥窗。', '她說 I want that ... for my birthday.，生日最想要的是什麼？'],
  { concept: '故事裡 Lucky 想去 bakery，Jello 看到一個很棒的蛋糕，說 I want that cake for my birthday.', ref: 'Unit 1 Story（課本 pp.17–19）' });
save();
