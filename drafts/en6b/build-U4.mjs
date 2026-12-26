// 六下英語 Unit 4 Potluck（en6b-11～13）。題目改這支再重跑：node drafts/en6b/build-U4.mjs
// Story pp.47–49、Vocabulary pp.50–51、Sentence A p.52、Sentence B p.53、Sentence Practice p.54、Writing p.55、Reading pp.56–57、Phonics p.58
// 味道一律在題目裡給線索，不考「某種食物是什麼味道」的常識（巧克力可以甜也可以苦）。
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U4');
const VOC = 'Unit 4 Vocabulary（課本 pp.50–51）';

q('L11-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的味道。', listen('salty', 0.8), 'salty',
  [['spicy', '音近字', '開頭是 s、結尾是 y，沒聽清楚中間'],
   ['sour', '音近字', '開頭都是 s，沒聽到最後'],
   ['sweet', '音近字', '開頭都是 s，沒聽清楚後面']],
  ['四個字開頭都是 s，要聽後面。', '先數一數有幾個音節，再聽中間。', '這個字有兩個音節，中間有 t 的音。'],
  { concept: '念的是 salty（鹹的）。salt 是鹽，加上 y 變成「鹹的」', ref: VOC });
q('L11-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('bitter', 0.8), 'bitter',
  [['butter', '母音混淆', '開頭和結尾一樣，中間是短音 u，意思是奶油'],
   ['spicy', '音近字', '都有兩個音節，沒聽清楚開頭'],
   ['sweet', '音近字', '聽到中間有 t 的音就選了']],
  ['先聽開頭的音。', '開頭是 b 的音，再聽第一個母音。', '念第一個母音時，嘴角輕輕往兩邊拉，音短短的。'],
  { concept: '念的是 bitter（苦的），第一個母音是短音 i；butter 是奶油', ref: VOC });
q('L11-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('sour', 0.8), '酸的',
  [['鹹的', '中文意思混淆', '鹹的是 salty，開頭也是 s'],
   ['甜的', '中文意思混淆', '甜的是 sweet，開頭也是 s'],
   ['辣的', '中文意思混淆', '辣的是 spicy，開頭也是 s']],
  ['先聽開頭，再聽結尾。', '這個字沒有 t，也沒有 p 的音。', '課本的味道圖把檸檬放在這一類。'],
  { concept: '念的是 sour（酸的）', ref: VOC });
q('L11-Q4', '字彙：看中文選英文', '「辣的」英文是哪一個？', null, 'spicy',
  [['salty', '中文意思混淆', 'salty 是鹹的，也是 s 開頭、y 結尾'],
   ['sour', '中文意思混淆', 'sour 是酸的'],
   ['bitter', '中文意思混淆', 'bitter 是苦的']],
  ['回想故事裡 Jello 吃了咖哩，大喊什麼。', '這個字的結尾是 y。', '這個字的開頭是 sp。'],
  { concept: '辣的是 spicy，中間的 c 念 s 的音', ref: VOC });
q('L11-Q5', '字彙：看情境選味道', '姐姐泡紅茶時，不小心加了太多糖。選出最合適的字填入：「The tea is too ____.」', null, 'sweet',
  [['salty', '情境不合', '加了太多鹽才會太鹹'],
   ['spicy', '情境不合', '加了太多辣椒才會太辣'],
   ['sour', '情境不合', '加了太多檸檬才會太酸']],
  ['先找線索：紅茶裡加了什麼？', '糖加太多，紅茶會變成什麼味道？', '糖果和蛋糕吃起來，也是這種味道。'],
  { concept: '糖加太多會太甜：too sweet', ref: 'Unit 4 Vocabulary（課本 p.51）' });
q('L11-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('The soup is salty, but the chicken is spicy.', 0.9), '湯很鹹，但雞肉很辣。',
  [['湯很酸，但雞肉很辣。', '音近字', '把 salty 聽成 sour'],
   ['湯很鹹，但雞肉很甜。', '音近字', '把 spicy 聽成 sweet'],
   ['湯很酸，但雞肉很甜。', '細節聽錯', '兩種味道都沒聽清楚']],
  ['句子說了兩樣食物，分開聽。', 'but 前面說湯，but 後面說雞肉。', '兩個味道的字，結尾都是 y。'],
  { concept: 'salty 是鹹的，spicy 是辣的', ref: 'Unit 4 Sentence A（課本 p.52）' });
q('L11-Q7', '聽力：聽短對話', '請聽對話。Peter 覺得他的咖啡怎麼樣？',
  listen("Cindy: How is the coffee, Peter? Peter: It's too bitter. How is your juice? Cindy: It's sweet. I like it.", 0.9), '太苦了',
  [['很甜', '對話資訊錯置', '很甜的是 Cindy 的果汁'],
   ['太燙了', '細節聽錯', '對話說的是味道，沒有說溫度'],
   ['太酸了', '中文意思混淆', '太酸是 too sour']],
  ['對話裡有兩樣飲料，先分清楚是誰的。', 'Peter 回答咖啡，Cindy 回答果汁。', '聽 Peter 說的 too 後面那個字，開頭是 b 的音。'],
  { concept: "Peter 說 It's too bitter.，咖啡太苦了", ref: 'Unit 4 Sentence A（課本 p.52）' });

q('L12-Q1', "文法：用 They're 回答", '「How are the chips?」請用代名詞代替 the chips，選出正確的字填入回答：「____ salty.」', null, "They're",
  [['They is', 'be 動詞與主詞不合', 'They 要配 are，不配 is'],
   ['Them are', '代名詞混淆', 'Them 不能放在句子開頭當主詞，要用 They'],
   ['Them is', '代名詞混淆', 'Them 不能當主詞，複數也不配 is']],
  ['先看問句問的是什麼東西。', 'chips 字尾有 s，是複數，想想要用哪個代名詞當主詞。', '回答裡要有主詞，也要有 be 動詞；問句的 be 動詞是 are。'],
  { concept: "chips 是複數，當主詞的代名詞是 They，配 be 動詞 are，縮寫成 They're", ref: 'Unit 4 Grammar Tips（課本 p.52）' });
q('L12-Q2', '句型：問食物的味道', '選出正確的字填入空格：「How ____ the sausages?」', null, 'are',
  [['is', '單複數混淆', 'sausages 是複數，不用 is'],
   ['do', '助動詞混淆', '句子裡沒有其他動詞，要用 be 動詞'],
   ['does', '助動詞混淆', '句子裡沒有其他動詞，而且 sausages 是複數']],
  ['先看句子裡有沒有別的動詞。', '沒有別的動詞，所以用 be 動詞，再看 sausages 的字尾。', 'sausages 可以換成 they。'],
  { concept: 'sausages 是複數，用 are：How are the sausages?', ref: 'Unit 4 Grammar Tips（課本 p.52）' });
q('L12-Q3', '句型：回答是不是這個味道', '這碗湯不辣，是酸的。有人問：「Is the soup spicy?」要怎麼回答？', null, "No, it isn't. It's sour.",
  [["Yes, it is. It's sour.", '簡答不一致', '湯不辣，不能回答 Yes'],
   ["No, it isn't. It's spicy.", '前後不一致', '說了不辣，後面卻又說很辣'],
   ["Yes, it is. It's spicy.", '簡答不一致', '這是湯很辣時才會說的']],
  ['先決定要回答 Yes 還是 No。', '再看後面那句說的是不是真正的味道。', '真正的味道，和檸檬一樣。'],
  { concept: "湯不辣，先說 No, it isn't.，再說真正的味道：It's sour.", ref: 'Unit 4 Sentence B（課本 p.53）' });
q('L12-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'The noodles are too salty.',
  [['The noodles is too salty.', '單複數混淆', 'noodles 是複數，要用 are'],
   ['The noodles are too salt.', '詞性混淆', 'salt 是鹽，說味道要用 salty'],
   ['The noodles is too salt.', '單複數混淆', 'be 動詞和味道的字都用錯了']],
  ['先看 noodles 要配 is 還是 are。', '再看 too 後面的字，是說味道，還是說一種調味料。', '「鹽」加上 y，才是「鹹的」。'],
  { concept: 'noodles 是複數，用 are；味道要用 salty，salt 是鹽', ref: 'Unit 4 Vocabulary（課本 p.51）、Grammar Tips（課本 p.52）' });
q('L12-Q5', "文法：It's 和 They're", '依序選出兩個空格的字：「How is the pizza? ____ spicy. How are the French fries? ____ salty.」', null, "It's／They're",
  [["They're／It's", '單複數混淆', '兩個放反了'],
   ["It's／It's", '單複數混淆', "French fries 是複數，要用 They're"],
   ["They're／They're", '單複數混淆', "這裡問的是 is the pizza，要用 It's"]],
  ['看兩個問句用的是 is 還是 are。', '問句用 is，回答也用 is；問句用 are，回答也用 are。', 'pizza 沒有 s，French fries 有 s。'],
  { concept: "How is …? 用 It's 回答；How are …? 用 They're 回答", ref: 'Unit 4 Grammar Tips（課本 p.52）' });
q('L12-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('How is the curry?', 0.9), "It's too spicy.",
  [["They're too spicy.", '單複數混淆', "問的是 is the curry，要用 It's 回答"],
   ['Yes, it is.', '疑問詞混淆', '這是在回答是不是，沒有說出味道如何'],
   ["It's on the table.", '疑問詞混淆', '這是回答 Where 的問句']],
  ['先聽第一個字是 How 還是 Where。', 'How 問的是怎麼樣，要說出味道。', '問的是一樣東西，回答也要用單數。'],
  { concept: "問咖哩怎麼樣，用 It's 加上味道回答", ref: 'Unit 4 Story（課本 p.49）、Sentence A（課本 p.52）' });
q('L12-Q7', '句型：看試吃表選句子', '依上面的試吃表，哪一句正確？',
  table(['名字', '吃了什麼', '味道'], [['Tony', 'tacos', 'spicy'], ['Kate', 'lemonade', 'sour'], ['David', 'coffee', 'bitter']], '試吃紀錄表'), "Tony's tacos are spicy.",
  [["Tony's tacos are bitter.", '表格讀錯', 'bitter 是 David 的咖啡'],
   ["David's coffee is spicy.", '表格讀錯', 'spicy 是 Tony 的墨西哥夾餅'],
   ["Kate's lemonade is bitter.", '表格讀錯', 'Kate 的檸檬水是 sour']],
  ['先看句子說的是誰，找到那一列。', '再看那一列最右邊的味道。', '名字、食物、味道，三樣都要在同一列。'],
  { concept: "Tony 那一列是 tacos、spicy，所以 Tony's tacos are spicy. 正確", ref: 'Unit 4 Sentence Practice（課本 p.54）' });

const SO = 'Unit 4 Phonics Sound It Out（課本 p.58）';
q('L13-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪一組字母？', listen('shell', 0.8), 'sh',
  [['ch', '開頭子音混淆', 'ch 的音比較短、比較用力，像 cheese'],
   ['th', '開頭子音混淆', 'th 的舌頭要放在牙齒中間，像 thief'],
   ['wh', '開頭子音混淆', 'wh 的嘴巴要先嘟起來，像 whale']],
  ['先跟著念，注意舌頭和嘴巴的位置。', '這個音可以拉長，像請別人安靜的聲音。', '這個字的意思是貝殼，在沙灘上撿得到。'],
  { concept: '念的是 shell（貝殼），開頭是 sh', ref: SO });
q('L13-Q2', '發音：選出開頭不同的字', '下面四個字，哪一個字的 th 念法和其他三個不同？可以按喇叭聽每個字。', SAY, 'thief',
  [['these', '兩種 th 混淆', 'these 的 th 喉嚨會震動，和 this、that 一樣'],
   ['this', '兩種 th 混淆', 'this 的 th 喉嚨會震動，和 these、that 一樣'],
   ['that', '兩種 th 混淆', 'that 的 th 喉嚨會震動，和 these、this 一樣']],
  ['把手放在喉嚨上，跟著每個字念一次。', '有三個字念 th 時，喉嚨會震動。', '找一找哪個字的 th 只有吹氣，像 three 的開頭。'],
  { concept: 'these、this、that 的 th 喉嚨會震動；thief（小偷）的 th 只吹氣，不震動', ref: SO });
q('L13-Q3', '發音：找出相同的開頭', '哪一個字的開頭，念起來和 fish 一樣？可以按喇叭聽每個字。', SAY, 'photo',
  [['whale', '拼讀規則混淆', 'wh 念的是 w 的音，像 white'],
   ['shop', '拼讀規則混淆', 'sh 是 fish 結尾的音，不是開頭的音'],
   ['prince', '拼讀規則混淆', 'pr 的 p 還是念 p 的音']],
  ['要聽聲音，不要只看字母。', 'f 的音，有時候會用兩個字母來拼。', '念這個音時，上排牙齒輕輕碰到下唇，只吹氣，喉嚨不振動。'],
  { concept: 'photo 的 ph 念 f 的音，和 fish 的開頭一樣', ref: SO });
q('L13-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('chips', 0.8), 'chips',
  [['ships', '開頭子音混淆', '開頭是 sh，音可以拉長'],
   ['shops', '開頭子音混淆', '開頭和中間的母音都不同'],
   ['tips', '開頭子音混淆', '開頭只有 t 的音']],
  ['先聽開頭，再聽中間的母音。', '開頭的音很短、很用力，不能拉長。', '嘴巴嘟起來，先頂住再放開，像打噴嚏「哈啾」的「啾」。'],
  { concept: '念的是 chips（洋芋片），開頭是 ch；ships（船）開頭是 sh', ref: 'Unit 4 Phonics（課本 p.58）、Review 2 Phonics Review（課本 p.62）' });
const night = passage("Peter's friend Yuna is visiting Taiwan. Tonight they are at a night market. First, they try some fried chicken. It's crispy and salty. Next, they have bubble tea. The tea is sweet, and the bubbles are chewy. Last, they share some mango ice. It's soft and sweet. Yuna loves the night market!");
q('L13-Q5', '閱讀：找出事實', '依上面的短文，他們吃的炸雞怎麼樣？', night, '酥脆，味道鹹',
  [['酥脆，味道甜', '細節讀錯', '甜的是珍珠奶茶和芒果冰'],
   ['柔軟，味道鹹', '細節讀錯', '柔軟的是芒果冰'],
   ['柔軟，味道甜', '細節讀錯', '這是芒果冰的口感和味道']],
  ['先在短文裡找到 fried chicken。', '答案在它的下一句，有兩個形容詞。', '一個字說咬起來的感覺，一個字說味道。'],
  { concept: "短文說 It's crispy and salty.，crispy 是酥脆的，salty 是鹹的", ref: 'Unit 4 Reading（課本 pp.56–57）' });
q('L13-Q6', '閱讀技巧：心智圖', '把上面的短文畫成心智圖，每種食物分成「口感」和「味道」兩類。chewy 這個字應該寫在哪裡？', night, 'bubble tea 的「口感」',
  [['bubble tea 的「味道」', '分類混淆', 'chewy 說的是咬起來的感覺，不是味道；味道是 sweet'],
   ['mango ice 的「口感」', '細節錯置', '芒果冰的口感是 soft'],
   ['mango ice 的「味道」', '細節錯置', '芒果冰的味道是 sweet']],
  ['先在短文裡找到 chewy，看它說的是哪一種食物。', '再想一想：chewy 是嘗到的味道，還是咬起來的感覺？', 'chewy 是「有嚼勁的」，說的是珍珠。'],
  { concept: '短文說 the bubbles are chewy，bubbles 是珍珠奶茶的珍珠；chewy（有嚼勁的）是口感', ref: 'Reading Skills：Mind Map（課本 p.5）、Unit 4 Reading（課本 p.57）' });
q('L13-Q7', '故事：找出事實', '這題問的是課本的故事。Unit 4 的故事裡，Jello 被咖哩辣到了，Amy 的媽媽請她喝什麼？', null, '牛奶',
  [['開水', '故事細節混淆', '喝水也是常見的做法，但故事裡不是水'],
   ['果汁', '故事細節混淆', '故事裡沒有人拿果汁'],
   ['珍珠奶茶', '故事細節混淆', '珍珠奶茶出現在後面的練習，不是故事裡']],
  ['回想 Jello 的嘴巴噴火以後，誰走過來幫忙。', 'Amy 的媽媽說 It helps.，意思是「這個有幫助」。', '這種飲料是白色的。'],
  { concept: '故事裡 Amy 的媽媽說 Have some milk. It helps.，請 Jello 喝牛奶', ref: 'Unit 4 Story（課本 p.49）' });
save();
