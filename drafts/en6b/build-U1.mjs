// 六下英語 Unit 1 Sports（en6b-01～03）。題目改這支再重跑：node drafts/en6b/build-U1.mjs
// Story pp.7–9、Vocabulary pp.10–11、Sentence A p.12、Sentence B p.13、Sentence Practice p.14、Writing p.15、Reading pp.16–17、Phonics p.18
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U1');
const VOC = 'Unit 1 Vocabulary（課本 pp.10–11）';

q('L01-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的運動。', listen('volleyball', 0.8), 'volleyball',
  [['baseball', '音近字', '結尾都是 ball，只聽結尾就作答'],
   ['basketball', '音近字', '結尾都是 ball，沒聽清楚前面'],
   ['badminton', '音近字', '記得有三個音節，但沒聽出開頭和結尾']],
  ['先聽結尾，再聽開頭。', '開頭的音，上排牙齒輕輕碰到下唇，喉嚨會振動。', '有三個字的開頭要先閉起嘴唇，只有這個字不用。'],
  { concept: '念的是 volleyball（排球），開頭是 v 的音；baseball、basketball、badminton 開頭都是 b 的音', ref: VOC });
q('L01-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的運動。', listen('table tennis', 0.8), 'table tennis',
  [['tennis', '漏聽開頭', '只聽到後面的 tennis，漏了前面還有一個字'],
   ['tee ball', '音近字', '聽到開頭是 t 的音就選了'],
   ['badminton', '音近字', '只聽到結尾有 n 的音，沒聽出這是兩個字']],
  ['先數一數，一共念了幾個字。', '念了兩個字，再聽第二個字是什麼。', '第一個字是一種家具。'],
  { concept: '念的是 table tennis（桌球）。前面多了 table（桌子），就和 tennis（網球）不一樣', ref: VOC });
q('L01-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('badminton', 0.8), '羽毛球',
  [['棒球', '中文意思混淆', '棒球是 baseball，開頭也是 b 的音'],
   ['籃球', '中文意思混淆', '籃球是 basketball，開頭的音很像'],
   ['網球', '中文意思混淆', '網球是 tennis，同樣要拿球拍']],
  ['注意聽結尾有沒有 ball。', '這個字的結尾沒有 ball。', '故事裡的 Kevin 喜歡這種運動，他的殺球很厲害。'],
  { concept: '念的是 badminton（羽毛球）', ref: VOC });
q('L01-Q4', '字彙：看中文選英文', '「足球」的英文是哪一個？', null, 'soccer',
  [['volleyball', '中文意思混淆', 'volleyball 是用手打的排球'],
   ['baseball', '中文意思混淆', 'baseball 是用球棒打的棒球'],
   ['tennis', '中文意思混淆', 'tennis 是用球拍打的網球']],
  ['想一想哪一種運動主要用腳踢。', '這個字的結尾沒有 ball。', '它的開頭是 s 的音。'],
  { concept: '足球是 soccer，主要用腳踢球', ref: VOC });
q('L01-Q5', '字彙：看說明選運動', '兩個人站在大球場的兩邊，各拿一支球拍，把一顆黃綠色、會彈跳的球打過網。場上沒有桌子。這是哪一種運動？', null, 'tennis',
  [['table tennis', '字義混淆', '桌球要在桌子上打，說明裡沒有桌子'],
   ['badminton', '字義混淆', '羽毛球打的是羽毛做的球，不會彈跳'],
   ['volleyball', '字義混淆', '排球是用手打，不拿球拍']],
  ['把線索找出來：用什麼打？球長什麼樣子？', '要拿球拍，球會彈跳，又沒有桌子。', '把桌球的英文拿掉「桌子」，就是它。'],
  { concept: '在大球場上用球拍打黃綠色的球，是 tennis（網球）', ref: VOC });
q('L01-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('My mom likes to play baseball, but I like to play soccer.', 0.9), '媽媽喜歡打棒球，我喜歡踢足球。',
  [['媽媽喜歡打籃球，我喜歡踢足球。', '音近字', '把 baseball 聽成 basketball'],
   ['媽媽喜歡打棒球，我喜歡打排球。', '細節聽錯', '前半句聽對了，但沒聽清楚 but 後面的運動'],
   ['媽媽喜歡打籃球，我喜歡打排球。', '細節聽錯', '兩種運動都沒有聽清楚']],
  ['句子說了兩個人，分開聽。', 'but 前面說媽媽，but 後面說我。', '前面的運動有幾個音節？後面的運動，結尾聽得到 ball 嗎？'],
  { concept: '媽媽喜歡 baseball（棒球），我喜歡 soccer（足球）', ref: 'Unit 1 Sentence A（課本 p.12）' });
q('L01-Q7', '聽力：聽短對話', '請聽對話。Zoe 喜歡做什麼運動？',
  listen("Peter: Do you like to play tennis, Zoe? Zoe: No, I don't. I like to play volleyball. What about you? Peter: I like to play badminton.", 0.9), '排球',
  [['網球', '對話資訊錯置', '這是 Peter 問的運動，Zoe 回答 No'],
   ['羽毛球', '對話資訊錯置', '這是 Peter 自己喜歡的運動'],
   ['桌球', '音近字', '對話裡說的是 tennis，不是 table tennis，而且 Zoe 不喜歡']],
  ['先分清楚哪一句是 Zoe 說的。', 'Zoe 先說 No，後面才說她喜歡什麼。', '她喜歡的運動結尾是 ball。'],
  { concept: 'Zoe 說 I like to play volleyball.，她喜歡打排球', ref: 'Unit 1 Sentence B（課本 p.13）' });

q('L02-Q1', '句型：喜歡做什麼運動', '選出正確的字填入空格：「My sister ____ table tennis.」', null, 'likes to play',
  [['like to play', '第三人稱混淆', 'My sister 是一個人，like 要加 s'],
   ['likes to plays', '動詞形式混淆', 'to 後面的 play 用原形，不加 s'],
   ['like to plays', '第三人稱混淆', 's 加錯位置，要加在 like，不是 play']],
  ['先看主詞是「我」還是「別人」。', 'My sister 可以換成 she，第一個動詞要跟著變。', '再看 to 後面的動詞，要用原形。'],
  { concept: '主詞 My sister 是第三人稱單數，用 likes；後面接 to 加原形動詞 play', ref: 'Unit 1 Sentence A（課本 p.12）、Sentence Practice（課本 p.14）' });
q('L02-Q2', '句型：問別人喜歡的運動', '選出正確的字填入空格：「What sports ____ Cindy like to play?」', null, 'does',
  [['do', '第三人稱混淆', 'do 用在 you、we、they，Cindy 是一個人'],
   ['is', '助動詞混淆', '句子裡已經有動詞 like，不能再用 is 來問'],
   ['are', '助動詞混淆', '句子裡已經有動詞 like，不能用 are 來問']],
  ['句子裡已經有動詞 like，所以要找一個助動詞。', 'Cindy 是一個人，可以換成 she。', '問 they 的時候用 do；換成問 she，要用哪一個？'],
  { concept: 'Cindy 是第三人稱單數，問句用 does，後面的 like 用原形', ref: 'Unit 1 Story：Let\'s Find Out（課本 p.9）' });
q('L02-Q3', '句型：回答喜不喜歡', 'Danny 不喜歡足球，他喜歡棒球。有人問他：「Do you like to play soccer?」他要怎麼回答？', null, "No, I don't. I like to play baseball.",
  [['Yes, I do. I like to play baseball.', '簡答不一致', '他不喜歡足球，不能回答 Yes'],
   ["No, I don't. I like to play soccer.", '前後不一致', '說了不喜歡，後面卻又說喜歡足球'],
   ['Yes, I do. I like to play soccer.', '簡答不一致', '這是喜歡足球的人才會說的']],
  ['先決定要回答 Yes 還是 No。', '後面那一句要說出他真正喜歡的運動。', '他喜歡的運動要用球棒打。'],
  { concept: "不喜歡就先說 No, I don't.，再說出自己喜歡的運動：I like to play baseball.", ref: 'Unit 1 Sentence B（課本 p.13）' });
q('L02-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'Does he like to play volleyball?',
  [['Does he likes to play volleyball?', '助動詞後用原形', '前面已經有 Does，like 不能再加 s'],
   ['Do he like to play volleyball?', '第三人稱混淆', 'he 要用 Does 來問'],
   ['Do he likes to play volleyball?', '第三人稱混淆', 'Do 和 likes 都用錯了']],
  ['先看開頭：he 要配哪一個助動詞？', '再看 like：助動詞後面的動詞要用什麼形式？', '這一句的 s 已經在 Does 上了，後面的 like 用原形。'],
  { concept: 'he 用 Does 開頭；Does 後面的動詞用原形 like', ref: 'Unit 1 Sentence Practice（課本 p.14）' });
q('L02-Q5', '文法：play 和 go', '依序選出兩個空格的字：「On Sundays, I like to ____ hiking and ____ badminton.」', null, 'go／play',
  [['play／go', '搭配混淆', '兩個字放反了'],
   ['go／go', '搭配混淆', 'badminton 是球類運動，不用 go'],
   ['play／play', '搭配混淆', 'hiking 是休閒活動，搭配 go，不用 play']],
  ['看空格後面的字：哪一個是休閒活動？哪一個是球類運動？', '想想 swimming、camping 前面用哪個字，baseball、tennis 前面又用哪個字。', '球類運動用的字，也有「玩」的意思。'],
  { concept: 'hiking、swimming、camping 等休閒活動常搭配 go；badminton、tennis 等球類運動搭配 play', ref: 'Unit 1 Grammar Tips（課本 p.12）' });
q('L02-Q6', '聽力：聽問句選回答', '請聽問句，選出最合適的回答。', listen('What sports do you like to play?', 0.9), 'I like to play tennis.',
  [['I like to watch tennis.', '細節混淆', 'watch 是看比賽，問的是喜歡「打」什麼運動'],
   ['Yes, she likes to play tennis.', '人稱混淆', '問的是 you（你），不是 she（她）'],
   ['She likes to play tennis.', '人稱混淆', '問的是 you，要說自己，不是說她']],
  ['先聽問句想知道什麼。', '要回答自己喜歡從事的運動，不是別人的。', '從 I 開始回答，再注意動詞是「打」還是「看」。'],
  { concept: '問 What sports do you like to play?，要說出自己喜歡從事的運動：I like to play tennis.', ref: 'Unit 1 Sentence A（課本 p.12）' });
q('L02-Q7', '句型：看表格選句子', '依上面的表格，哪一句正確？',
  table(['名字', '喜歡', '不喜歡'], [['Zoe', 'baseball', 'soccer'], ['David', 'soccer', 'tennis'], ['Kate', 'tennis', 'baseball']], '運動小調查'), "David doesn't like to play tennis.",
  [['Kate likes to play baseball.', '表格讀錯', 'baseball 在 Kate 的「不喜歡」那一欄'],
   ["Zoe doesn't like to play baseball.", '表格讀錯', 'baseball 在 Zoe 的「喜歡」那一欄'],
   ["Kate doesn't like to play tennis.", '表格讀錯', 'tennis 在 Kate 的「喜歡」那一欄']],
  ['先看句子說的是誰，找到那一列。', '再看句子是 likes 還是 doesn\'t like，找到那一欄。', '一句一句對：人、喜歡或不喜歡、運動，三樣都要對。'],
  { concept: "David 那一列，「不喜歡」是 tennis，所以 David doesn't like to play tennis. 正確", ref: 'Unit 1 Sentence Practice（課本 p.14）' });

const SO = 'Unit 1 Phonics Sound It Out（課本 p.18）';
q('L03-Q1', '聽力：聽音辨母音', '請聽英文，中間的母音是哪一個字母？', listen('hug', 0.8), 'u',
  [['a', '短母音混淆', '短音 a 嘴巴張得比較大，像 cat'],
   ['e', '短母音混淆', '短音 e 嘴巴往兩邊開，像 jet'],
   ['o', '短母音混淆', '短音 o 嘴巴張得很開，像說「啊」，例如 box']],
  ['先跟著念一次，注意中間的音。', '嘴巴只要輕輕打開，音很短。', '嘴巴放鬆、短短地發聲，像肚子被輕輕碰到時發出的聲音。'],
  { concept: '念的是 hug（擁抱），中間是短音 u，和 sun、bug 一樣', ref: SO });
q('L03-Q2', '聽力：找出母音不同的字', '請聽三個英文字。哪一個字中間的母音和另外兩個不同？', listen('pet. red. pig.', 0.75), '第三個字',
  [['第一個字', '短母音混淆', '第一個字是 pet，母音和第二個字 red 一樣，都是短音 e'],
   ['第二個字', '短母音混淆', '第二個字是 red，母音和第一個字 pet 一樣，都是短音 e'],
   ['三個字都一樣', '短母音混淆', '沒有聽出第三個字 pig 的母音是短音 i']],
  ['每個字只注意中間的音，可以按「慢速播放」。', '跟著念念看：念中間的音時，嘴巴打開的大小一樣嗎？', '有一個字的母音，嘴巴開得比較小。是第幾個字？'],
  { concept: '念的是 pet、red、pig。pet 和 red 都是短音 e，pig 是短音 i', ref: SO });
q('L03-Q3', '聽力：找出相同的母音', '請聽三個英文字。哪一個字中間的母音和 box 一樣？', listen('hug. sock. jet.', 0.75), '第二個字',
  [['第一個字', '短母音混淆', '第一個字是 hug，母音是短音 u'],
   ['第三個字', '短母音混淆', '第三個字是 jet，母音是短音 e'],
   ['三個字都不是', '短母音混淆', '沒有聽出第二個字 sock 的母音和 box 一樣']],
  ['先自己念 box，記住中間的音。', '念 box 中間的音，嘴巴要張得很開。', '聽一個字，就跟著念一次。哪一個字的嘴巴也張得一樣開？'],
  { concept: '念的是 hug、sock、jet。sock 和 box 中間都是短音 o', ref: SO });
q('L03-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('bag', 0.8), 'bag',
  [['big', '短母音混淆', '開頭和結尾一樣，中間是短音 i'],
   ['bug', '短母音混淆', '開頭和結尾一樣，中間是短音 u'],
   ['tag', '開頭子音混淆', '母音和結尾一樣，開頭是 t 的音']],
  ['先聽開頭，再聽中間。', '開頭要先閉起嘴唇，再分清楚中間的母音。', '念中間的音時，嘴巴往兩邊張大，下巴往下。'],
  { concept: '念的是 bag（袋子）：b 的音加上短音 a 和 g', ref: SO });
const dodge = passage("Dodgeball is a fun team sport. Two teams play on one court. You throw soft balls at the other team. Can you move fast? Then the balls can't hit you! You don't need a racket or a bat. You only need soft balls and good friends. Our dodgeball team plays every Friday after school. Come and join us!");
q('L03-Q5', '閱讀：找出事實', '依上面的短文，打躲避球（dodgeball）需要什麼？', dodge, '軟的球',
  [['球拍', '細節讀錯', "短文說 You don't need a racket，不需要球拍"],
   ['球棒', '細節讀錯', "短文說 You don't need a racket or a bat，不需要球棒"],
   ['球網', '文意推論過度', '短文沒有提到球網']],
  ['在短文裡找 need 這個字。', "有一句是 don't need，另一句是 only need，不要看反了。", '看 You only need 後面寫了什麼。'],
  { concept: '短文說 You only need soft balls and good friends.，需要軟的球和好朋友', ref: 'Unit 1 Writing：More Words（課本 p.15）' });
q('L03-Q6', '閱讀技巧：作者用意', '上面這篇短文，作者最主要的用意是什麼？', dodge, '介紹躲避球，邀請同學來參加',
  [['比較躲避球和棒球哪個比較好玩', '主旨混淆', '短文只提到不用球棒，沒有比較兩種運動'],
   ['提醒同學打躲避球時不要受傷', '主旨混淆', '短文說球是軟的，但沒有提醒受傷的事'],
   ['記錄上星期五躲避球比賽的結果', '主旨混淆', '短文說每週五練習，沒有寫比賽結果']],
  ['想一想作者希望讀的人看完以後做什麼。', '前面大多在說明這項運動，再看最後一句。', '最後一句 Come and join us! 是在對讀者說話。'],
  { concept: '前面介紹躲避球怎麼玩，最後說 Come and join us!，作者想介紹這項運動並邀請大家加入', ref: 'Reading Skills：Author\'s Purpose（課本 p.4）、Unit 1 Reading（課本 pp.16–17）' });
q('L03-Q7', '故事：認識人物', '這題問的是課本的故事。Unit 1 的故事裡，怎麼介紹 Emma？', null, '她來自印度，喜歡打桌球',
  [['她來自印度，喜歡打羽毛球', '故事細節混淆', '喜歡羽毛球的是 Kevin'],
   ['她來自日本，喜歡打桌球', '故事細節混淆', '運動對了，但她不是從日本來的'],
   ['她來自日本，喜歡打羽毛球', '故事細節混淆', '國家和運動都記錯了']],
  ['回想影片裡 Emma 站在哪裡、手上拿什麼。', '故事說 She can move very fast.，她是這項運動的高手。', '她的運動要用桌子；她的國家以咖哩聞名。'],
  { concept: "故事說 She's from India. … She likes to play table tennis.，Emma 來自印度，喜歡打桌球", ref: 'Unit 1 Story（課本 p.8）' });
save();
