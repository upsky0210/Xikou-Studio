// 五下英語 Culture & Festivals 父親節（en5b-15，課本 pp.79–85）。題目改這支再重跑：node drafts/en5b/build-CF.mjs
// 不問學生自己的爸爸（不是每個孩子都和爸爸住），只問課本和短文裡的人和動物。
import { buildUnit, listen, passage } from './build-unit.mjs';
const { q, save } = buildUnit('CF');
const DAD = 'Culture & Festivals：My Dad', ANI = 'Culture & Festivals：Three Cheers for Great Dads!';
q('L15-Q1', '聽力：聽句子選活動', '請聽英文，說話的孩子喜歡和爸爸一起做什麼？', listen('I like to cook with my dad. My father is good at cooking.', 0.9), '煮東西',
  [['打籃球', '中文意思混淆', '打籃球是 play basketball'],
   ['逛超市', '中文意思混淆', '去購物是 go shopping'],
   ['玩電動', '中文意思混淆', '玩電動遊戲是 play video games']],
  ['先聽 I like to 後面的動詞。', '這個動詞後來又出現一次，加上了 ing。', '做這件事的地方是廚房。'],
  { concept: 'cook 是煮東西；be good at cooking 是很會煮東西', ref: `${DAD}（課本 p.80）` });
q('L15-Q2', '節慶：認識課本內容', '課本〈My Dad〉裡，有一位爸爸的工作是教別人運動。他教的是什麼？', null, 'yoga',
  [['basketball', '內容混淆', '籃球是另一個孩子和爸爸最喜歡的運動，不是爸爸的工作'],
   ['biking', '內容混淆', '騎腳踏車是另一對父子週末的活動'],
   ['swimming', '內容混淆', '課本這一篇沒有說到游泳']],
  ['課本說 He is a … teacher.，空格是什麼？', '做這種運動時，常常會鋪一張墊子。', '這種運動要慢慢伸展身體，配合呼吸。'],
  { concept: '課本說 He is a yoga teacher.，這位爸爸是瑜珈老師', ref: `${DAD}（課本 p.81）` });
q('L15-Q3', '動物爸爸：皇帝企鵝', '依照課本的介紹，皇帝企鵝（emperor penguin）爸爸怎麼照顧蛋？', null, '把蛋放在腳上保暖兩個月',
  [['把蛋放在育兒袋裡帶著走', '動物混淆', '這是海馬爸爸的做法'],
   ['坐在好幾顆蛋上面八個星期', '動物混淆', '這是鴯鶓爸爸的做法'],
   ['把蛋埋在雪裡，每天回來看', '文意推論過度', '雪地很冷，課本說牠這段時間不離開蛋']],
  ['皇帝企鵝住在很冷的地方，蛋不能直接碰到冰。', '課本說 safe and warm on his feet。', 'feet 是身體的哪個部位？'],
  { concept: '皇帝企鵝爸爸把蛋放在腳上保護和保暖兩個月，這段時間不離開蛋', ref: `${ANI}（課本 p.84）` });
q('L15-Q4', '動物爸爸：鴯鶓', '依照課本的介紹，鴯鶓（emu）爸爸坐在蛋上的八個星期，還有什麼特別的地方？', null, '不吃東西，也不喝水',
  [['每天出去找食物吃', '內容混淆', "課本說 he doesn't eat or drink anything"],
   ['把蛋移到自己腳上', '動物混淆', '把蛋放在腳上的是皇帝企鵝爸爸'],
   ['把蛋放進育兒袋中', '動物混淆', '用育兒袋帶著蛋的是海馬爸爸']],
  ["課本用了 doesn't，說牠「不」做某些事。", 'eat 和 drink 各是什麼意思？', '一直坐著孵蛋，就沒有時間做這兩件事。'],
  { concept: "鴯鶓爸爸坐在蛋上八個星期，During this time, he doesn't eat or drink anything.", ref: `${ANI}（課本 p.85）` });
const ani = passage("John and Penny are reading about animal dads.\n\"Look at this fish!\" says John. \"The dad keeps the eggs in his mouth. He can't eat for many days.\"\n\"Wow!\" says Penny. \"Now look at the red fox. The dad brings food home for the mom and the babies. He likes to play with the babies, too.\"\n\"They are great dads!\" says John.\n（red fox 赤狐）");
q('L15-Q5', '閱讀：找出事實', '依上面的短文，這種魚爸爸把蛋放在哪裡？', ani, '嘴巴裡',
  [['育兒袋裡', '動物混淆', '短文沒有說到育兒袋'],
   ['石頭底下', '文意推論過度', '短文沒有說到石頭'],
   ['水草上面', '文意推論過度', '短文沒有說到水草']],
  ['找到 The dad keeps the eggs in …。', 'in his 後面那個字，是身體的一個部位。', '因為放在這裡，牠好幾天都不能吃東西。'],
  { concept: '短文說 The dad keeps the eggs in his mouth.，mouth 是嘴巴', ref: `${ANI}（課本 pp.84–85）`, basis: '課本第 85 頁教學補充有天竺鯛爸爸口孵的例子；赤狐爸爸帶食物回窩、陪幼狐玩是一般動物常識' });
q('L15-Q6', '閱讀：比較不同的地方', '依上面的短文，這兩種動物爸爸有什麼不同？', ani, '魚爸爸不能吃東西，狐狸爸爸帶食物回家',
  [['魚爸爸帶食物回家，狐狸爸爸不能吃東西', '細節錯置', '兩種動物剛好說反了'],
   ['魚爸爸陪寶寶玩，狐狸爸爸在家保護蛋', '細節錯置', '陪寶寶玩的是狐狸爸爸，狐狸也不會生蛋'],
   ['魚爸爸離開寶寶，狐狸爸爸陪在旁邊', '文意推論過度', '短文說魚爸爸把蛋放在嘴巴裡，沒有離開']],
  ['把短文分成兩段：一段說魚，一段說狐狸。', "找出兩段裡都說到「吃」的句子：can't eat 和 brings food。", '哪一種爸爸不能吃？哪一種爸爸帶食物？'],
  { concept: "魚爸爸 can't eat for many days（好幾天不能吃東西），狐狸爸爸 brings food home（帶食物回家）", ref: `${ANI}（課本 pp.84–85）` });
q('L15-Q7', '聽力：聽短文選動物', '請聽英文，這段話介紹的是哪一種動物爸爸？', listen('This dad lives in the sea. He is small, and his head looks like a horse. He carries the eggs in his pouch.', 0.9), '海馬',
  [['皇帝企鵝', '動物混淆', '皇帝企鵝把蛋放在腳上，長得也不像馬'],
   ['鴯鶓', '動物混淆', '鴯鶓是住在陸地上的大鳥'],
   ['袋鼠', '動物混淆', '袋鼠也有育兒袋，但住在陸地上，而且是媽媽才有']],
  ['先聽牠住在哪裡。', '再聽牠長得像什麼：很小，頭像一種動物。', '牠住在 sea，頭像 horse，把兩個意思合起來想。'],
  { concept: 'seahorse（海馬）住在海裡，頭像馬，爸爸把蛋放在育兒袋（pouch）裡', ref: `${ANI}（課本 p.85）` });
save();
