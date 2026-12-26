// 六下英語 Unit 2 Weekend Plans（en6b-04～06）。題目改這支再重跑：node drafts/en6b/build-U2.mjs
// Story pp.19–21、Vocabulary pp.22–23、Sentence A p.24、Sentence B p.25、Sentence Practice p.26、Writing p.27、Reading pp.28–29、Phonics p.30
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U2');
const VOC = 'Unit 2 Vocabulary（課本 pp.22–23）';

q('L04-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的活動。', listen('have a picnic', 0.8), 'have a picnic',
  [['have a party', '音近字', '最後一個字開頭都是 p，沒聽完就作答'],
   ['have a haircut', '漏聽字尾', '聽到 have a 就選了，沒聽清楚最後的字'],
   ['take a trip', '音近字', '只聽到中間的 a，沒聽出第一個字']],
  ['先聽最後一個字。', '最後一個字的開頭是 p 的音，再聽它的結尾。', '最後一個字的結尾是 k 的音。'],
  { concept: '念的是 have a picnic（野餐）；party 的結尾沒有 k 的音', ref: VOC });
q('L04-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的活動。', listen('take a trip', 0.8), 'take a trip',
  [['take a walk', '漏聽字尾', '前兩個字一樣，沒聽清楚最後的字'],
   ['have a party', '音近字', '只聽到中間的 a，第一個字聽錯了'],
   ['stay at home', '音近字', '把 take 聽成母音相同的 stay']],
  ['先聽第一個字的開頭。', '再聽最後一個字。', '最後一個字的開頭是 t 和 r 連在一起的音。'],
  { concept: '念的是 take a trip（旅行）；take a walk 是散步', ref: VOC });
q('L04-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('have a haircut', 0.8), '剪頭髮',
  [['洗頭髮', '中文意思混淆', '聽到 hair 就想到頭髮，沒注意後面是 cut'],
   ['舉辦派對', '中文意思混淆', '舉辦派對是 have a party'],
   ['去野餐', '中文意思混淆', '野餐是 have a picnic']],
  ['先聽最後一個字。', '最後一個字可以分成兩個小字。', '後面的小字是用剪刀做的動作。'],
  { concept: '念的是 have a haircut。hair 是頭髮，cut 是剪，合起來是剪頭髮', ref: VOC });
q('L04-Q4', '字彙：看中文選英文', '「待在家裡」的英文是哪一個？', null, 'stay at home',
  [['study at home', '字形混淆', 'study 是讀書，這是「在家讀書」'],
   ['study in the library', '字形混淆', '動詞和地點都不對，這是「在圖書館讀書」'],
   ['stay in the library', '地點混淆', '動詞對了，但地點是圖書館']],
  ['分成兩部分想：「待在」和「家裡」。', '「待在」和「讀書」的英文開頭都是 st，要分清楚。', '「待在」的英文和 play、day 的母音一樣。'],
  { concept: 'stay 是待著、留著，at home 是在家', ref: VOC });
q('L04-Q5', '字彙：看情境選活動', "快要期中考了，Betty 想找一個安靜、又有很多書的地方準備考試。選出最合適的字填入：「She's going to ____.」", null, 'study in the library',
  [['have a party', '情境不合', '派對很熱鬧，不適合準備考試'],
   ['take a trip', '情境不合', '旅行時很難準備考試'],
   ['have a haircut', '情境不合', '剪頭髮和準備考試沒有關係']],
  ['先找出情境的重點：安靜、很多書、準備考試。', '想一想哪個地方有很多書。', '故事裡的 Amy 也打算去那裡。'],
  { concept: '安靜又有很多書的地方是 library（圖書館），study in the library 是在圖書館讀書', ref: 'Unit 2 Vocabulary（課本 p.23）、Story（課本 p.21）' });
q('L04-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Tony is going to have a party tonight.', 0.9), 'Tony 今晚要舉辦派對。',
  [['Tony 明天要舉辦派對。', '時間聽錯', '把 tonight 聽成 tomorrow'],
   ['Tony 今晚要去野餐。', '音近字', '把 party 聽成 picnic'],
   ['Tony 明天要去野餐。', '細節聽錯', '時間和活動都沒聽清楚']],
  ['先聽活動，再聽句子最後的時間。', '活動和時間的字，開頭都有很像的字，要聽到最後。', '時間的字後半是 night。'],
  { concept: 'have a party 是舉辦派對，tonight 是今晚', ref: 'Unit 2 Sentence A（課本 p.24）' });
q('L04-Q7', '聽力：聽短對話', '請聽對話。Kate 明天要做什麼？',
  listen("Kate: What are you going to do tomorrow, Paul? Paul: I'm going to have a haircut. What about you? Kate: I'm going to take a trip with my family.", 0.9), '和家人去旅行',
  [['自己去剪頭髮', '對話資訊錯置', '要剪頭髮的是 Paul'],
   ['和家人去野餐', '細節聽錯', '聽到和家人一起，但把 trip 聽成 picnic'],
   ['和 Paul 去剪頭髮', '對話資訊錯置', '剪頭髮是 Paul 自己的計畫，Kate 沒有要一起去']],
  ['先分清楚誰問、誰答。', 'Kate 最後一句才說自己的計畫。', '注意最後的 with 後面是誰。'],
  { concept: "Kate 說 I'm going to take a trip with my family.，她要和家人去旅行", ref: 'Unit 2 Sentence A（課本 p.24）' });

q('L05-Q1', '句型：說未來的計畫', '選出正確的字填入空格：「Danny ____ have a picnic tomorrow.」', null, 'is going to',
  [['are going to', 'be 動詞與主詞不合', 'Danny 是一個人，不用 are'],
   ['is going', '漏字', 'going 和 have 中間少了 to'],
   ['are going', '漏字', 'be 動詞用錯，也少了 to']],
  ['先看主詞 Danny，要用哪個 be 動詞？', '再看 going 後面還有沒有字。', 'going 和後面的動詞中間，要有一個小字連起來。'],
  { concept: '說未來的計畫用 be going to 加原形動詞；Danny 是一個人，用 is', ref: 'Unit 2 Sentence A（課本 p.24）、Grammar Tips（課本 p.25）' });
q('L05-Q2', '句型：問未來的計畫', '選出正確的字填入空格：「____ they going to take a trip next week?」', null, 'Are',
  [['Do', '助動詞混淆', '後面有 going to，要用 be 動詞來問，不用 Do'],
   ['Is', 'be 動詞與主詞不合', 'they 是兩個人以上，不用 Is'],
   ['Did', '時態與時間詞不合', 'next week 是未來，而且後面有 going to，不用 Did']],
  ['看到 going to，前面要用哪一類的字？', '要用 be 動詞，再看主詞 they。', '把問句變成直述句：They ____ going to …，空格要填什麼？'],
  { concept: 'be going to 的問句把 be 動詞放到最前面；they 用 Are', ref: 'Unit 2 Sentence B（課本 p.25）' });
q('L05-Q3', '句型：回答有沒有計畫', 'Cindy 今晚沒有要辦派對，她要待在家裡。有人問她：「Are you going to have a party tonight?」她要怎麼回答？', null, "No, I'm not. I'm going to stay at home.",
  [["Yes, I am. I'm going to stay at home.", '簡答不一致', '她沒有要辦派對，不能回答 Yes'],
   ["No, I'm not. I'm going to have a party.", '前後不一致', '說了沒有，後面卻又說要辦派對'],
   ["Yes, I am. I'm going to have a party.", '簡答不一致', '這是要辦派對的人才會說的']],
  ['先決定要回答 Yes 還是 No。', '再看後面那一句是不是她真正的計畫。', '她的計畫是哪裡都不去。'],
  { concept: "沒有要辦派對，先說 No, I'm not.，再說自己的計畫：I'm going to stay at home.", ref: 'Unit 2 Sentence B（課本 p.25）' });
q('L05-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'She is going to study in the library.',
  [['She is going to studies in the library.', '動詞形式錯誤', 'to 後面要用原形動詞，不加 s 或 es'],
   ['She going to study in the library.', '漏字', 'going 前面少了 be 動詞'],
   ['She going to studies in the library.', '漏字', '少了 be 動詞，動詞也不是原形']],
  ['先看 going 前面有沒有少字。', '再看 to 後面的動詞是什麼形式。', 'She 後面要有 be 動詞；to 後面的動詞不用變化。'],
  { concept: 'She 後面要有 is；going to 後面用原形動詞 study', ref: 'Unit 2 Sentence A（課本 p.24）、Grammar Tips（課本 p.25）' });
q('L05-Q5', '文法：時間詞', "依序選出兩個空格的時間：「____, I stayed at home. ____, I'm going to have a picnic.」", null, 'Last Friday／Next week',
  [['Last Friday／Last week', '時態與時間詞不合', "I'm going to 說的是未來，不能配 Last week"],
   ['Next Friday／Next week', '時態與時間詞不合', 'stayed 說的是過去，不能配 Next Friday'],
   ['Next Friday／Last week', '時態與時間詞不合', '過去和未來放反了']],
  ['先看兩句的動詞，哪一句已經發生、哪一句還沒？', 'stayed 有 -ed，going to 是打算要做。', 'last 是「上一個」，next 是「下一個」。'],
  { concept: "stayed 是過去式，配 Last Friday；I'm going to 是未來，配 Next week", ref: 'Unit 2 Grammar Tips（課本 p.25）' });
q('L05-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('What are you going to do this afternoon?', 0.9), "I'm going to have a haircut.",
  [['Yes, I am. I have a haircut.', '疑問詞混淆', '這是在回答是不是，沒有說出打算做什麼'],
   ['He had a haircut yesterday.', '時態與時間詞不合', '問的是「你」今天下午的計畫，這句說的是他昨天做的事'],
   ['He is going to have a haircut.', '人稱混淆', '問的是 you，要說自己，不是說他']],
  ['先聽第一個字，再聽最後的時間。', '問的是還沒做的事，回答也要用一樣的句型。', '問「你」，就用「我」開頭回答。'],
  { concept: "問 What are you going to do …?，用 I'm going to … 說出自己的計畫", ref: 'Unit 2 Sentence A（課本 p.24）' });
q('L05-Q7', '句型：看計畫表選句子', '依上面的計畫表，哪一句正確？',
  table(['時間', 'Paul 的計畫'], [['this afternoon', 'study in the library'], ['tomorrow', 'have a picnic'], ['next week', 'take a trip']], 'Paul 的計畫表'), 'He is going to have a picnic tomorrow.',
  [['He is going to take a trip tomorrow.', '表格讀錯', '旅行是 next week 的計畫'],
   ['He is going to take a trip this afternoon.', '表格讀錯', '今天下午的計畫是去圖書館讀書'],
   ['He is going to have a picnic next week.', '表格讀錯', '野餐是 tomorrow 的計畫']],
  ['先看每一句最後的時間。', '在表格找到那個時間，再看右邊的計畫。', '活動和時間要在同一列。'],
  { concept: '表格裡 tomorrow 那一列是 have a picnic', ref: 'Unit 2 Sentence Practice（課本 p.26）' });

const SO = 'Unit 2 Phonics Sound It Out（課本 p.30）';
q('L06-Q1', '聽力：聽音辨母音', '請聽英文，這個字的母音，聽起來像哪一個字母的名字？', listen('boat', 0.8), 'O',
  [['A', '長母音混淆', '長音 a 像 cake 的母音'],
   ['E', '長母音混淆', '長音 e 像 tea 的母音'],
   ['I', '長母音混淆', '長音 i 像 lime 的母音']],
  ['長母音念起來就像字母自己的名字。', '注意念的時候，嘴巴的形狀有沒有變圓。', '這個音和 home 的母音一樣。'],
  { concept: '念的是 boat（船），oa 念長音 o，和 home、row 一樣', ref: SO });
q('L06-Q2', '發音：選出母音不同的字', '下面四個字，哪一個字的母音念法和其他三個不同？可以按喇叭聽每個字。', SAY, 'pet',
  [['tea', '拼字組合混淆', 'ea 念長音 e，和 Pete、cheese 一樣'],
   ['cheese', '拼字組合混淆', 'ee 念長音 e，和 Pete、tea 一樣'],
   ['Pete', '長短音混淆', '字尾的 e 不發音，前面的 e 念長音']],
  ['每個字都聽一次，不要只看字母。', '有三個字念長音 e，只是拼法不同。', '有三個字的母音可以拉長，只有一個字的母音短短的。'],
  { concept: 'tea、cheese、Pete 都念長音 e；pet 念短音 e', ref: SO });
q('L06-Q3', '發音：找出相同的母音', '哪一個字的母音和 lime 一樣？可以按喇叭聽每個字。', SAY, 'pie',
  [['pink', '長短音混淆', 'pink 的 i 念短音'],
   ['big', '長短音混淆', 'big 的 i 念短音'],
   ['gift', '長短音混淆', 'gift 的 i 念短音']],
  ['先念 lime，記住中間的音。', 'lime 念的是長音 i，像字母 I 的名字。', '有三個字的母音短短的，找出母音可以拉長的那一個。'],
  { concept: 'lime 的 i_e 和 pie 的 ie 都念長音 i', ref: SO });
q('L06-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('wait', 0.8), 'wait',
  [['wet', '長短音混淆', '開頭和結尾一樣，中間是短音 e'],
   ['white', '長母音混淆', '開頭和結尾一樣，中間是長音 i'],
   ['what', '母音混淆', '開頭和結尾一樣，中間的母音不同']],
  ['四個字的開頭和結尾都很像，要聽中間。', '中間是長音，像某個字母的名字。', '中間的音和 cake 一樣。'],
  { concept: '念的是 wait（等待），ai 念長音 a，和 cake、tray 一樣', ref: SO });
const camp = passage("It's Thursday today. Zoe's family is going to go camping this Saturday. They are going to camp by a lake. Dad is going to cook dinner. Zoe and her brother are going to fly a kite. Mom is going to take a lot of pictures. At night, they are going to sing songs and look at the stars.");
q('L06-Q5', '閱讀：找出事實', '依上面的短文，Zoe 一家人要在哪裡露營？', camp, '湖邊',
  [['海邊', '細節讀錯', '海邊是 at the beach，短文沒有寫'],
   ['河邊', '細節讀錯', '河邊是 by the river，短文寫的不是 river'],
   ['公園', '細節讀錯', '公園是 at the park，短文沒有寫']],
  ['問「哪裡」，先找表示地方的字。', '找到 They are going to camp 那一句。', '看 by 後面的字，日月潭的英文名字裡也有它。'],
  { concept: '短文說 They are going to camp by a lake.，lake 是湖', ref: 'Unit 2 Reading（課本 pp.28–29）' });
q('L06-Q6', '閱讀技巧：疑問詞', '依上面的短文，哪一個問題的答案是「Dad」？', camp, 'Who is going to cook dinner?',
  [['What is Dad going to do?', '疑問詞混淆', 'What 問的是做什麼事，答案是 cook dinner'],
   ['When are they going to camp?', '疑問詞混淆', 'When 問的是時間，答案是 this Saturday'],
   ['Who is going to fly a kite?', '細節讀錯', '放風箏的是 Zoe 和她的兄弟，不是爸爸']],
  ['Dad 是人，要用哪個疑問詞來問？', 'What 問事情，When 問時間，都不是問人。', '再回短文看看 Dad 做的是哪一件事。'],
  { concept: '問人用 Who；短文說 Dad is going to cook dinner.', ref: 'Reading Skills：Question Words（課本 p.4）、Unit 2 Reading（課本 p.29）' });
q('L06-Q7', '故事：找出原因', '這題問的是課本的故事。Unit 2 的故事裡，Amy 為什麼打算去圖書館？', null, '快要期中考了，她要去讀書',
  [['她借的書到期了，要去還書', '故事細節混淆', '故事沒有提到還書'],
   ['她和 Kevin 約好在那裡碰面', '故事細節混淆', 'Kevin 本來的計畫是打籃球和野餐'],
   ['她要找書準備爸爸的生日', '故事細節混淆', '爸爸要過生日的是 Emma']],
  ['回想其他人聽到 Amy 的計畫時，為什麼嚇一跳。', '大家都忘了一件學校的事。', '故事最後一句是 The midterm exam is coming.'],
  { concept: "Amy 說 I'm going to study in the library.，因為 The midterm exam is coming.（期中考快到了）", ref: 'Unit 2 Story（課本 p.21）' });
save();
