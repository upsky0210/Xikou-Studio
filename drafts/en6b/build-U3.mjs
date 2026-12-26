// 六下英語 Unit 3 Food Fair（en6b-08～10）。題目改這支再重跑：node drafts/en6b/build-U3.mjs
// Story pp.35–37、Vocabulary pp.38–39、Sentence A p.40、Sentence B p.41、Sentence Practice p.42、Writing p.43、Reading pp.44–45、Phonics p.46
import { buildUnit, listen, SAY, passage, table } from './build-unit.mjs';
const { q, save } = buildUnit('U3');
const VOC = 'Unit 3 Vocabulary（課本 pp.38–39）';

q('L08-Q1', '聽力：聽音選字', '請聽英文，選出你聽到的食物。', listen('sausages', 0.8), 'sausages',
  [['sandwiches', '音近字', '也是三個音節，但第一個母音不同，中間的音節有 w 的音'],
   ['sushi', '音近字', '開頭都是 s 的音，但只有兩個音節'],
   ['tacos', '漏聽開頭', '只聽到結尾有 s 的音']],
  ['先聽開頭，再數一數有幾個音節。', '開頭是 s 的音，一共有三個音節，再比較第一個母音。', '三個音節的字不只一個。念第一個音節時，嘴巴是往兩邊張大，還是比較圓？'],
  { concept: '念的是 sausages（香腸），有三個音節；sandwiches 的第一個母音不同，中間的音節有 w 的音', ref: VOC });
q('L08-Q2', '聽力：聽音選字', '請聽英文，選出你聽到的國家。', listen('Germany', 0.8), 'Germany',
  [['Japan', '音近字', '開頭的音一樣，但 Japan 只有兩個音節'],
   ['Mexico', '音近字', '都是三個音節，沒聽清楚開頭'],
   ['Italy', '音近字', '都是三個音節，結尾也很像']],
  ['先聽開頭，再數一數有幾個音節。', '開頭的音和 jet 一樣。', '一共有三個音節，結尾和 happy 一樣。'],
  { concept: '念的是 Germany（德國），G 念的音和 jet 的 j 一樣，有三個音節', ref: VOC });
q('L08-Q3', '聽力：聽音選意思', '請聽英文，選出意思正確的中文。', listen('South Korea', 0.8), '南韓',
  [['南非', '漏聽字尾', '只聽到 South（南方）就作答'],
   ['日本', '中文意思混淆', '日本是 Japan'],
   ['越南', '中文意思混淆', '看到「南」就選了，越南是 Vietnam']],
  ['先數一數，念了幾個字。', '念了兩個字，前面的字是方向，後面的字才是重點。', '這個國家有名的食物是 bibimbap。'],
  { concept: '念的是 South Korea。South 是南方，South Korea 是南韓', ref: VOC });
q('L08-Q4', '字彙：看中文選英文', '「墨西哥夾餅」的英文是哪一個？', null, 'tacos',
  [['nachos', '字形混淆', 'nachos 是烤起司辣味玉米片，也來自墨西哥'],
   ['sausages', '中文意思混淆', 'sausages 是香腸'],
   ['pancakes', '中文意思混淆', 'pancakes 是煎餅，沒有對摺夾料']],
  ['回想故事裡 Jello 吃了什麼。', '這個字很短，只有兩個音節。', '它的開頭和 table 一樣。'],
  { concept: 'tacos 是墨西哥夾餅，餅皮裡包著肉、蔬菜、番茄和起司', ref: 'Unit 3 Vocabulary（課本 p.38）、Reading（課本 p.44）' });
q('L08-Q5', '字彙：看說明選食物', '一碗白飯上面放了蛋、肉和好幾種顏色的蔬菜，吃之前要先拌一拌。這是南韓有名的食物。它的英文是什麼？', null, 'bibimbap',
  [['sushi', '字義混淆', '壽司也有飯，但不用拌，而且是日本的食物'],
   ['ramen', '字義混淆', '拉麵是麵，不是飯'],
   ['pho', '字義混淆', 'pho 是越南的河粉，不是飯']],
  ['先找線索：是飯還是麵？來自哪一國？', '是飯，吃之前要拌，來自南韓。', '這個字有三個音節，跟著念時，嘴唇要閉起來好幾次。'],
  { concept: 'bibimbap 是韓式拌飯，來自南韓', ref: VOC });
q('L08-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Hamburgers are the most famous food in the USA.', 0.9), '漢堡是美國最有名的食物。',
  [['漢堡是英國最有名的食物。', '國名混淆', '英國是 the UK'],
   ['披薩是美國最有名的食物。', '細節聽錯', '沒聽清楚第一個字，披薩是 pizza'],
   ['披薩是英國最有名的食物。', '細節聽錯', '食物和國家都沒聽清楚']],
  ['先聽開頭的食物，再聽最後的國家。', '食物的開頭是 h 的音。', '國家的名字念了三個字母。'],
  { concept: 'Hamburgers 是漢堡，the USA 是美國；「最有名」是課本的介紹', ref: 'Unit 3 Writing：More Words（課本 p.43）' });
q('L08-Q7', '聽力：聽短對話', '請聽對話。Betty 想吃什麼？',
  listen("Tony: Would you like to try some sushi, Betty? Betty: No, thank you. I'd like to try some tacos. Tony: OK. I'd like some sushi.", 0.9), '墨西哥夾餅',
  [['壽司', '對話資訊錯置', '想吃壽司的是 Tony，Betty 說 No, thank you.'],
   ['韓式拌飯', '細節聽錯', '對話裡沒有提到 bibimbap'],
   ['香腸', '細節聽錯', '對話裡沒有提到 sausages']],
  ['先聽 Betty 答應了還是婉拒了。', "Betty 說了 I'd like to try some …，聽後面的字。", '這種食物來自墨西哥。'],
  { concept: "Betty 婉拒壽司，說 I'd like to try some tacos.，她想吃墨西哥夾餅", ref: 'Unit 3 Sentence B（課本 p.41）' });

q('L09-Q1', '文法：is 和 are', '選出正確的字填入空格：「Tacos ____ the most famous food in Mexico.」', null, 'are',
  [['is', '單複數混淆', 'Tacos 有 s，是複數，不用 is'],
   ['am', 'be 動詞與主詞不合', 'am 只能配 I'],
   ['do', '助動詞混淆', '句子裡沒有其他動詞，要用 be 動詞']],
  ['先看主詞的字尾。', '主詞的字尾有 s，是複數。', '想想 They 後面會用哪個 be 動詞。'],
  { concept: 'Tacos 是複數，be 動詞用 are', ref: 'Unit 3 Sentence A、Grammar Tips（課本 p.40）' });
q('L09-Q2', '句型：邀請別人吃', '選出正確的字填入空格：「____ you like to try some sausages?」', null, 'Would',
  [['Are', '助動詞混淆', '句子裡已經有動詞 like，不能用 Are 來問'],
   ['Does', '第三人稱混淆', 'you 不能配 Does'],
   ['Is', '助動詞混淆', 'you 不能配 Is，而且後面已經有動詞 like']],
  ['這句是有禮貌地問別人想不想吃。', '回答時會說 Yes, I\'d like to …。', "I'd 是哪兩個字縮成的？第二個字就是答案。"],
  { concept: "客氣地問別人想不想吃：Would you like to try some …? 回答的 I'd 就是 I would", ref: 'Unit 3 Sentence B（課本 p.41）' });
q('L09-Q3', '句型：客氣地婉拒', 'Zoe 怕辣，不想吃韓式拌飯。有人問她：「Would you like to try some bibimbap?」她要怎麼客氣地婉拒，並說出原因？', null, 'No, thank you. It looks spicy.',
  [['Yes, please. It looks spicy.', '簡答不一致', 'Yes, please. 是答應要吃'],
   ['No, thank you. It looks yummy.', '前後不一致', '婉拒了，卻說看起來很好吃，不是她的原因'],
   ['Yes, please. It looks yummy.', '簡答不一致', '這是想吃的人才會說的']],
  ['先決定要答應還是婉拒。', '再看後面那句，是不是她不想吃的原因。', '她怕的味道，課本故事裡的 Jello 也怕。'],
  { concept: '婉拒說 No, thank you.；原因是看起來很辣：It looks spicy.', ref: 'Unit 3 Story（課本 p.36）、Sentence B（課本 p.41）' });
q('L09-Q4', '文法：選出正確的句子', '下面哪一句英文完全正確？', null, 'Sushi is the most famous food in Japan.',
  [['Sushi is most famous food in Japan.', '漏字', 'most famous food 前面少了 the'],
   ['Sushi are the most famous food in Japan.', '單複數混淆', 'sushi 不可數，要用 is'],
   ['Sushi are most famous food in Japan.', '單複數混淆', 'be 動詞用錯，也少了 the']],
  ['先看 Sushi 要配 is 還是 are。', '再看「最有名的」前面有沒有少字。', '說「最…的」時，most 前面要有一個小字。'],
  { concept: 'sushi 不可數，用 is；「最有名的食物」是 the most famous food，the 不能少', ref: 'Unit 3 Sentence A、Grammar Tips（課本 p.40）' });
q('L09-Q5', '文法：is 和 are', '依序選出兩個空格的字：「Bibimbap ____ from South Korea. Sausages ____ from Germany.」', null, 'is／are',
  [['are／is', '單複數混淆', '兩個放反了'],
   ['is／is', '單複數混淆', 'Sausages 有 s，是複數，要用 are'],
   ['are／are', '單複數混淆', 'Bibimbap 不可數，要用 is']],
  ['先看兩個主詞的字尾。', '一個字尾有 s，一個沒有。', '字尾有 s 的食物，可以換成 they。'],
  { concept: 'bibimbap 不可數，用 is；sausages 是複數，用 are', ref: 'Unit 3 Grammar Tips（課本 p.40）' });
q('L09-Q6', '聽力：聽問句選回答', '依課本 Unit 3 的介紹，請聽問句，選出最合適的回答。', listen('What is the most famous food in Germany?', 0.9), 'Sausages are the most famous.',
  [['Tacos are the most famous.', '課本資訊錯置', '墨西哥夾餅是墨西哥有名的食物，問的是德國'],
   ['Sushi is the most famous.', '課本資訊錯置', '壽司是日本有名的食物，問的是德國'],
   ['Pho is the most famous.', '課本資訊錯置', '河粉是越南有名的食物，問的是德國']],
  ['先聽問的是什麼，再聽句尾的國家。', '四個回答都是食物，要聽清楚問的是哪一個國家。', '句尾的國家在歐洲，國名開頭的音和 jet 一樣。'],
  { concept: '依課本的介紹，德國最有名的食物是香腸：Sausages are the most famous food in Germany.', ref: 'Unit 3 Sentence A（課本 p.40）' });
q('L09-Q7', '句型：看攤位表', "上面是美食展的攤位表。Kate 說：「I'd like to try some food from Vietnam.」她應該去哪一攤、吃什麼？",
  table(['攤位', '國家', '食物'], [['A', 'South Korea', 'bibimbap'], ['B', 'Mexico', 'tacos'], ['C', 'Vietnam', 'pho']], '美食展攤位表'), 'C 攤的 pho',
  [['C 攤的 tacos', '表格讀錯', '攤位對了，但 tacos 在 B 攤'],
   ['B 攤的 pho', '表格讀錯', '食物對了，但 pho 在 C 攤'],
   ['B 攤的 tacos', '表格讀錯', '這是墨西哥的食物']],
  ['先找出 Kate 說的國家。', '在「國家」那一欄找到它，再看同一列。', 'from 後面的國家，開頭是 V。'],
  { concept: 'Vietnam（越南）那一列是 C 攤，食物是 pho（河粉）', ref: 'Unit 3 Writing：More Words（課本 p.43）' });

const SO = 'Unit 3 Phonics Sound It Out（課本 p.46）';
q('L10-Q1', '聽力：聽音辨開頭', '請聽英文，這個字的開頭是哪一組字母？', listen('bread', 0.8), 'br',
  [['bl', 'l 和 r 混淆', '第一個音對了，bl 的第二個音像 black'],
   ['pr', '開頭子音混淆', '第二個音對了，但開頭是 b 的音，喉嚨會振動'],
   ['cr', '開頭子音混淆', '第二個音對了，但開頭是 b 的音，要先閉起嘴唇']],
  ['開頭有兩個子音，一個一個聽。', '第一個音要先閉起嘴唇，喉嚨會振動。', '跟著念第二個音：舌尖沒有碰到上排牙齒的後面。'],
  { concept: '念的是 bread（麵包），開頭是 br', ref: SO });
q('L10-Q2', '聽力：找出開頭不同的字', '請聽三個英文字。哪一個字的開頭和另外兩個不同？', listen('grass. glad. glue.', 0.75), '第一個字',
  [['第二個字', 'l 和 r 混淆', '第二個字是 glad，開頭和第三個字 glue 一樣，都是 gl'],
   ['第三個字', 'l 和 r 混淆', '第三個字是 glue，開頭和第二個字 glad 一樣，都是 gl'],
   ['三個字都一樣', 'l 和 r 混淆', '沒有聽出第一個字 grass 的開頭是 gr']],
  ['三個字的第一個音都一樣，要聽第二個音。可以按「慢速播放」。', '跟著念念看：念第二個音時，舌尖有沒有碰到上排牙齒的後面？', '有兩個字會碰到，有一個不會。不會的是第幾個字？'],
  { concept: '念的是 grass、glad、glue。glad 和 glue 開頭是 gl，grass（草）開頭是 gr', ref: SO });
q('L10-Q3', '聽力：找出相同的開頭', '請聽三個英文字。哪一個字開頭的兩個音和 play 一樣？', listen('pray. black. plane.', 0.75), '第三個字',
  [['第一個字', 'l 和 r 混淆', '第一個字是 pray，開頭是 pr，第二個音不同'],
   ['第二個字', '開頭子音混淆', '第二個字是 black，開頭是 bl，第一個音不同'],
   ['三個字都不是', '開頭子音混淆', '沒有聽出第三個字 plane 的開頭也是 pl']],
  ['先自己念 play，記住開頭的兩個音。', '第一個音只吹氣，喉嚨不振動；聽聽看哪些字也是這樣。', '再比第二個音：舌尖要碰到上排牙齒的後面，和 play 一樣。'],
  { concept: '念的是 pray、black、plane。plane（飛機）和 play 開頭都是 pl', ref: SO });
q('L10-Q4', '聽力：聽音選字', '請聽英文，選出你聽到的字。', listen('clown', 0.8), 'clown',
  [['crown', 'l 和 r 混淆', '開頭是 cr，第二個音不同'],
   ['brown', '開頭子音混淆', '開頭是 br，兩個音都不同'],
   ['down', '漏聽開頭', '後半一樣，但開頭只有一個子音']],
  ['四個字的後半都一樣，只要聽開頭。', '開頭先是 k 的音，再聽第二個音。', '第二個音，舌頭要頂住上面的牙齒後面。'],
  { concept: '念的是 clown（小丑），開頭是 cl；crown（皇冠）開頭是 cr', ref: SO });
const riddle = passage("Riddle 1: I'm from Vietnam. I'm a bowl of hot noodle soup. I have beef and green vegetables.\nRiddle 2: I'm from the USA. I'm round. There is meat inside my soft bread.\nRiddle 3: I'm from Germany. I'm long. You can eat me with bread or rice.");
q('L10-Q5', '閱讀：猜謎語', '上面有三則食物謎語（Riddle）。Riddle 1 說的是哪一種食物？', riddle, 'pho',
  [['ramen', '細節讀錯', '拉麵也是湯麵，但課本介紹的是日本的食物，謎語說來自越南'],
   ['hamburger', '細節讀錯', '漢堡是 Riddle 2 的答案'],
   ['sausage', '細節讀錯', '香腸是 Riddle 3 的答案']],
  ['先看 Riddle 1 說自己來自哪裡。', '再看它是什麼樣子：一碗熱熱的 noodle soup。', '這個字只有三個字母。'],
  { concept: 'Riddle 1 來自 Vietnam（越南），是一碗熱湯麵，答案是 pho（河粉）', ref: 'Unit 3 Reading（課本 pp.44–45）、More Words（課本 p.43）' });
q('L10-Q6', '閱讀技巧：找出細節', 'Riddle 2 說的是漢堡（hamburger）。依這則謎語的內容，哪一個食材組合最能支持這個答案？', riddle, 'meat and soft bread',
  [['noodles and hot soup', '細節錯置', '這是 Riddle 1 的食材，說的是湯麵'],
   ['noodles and vegetables', '細節錯置', '這也是 Riddle 1 的食材，不是漢堡'],
   ['bread and rice', '細節錯置', '這是 Riddle 3 說可以搭配香腸一起吃的東西']],
  ['先回到 Riddle 2，不要看到別則去了。', '在這則謎語裡，找出和「吃的東西」有關的字。', '看 inside 這個字：什麼東西夾在什麼東西裡面？'],
  { concept: 'Riddle 2 說 There is meat inside my soft bread.，軟麵包裡夾著肉，就是漢堡', ref: 'Reading Skills：Find Details（課本 p.5）、Unit 3 Reading（課本 p.45）' });
q('L10-Q7', '故事：找出事實', '這題問的是課本的故事。Unit 3 的故事最後，大家發現忘了做什麼？', null, '買狗吃的食物',
  [['買一個大披薩', '故事細節混淆', 'Boka 在美食展已經拿到大披薩了'],
   ['吃韓式拌飯', '故事細節混淆', 'Amy 吃了韓式拌飯，還覺得太辣'],
   ['把推車還回去', '故事細節混淆', '故事沒有提到還推車']],
  ['回想大家一開始為什麼去超市。', '大家在美食展吃得很飽，就直接回家了。', '回到家，等著他們的是 Lucky。'],
  { concept: '故事最後說 We forgot to buy dog food.，忘了買狗食', ref: 'Unit 3 Story（課本 pp.35–37）' });
save();
