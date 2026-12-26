// 四下英語 Culture & Festivals 世界地球日 Earth Day（en4b-15，課本 pp.81–87）。題目改這支再重跑：node drafts/en4b/build-CF.mjs
// 帶購物袋同時是 reduce 也是 reuse，不拿來考分類。課本第 83 頁的 on foot 也不考。
import { buildUnit, listen, passage } from './build-unit.mjs';
const { q, save } = buildUnit('CF');
const RD = 'Earth Day Reading（課本 pp.82–85）', VOC = 'Earth Day Vocabulary（課本 p.81）';

q('L15-Q1', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('I turn off the lights. I turn off the fans.', 0.9), '我關掉電燈和電風扇。',
  [['我打開電燈和電風扇。', '字義混淆', 'turn on 才是打開，turn off 是關掉'], ['我關掉電燈和電視。', '細節聽錯', '第二樣東西聽錯了，fans 是電風扇'], ['我打開電燈和電視。', '細節聽錯', '動作和第二樣東西都聽錯了']],
  ['有兩句話，動作是一樣的。', 'turn on 和 turn off 的意思相反，注意聽後面那個字。', '第二樣東西在天氣熱的時候會吹出風來。'],
  { concept: 'turn off 是關掉，lights 是電燈，fans 是電風扇', ref: RD });
q('L15-Q2', '字彙：認識 3R', '把用過的紙和塑膠瓶收集起來，送到工廠做成新的東西。這是 3R 裡的哪一個？', null, 'recycle',
  [['reuse', '字義混淆', 'reuse 是把同一樣東西再拿來用一次，沒有送去工廠重做'], ['reduce', '字義混淆', 'reduce 是減少，少用一點、少丟一點'], ['promise', '字義混淆', 'promise 是承諾，不是 3R 裡的字']],
  ['三個 R 的字，開頭都是 re-。', '「減少」、「再使用」、「回收」，這裡說的是哪一個？', '東西送去工廠重做，像繞了一圈又回來。這個字裡面有 cycle（循環）。'],
  { concept: '收集起來做成新的東西是 recycle（回收）', ref: VOC });
q('L15-Q3', '字彙：分辨 3R 的做法', '下面哪一個做法是 reuse（再使用）？', null, '把空罐子洗乾淨，拿來當筆筒',
  [['把空罐子壓扁，交給回收車', '字義混淆', '這是 recycle（回收），罐子會被做成新的東西'], ['離開教室前，把電燈關掉', '字義混淆', '這是 reduce（減少），少用一點電'], ['洗手的時候，把水開小一點', '字義混淆', '這是 reduce（減少），少用一點水']],
  ['re- 有「再一次」的意思，use 是「使用」。', '找一找，哪一個做法是同一樣東西又拿來用？', '東西沒有丟掉，也沒有送走，換了一種用法。'],
  { concept: '空罐子沒有丟掉，換一種用法繼續用，是 reuse（再使用）', ref: VOC });
q('L15-Q4', '課本短文：自己帶東西', '這題問的是課本的短文 Caring for the Earth。為了照顧地球，短文裡的人出門時自己帶了哪兩樣東西？', null, 'a shopping bag and a water bottle',
  [['a shopping bag and an old jacket', '細節讀錯', '購物袋對了；舊外套是送給別人的，不是帶出門用的'], ['a plastic bag and a water bottle', '細節讀錯', '水壺對了；自己帶購物袋，就是為了不用塑膠袋'], ['a lunch box and an old jacket', '細節讀錯', '短文沒有說到便當盒；舊外套是送給別人的']],
  ['在課本短文裡找 I bring my ... 的句子，有兩句。', '有一樣可以裝買來的東西，不用再拿塑膠袋。', '另一樣可以裝水，不用再買瓶裝水。'],
  { concept: '短文說 I bring my shopping bag. 和 I bring my water bottle.，可以少用塑膠袋和塑膠瓶', ref: 'Earth Day Reading（課本 p.84）' });
const beach = passage("Today is Earth Day. My class is at the beach. Ren picks up plastic bottles. Judy picks up cans and paper. We can recycle them. We don't buy water. We bring our water bottles. The beach is clean now. We are tired, but we are happy!");
q('L15-Q5', '閱讀：找出事實', '依上面的短文，他們在海邊做什麼？', beach, '撿垃圾，把可以回收的東西收起來',
  [['種樹，讓海邊有更多綠色的植物', '細節讀錯', '種樹是課本短文說的，上面這篇沒有'], ['撿貝殼，帶回學校做成美勞作品', '文意推論過度', '他們撿的是瓶子、罐子和紙，不是貝殼'], ['賣瓶裝水，把賺到的錢捐出去', '細節讀錯', "短文說 We don't buy water.，沒有賣水"]],
  ['找出 picks up（撿起來）這兩個字，出現了兩次。', 'Ren 和 Judy 撿起來的是什麼東西？', 'We can recycle them. 這一句說那些東西可以怎麼處理？'],
  { concept: 'Ren 撿塑膠瓶，Judy 撿罐子和紙，We can recycle them.（可以拿去回收）', ref: RD });
q('L15-Q6', '應用：寫一個承諾', 'David 的房間常常沒有人，電燈卻一直亮著。他想寫一個地球日的承諾，改掉這個習慣。哪一句最適合？', null, 'I promise I will turn off the lights.',
  [['I promise I will turn on the lights.', '字義混淆', 'turn on 是打開，這樣會更浪費電'], ['I promise I will recycle paper.', '文意不符', '回收紙也很好，但是改不掉忘記關燈的習慣'], ['I promise I will bring my water bottle.', '文意不符', '帶水壺也很好，但是和電燈沒有關係']],
  ['先想一想，David 的問題是什麼？', '四句都有 I promise I will，要看後面的做法。', '和電燈有關的有兩句，一句是打開，一句是關掉。'],
  { concept: '他忘了關燈，承諾要寫 turn off the lights（關掉電燈）', ref: 'Earth Day Promise（課本 pp.86–87）' });
q('L15-Q7', '聽力：聽短對話', '請聽對話。Bob 在家裡做了什麼照顧地球的事？',
  listen("Sally: I go to school by bus. How about you, Bob? Bob: I walk to school, and I recycle paper at home. Sally: Good! I give away my old clothes. Bob: Great! Let's take good care of the Earth.", 0.9), '回收紙',
  [['把舊衣服送給別人', '對話資訊錯置', '這是 Sally 做的事'], ['走路上學', '對話資訊錯置', '這也是 Bob 做的，但不是在家裡做的事'], ['搭公車上學', '對話資訊錯置', '這是 Sally 做的事，也不是在家裡']],
  ['先分清楚哪一句是 Bob 說的。', 'Bob 說了兩件事，只有一件是 at home。', '聽 at home 前面的那個動作，是 3R 裡的一個字。'],
  { concept: 'Bob 說 I recycle paper at home.，他在家裡回收紙', ref: RD });
save();
