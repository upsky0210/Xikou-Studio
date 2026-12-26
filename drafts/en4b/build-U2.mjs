// 四下英語 Unit 2 City Adventure（en4b-04～06）。題目改這支再重跑：node drafts/en4b/build-U2.mjs
// Story pp.31–33、Vocabulary pp.34–35、Sentence A p.36、Sentence B p.37、Grammar p.38、Reading pp.39–41、Phonics pp.42–43
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U2');
const VOC = 'Unit 2 Vocabulary（課本 pp.34–35）';
const SA = 'Unit 2 Sentence A（課本 p.36）', SB = 'Unit 2 Sentence B（課本 p.37）', GT = 'Unit 2 Grammar Tips（課本 p.38）', PH = 'Unit 2 Phonics（課本 pp.42–43）';

q('L04-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的交通工具。', listen('scooter', 0.8), 'scooter',
  [['car', '音近字', '聽到 c 的音就選了，沒有聽到前面的 s'], ['taxi', '音近字', '都是兩個音節，沒有聽清楚開頭'], ['bus', '音近字', '聽到 s 的音就選了，但 bus 的 s 在結尾']],
  ['先聽開頭的音。', '開頭是 s 的音，和 school 的開頭一樣。', '它有兩個輪子，要加油或充電才會跑。'],
  { concept: '念的是 scooter（機車），開頭是 sc，和 school 的開頭一樣', ref: VOC });
q('L04-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的交通工具。', listen('train', 0.8), 'train',
  [['plane', '音近字', '中間的母音和結尾一樣，開頭不一樣'], ['taxi', '音近字', '開頭都是 t，後面的音不一樣'], ['bike', '音近字', '只聽到是一個音節就選了']],
  ['先聽有幾個音節，再聽開頭。', '開頭有兩個音連在一起，第二個音要捲舌。', '它在鐵軌上跑，有很多節車廂。'],
  { concept: '念的是 train（火車），開頭是 tr；plane 的開頭是 pl', ref: VOC });
q('L04-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('plane', 0.8), '飛機',
  [['火車', '音近字', '火車是 train，中間的母音和結尾一樣，開頭不同'], ['腳踏車', '字義混淆', '腳踏車是 bike'], ['機車', '字義混淆', '機車是 scooter，有兩個音節']],
  ['先聽開頭的音。', '開頭和 play 一樣，嘴唇要先閉起來。', '去澎湖、去國外，常常會搭它。'],
  { concept: '念的是 plane（飛機），開頭是 pl', ref: VOC });
q('L04-Q4', '字彙：看中文選英文', '「計程車」的英文是哪一個？', null, 'taxi',
  [['car', '字義混淆', 'car 是汽車，說的是一般的車子'], ['bus', '字義混淆', 'bus 是公車，有固定的站牌'], ['MRT', '字義混淆', 'MRT 是捷運，要到車站搭']],
  ['在台灣，這種車子大多是黃色的。', '它的中文外號「小黃」，英文念起來有兩個音節。', '開頭是 t 的音，裡面有一個字母 x。'],
  { concept: '計程車是 taxi，有兩個音節', ref: VOC });
q('L04-Q5', '字彙：看說明選交通工具', '它在自己的軌道上跑，有時候在地底下，有時候在高架橋上。每隔幾分鐘就有一班，不會遇到塞車。這是哪一種交通工具？', null, 'MRT',
  [['bus', '字義混淆', '公車在馬路上跑，會遇到塞車'], ['taxi', '字義混淆', '計程車在馬路上跑，也沒有固定的班次'], ['scooter', '字義混淆', '機車在馬路上騎，沒有軌道']],
  ['先找線索：它在哪裡跑？', '有軌道的，就不會在馬路上塞車。', '它的英文是三個大寫字母。'],
  { concept: '在軌道上跑、有時候在地底下的是 MRT（捷運）', ref: VOC });
q('L04-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("We can get to the zoo by bus. We can't get there by bike.", 0.85), '可以搭公車去動物園，不能騎腳踏車去。',
  [['可以騎腳踏車去動物園，不能搭公車去。', '細節聽錯', '兩種交通工具的可以和不能聽反了'], ['可以搭公車去公園，不能騎腳踏車去。', '細節聽錯', '地點聽錯了，zoo 是動物園'], ['可以騎腳踏車去公園，不能搭公車去。', '細節聽錯', '地點和交通工具都聽錯了']],
  ['有兩句話，分開聽。', '第一句說可以怎麼去，第二句說不能怎麼去。', '第一句的地點有很多動物，交通工具有很多座位。'],
  { concept: "We can get to the zoo by bus（可以搭公車去動物園），can't get there by bike（不能騎腳踏車去）", ref: SB });
q('L04-Q7', '聽力：聽短對話', '請聽對話。他們可以怎麼去 Sunny Park？',
  listen("Jane: Can we get to Sunny Park by bike, David? David: No, we can't. It's too far away. Jane: How can we get there? David: We can get there by train. Jane: Great! Let's go!", 0.9), '搭火車',
  [['騎腳踏車', '對話資訊錯置', '這是 Jane 先問的，David 說太遠了，不行'], ['搭飛機', '音近字', '把 train 聽成 plane'], ['搭公車', '細節聽錯', '對話裡沒有說到公車']],
  ['Jane 先問了一種，David 回答可以還是不可以？', "聽到 No, we can't. 以後，再往下聽。", '第二種交通工具在鐵軌上跑。'],
  { concept: 'David 說 We can get there by train.，可以搭火車去', ref: SB });

q('L05-Q1', '句型：可以怎麼去', '選出正確的字填入空格：「Sally ____ there by train.」', null, 'can get',
  [['cans get', '動詞形式混淆', 'can 不會因為主詞是一個人就加 s'], ['can gets', '動詞形式混淆', 'can 後面的動詞用原形，不加 s'], ['cans gets', '動詞形式混淆', '兩個字都不能加 s']],
  ['Sally 是一個人。can 要不要跟著改變？', '不管主詞是誰，can 的樣子都一樣。', 'can 後面的動詞要用原來的樣子。'],
  { concept: '不管主詞是誰，都用 can，後面接原形動詞 get', ref: GT });
q('L05-Q2', '句型：問怎麼去', '看回答，選出正確的字填入空格：「A: ____ can we get to the night market? B: We can get there by bus.」', null, 'How',
  [['Where', '疑問詞混淆', 'Where 問地點，但是回答說的是交通工具'], ['What', '疑問詞混淆', 'What 問東西，不能用來問方法'], ['Who', '疑問詞混淆', 'Who 問人']],
  ['看回答 by bus，說的是地點，還是方法？', '問「怎麼去」，要用哪一個疑問詞？', '這個字也用在 ____ are you? 裡。'],
  { concept: '回答是 by bus（搭公車），問的是方法，用 How', ref: SA });
q('L05-Q3', '句型：回答可不可以', '醫院太遠了，不能騎腳踏車去，要搭計程車。有人問：「Can we get to the hospital by bike?」要怎麼回答？', null, "No, we can't. We can get there by taxi.",
  [['Yes, we can. We can get there by taxi.', '簡答不一致', '不能騎腳踏車去，不能回答 Yes'], ["No, we can't. We can get there by bike.", '前後不一致', '說了不行，後面卻又說可以騎腳踏車去'], ['Yes, we can. We can get there by bike.', '簡答不一致', '題目說太遠了，不能騎腳踏車去']],
  ['先決定要回答 Yes 還是 No。', '問的是 by bike，題目說可以嗎？', '後面那一句要說出真正可以去的方法。'],
  { concept: "不能騎腳踏車去，先說 No, we can't.，再說可以怎麼去：We can get there by taxi.", ref: SB });
q('L05-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'We can get to the bank by car.',
  [['We can get to the bank by a car.', '多字', 'by 後面直接接交通工具，不加 a'], ['We can get the bank by car.', '漏字', 'get 和地點的中間少了 to'], ['We can get the bank by a car.', '兩處錯誤', '少了 to，by 後面又多了 a']],
  ['先看 get 和地點的中間，要不要有 to？', '再看 by 的後面，要不要有 a？', '比比看課本的句子：We can get to the park by bike.'],
  { concept: '「到某個地方」是 get to；「搭什麼車」是 by 直接加交通工具，不用 a', ref: SA });
q('L05-Q5', '文法：把錯的地方改對', '「He can gets to the zoo by taxi.」這一句有一個字要改，怎麼改才對？', null, '把 gets 改成 get',
  [['把 can 改成 cans', '動詞形式混淆', 'can 不加 s，這樣反而多一個錯'], ['把 He 改成 They', '動詞形式混淆', '主詞換成 They，can 後面還是不能用 gets'], ['把 by 改成 at', '介系詞混淆', '搭什麼交通工具用 by，這個字沒有錯']],
  ['先看 can 後面的那個字。', 'can 後面的動詞，要用原來的樣子。', '主詞是 He 的時候，can 後面的動詞要不要加 s？'],
  { concept: 'can 後面接原形動詞，所以 gets 要改成 get；主詞是誰都一樣', ref: GT });
q('L05-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('How can they get to the hospital?', 0.9), 'They can get there by MRT.',
  [['Yes, they can get there.', '問句類型混淆', '用 How 問方法，不能用 Yes 回答'], ["I'm going to the hospital.", '人稱混淆', '問的是 they（他們），不是問你，也沒有說怎麼去'], ["They're going to the hospital.", '疑問詞混淆', '這是在回答要去哪裡，沒有說怎麼去']],
  ['先聽第一個字，是問地點、時間，還是方法？', '問方法，回答要說出搭什麼交通工具。', '問的是他們，回答要用哪一個字開頭？'],
  { concept: 'How can they get to …? 問他們可以怎麼去，回答 They can get there by MRT.', ref: SA });
q('L05-Q7', '句型：看表格選句子', '上表是從學校出發的方法，○ 表示可以，× 表示不可以。哪一句正確？',
  table(['地點', 'bus', 'MRT', 'bike'], [['zoo', '○', '○', '×'], ['night market', '○', '×', '○'], ['bank', '×', '○', '○']], '從學校可以怎麼去？'), 'We can get to the zoo by MRT.',
  [['We can get to the night market by MRT.', '表格讀錯', 'night market 那一列，MRT 是 ×'], ["We can't get to the night market by bus.", '表格讀錯', 'night market 那一列，bus 是 ○，可以搭公車去'], ["We can't get to the zoo by bus.", '表格讀錯', 'zoo 那一列，bus 是 ○，可以搭公車去']],
  ['先看句子說的是哪個地點，找到那一列。', '再看是 bus、MRT 還是 bike，找到那一格是 ○ 還是 ×。', "句子有 can 的要對到 ○，有 can't 的要對到 ×。"],
  { concept: 'zoo 那一列，MRT 是 ○，所以 We can get to the zoo by MRT. 正確', ref: SB });

q('L06-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪兩個字母？', listen('bread', 0.8), 'br',
  [['pr', '音近混淆', 'pr 開頭的 p 是氣音，像 prince'], ['gr', '音近混淆', 'gr 開頭是 g 的音，像 grass'], ['cr', '音近混淆', 'cr 開頭是 c 的音，像 crab']],
  ['四個選項的第二個字母都是 r，只要聽第一個音。', '開頭的音，兩片嘴唇先閉起來，喉嚨會振動。', '這是一種食物，早餐常常拿它來夾蛋。'],
  { concept: '念的是 bread（麵包），開頭是 br，和 brown 一樣', ref: PH });
q('L06-Q2', '聽力：找出開頭不同的字', '請聽三個英文字。哪一個字的開頭和另外兩個不同？', listen('grass. green. crab.', 0.75), '第三個字',
  [['第一個字', '音近混淆', '第一個字是 grass，開頭和第二個字 green 一樣，都是 gr'], ['第二個字', '音近混淆', '第二個字是 green，開頭和第一個字 grass 一樣，都是 gr'], ['三個字都一樣', '音近混淆', '沒有聽出第三個字 crab 的開頭是 cr，不是 gr']],
  ['每個字只注意最前面的音，可以按「慢速播放」。', '把手放在喉嚨上，跟著念念看：開頭的音，有的會振動，有的不會。', '有兩個字的開頭會讓喉嚨振動，有一個不會。不會振動的是第幾個？'],
  { concept: '念的是 grass、green、crab。grass 和 green 的開頭是 gr，crab 的開頭是 cr', ref: PH });
q('L06-Q3', '聽力：填入開頭的字母', '請聽英文，你聽到的字是「獎品」。「____ize」的空格要填哪兩個字母？', listen('prize', 0.75), 'pr',
  [['br', '拼讀混淆', 'br 是 brown 的開頭，喉嚨會振動'], ['pl', '拼讀混淆', 'pl 是 plane 的開頭，第二個音不用捲舌'], ['cr', '拼讀混淆', 'cr 是 crab 的開頭，嘴唇不用先閉起來']],
  ['先聽第一個音：嘴唇要不要閉起來？', '嘴唇閉起來再吐氣，喉嚨不振動。再聽第二個音。', '念第二個音的時候要捲舌，舌尖不會碰到牙齒的後面。'],
  { concept: '念的是 prize（獎品），開頭是 pr，和 prince（王子）一樣', ref: PH });
q('L06-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('brown', 0.8), 'brown',
  [['crown', '音近字', '後面的音一樣，開頭是 cr'], ['crab', '音近字', '開頭是 cr，後面的母音也不一樣'], ['green', '音近字', '結尾都是 n 的音，開頭和母音不一樣']],
  ['先聽開頭，再聽中間的母音。', '開頭和 bread 一樣，中間的母音和 cow 一樣。', '這個字是一種顏色，樹幹和巧克力常常是這種顏色。'],
  { concept: '念的是 brown（棕色的）：開頭是 br，中間的 ow 和 cow 一樣', ref: PH });
const trip = passage("My name is Eric. My family is going to Green Island. How can we get there? First, we can get to Taitung by train. Then, we can get to the island by plane. On the island, we can ride bikes and see many fish. Dad has a map. I have a big hat. Let's go!");
q('L06-Q5', '閱讀：找出事實', '依上面的短文，Eric 一家人要怎麼從台東到綠島？', trip, '搭飛機',
  [['搭火車', '細節讀錯', 'by train 是到台東的方法，不是到綠島'], ['騎腳踏車', '細節讀錯', '腳踏車是到了島上以後才騎的'], ['搭公車', '細節讀錯', '短文裡沒有說到公車']],
  ['先找到 Taitung（台東）和 the island（島）這兩個地方。', 'First 說的是先到哪裡，Then 說的是接下來到哪裡。', '看 Then 那一句，by 的後面是什麼？'],
  { concept: '短文說 Then, we can get to the island by plane.，從台東到綠島是搭飛機', ref: 'Unit 2 Reading（課本 pp.39–41）' });
q('L06-Q6', '閱讀技巧：找出細節', '依上面的短文，爸爸和 Eric 各帶了什麼？', trip, '爸爸帶地圖，Eric 帶大帽子',
  [['爸爸帶地圖，Eric 帶大背包', '文意推論過度', '短文沒有說到背包'], ['爸爸帶相機，Eric 帶大帽子', '文意推論過度', '爸爸帶的是 map，短文沒有說到相機'], ['爸爸帶相機，Eric 帶大背包', '文意推論過度', '相機和背包，短文都沒有說到']],
  ['在短文的後半段找 has 和 have。', 'Dad 後面說的是爸爸，I 後面說的是 Eric 自己。', 'map 可以用來找路，hat 可以戴在頭上。'],
  { concept: 'Dad has a map.（爸爸有地圖），I have a big hat.（Eric 有一頂大帽子）', ref: 'Reading Skills：Find Details（課本 pp.10–11）、Unit 2 Reading（課本 pp.39–41）' });
q('L06-Q7', '故事：發生了什麼事', '這題問的是課本的故事。向 Kevin 問路的兩個女孩，本來想去哪裡？後來到了哪裡？', null, '想去 Wonder Park，到了 Happy Zoo',
  [['想去 Happy Zoo，到了 Wonder Park', '故事細節混淆', '兩個地方弄反了，要去 Happy Zoo 的是 Kevin 和 Jello'], ['想去 Wonder Park，到了 Sunny Bakery', '故事細節混淆', '想去的地方對了，但是她們最後遇到了 Kevin 和 Jello'], ['想去 Happy Zoo，到了 Sunny Bakery', '故事細節混淆', '兩個地方都記錯了']],
  ['兩個女孩對 Kevin 說：We\'re going to ...', 'Kevin 和 Jello 騎腳踏車去了哪裡？他們在那裡又看到誰？', '她們坐的是 101 公車，可是方向好像不對。'],
  { concept: "女孩說 We're going to Wonder Park.，最後卻在 Happy Zoo 又遇到 Kevin 和 Jello", ref: 'Unit 2 Story（課本 pp.31–33）' });
save();
