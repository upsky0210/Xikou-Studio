// 四下英語 Unit 3 Clothes Shopping for a Wedding（en4b-08～10）。題目改這支再重跑：node drafts/en4b/build-U3.mjs
// Story pp.49–51、Vocabulary pp.52–53、Sentence pp.54–55、Grammar Tips pp.56–57、Reading pp.58–59、Phonics pp.60–61
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U3');
const VOC = 'Unit 3 Vocabulary（課本 pp.52–53）', SE = 'Unit 3 Sentence（課本 pp.54–55）', GT = 'Unit 3 Grammar Tips（課本 pp.56–57）', PH = 'Unit 3 Phonics（課本 pp.60–61）';

q('L08-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的衣物。', listen('sweater', 0.8), 'sweater',
  [['skirt', '音近字', '開頭都是 s 的音，但 skirt 只有一個音節'], ['sneakers', '音近字', '開頭都是 s 的音，都有兩個音節，中間的母音不一樣'], ['shirt', '音近字', '只聽到 er 的音就選了，沒有聽清楚開頭']],
  ['先聽有幾個音節。', '開頭是 s 的音，接著嘴巴要嘟起來。', '天氣冷的時候會穿它，念起來有兩個音節。'],
  { concept: '念的是 sweater（毛衣），開頭是 sw，有兩個音節', ref: VOC });
q('L08-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的衣物。', listen('socks', 0.8), 'socks',
  [['shorts', '音近字', '結尾都有 s 的音，開頭和中間的音不一樣'], ['sneakers', '音近字', '開頭都是 s 的音，但 sneakers 有兩個音節'], ['skirts', '音近字', '開頭和結尾都有 s 的音，中間不一樣']],
  ['先聽有幾個音節。', '開頭是 s 的音，中間的母音和 box 一樣。', '它穿在腳上，外面還要再穿鞋子。'],
  { concept: '念的是 socks（襪子），中間的母音和 box 一樣', ref: VOC });
q('L08-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('skirt', 0.8), '裙子',
  [['T 恤', '音近字', 'T 恤是 T-shirt，後面的 shirt 和 skirt 很像'], ['短褲', '字義混淆', '短褲是 shorts，結尾有 s 的音'], ['毛衣', '字義混淆', '毛衣是 sweater，有兩個音節']],
  ['先聽開頭的音。', '開頭是 sk，和 sky 一樣。', '故事裡，媽媽覺得粉紅色的那一件很可愛。'],
  { concept: '念的是 skirt（裙子），開頭是 sk；shirt 的開頭是 sh', ref: VOC });
q('L08-Q4', '字彙：看中文選英文', '「短褲」的英文是哪一個？', null, 'shorts',
  [['pants', '字義混淆', 'pants 是長褲'], ['socks', '字義混淆', 'socks 是襪子'], ['sweater', '字義混淆', 'sweater 是毛衣，穿在上半身']],
  ['想一想「短的」英文怎麼說。', '有兩隻褲管的衣物，英文字尾要有 s。', '把「短的」那個字後面加上 s。'],
  { concept: '短褲是 shorts，short 是「短的」；長褲是 pants', ref: VOC });
q('L08-Q5', '字彙：看情境選衣物', 'Eric 星期六要去爬山，要走很長的路。他需要一雙好走、不容易滑倒的鞋子。他應該穿什麼？', null, 'sneakers',
  [['sweater', '音近字', 'sweater 是毛衣，不是穿在腳上的'], ['pants', '字義混淆', 'pants 是長褲，不是鞋子'], ['socks', '字義混淆', 'socks 是襪子，穿在鞋子裡面']],
  ['他需要的東西穿在身體的哪裡？', '找一個意思是鞋子的字。', '這個字的開頭是 sn，結尾有 s。'],
  { concept: '走長路、運動穿的鞋子是 sneakers（運動鞋）', ref: VOC });
q('L08-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('The dress is seven hundred dollars, and the pants are five hundred dollars.', 0.85), '洋裝 700 元，長褲 500 元。',
  [['洋裝 500 元，長褲 700 元。', '細節聽錯', '衣物聽對了，兩個價錢放反了'], ['裙子 700 元，短褲 500 元。', '音近字', '價錢聽對了，但是把 dress 聽成 skirt，把 pants 聽成 shorts'], ['裙子 500 元，短褲 700 元。', '細節聽錯', '衣物聽錯了，兩個價錢也放反了']],
  ['句子說了兩件衣物，分開聽。', 'and 前面是第一件和它的價錢，後面是第二件和它的價錢。', '第一件的開頭是 dr 的音。它後面的數字，是 seven 還是 five？'],
  { concept: 'The dress is seven hundred dollars（洋裝 700 元），the pants are five hundred dollars（長褲 500 元）', ref: SE });
q('L08-Q7', '聽力：聽短對話', '請聽對話。Bob 最後買了什麼？要付多少元？',
  listen("Bob: How much is the T-shirt, Judy? Judy: It's two hundred dollars. Bob: How much are the socks? Judy: They're ninety dollars. Bob: OK. I want the socks, please.", 0.85), '襪子，90 元',
  [['T 恤，200 元', '對話資訊錯置', '這是 Bob 先問的，但他最後沒有買'], ['襪子，200 元', '對話資訊錯置', '東西對了，200 元是 T 恤的價錢'], ['T 恤，90 元', '對話資訊錯置', '90 元是襪子的價錢，他也沒有買 T 恤']],
  ['Bob 問了兩樣東西的價錢。', '聽最後一句：I want ... 後面是什麼？', '找到他要買的東西，再回想那一樣東西的價錢。'],
  { concept: "Bob 說 I want the socks, please.，襪子是 They're ninety dollars.，要付 90 元", ref: SE });

q('L09-Q1', '句型：問價錢', '選出正確的字填入空格：「How ____ the pants?」（問長褲多少錢）', null, 'much are',
  [['much is', 'be 動詞混淆', 'pants 是複數的字，不能用 is'], ['many are', '疑問詞混淆', 'How many 問的是數量，不是價錢'], ['many is', '疑問詞混淆', '疑問詞和 be 動詞都不對']],
  ['問價錢，How 的後面要接哪一個字？', '再看 pants：結尾有 s，是複數的字。', '複數的字要配 is 還是 are？'],
  { concept: '問價錢用 How much；pants 是複數的字，用 are', ref: SE });
q('L09-Q2', '句型：回答價錢', '依序選出兩個空格的字：「The sweater is nice. ____ five hundred dollars. The socks are cute. ____ eighty dollars.」', null, "It's／They're",
  [["They're／It's", '單複數混淆', '兩個放反了'], ["It's／It's", '單複數混淆', '第一個對了，但是 socks 是複數的字'], ["They're／They're", '單複數混淆', '第二個對了，但是 sweater 只有一件']],
  ['第一格說的是 sweater，第二格說的是 socks。', '一件的東西用 It，複數的字用 They。', '看前一句用的是 is 還是 are，也能幫你判斷。'],
  { concept: "The sweater 是一件，用 It's；The socks 是複數的字，用 They're", ref: SE });
q('L09-Q3', '句型：回答多少錢', '一件裙子的價錢是 320 元。有人問：「How much is the skirt?」要怎麼回答？', null, "It's three hundred and twenty dollars.",
  [["They're three hundred and twenty dollars.", '單複數混淆', '價錢對了，但是 the skirt 是一件，不用 They'], ["It's three hundred and twelve dollars.", '數字混淆', 'twelve 是 12，這樣是 312 元'], ["They're three hundred and twelve dollars.", '數字混淆', '開頭和價錢都不對']],
  ['問句裡是 is the skirt，回答要用哪一個字開頭？', '300 是 three hundred，再看 20 怎麼說。', 'twelve 和 twenty 很像，哪一個是 20？'],
  { concept: "the skirt 是一件，用 It's；320 是 three hundred and twenty", ref: SE });
q('L09-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'How much are these shorts?',
  [['How much is these shorts?', 'be 動詞混淆', 'these shorts 是複數，不能用 is'], ['How much are this shorts?', '單複數混淆', 'shorts 是複數的字，要用 these'], ['How much is this shorts?', '兩處錯誤', 'shorts 是複數的字，不能配 is 和 this']],
  ['shorts 的結尾有 s，是複數的字。', '複數的字，前面用 this 還是 these？', '複數的字，be 動詞用 is 還是 are？兩個地方都要對。'],
  { concept: 'shorts 是複數的字，前面用 these，be 動詞用 are', ref: GT });
q('L09-Q5', '文法：為什麼用 are', '一件長褲的英文是 pants，為什麼要說「The pants are blue.」，不用 is？', null, '長褲有兩隻褲管，當成複數，所以用 are',
  [['pants 的字尾是 s，字尾是 s 就用 are', '文法規則混淆', 'dress 的字尾也是 s，但是要說 The dress is blue.'], ['這一句說的是衣服，說衣服就要用 are', '文法規則混淆', '裙子、洋裝也是衣服，但是用 is，例如 The skirt is red.'], ['長褲常常一次買兩件，所以要用 are', '文法規則混淆', '只有一件長褲，也要用 are，和買幾件沒有關係']],
  ['想想看 pants 和 shorts 長得有什麼一樣的地方？', '裙子說 The skirt is ...，長褲為什麼不一樣？', '數一數，一件長褲有幾個可以讓腳穿過去的地方。'],
  { concept: '長褲、短褲都有兩隻褲管，英文當成複數，所以用 are 和 they', ref: GT });
q('L09-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('How much are the sneakers?', 0.9), "They're eight hundred dollars.",
  [["It's eight hundred dollars.", '單複數混淆', 'sneakers 是複數的字，不用 It'], ["They're under the table in my room.", '疑問詞混淆', '這是在回答鞋子在哪裡'], ["It's under the table in my room.", '疑問詞混淆', '開頭不對，也沒有說價錢']],
  ['先聽 How 後面是哪一個字，是問什麼？', '問的是價錢，要找有 dollars 的回答。', 'sneakers 是一雙鞋子，要用哪一個字開頭？'],
  { concept: "How much are …? 問複數東西的價錢，回答 They're eight hundred dollars.", ref: SE });
q('L09-Q7', '句型：看價目表選句子', '依上面的價目表，哪一句正確？',
  table(['衣物', '價錢'], [['T-shirt', '250 元'], ['sweater', '650 元'], ['shorts', '380 元'], ['socks', '60 元']], '小星服飾店'), 'The shorts are three hundred and eighty dollars.',
  [['The sweater is two hundred and fifty dollars.', '表格讀錯', '250 元是 T-shirt 的價錢'], ['The T-shirt is six hundred and fifty dollars.', '表格讀錯', '650 元是 sweater 的價錢'], ['The socks are sixteen dollars.', '數字混淆', 'sixteen 是 16，60 是 sixty']],
  ['先看句子說的是哪一件衣物，找到那一列。', '再把英文的價錢換成數字，和表格比一比。', '小心 -teen 和 -ty 結尾的數字，不一樣大。'],
  { concept: 'shorts 那一列是 380 元，也就是 three hundred and eighty dollars', ref: SE });

q('L10-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪兩個字母？', listen('truck', 0.8), 'tr',
  [['dr', '音近混淆', 'dr 開頭時喉嚨會振動，像 drum'], ['gr', '音近混淆', 'gr 開頭是 g 的音，像 grass'], ['cr', '音近混淆', 'cr 開頭是 c 的音，像 crab']],
  ['四個選項的第二個字母都是 r，只要聽第一個音。', '開頭的音是氣音，喉嚨不振動，舌尖在上排牙齒的後面。', '這是一種載貨的大車子。第一個音和 ten 的開頭一樣。'],
  { concept: '念的是 truck（卡車），開頭是 tr，和 tree、train 一樣', ref: PH });
q('L10-Q2', '聽力：找出開頭不同的字', '請聽三個英文字。哪一個字的開頭和另外兩個不同？', listen('tree. draw. dress.', 0.75), '第一個字',
  [['第二個字', '音近混淆', '第二個字是 draw，開頭和第三個字 dress 一樣，都是 dr'], ['第三個字', '音近混淆', '第三個字是 dress，開頭和第二個字 draw 一樣，都是 dr'], ['三個字都一樣', '音近混淆', '沒有聽出第一個字 tree 的開頭是 tr，不是 dr']],
  ['每個字只注意最前面的音，可以按「慢速播放」。', '把手放在喉嚨上，跟著念念看：開頭的音，有的會振動，有的是吐氣。', '有兩個字的開頭會讓喉嚨振動，有一個是吐氣的音。吐氣的是第幾個？'],
  { concept: '念的是 tree、draw、dress。draw 和 dress 的開頭是 dr，tree 的開頭是 tr', ref: PH });
q('L10-Q3', '聽力：填入開頭的字母', '請聽英文，你聽到的字是「蜻蜓」。「____agonfly」的空格要填哪兩個字母？', listen('dragonfly', 0.75), 'dr',
  [['tr', '拼讀混淆', 'tr 是 truck 的開頭，第一個音是氣音'], ['br', '拼讀混淆', 'br 是 brown 的開頭，嘴唇要先閉起來'], ['gr', '拼讀混淆', 'gr 是 green 的開頭，聲音從喉嚨後面發出來']],
  ['先聽第一個音：嘴唇要不要閉起來？喉嚨有沒有振動？', '念第一個音的時候，舌尖在上排牙齒的後面。', '第一個音和 dog 的開頭一樣，喉嚨會振動。'],
  { concept: '念的是 dragonfly（蜻蜓），開頭是 dr，和 draw（畫圖）一樣', ref: PH });
q('L10-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('drum', 0.8), 'drum',
  [['truck', '音近字', '中間的母音一樣，開頭是 tr，結尾是 k 的音'], ['draw', '音近字', '開頭一樣，後面的母音不一樣'], ['train', '音近字', '開頭是 tr，中間的母音也不一樣']],
  ['先聽開頭，再聽中間的母音。', '開頭和 dress 一樣，中間的母音和 bus 一樣。', '結尾時嘴唇會閉起來。它是一種可以打的樂器。'],
  { concept: '念的是 drum（鼓）：開頭是 dr，中間是短音 u，結尾是 m', ref: PH });
const shop = passage("Ren and Sally are at Star Shop. Ren's old sneakers are too small. The white sneakers are seven hundred and eighty dollars. They look good on him. Sally likes a blue sweater. It's six hundred dollars. But she has five sweaters at home. She doesn't need a new one. She buys socks.");
q('L10-Q5', '閱讀：找出原因', '依上面的短文，Sally 為什麼沒有買藍色的毛衣？', shop, '家裡已經有五件毛衣了',
  [['家裡已經有藍色的毛衣了', '文意推論過度', '短文說她有五件，沒有說是什麼顏色'], ['毛衣太小了，她已經穿不下', '細節讀錯', '太小的是 Ren 的舊運動鞋'], ['毛衣太貴了，錢不夠', '文意推論過度', '短文說了價錢，但沒有說她的錢不夠']],
  ['先找到說 sweater 的那幾句。', 'But 的後面，常常會說出原因。', '她家裡有幾件？她「需要」新的嗎？'],
  { concept: "短文說 But she has five sweaters at home. She doesn't need a new one.，家裡已經有五件，不需要新的", ref: 'Unit 3 Reading（課本 pp.58–59）' });
q('L10-Q6', '閱讀技巧：看懂疑問詞', '讀完上面的短文，老師問了兩個問題：「How much are the sneakers?」和「What does Sally buy?」這兩題各在問什麼？', shop, '運動鞋的價錢／Sally 買的東西',
  [['運動鞋的數量／Sally 買的東西', '疑問詞混淆', '問數量要用 How many，不是 How much'], ['運動鞋的價錢／Sally 去的商店', '疑問詞混淆', '問在哪裡要用 Where，不是 What'], ['運動鞋的數量／Sally 去的商店', '疑問詞混淆', '兩個疑問詞的意思都看錯了']],
  ['先看每一題最前面的疑問詞。', 'How much 的回答裡，會有 dollars。', 'What 問的是「什麼」，不是「哪裡」。'],
  { concept: 'How much 問價錢；What 問什麼東西，What does Sally buy? 是問 Sally 買什麼', ref: 'Reading Skills：Question Words（課本 pp.10–11）、Unit 3 Reading（課本 pp.58–59）' });
q('L10-Q7', '故事：最後買了什麼', '這題問的是課本的故事。Amy 最後買了什麼，穿去參加 Uncle John 的婚禮？多少錢？', null, '長褲，600 元',
  [['短褲，450 元', '故事細節混淆', '媽媽說短褲不適合穿去婚禮'], ['洋裝，900 元', '故事細節混淆', 'Amy 說她不要裙子，也不要洋裝'], ['長褲，900 元', '故事細節混淆', '衣物對了，900 元是黃色洋裝的價錢']],
  ['Amy 說她不要裙子和洋裝，短褲又不適合。', '她說 I want to wear ... to the wedding.', '黃色洋裝是 nine hundred dollars。她最後買的，和洋裝的價錢一樣嗎？'],
  { concept: "Amy 說 I want to wear pants to the wedding.，價錢是 They're six hundred dollars.", ref: 'Unit 3 Story（課本 pp.49–51）' });
save();
