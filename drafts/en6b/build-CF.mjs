// 六下英語 Culture & Festivals（en6b-15，課本 pp.63–67）。題目改這支再重跑：node drafts/en6b/build-CF.mjs
import { buildUnit, listen, passage } from './build-unit.mjs';
const { q, save } = buildUnit('CF');
q('L15-Q1', '聽力：聽音選序數', '請聽英文，選出你聽到的字。', listen('third', 0.8), 'third',
  [['first', '音近字', '中間的母音一樣，但開頭是 f 的音'],
   ['second', '順序混淆', '記得是前面幾個，但沒聽清楚開頭'],
   ['tenth', '音近字', '聽到 th 的音就選了，但 tenth 的 th 在結尾']],
  ['先聽開頭，再聽結尾。', '開頭的舌頭要放在牙齒中間。', '開頭只吹氣，喉嚨不振動；結尾的音，舌頭會頂一下。'],
  { concept: '念的是 third（第三），開頭是 th', ref: 'Culture & Festivals Listen and Say（課本 p.63）' });
q('L15-Q2', '字彙：序數的拼法', '「第九」的英文，哪一個拼對了？', null, 'ninth',
  [['nineth', '拼字錯誤', '直接在 nine 後面加 th，忘了去掉 e'],
   ['nighth', '拼字錯誤', '和 eighth 的拼法弄混了'],
   ['ninteth', '拼字錯誤', '多寫了 te']],
  ['從 nine 變過來，想想有沒有字母要去掉。', '大部分序數在後面加 th，但這個字要先改一下。', 'nine 字尾的 e 不見了。'],
  { concept: 'nine 變成「第九」時，要先去掉 e，再加 th：ninth', ref: 'Culture & Festivals Listen and Say（課本 p.63）' });
q('L15-Q3', '節慶：節慶和國家', 'Songkran（潑水節）是哪一個國家的新年？', null, 'Thailand',
  [['Spain', '國家配對錯誤', '課本介紹西班牙的是番茄大戰'],
   ['Mexico', '國家配對錯誤', '課本介紹墨西哥的是亡靈節'],
   ['the UK', '國家配對錯誤', '課本介紹英國的是滾起司大賽']],
  ['四個節慶，只有一個在亞洲。', '課本的圖片裡，有大象和人們一起玩水。', '這個國家的首都是曼谷。'],
  { concept: 'Songkran is the Thai New Year. 潑水節是泰國的新年，Thailand 是泰國', ref: 'Culture & Festivals：Songkran（課本 p.64）' });
q('L15-Q4', '節慶：節慶和活動', '墨西哥的 Day of the Dead（亡靈節），人們會做什麼？', null, '打掃墓地，懷念過世的家人',
  [['把水倒在佛像上，祈求好運', '節慶活動混淆', '這是泰國潑水節的活動'],
   ['追著起司，從山坡上跑下來', '節慶活動混淆', '這是英國滾起司大賽的活動'],
   ['穿上舊衣服，互相丟番茄', '節慶活動混淆', '這是西班牙番茄大戰的活動']],
  ['從節慶的英文名字想：Dead 是什麼意思？', '家人會準備花、蠟燭、照片和食物。', '這些東西，是準備給不在世上的親人。'],
  { concept: '亡靈節時，家人會清理墓地，帶花、蠟燭、照片和食物，懷念過世的親人', ref: 'Culture & Festivals：Day of the Dead（課本 p.67）' });
const poster = passage("Betty and Paul are making festival posters. Betty's poster is about Songkran. It's in April. In Thailand, people play with water in the streets. Paul's poster is about the Tomato Fight Festival. It's in August. In a town in Spain, people throw tomatoes at each other. Betty and Paul like these two festivals because everyone gets wet and has fun!");
q('L15-Q5', '閱讀：找出事實', '依上面的短文，番茄大戰在什麼時候、哪個國家舉行？', poster, '八月，西班牙',
  [['四月，西班牙', '細節錯置', '國家對了，但四月是潑水節'],
   ['八月，泰國', '細節錯置', '月份對了，但泰國的是潑水節'],
   ['四月，泰國', '細節錯置', '這是潑水節的時間和國家']],
  ['先找到 Tomato Fight Festival 那一句。', '往後讀兩句：一句說月份，一句說國家。', '月份的開頭是 Au，國家的開頭是 Sp。'],
  { concept: "短文說 It's in August. In a town in Spain, …，番茄大戰八月在西班牙舉行", ref: 'Culture & Festivals：Tomato Fight Festival（課本 p.66）' });
q('L15-Q6', '閱讀：找出相同的地方', '依上面的短文，潑水節和番茄大戰有什麼相同的地方？', poster, '大家都會弄溼，玩得很開心',
  [['都在同一個國家的街上舉行', '細節讀錯', '一個在泰國，一個在西班牙'],
   ['都在天氣很熱的四月舉行', '細節讀錯', '番茄大戰在八月'],
   ['都會互相丟番茄，街道變紅', '細節讀錯', '丟番茄的只有番茄大戰']],
  ['「相同的地方」是兩個節慶都有的事。', '看最後一句，because 後面說了原因。', 'everyone 是「每個人」，後面說了兩件事。'],
  { concept: '最後一句說 everyone gets wet and has fun，兩個節慶都會弄溼，也都很好玩', ref: 'Culture & Festivals（課本 p.64、p.66）' });
q('L15-Q7', '聽力：聽短文選節慶', '請聽英文，這段話介紹的是哪一個節慶？', listen('It is on the last Monday of May in the UK. People run down a steep hill. Many people fall. The first person at the finish line is the winner.', 0.9), '滾起司大賽',
  [['番茄大戰', '節慶混淆', '番茄大戰在八月，大家互相丟番茄，不是賽跑'],
   ['潑水節', '節慶混淆', '潑水節在四月的泰國，大家玩水'],
   ['亡靈節', '節慶混淆', '亡靈節在十一月的墨西哥，家人懷念親人']],
  ['先聽是哪個國家、幾月。', '再聽大家在做什麼動作，注意 run 這個字。', 'hill 是山坡。哪一個節慶是在山坡上舉行的？'],
  { concept: '五月最後一個星期一，在英國的陡坡上賽跑，是 Cheese Rolling Festival（滾起司大賽）', ref: 'Culture & Festivals：Cheese Rolling Festival（課本 p.65）' });
save();
