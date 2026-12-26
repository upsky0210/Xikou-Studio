// 六下英語 Review 2（en6b-14，課本 pp.59–62）：Unit 3～4 綜合。題目改這支再重跑：node drafts/en6b/build-R2.mjs
import { buildUnit, listen, SAY } from './build-unit.mjs';
const { q, save } = buildUnit('R2');
q('L14-Q1', '字彙：食物和國家', '依課本的介紹，選出正確的國家：「Sausages are the most famous food in ____.」', null, 'Germany',
  [['Japan', '國家配對錯誤', '課本介紹日本的食物是 sushi'],
   ['Mexico', '國家配對錯誤', '課本介紹墨西哥的食物是 tacos'],
   ['South Korea', '國家配對錯誤', '課本介紹南韓的食物是 bibimbap']],
  ['先想想 sausages 是什麼食物。', '課本把長長的香腸和一個歐洲國家放在一起。', '這個國家的國旗是黑、紅、金三色。'],
  { concept: 'Sausages are the most famous food in Germany. 依課本的介紹，香腸是德國最有名的食物', ref: 'Unit 3 Sentence A（課本 p.40）' });
q('L14-Q2', '字彙：看情境選味道', 'Cindy 做巧克力蛋糕時忘了加糖，吃起來像沒加糖的黑咖啡。選出最合適的字填入：「The cake is ____.」', null, 'bitter',
  [['sweet', '情境不合', '忘了加糖，就不會甜'],
   ['salty', '情境不合', '情境沒有提到加鹽'],
   ['spicy', '情境不合', '情境沒有提到加辣椒']],
  ['先找線索：忘了加什麼？吃起來像什麼？', '沒加糖的黑咖啡是什麼味道？', '故事裡的 Boka 吃了蛋糕，也說了這個字。'],
  { concept: '沒加糖的黑咖啡是苦的：bitter', ref: 'Unit 4 Vocabulary（課本 p.50）、Story（課本 p.48）' });
q('L14-Q3', '文法：is 和 are', '依序選出兩個空格的字：「What ____ the most famous food in Mexico? Tacos ____ the most famous food in Mexico.」', null, 'is／are',
  [['are／is', '單複數混淆', '兩個放反了'],
   ['is／is', '單複數混淆', 'Tacos 是複數，要用 are'],
   ['are／are', '單複數混淆', '問句問的是 the most famous food，要用 is']],
  ['問句和回答分開看，各找出主詞。', '問句問的是 food，沒有 s；回答的主詞字尾有 s。', '回答的主詞可以換成 they。'],
  { concept: '問句固定用 What is the most famous food …?；回答時 Tacos 是複數，用 are', ref: 'Unit 3 Sentence A（課本 p.40）' });
q('L14-Q4', '句型：依情境提問', '同學正在吃麵，你想知道那碗麵的味道怎麼樣。你要怎麼問？', null, 'How are the noodles?',
  [['Where are the noodles?', '疑問詞混淆', 'Where 問的是麵在哪裡'],
   ['Would you like some noodles?', '句型混淆', '這是問對方想不想吃麵'],
   ['Whose noodles are they?', '疑問詞混淆', 'Whose 問的是誰的麵']],
  ['先想清楚：是要請他吃，還是要問怎麼樣？', '問「怎麼樣」要用哪一個疑問詞？', '這個疑問詞也用在 ____ are you?'],
  { concept: '問食物的味道怎麼樣，用 How is／are …?；noodles 是複數，用 are', ref: 'Unit 4 Sentence A、Grammar Tips（課本 p.52）' });
q('L14-Q5', '聽力：找出開頭相同的一組', '請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的念法完全相同？', listen('One. ship, chair. Two. black, blue. Three. clown, crown.', 0.75), '第二組',
  [['第一組', '開頭子音混淆', '第一組是 ship 和 chair，開頭是 sh 和 ch'],
   ['第三組', 'l 和 r 混淆', '第三組是 clown 和 crown，開頭是 cl 和 cr'],
   ['三組都不相同', '開頭子音混淆', '沒有聽出第二組 black 和 blue 的開頭都是 bl']],
  ['聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。', '有的組是第一個音不同，有的組是第二個音不同，都要注意。', '有一組的兩個字，開頭都要先閉起嘴唇，第二個音也一樣。是第幾組？'],
  { concept: '第二組是 black 和 blue，開頭都是 bl；另外兩組的開頭都不一樣', ref: 'Review 2 Phonics Review（課本 p.62）' });
q('L14-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen("I'd like to try some tacos, but they're too spicy.", 0.9), '我想吃墨西哥夾餅，但是太辣了。',
  [['我想吃墨西哥夾餅，但是太鹹了。', '音近字', '把 spicy 聽成 salty'],
   ['我想吃香腸，但是太辣了。', '細節聽錯', '沒聽清楚食物，香腸是 sausages'],
   ['我想吃香腸，但是太鹹了。', '細節聽錯', '食物和味道都沒聽清楚']],
  ['句子分成兩半，but 前面說食物，後面說味道。', '食物的字只有兩個音節。', 'too 後面的字，開頭是 sp 的音。'],
  { concept: "I'd like to try some tacos 是想吃墨西哥夾餅，too spicy 是太辣", ref: 'Unit 3 Sentence B（課本 p.41）、Unit 4 Vocabulary（課本 p.51）' });
q('L14-Q7', '聽力：聽短對話', '請聽對話，選出正確的說法。',
  listen("Paul: Is the bibimbap spicy, Zoe? Zoe: No, it isn't. It's salty. Would you like to try some? Paul: Yes, please.", 0.9), '拌飯很鹹，Paul 想吃一點。',
  [['拌飯很辣，Paul 想吃一點。', '對話資訊錯置', 'spicy 是 Paul 問的，Zoe 回答 No'],
   ['拌飯很鹹，Paul 不想吃。', '細節聽錯', 'Paul 最後說 Yes, please.，是想吃'],
   ['拌飯很辣，Paul 不想吃。', '細節聽錯', '味道和 Paul 的回答都沒聽清楚']],
  ['要聽兩件事：拌飯的味道、Paul 最後的回答。', "Zoe 先說 No, it isn't.，後面才是真正的味道。", '最後一句是答應還是婉拒？'],
  { concept: "Zoe 說 It's salty.，拌飯很鹹；Paul 說 Yes, please.，他想吃", ref: 'Unit 4 Sentence B（課本 p.53）、Story（課本 p.49）' });
save();
