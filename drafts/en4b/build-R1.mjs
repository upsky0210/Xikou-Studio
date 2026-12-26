// 四下英語 Review 1（en4b-07，課本 pp.45–48）。題目改這支再重跑：node drafts/en4b/build-R1.mjs
import { buildUnit, listen, passage } from './build-unit.mjs';
const { q, save } = buildUnit('R1');

q('L07-Q1', '字彙：看說明選地點', '這家店的師傅每天自己揉麵、烤麵包，店裡只賣麵包和蛋糕。這是什麼地方？', null, 'bakery',
  [['supermarket', '字義混淆', '超級市場賣很多種東西，不是只賣麵包和蛋糕'], ['restaurant', '字義混淆', '餐廳是坐下來吃飯的地方'], ['bookstore', '音近字', '開頭都是 b 的音，但是 bookstore 是書店']],
  ['找出重要的線索：只賣什麼？', '這個字有三個音節。', '後半部念起來和 very 的結尾很像。'],
  { concept: '只賣麵包和蛋糕的店是 bakery（麵包店）', ref: 'Unit 1 Vocabulary（課本 pp.20–21）' });
q('L07-Q2', '字彙：看說明選交通工具', '它有兩個輪子，不用加油，也不用充電。坐在上面，兩腳輪流踩踏板就會前進。這是哪一種交通工具？', null, 'bike',
  [['scooter', '字義混淆', '機車也有兩個輪子，但是要加油或充電'], ['car', '字義混淆', '汽車有四個輪子，也要加油或充電'], ['bus', '字義混淆', '公車很大，有很多座位，不是用腳踩踏板的']],
  ['先看有幾個輪子。', '兩個輪子的有兩種，再看要不要加油。', '這個字只有一個音節，中間的母音和 I 一樣。'],
  { concept: '兩個輪子、用腳踩踏板的是 bike（腳踏車）', ref: 'Unit 2 Vocabulary（課本 pp.34–35）' });
q('L07-Q3', '句型：going to 和 can', '依序選出兩個空格的字：「Where are you ____? How can you ____ there?」', null, 'going／get',
  [['go／get', '動詞形式混淆', '前面有 are，第一格要用 going'], ['going／getting', '動詞形式混淆', '前面有 can，第二格要用原形'], ['go／getting', '動詞形式混淆', '兩格的動詞形式放反了']],
  ['第一格前面有 are，動詞要怎麼變？', '第二格前面有 can，動詞要用原來的樣子。', '兩格的動詞，一個要加 ing，一個不用。'],
  { concept: 'are 後面用 going，表示正要去；can 後面用原形 get', ref: 'Unit 1 Sentence A（課本 p.22）、Unit 2 Sentence A（課本 p.36）' });
const day = passage("It's Saturday. I'm Judy. First, I go to the post office by bike. Next, I go to the bookstore. I like books about dogs. Then, I have lunch at a restaurant with my grandma. After lunch, we go to the park. We sit under a big tree and read. What a nice day!");
q('L07-Q4', '閱讀技巧：排出先後順序', '依上面的短文，Judy 去的地方，哪一個順序正確？', day, '郵局 → 書店 → 餐廳 → 公園',
  [['書店 → 郵局 → 餐廳 → 公園', '順序讀錯', 'First 後面是 post office，要先去郵局'], ['郵局 → 餐廳 → 書店 → 公園', '順序讀錯', 'Next 後面是 bookstore，書店在餐廳的前面'], ['郵局 → 書店 → 公園 → 餐廳', '順序讀錯', 'After lunch 表示吃完午餐才去公園']],
  ['找出表示順序的字：First、Next、Then。', '每一個順序的字後面，接的是哪一個地方？', 'After lunch 是「午餐以後」，看看後面接了什麼地方。'],
  { concept: 'First 郵局、Next 書店、Then 餐廳吃午餐，After lunch 才去公園', ref: 'Reading Skills：Sequence（課本 pp.10–11）、Review 1（課本 pp.46–47）' });
q('L07-Q5', '聽力：找出開頭相同的一組', '請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的兩個音完全相同？', listen('One. grass, glad. Two. glass, glue. Three. clean, crab.', 0.75), '第二組',
  [['第一組', '音近混淆', '第一組是 grass 和 glad，開頭是 gr 和 gl'], ['第三組', '音近混淆', '第三組是 clean 和 crab，開頭是 cl 和 cr'], ['三組都不相同', '音近混淆', '沒有聽出第二組 glass 和 glue 的開頭都是 gl']],
  ['聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。', '每一組的第一個音都一樣，要注意第二個音：舌頭要不要捲起來？', '有一組的兩個字，第二個音都不用捲舌。是第幾組？'],
  { concept: '第二組是 glass 和 glue，開頭都是 gl；另外兩組都是一個有 l、一個有 r', ref: 'Review 1 Three in a Row（課本 p.48）' });
q('L07-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('My grandma is going to the hospital by taxi.', 0.9), '奶奶要搭計程車去醫院。',
  [['爺爺要搭計程車去醫院。', '音近字', '把 grandma 聽成 grandpa'], ['奶奶要搭火車去醫院。', '音近字', '聽到 t 的音，就以為是 train'], ['爺爺要搭火車去醫院。', '細節聽錯', '人和交通工具都聽錯了']],
  ['先聽是誰，再聽地點，最後聽交通工具。', '開頭的人，結尾是 ma 還是 pa？', 'by 後面的字有兩個音節。'],
  { concept: 'My grandma（奶奶）、the hospital（醫院）、by taxi（搭計程車）', ref: 'Review 1 Listen and Number（課本 p.45）' });
q('L07-Q7', '聽力：聽短對話', '請聽對話。Ren 要去哪裡？他要怎麼去？',
  listen("Sally: Where are you going, Ren? Ren: I'm going to the bank. Sally: How can you get there? Ren: I can get there by bus. What about you? Sally: I'm going to the park by bike.", 0.9), '搭公車去銀行',
  [['騎腳踏車去公園', '對話資訊錯置', '這是 Sally 要做的事'], ['搭公車去公園', '對話資訊錯置', '交通工具對了，但公園是 Sally 要去的地方'], ['騎腳踏車去銀行', '對話資訊錯置', '地點對了，但腳踏車是 Sally 騎的']],
  ['先分清楚哪幾句是 Ren 說的。', 'Ren 說了兩件事：要去的地方，還有去的方法。', '他要去的地方可以存錢。'],
  { concept: "Ren 說 I'm going to the bank. 和 I can get there by bus.，要搭公車去銀行", ref: 'Unit 1 Sentence A（課本 p.22）、Unit 2 Sentence A（課本 p.36）' });
save();
