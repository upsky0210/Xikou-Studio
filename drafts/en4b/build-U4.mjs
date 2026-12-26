// 四下英語 Unit 4 School Trip（en4b-11～13）。題目改這支再重跑：node drafts/en4b/build-U4.mjs
// Story pp.63–65、Vocabulary pp.66–67、Sentence pp.68–69、Grammar Tips pp.70–71、Reading pp.72–73、Phonics pp.74–75
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U4');
const VOC = 'Unit 4 Vocabulary（課本 pp.66–67）', SE = 'Unit 4 Sentence（課本 pp.68–69）', GT = 'Unit 4 Grammar Tips（課本 pp.70–71）', PH = 'Unit 4 Phonics（課本 pp.74–75）';

q('L11-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的東西。', listen('umbrella', 0.8), 'umbrella',
  [['water bottle', '音近字', '聽到 b 和 l 的音就選了，沒有聽清楚開頭'], ['smartphone', '字義混淆', '只記得是比較長的字，沒有聽清楚開頭'], ['jacket', '音近字', '沒有聽到前面的母音，jacket 只有兩個音節']],
  ['先聽有幾個音節。', '這個字有三個音節，開頭的母音和 up 一樣。', '下雨天要帶著它。'],
  { concept: '念的是 umbrella（雨傘），有三個音節，開頭的母音和 up 一樣', ref: VOC });
q('L11-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的東西。', listen('jacket', 0.8), 'jacket',
  [['backpack', '音近字', '第一個音節的母音一樣，開頭是 b 的音'], ['glasses', '音近字', '都是兩個音節，開頭是 gl'], ['watch', '音近字', '只有一個音節，母音也不一樣']],
  ['先聽開頭的音。', '開頭和 Jello 的名字一樣。', '天氣有點冷的時候，會把它穿在外面。'],
  { concept: '念的是 jacket（外套），開頭是 j 的音，和 Jello 一樣', ref: VOC });
q('L11-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('water bottle', 0.8), '水壺',
  [['手錶', '音近字', '手錶是 watch，開頭和 water 很像'], ['雨傘', '字義混淆', '雨傘是 umbrella，是一個字'], ['背包', '字義混淆', '背包是 backpack，開頭是 b 的音']],
  ['先聽念了幾個字。', '念了兩個字，第一個字是「水」。', '上體育課、出門玩，口渴的時候會用到它。'],
  { concept: '念的是 water bottle（水壺）：water 是水，bottle 是瓶子', ref: VOC });
q('L11-Q4', '字彙：看中文選英文', '「眼鏡」的英文是哪一個字？', null, 'glasses',
  [['glass', '字義混淆', 'glass 是玻璃或玻璃杯，不是眼鏡'], ['watch', '字義混淆', 'watch 是手錶'], ['key', '字義混淆', 'key 是鑰匙']],
  ['眼鏡有左、右兩個鏡片，英文當成複數。', '這個字的開頭是 gl。', '它有兩個音節，字尾是 -es。'],
  { concept: '眼鏡是 glasses，有兩個鏡片，所以用複數；glass 是玻璃杯', ref: VOC });
q('L11-Q5', '字彙：看說明選東西', 'Judy 回到家，門鎖著。她拿出一個小小的金屬東西，插進門上的洞轉一轉，門就開了。她拿的是什麼？', null, 'key',
  [['watch', '字義混淆', 'watch 是手錶，戴在手上看時間'], ['smartphone', '字義混淆', 'smartphone 是智慧型手機，不能插進鎖孔'], ['umbrella', '字義混淆', 'umbrella 是雨傘，下雨的時候用']],
  ['插進鎖孔，可以開門的是什麼？', '這個字很短，只有三個字母。', '開頭是 k 的音，後面的母音和 see 一樣。'],
  { concept: '插進鎖孔開門的是 key（鑰匙）', ref: VOC });
q('L11-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("It's Eric's umbrella, and they're Wendy's glasses.", 0.85), '雨傘是 Eric 的，眼鏡是 Wendy 的。',
  [['雨傘是 Eric 的，手錶是 Wendy 的。', '細節聽錯', '第二樣東西聽錯了，glasses 是眼鏡'], ['外套是 Eric 的，眼鏡是 Wendy 的。', '細節聽錯', '第一樣東西聽錯了，umbrella 是雨傘'], ['外套是 Eric 的，手錶是 Wendy 的。', '細節聽錯', '人都對了，兩樣東西都聽錯了']],
  ['句子說了兩樣東西，分開聽。', 'and 前面說的是 Eric 的，後面說的是 Wendy 的。', '第一樣下雨天會用到，第二樣戴在臉上。'],
  { concept: "It's Eric's umbrella（是 Eric 的雨傘），they're Wendy's glasses（是 Wendy 的眼鏡）", ref: SE });
q('L11-Q7', '聽力：聽短對話', '請聽對話。撿到的手機是誰的？是什麼顏色？',
  listen("Jane: Look! Is it your smartphone, Ren? Ren: No, it isn't. My smartphone is black. Jane: Whose smartphone is it? Ren: It's Sally's smartphone. Her smartphone is red.", 0.9), 'Sally 的，紅色',
  [['Sally 的，黑色', '對話資訊錯置', '人對了，黑色的是 Ren 自己的手機'], ['Ren 的，黑色', '對話資訊錯置', "Ren 說 No, it isn't.，這支手機不是他的"], ['Ren 的，紅色', '對話資訊錯置', '顏色對了，但是手機不是 Ren 的']],
  ['Jane 先問是不是 Ren 的，他怎麼回答？', "聽 It's 後面說的是誰的名字。", '對話裡有兩支手機、兩種顏色，要配對清楚。'],
  { concept: "Ren 說 It's Sally's smartphone. Her smartphone is red.，手機是 Sally 的，紅色", ref: SE });

q('L12-Q1', '句型：問是誰的', '看回答，選出正確的字填入空格：「A: ____ key is it? B: It\'s Bob\'s key.」', null, 'Whose',
  [["Who's", '疑問詞混淆', "Who's 是 Who is，念起來一樣，但意思是「誰是」"], ['Who', '疑問詞混淆', 'Who 問「誰」，不能直接接東西的名稱'], ['Where', '疑問詞混淆', 'Where 問地點，但是回答說的是 Bob 的']],
  ['看回答：說的是地點，還是「誰的」？', '空格後面直接接 key，要用意思是「誰的」的字。', '它和 Who is 縮寫的念法一樣，但是寫法不同。'],
  { concept: "問「誰的東西」用 Whose，後面直接接東西：Whose key is it?；Who's 是 Who is 的縮寫", ref: GT });
q('L12-Q2', '句型：回答是誰的', '選出正確的字填入空格：「A: Whose glasses are they? B: ____ David\'s glasses.」', null, "They're",
  [["It's", '單複數混淆', '問句用 are they，回答也要用 They'], ['Their', '同音字混淆', 'Their 是「他們的」，這樣句子裡沒有 be 動詞'], ['There', '同音字混淆', 'There 是「那裡」，這樣句子裡沒有 be 動詞']],
  ['看問句最後兩個字是 are they。', '回答要用 They 和 be 動詞合起來。', '縮寫要有一撇，表示 are 少寫了一個字母。'],
  { concept: "問 Whose glasses are they?，回答 They're（They are）David's glasses.", ref: SE });
q('L12-Q3', '句型：說出是誰的東西', 'Sally 的運動鞋在地上。有人問：「Whose sneakers are they?」要怎麼回答？', null, "They're Sally's sneakers.",
  [["It's Sally's sneakers.", '單複數混淆', 'sneakers 是複數的字，要用 They'], ["They're Sally sneakers.", '漏字', "名字後面少了 's，沒有「的」的意思"], ["It's Sally sneakers.", '兩處錯誤', "開頭不對，也少了 's"]],
  ['問句是 are they，回答要用哪一個字開頭？', '「Sally 的」要在名字後面加上什麼？', "檢查兩個地方：開頭的字，還有名字後面的 's。"],
  { concept: "sneakers 是複數的字，用 They're；「Sally 的」是 Sally's", ref: SE });
q('L12-Q4', '文法：選出正確的句子', '要問「這是誰的雨傘？」，下面哪一句英文完全正確？', null, 'Whose umbrella is it?',
  [['Whose is umbrella it?', '字序混淆', 'Whose 後面要直接接東西，umbrella 要放在 is 的前面'], ['Whose umbrella it is?', '字序混淆', '問句的 is 要放在 it 的前面'], ['Whose umbrella are it?', 'be 動詞混淆', 'it 是一個東西，不能用 are']],
  ['Whose 是「誰的」，後面要先接什麼？', '「誰的雨傘」四個字要連在一起說。', '接下來是 be 動詞，再接 it。'],
  { concept: 'Whose 後面直接接東西，再接 is it：Whose umbrella is it?', ref: GT });
q('L12-Q5', "文法：'s 的兩種意思", "下面哪一句的 's 是「……的」的意思？", null, "Jane's watch is red.",
  [["Jane's happy today.", '縮寫混淆', "這裡的 Jane's 是 Jane is，意思是「Jane 今天很開心」"], ["Jane's in the park.", '縮寫混淆', "這裡的 Jane's 是 Jane is，意思是「Jane 在公園裡」"], ["Jane's my good friend.", '縮寫混淆', "這裡的 Jane's 是 Jane is，意思是「Jane 是我的好朋友」"]],
  ["把每一句的 's 換成 is，念念看通不通。", '換成 is 還通的，就是 is 的縮寫。', "看 's 的後面：如果直接接一樣東西，而且後面還有 is，就是「……的」。"],
  { concept: "Jane's watch is red. 是「Jane 的手錶是紅色的」。句子裡已經有 is，所以 's 是「……的」；其他三句的 's 是 is", ref: GT });
q('L12-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('Whose jacket is it?', 0.9), "It's Wendy's jacket.",
  [["It's a blue jacket.", '疑問詞混淆', '這是在說顏色，沒有回答是誰的'], ["She's Wendy.", '疑問詞混淆', '這是在回答她是誰，不是東西是誰的'], ["She's in a blue jacket.", '疑問詞混淆', '這是在說她穿什麼，沒有回答外套是誰的']],
  ['先聽第一個字，是問什麼、哪裡，還是誰的？', '回答裡要說出是「誰的」。', "找名字後面有 's，而且後面接東西的那一句。"],
  { concept: "Whose jacket is it? 問外套是誰的，回答 It's Wendy's jacket.", ref: SE });
q('L12-Q7', '句型：看失物招領表選句子', '依上面的失物招領表，哪一句正確？',
  table(['東西', '是誰的'], [['umbrella', 'David'], ['keys', 'Jane'], ['glasses', 'Eric'], ['water bottle', 'Judy']], '失物招領表'), "They're Jane's keys.",
  [["They're David's glasses.", '表格讀錯', '眼鏡是 Eric 的，不是 David 的'], ["It's Jane's water bottle.", '表格讀錯', '水壺是 Judy 的，不是 Jane 的'], ["It's Eric's umbrella.", '表格讀錯', '雨傘是 David 的，不是 Eric 的']],
  ['先看句子說的是哪一樣東西，找到那一列。', "再看 's 前面的名字，和表格一樣嗎？", '四句都對一次：東西和名字要在同一列。'],
  { concept: "keys 那一列是 Jane，所以 They're Jane's keys. 正確", ref: SE });

q('L13-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪兩個字母？', listen('star', 0.8), 'st',
  [['sp', '音近混淆', 'sp 開頭要閉一下嘴唇，像 spoon'], ['sk', '音近混淆', 'sk 開頭的第二個音在喉嚨那邊，像 sky'], ['sn', '音近混淆', 'sn 開頭的第二個音從鼻子出來，像 sneakers']],
  ['四個選項的第一個字母都是 s，要聽第二個音。', '念第二個音時，嘴唇不用閉，聲音從嘴巴出來，不是從鼻子。', '它在晚上的天空裡發亮。第二個音和 ten 的開頭很像。'],
  { concept: '念的是 star（星星），開頭是 st，和 storm 一樣', ref: PH });
q('L13-Q2', '聽力：找出開頭不同的字', '請聽三個英文字。哪一個字的開頭和另外兩個不同？', listen('spoon. sky. sport.', 0.75), '第二個字',
  [['第一個字', '音近混淆', '第一個字是 spoon，開頭和第三個字 sport 一樣，都是 sp'], ['第三個字', '音近混淆', '第三個字是 sport，開頭和第一個字 spoon 一樣，都是 sp'], ['三個字都一樣', '音近混淆', '只聽到都是 s，沒有聽出第二個字 sky 的開頭是 sk']],
  ['三個字的第一個音都是 s，要聽 s 後面的那個音。', '跟著念念看：s 的後面，有的要閉一下嘴唇，有的不用。', '有兩個字在 s 的後面要閉嘴唇，有一個不用。不用閉的是第幾個？'],
  { concept: '念的是 spoon、sky、sport。spoon 和 sport 的開頭是 sp，sky 的開頭是 sk', ref: PH });
q('L13-Q3', '聽力：填入開頭的字母', '請聽英文，你聽到的字是「裙子」。「____irt」的空格要填哪兩個字母？', listen('skirt', 0.75), 'sk',
  [['sh', '拼讀混淆', '填 sh 是 shirt（襯衫），開頭只有一個音'], ['st', '拼讀混淆', 'st 是 storm 的開頭，舌尖要碰到上排牙齒的後面'], ['sp', '拼讀混淆', 'sp 是 spoon 的開頭，要閉一下嘴唇']],
  ['先聽開頭：是一個音，還是兩個音連在一起？', '第一個音是 s。念第二個音時，嘴唇不用閉起來。', '念第二個音時，舌尖不用碰牙齒，聲音在喉嚨那邊。'],
  { concept: '念的是 skirt（裙子），開頭是 sk，和 ski（滑雪）一樣；shirt 是襯衫', ref: PH });
q('L13-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('storm', 0.8), 'storm',
  [['store', '音近字', '前面的音一樣，但結尾沒有 m 的音'], ['star', '音近字', '開頭一樣，後面的母音不一樣'], ['spoon', '音近字', '第二個音要閉嘴唇，結尾是 n 的音']],
  ['先聽開頭，再聽結尾。', '結尾時嘴唇要閉起來。', '它會帶來很大的風和雨。'],
  { concept: '念的是 storm（暴風雨）：開頭是 st，結尾是 m；store（商店）沒有 m 的音', ref: PH });
const um = passage("I'm a yellow umbrella. I'm Jane's umbrella. It's a rainy day, and we are on the bus. Jane gets off the bus, but she forgets me! A boy sees me. He runs to Jane and says, \"Is it your umbrella?\" Jane is happy. She says, \"Yes! Thank you!\" We go home.");
q('L13-Q5', '閱讀：找出事實', '依上面的短文，是誰把雨傘還給 Jane？', um, '一個男孩',
  [['公車司機', '文意推論過度', '故事發生在公車上，但短文沒有說到司機'], ['一個女孩', '細節讀錯', '短文說的是 a boy'], ['Jane 的朋友', '文意推論過度', '短文沒有說這個人是 Jane 的朋友']],
  ['Jane 下車以後，誰看到了雨傘？', '找 sees me 那一句，前面寫的是誰？', '接下來那一句用 He，表示是男生。'],
  { concept: '短文說 A boy sees me. He runs to Jane …，是一個男孩追上去把雨傘還給她', ref: 'Unit 4 Reading（課本 pp.72–73）' });
q('L13-Q6', '閱讀技巧：故事地圖', '把上面的短文畫成故事地圖，「發生了什麼問題」那一格，要填哪一個？', um, 'Jane 把雨傘忘在公車上',
  [['Jane 和黃色的雨傘', '故事元素混淆', '這是「人物」那一格'], ['下雨天，在公車上', '故事元素混淆', '這是「時間和地點」那一格'], ['一個男孩把雨傘還給了 Jane', '故事元素混淆', '這是「結果」那一格']],
  ['故事地圖有人物、時間和地點、問題、結果。', '「問題」是故事裡出了什麼差錯、要解決的事。', '找 but 的後面：Jane 下車的時候，忘了什麼？'],
  { concept: '問題是 she forgets me，Jane 把雨傘忘在公車上；男孩還給她是結果', ref: 'Reading Skills：Story Map（課本 pp.10–11）、Unit 4 Reading（課本 pp.72–73）' });
q('L13-Q7', '故事：最後怎麼了', '這題問的是課本的故事。校外教學結束，大家下車以後，是誰忘了什麼東西？', null, 'Amy 忘了背包',
  [['Amy 忘了水壺', '故事細節混淆', '故事裡的水壺是 Boka 的，已經找到主人了'], ['Jello 忘了背包', '故事細節混淆', 'Jello 的背包一開始就有人提醒她，拿回來了'], ['Jello 忘了水壺', '故事細節混淆', '人和東西都記錯了']],
  ["老師說 Don't forget your belongings.，請大家不要忘了東西。", '最後大喊 Oh, no! 的是誰？', '她喊的是 My ...!，那是裝東西的，可以背在背上。'],
  { concept: "故事最後，Amy 大喊 Oh, no! My backpack!，她把背包忘在車上了", ref: 'Unit 4 Story（課本 pp.63–65）' });
save();
