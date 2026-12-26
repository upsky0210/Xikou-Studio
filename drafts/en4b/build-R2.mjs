// 四下英語 Review 2（en4b-14，課本 pp.77–80）。題目改這支再重跑：node drafts/en4b/build-R2.mjs
import { buildUnit, listen, table } from './build-unit.mjs';
const { q, save } = buildUnit('R2');

q('L14-Q1', '字彙：看說明選衣物', '它穿在腳上，外面還要再穿鞋子。左腳一隻，右腳一隻。這是什麼？', null, 'socks',
  [['sneakers', '字義混淆', 'sneakers 就是鞋子，穿在最外面'], ['shorts', '音近字', 'shorts 是短褲，不是穿在腳掌上'], ['skirt', '音近字', 'skirt 是裙子，只有一件，不分左右']],
  ['它穿在鞋子的裡面還是外面？', '一次要穿兩隻，所以字尾有 s。', '這個字只有一個音節，中間的母音和 box 一樣。'],
  { concept: '穿在鞋子裡面的是 socks（襪子）', ref: 'Unit 3 Vocabulary（課本 pp.52–53）' });
q('L14-Q2', '字彙：看說明選東西', '它戴在手腕上，看一眼就知道現在幾點幾分。這是什麼？', null, 'watch',
  [['glasses', '字義混淆', 'glasses 是眼鏡，戴在臉上'], ['smartphone', '字義混淆', '手機也能看時間，但不是戴在手腕上的'], ['jacket', '字義混淆', 'jacket 是外套，穿在身上']],
  ['先看它戴在身體的哪裡。', '這個字也有「看」的意思。', '開頭和 water 一樣，只有一個音節。'],
  { concept: '戴在手腕上看時間的是 watch（手錶）', ref: 'Unit 4 Vocabulary（課本 pp.66–67）' });
q('L14-Q3', '句型：Whose 和 How much', '看回答，依序選出兩個空格的字：「A: ____ sweater is it? B: It\'s Ren\'s sweater. A: ____ is it? B: It\'s five hundred dollars.」', null, 'Whose／How much',
  [['Who／How much', '疑問詞混淆', 'Who 是「誰」，後面不能直接接 sweater'], ['Whose／How many', '疑問詞混淆', 'How many 問數量，但回答說的是價錢'], ['Who／How many', '疑問詞混淆', '兩個疑問詞都不對']],
  ['第一個回答說的是「Ren 的」，要問「誰的」。', '第二個回答有 dollars，是在說價錢。', '「誰的」和「誰」的寫法不一樣，注意字尾。'],
  { concept: "回答是 Ren's，用 Whose 問；回答是幾元，用 How much 問", ref: 'Unit 3 Sentence（課本 pp.54–55）、Unit 4 Sentence（課本 pp.68–69）' });
q('L14-Q4', '閱讀技巧：看訂購單找細節', '看上面的訂購單回答：「Whose shorts are blue? How much are they?」',
  table(['誰買的', '東西', '價錢'], [['Wendy', 'blue shorts', '180 元'], ['David', 'black shorts', '210 元'], ['David', 'blue umbrella', '90 元'], ['Jane', 'blue sweater', '460 元']], '網路商店訂購單'), 'Wendy 的，180 元',
  [['David 的，210 元', '細節讀錯', 'David 的短褲是黑色的'], ['Wendy 的，210 元', '細節讀錯', '人對了，210 元是 David 短褲的價錢'], ['David 的，90 元', '細節讀錯', '這一列是藍色的雨傘，不是短褲']],
  ['先看懂問題：問誰的什麼東西？什麼顏色？多少錢？', '先找到 shorts，有兩列。', '兩列 shorts 裡面，哪一列是 blue？'],
  { concept: 'blue shorts 只有第一列：Wendy 買的，180 元', ref: 'Reading Skills：Find Details（課本 pp.10–11）、Review 2（課本 pp.78–79）' });
q('L14-Q5', '聽力：找出開頭相同的一組', '請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的兩個音完全相同？', listen('One. star, ski. Two. train, drain. Three. spoon, spin.', 0.75), '第三組',
  [['第一組', '音近混淆', '第一組是 star 和 ski，開頭是 st 和 sk'], ['第二組', '音近混淆', '第二組是 train 和 drain，開頭是 tr 和 dr'], ['三組都不相同', '音近混淆', '沒有聽出第三組 spoon 和 spin 的開頭都是 sp']],
  ['聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。', '有的組是第一個音不同，有的組是第二個音不同，兩個音都要注意。', '有一組的兩個字，s 的後面都要閉一下嘴唇。是第幾組？'],
  { concept: '第三組是 spoon 和 spin，開頭都是 sp；另外兩組的開頭都不一樣', ref: 'Review 2 Write, Read, and Play（課本 p.80）' });
q('L14-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("It's David's new watch. It's four hundred dollars.", 0.85), 'David 的新手錶是 400 元。',
  [['David 的新外套是 400 元。', '細節聽錯', '東西聽錯了，watch 是手錶'], ['Eric 的新手錶是 500 元。', '細節聽錯', '名字和價錢都聽錯了'], ['David 的新手錶是 500 元。', '數字混淆', '把 four 聽成 five']],
  ['先聽是誰的東西，再聽是什麼東西。', '這樣東西戴在手腕上。', '最後聽 hundred 前面的數字，是 four 還是 five？'],
  { concept: "David's new watch（David 的新手錶）、four hundred dollars（400 元）", ref: 'Review 2 Listen and Number（課本 p.77）' });
q('L14-Q7', '聽力：聽短對話', '請聽對話。Wendy 自己的鑰匙在哪裡？',
  listen("Eric: Are they your keys, Wendy? Wendy: No, they aren't. My keys are in my jacket. Eric: Whose keys are they? Wendy: They're Judy's keys. This is her backpack. Let's put the keys in it.", 0.9), '在 Wendy 的外套裡',
  [['在 Judy 的外套裡', '對話資訊錯置', '外套是對的，但是 Wendy 說的是 my jacket'], ['在 Wendy 的背包裡', '對話資訊錯置', '背包是 Judy 的，不是 Wendy 的'], ['在 Judy 的背包裡', '對話資訊錯置', '要放進背包的是 Judy 的鑰匙，不是 Wendy 的']],
  ['對話裡有兩串鑰匙，先分清楚是誰的。', 'Wendy 說 My keys are in ...，後面是什麼？', '那是天氣冷的時候會穿的東西。是誰的呢？'],
  { concept: "Wendy 說 My keys are in my jacket.，她的鑰匙在自己的外套裡", ref: 'Unit 4 Sentence（課本 pp.68–69）' });
save();
