// 五下英語 Unit 3 A New Friend（en5b-08～10）。題目改這支再重跑：node drafts/en5b/build-U3.mjs
// Story pp.47–49、Vocabulary pp.50–51、Sentence A p.52、Sentence B p.53、Grammar Tips p.54、Reading pp.55–57、Phonics pp.58–59
// like swimming、like to swim 也是對的英文，不當錯誤選項。
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U3');
const VOC = 'Unit 3 Vocabulary（課本 pp.50–51）', SA = 'Unit 3 Sentence A（課本 p.52）', SB = 'Unit 3 Sentence B（課本 p.53）', GT = 'Unit 3 Grammar Tips（課本 p.54）', SO = 'Unit 3 Phonics（課本 pp.58–59）';

q('L08-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的活動。', listen('go hiking', 0.8), 'go hiking',
  [['go biking', '音近字', '後面聽起來一樣，但開頭是 b 的音'],
   ['go camping', '音近字', '結尾都是 ing，但中間的音不同'],
   ['go shopping', '音近字', '結尾都是 ing，但開頭是 sh 的音']],
  ['第一個字都一樣，注意聽第二個字的開頭。', '第二個字開頭是輕輕吐氣的音。', '開頭和 hat 一樣。'],
  { concept: '念的是 go hiking（去健行），hiking 開頭是 h 的音；go biking（去騎腳踏車）的 biking 開頭是 b 的音', ref: VOC });
q('L08-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的活動。', listen('go shopping', 0.8), 'go shopping',
  [['go swimming', '音近字', '開頭是 s 的音，不是 sh 的音'],
   ['go camping', '音近字', '中間都有 p 的音，但開頭是 c'],
   ['go hiking', '音近字', '結尾都是 ing，但前面不同']],
  ['第一個字都一樣，注意聽第二個字的開頭。', '開頭的音，像叫人安靜時的「噓」。', '這個活動要帶錢包。'],
  { concept: '念的是 go shopping（去購物），shopping 開頭是 sh 的音', ref: VOC });
q('L08-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('listen to music', 0.8), '聽音樂',
  [['看電視', '中文意思混淆', '看電視是 watch TV'],
   ['打籃球', '中文意思混淆', '打籃球是 play basketball'],
   ['去游泳', '中文意思混淆', '去游泳是 go swimming']],
  ['一共念了三個字，開頭的動詞是什麼？', '最後一個字，是學校的一門課。', '做這件事要用耳朵。'],
  { concept: '念的是 listen to music（聽音樂），listen 後面要接 to', ref: VOC });
q('L08-Q4', '字彙：看中文選英文', '「去露營」的英文是哪一個？', null, 'go camping',
  [['go hiking', '中文意思混淆', 'go hiking 是去健行'],
   ['go swimming', '中文意思混淆', 'go swimming 是去游泳'],
   ['go shopping', '中文意思混淆', 'go shopping 是去購物']],
  ['Amy 和 Emma 就是在做這個活動時認識的。', '這個活動常常要搭帳篷過夜。', '第二個字的開頭是 c。'],
  { concept: '去露營是 go camping', ref: VOC });
q('L08-Q5', '字彙：看情境選活動', 'Helen 的袋子裡有泳衣、蛙鏡和毛巾，她正要出門。她最可能要去做什麼？', null, 'go swimming',
  [['go hiking', '情境不合', '健行要帶水壺、穿好走的鞋子，不用穿泳衣'],
   ['go camping', '情境不合', '露營要帶帳篷和睡袋'],
   ['play basketball', '情境不合', '打籃球要帶球，不用戴蛙鏡']],
  ['把線索找出來：她帶了哪些東西？', '這些東西都是在水裡活動時用的。', '第二個字的開頭是 sw。'],
  { concept: '泳衣、蛙鏡、毛巾都是 go swimming（去游泳）要帶的東西', ref: VOC });
q('L08-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Dev likes to go hiking, but his dad likes to listen to music.', 0.9), 'Dev 喜歡去健行，他爸爸喜歡聽音樂。',
  [['Dev 喜歡去健行，他爸爸喜歡看電視。', '細節聽錯', '前半句聽對了，但沒聽清楚爸爸的活動'],
   ['Dev 喜歡騎腳踏車，他爸爸喜歡聽音樂。', '音近字', '把 hiking 聽成 biking'],
   ['Dev 喜歡騎腳踏車，他爸爸喜歡看電視。', '細節聽錯', '兩個活動都沒聽清楚']],
  ['句子說了兩個人，分開聽。', 'but 前面說 Dev，後面說他爸爸。', 'Dev 的活動開頭是 h 的音；爸爸的活動要用耳朵。'],
  { concept: 'Dev 喜歡 go hiking（去健行），他爸爸喜歡 listen to music（聽音樂）', ref: SB });
q('L08-Q7', '聽力：聽短對話', '請聽對話。John 有空的時候喜歡做什麼？',
  listen("Alice: Do you like to play basketball in your free time, John? John: No, I don't. I like to go camping with my family. How about you? Alice: I like to go swimming.", 0.9), '去露營',
  [['打籃球', '對話資訊錯置', '這是 Alice 問的活動，John 回答 No'],
   ['去游泳', '對話資訊錯置', '這是 Alice 自己喜歡的活動'],
   ['去購物', '中文意思混淆', '去購物是 go shopping，對話沒有說到']],
  ['先分清楚哪一句是 John 說的。', 'John 先說 No，後面才說他喜歡什麼。', '他和家人一起做的活動，開頭是 c 的音。'],
  { concept: "John 說 No, I don't. I like to go camping with my family.，他喜歡去露營", ref: SB });

q('L09-Q1', '句型：喜歡做的事', '選出正確的字填入空格：「Penny ____ shopping in her free time.」', null, 'likes to go',
  [['like to go', '第三人稱混淆', 'Penny 是一個人，like 要加 s'],
   ['likes to goes', '動詞形式混淆', 'to 後面的 go 用原形，不加 es'],
   ['like to goes', '第三人稱混淆', '該加的地方沒加，不該加的地方加了']],
  ['先看主詞：Penny 可以換成 I 還是 she？', '第一個動詞要跟著主詞變。', '再看 to 後面的動詞，要用原形。'],
  { concept: 'Penny 是第三人稱單數，用 likes；to 後面的動詞用原形 go', ref: SA });
q('L09-Q2', '句型：問別人有空時做什麼', '依序選出兩個空格的字：「What ____ Raj ____ to do in his free time?」', null, 'does／like',
  [['do／like', '第三人稱混淆', 'Raj 是一個人，要用 does'],
   ['does／likes', '助動詞後用原形', '前面已經有 does，like 不能再加 s'],
   ['do／likes', '第三人稱混淆', '兩個字都用錯了']],
  ['先看問的是誰：Raj 是一個人。', '想一想，he 要搭配哪一個助動詞？', '助動詞已經變化了，後面的動詞用原形。'],
  { concept: 'Raj 是第三人稱單數，問句用 does；does 後面的動詞用原形 like', ref: SA });
q('L09-Q3', '句型：簡答和補充', 'Bill 不喜歡露營，他喜歡看電視。有人問他：「Do you like to go camping in your free time?」他要怎麼回答？', null, "No, I don't. I like to watch TV.",
  [['Yes, I do. I like to watch TV.', '簡答不一致', '他不喜歡露營，不能回答 Yes'],
   ["No, I don't. I like to go camping.", '前後不一致', '說了不喜歡，後面卻又說喜歡露營'],
   ['Yes, I do. I like to go camping.', '簡答不一致', '這是喜歡露營的人才會說的']],
  ['先決定要回答 Yes 還是 No。', '後面那一句，要說出他真正喜歡的事。', '他喜歡的事，在家裡客廳就可以做。'],
  { concept: "不喜歡就先說 No, I don't.，再說出自己喜歡的事：I like to watch TV.", ref: SB });
q('L09-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'I like to go hiking with my mom.',
  [['I like go hiking with my mom.', '漏字', 'like 和 go 中間少了 to'],
   ['I like to go to hiking with my mom.', '搭配混淆', 'hiking 是活動，不是地點，前面不加 to'],
   ['I like go to hiking with my mom.', '搭配混淆', 'to 放錯了位置']],
  ['這四句只差在 to 的位置和數量。', '先看 like 和 go 中間，需要 to 嗎？', '再看 hiking 是地點還是活動？活動直接接在 go 後面。'],
  { concept: 'like to 後面接原形動詞 go；hiking 是活動，直接說 go hiking', ref: `${SA}、${GT}` });
q('L09-Q5', '文法：go to 和 go', '依序選出兩個空格的字：「On Sundays, I ____ swimming, and my parents ____ the supermarket.」', null, 'go／go to',
  [['go to／go', '搭配混淆', '兩個放反了，swimming 是活動，supermarket 是地點'],
   ['go／go', '搭配混淆', 'the supermarket 是地點，前面要有 to'],
   ['go to／go to', '搭配混淆', 'swimming 是活動，前面不加 to']],
  ['看空格後面的字：哪一個是活動？哪一個是地點？', '「去某個地點」，要多一個表示方向的小字。', '這個小字也出現在 ____ the park 前面。'],
  { concept: '去地點用 go to（go to the supermarket）；去做活動用 go 加上 -ing 的字（go swimming）', ref: GT });
q('L09-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('What does Alice like to do in her free time?', 0.9), 'She likes to go swimming.',
  [['I like to go swimming.', '人稱混淆', '問的是 Alice，要用 She 回答，不是說自己'],
   ['She was at home last night.', '問句類型混淆', '這是回答昨晚在哪裡，不是喜歡做什麼'],
   ['I was at home last night.', '問句類型混淆', '問的不是自己，也不是問昨晚在哪裡']],
  ['先聽開頭的疑問詞，問的是「什麼」。', '再聽問的是誰：是你，還是 Alice？', '回答要說出一個活動，而且用 She 開頭。'],
  { concept: '問 What does Alice like to do …?，要用 She likes to 說出她喜歡的活動', ref: SA });
q('L09-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['名字', '喜歡', '不喜歡'], [['Alice', 'go camping', 'watch TV'], ['Dev', 'watch TV', 'go hiking'], ['Helen', 'go hiking', 'go camping']], '休閒活動小調查'), "Dev doesn't like to go hiking.",
  [["Alice doesn't like to go camping.", '表格讀錯', 'go camping 在 Alice 的「喜歡」那一欄'],
   ['Helen likes to go camping.', '表格讀錯', 'go camping 在 Helen 的「不喜歡」那一欄'],
   ['Alice likes to watch TV.', '表格讀錯', 'watch TV 在 Alice 的「不喜歡」那一欄']],
  ['先看句子說的是誰，找到那一列。', "再看句子是 likes 還是 doesn't like，找到那一欄。", '人、喜歡或不喜歡、活動，三樣都要對。'],
  { concept: "Dev 那一列，「不喜歡」是 go hiking，所以 Dev doesn't like to go hiking. 正確", ref: SB });

q('L10-Q1', '聽力：聽音辨字母念法', '請聽英文。這個字的開頭是字母 c，在這裡念哪一個音？', listen('city', 0.8), 's 的音',
  [['k 的音', '軟硬音混淆', 'c 在 cat、cup 裡才念 k 的音'],
   ['sh 的音', '音近混淆', 'sh 的音嘴脣要往前噘，像 shop'],
   ['ch 的音', '拼字規則混淆', 'c 和 h 在一起時才常念這個音，像 chair']],
  ['跟著念一次，注意開頭的音。', '這個字是「城市」，c 後面接的是 i。', '開頭的音和 sun 一樣。'],
  { concept: '念的是 city（城市）。這一課的例字裡，c 後面接 e、i、y 時，念 s 的音', ref: SO });
q('L10-Q2', '發音：找出開頭不同的字', '下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。', SAY, 'cent',
  [['cap', '軟硬音混淆', 'cap 的 c 念 k 的音，和另外兩個字一樣'],
   ['cot', '軟硬音混淆', 'cot 的 c 念 k 的音，和另外兩個字一樣'],
   ['cup', '軟硬音混淆', 'cup 的 c 念 k 的音，和另外兩個字一樣']],
  ['四個字都是 c 開頭，要聽念法，不要只看拼字。', '看看 c 後面接的是哪一個字母。', '這一課的例字裡，c 後面接 e、i、y 時念法會變。'],
  { concept: 'cap、cot、cup 的 c 念 k 的音；cent 的 c 後面接 e，念 s 的音', ref: SO });
q('L10-Q3', '發音：找出相同的念法', '哪一個字裡的 c，念法和 dance 的 c 一樣？可以按喇叭聽每個字。', SAY, 'rice',
  [['cat', '軟硬音混淆', 'cat 的 c 後面接 a，念 k 的音'],
   ['cold', '軟硬音混淆', 'cold 的 c 後面接 o，念 k 的音'],
   ['cup', '軟硬音混淆', 'cup 的 c 後面接 u，念 k 的音']],
  ['先念 dance，聽聽 c 念什麼音。', 'dance 的 c 後面接的是哪一個字母？', '找一個 c 後面也接同一個字母的字。'],
  { concept: 'dance 和 rice 的 c 後面都接 e，念 s 的音', ref: SO });
q('L10-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('cup', 0.8), 'cup',
  [['cap', '短母音混淆', '開頭和結尾一樣，中間是短音 a'],
   ['cot', '短母音混淆', '開頭一樣，中間是短音 o，結尾是 t'],
   ['cat', '短母音混淆', '開頭一樣，中間是短音 a，結尾是 t']],
  ['開頭都一樣，注意聽中間和結尾。', '結尾是 p 的音。', '中間的母音和 sun 一樣。'],
  { concept: '念的是 cup（杯子），中間是短音 u；cap（帽子）中間是短音 a', ref: SO });
const wk = passage("It's Saturday morning. Bill has a big bag. There is a tent in it. His mom and dad are in the car. \"Let's go!\" says Dad.\nHelen is at home. She isn't watching TV. She's listening to pop music, and her feet are moving!\nRaj is at the door. He has a towel and goggles in his bag. But look! It's raining hard. \"Oh no! Not today!\" says Raj.\n（tent 帳篷　towel 毛巾　goggles 蛙鏡）");
q('L10-Q5', '閱讀：找出事實', '依上面的短文，Helen 現在在做什麼？', wk, '在家聽音樂',
  [['在家看電視', '細節讀錯', "短文說 She isn't watching TV，她沒有在看電視"],
   ['在車上聽音樂', '人物混淆', '在車上的是 Bill 的爸爸媽媽'],
   ['在車上看電視', '細節讀錯', '地點和活動都不對']],
  ['找到 Helen 的那一段。', "有一句是 isn't，表示「沒有在做」，不要看反了。", 'She\'s 後面那個字，做的時候要用耳朵。'],
  { concept: "短文說 Helen is at home. … She's listening to pop music，她在家聽流行音樂", ref: 'Unit 3 Vocabulary（課本 p.50）、Reading（課本 pp.55–57）' });
q('L10-Q6', '閱讀技巧：推論', '從上面的短文推論，Raj 為什麼說「Not today!」？', wk, '他想去游泳，但是雨下得很大',
  [['他想去游泳，但是忘了帶蛙鏡', '細節讀錯', '蛙鏡（goggles）就在他的袋子裡'],
   ['他想去露營，但是雨下得很大', '人物混淆', '有帳篷的是 Bill，不是 Raj'],
   ['他想去露營，但是忘了帶帳篷', '細節讀錯', '帳篷是 Bill 的，短文沒有說 Raj 忘了帶東西']],
  ['短文沒有直接說，要從線索想出來。', '線索一：他的袋子裡有什麼？這些東西用來做什麼？', '線索二：But look! 後面說了什麼天氣？'],
  { concept: '毛巾和蛙鏡是游泳用的東西，外面又下大雨，把兩個線索合起來，最可能是今天不能去游泳了', ref: 'Reading Skills：Make Inferences（課本 p.11）' });
q('L10-Q7', '故事：認識故事內容', '這題問的是課本的故事。Unit 3 的故事最後，Amy 對 Emma 說：「Nice to see you again.」為什麼要說 again（再一次）？', null, '她們兩天前在露營地就認識了',
  [['她們兩天前在籃球場就認識了', '故事細節混淆', '她們認識的地方不是籃球場'],
   ['她們從小就在印度一起長大', '故事細節混淆', 'Emma 來自印度，但 Amy 不是'],
   ['她們從小就是住隔壁的鄰居', '故事細節混淆', '故事沒有說她們是鄰居']],
  ['回想故事開頭，Amy 和爸爸在哪裡？', '那天晚上，兩個女孩一起看星星、聽音樂。', 'Emma 走進教室的時候，故事寫了 Two days later。'],
  { concept: 'Amy 和 Emma 在露營地（campsite）認識，兩天後（Two days later）Emma 轉到 Amy 班上，所以說 again', ref: 'Unit 3 Story（課本 pp.48–49）' });
save();
