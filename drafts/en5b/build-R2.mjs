// 五下英語 Review 2（en5b-14，課本 pp.75–78）：Unit 3～4 綜合。題目改這支再重跑：node drafts/en5b/build-R2.mjs
import { buildUnit, listen, SAY, passage } from './build-unit.mjs';
const { q, save } = buildUnit('R2');
q('L14-Q1', '字彙：看說明選活動', '穿上好走的鞋子，背著水壺，沿著山路慢慢往上走，一邊看風景。下午就下山回家，不在山上過夜。這是哪一種活動？', null, 'go hiking',
  [['go camping', '字義混淆', '露營常常要搭帳篷過夜，這裡說不過夜'],
   ['go shopping', '字義混淆', '購物是去商店買東西'],
   ['go swimming', '字義混淆', '游泳是在水裡的活動']],
  ['把線索找出來：在哪裡？做什麼？', '在山上走路，而且當天就回家。', '第二個字的開頭是 h。'],
  { concept: '沿著山路走、欣賞風景是 go hiking（去健行）', ref: 'Unit 3 Vocabulary（課本 pp.50–51）' });
q('L14-Q2', '字彙：看說明選職業', '這個人的工作是設計橋梁，還要計算橋能承受多重，確定車子走在上面很安全。這是哪一種職業？', null, 'engineer',
  [['artist', '字義混淆', '藝術家創作圖畫、雕塑等作品，不計算橋能承受多重'],
   ['police officer', '字義混淆', '警察的工作是保護大家的安全、指揮交通等'],
   ['writer', '字義混淆', '作家的工作是寫故事或文章']],
  ['把線索找出來：設計什麼？要計算什麼？', '這個工作要用到很多數學和科學。', '這個字有三個音節，前面用 an。'],
  { concept: '設計和建造橋梁、機器等的人是 engineer（工程師）', ref: 'Unit 4 Vocabulary（課本 pp.64–65）' });
q('L14-Q3', '句型：like to 和 want to be', '依序選出兩個空格的字：「Penny ____ sing songs in her free time. She ____ a singer.」', null, 'likes to／wants to be',
  [['wants to be／likes to', '句型混淆', '兩個剛好放反了'],
   ['likes to／likes to', '句型混淆', 'a singer 是職業，前面要有 be'],
   ['wants to be／wants to be', '句型混淆', 'sing 是動詞，前面不能放 be']],
  ['看空格後面的字：哪一個是動作？哪一個是職業？', '喜歡「做」某件事，和想「當」某種人，說法不同。', '「當」某種人，要用到 be。'],
  { concept: 'sing 是動作，用 likes to sing（喜歡唱歌）；a singer 是職業，用 wants to be a singer（想當歌手）', ref: 'Unit 3 Sentence A（課本 p.52）、Unit 4 Sentence B（課本 p.67）' });
const wang = passage("Ms. Wang is at work now. She has a small mirror in her hand. A boy is in the big chair, and his mouth is open. \"Do you like candy?\" she asks. \"Yes, I do,\" says the boy. \"I like to eat candy at night.\" Ms. Wang smiles. \"I see. Please brush your teeth after that!\"\n（mirror 鏡子　brush 刷）");
q('L14-Q4', '閱讀技巧：推論', '從上面的短文推論，Ms. Wang 最可能是做什麼工作的人？', wang, '牙醫',
  [['歌手', '推論混淆', '男孩張開嘴巴不是在唱歌，是在讓她檢查'],
   ['老師', '推論混淆', '老師也會提醒刷牙，但大椅子、小鏡子和張開嘴巴更像在看牙齒'],
   ['警察', '推論混淆', '短文沒有和警察工作有關的線索']],
  ['短文沒有直接說，要從線索想出來。', '她拿著小鏡子，男孩坐在大椅子上張開嘴巴，她在看什麼？', '最後一句提醒男孩刷哪裡？'],
  { concept: '小鏡子、大椅子、張開嘴巴、提醒刷牙，把這些線索合起來，最可能是牙醫（dentist）', ref: 'Reading Skills：Make Inferences（課本 p.11）、Review 2（課本 pp.75–78）' });
q('L14-Q5', '發音：開頭的音相同', '哪一組的兩個字，開頭的音相同？可以按喇叭聽每一組。', SAY, 'city, sun',
  [['cup, cent', '軟硬音混淆', 'cup 開頭念 k 的音，cent 開頭念 s 的音'],
   ['gum, gym', '軟硬音混淆', 'gum 開頭念 g 的音，gym 開頭念 j 的音'],
   ['goat, giant', '軟硬音混淆', 'goat 開頭念 g 的音，giant 開頭念 j 的音']],
  ['開頭字母一樣，念法不一定一樣。', '看看 c 和 g 後面接的是哪一個字母。', '有一組的開頭字母不同，念出來卻一樣。'],
  { concept: 'city 的 c 後面接 i，念 s 的音，和 sun 開頭一樣', ref: 'Unit 3 Phonics（課本 pp.58–59）、Unit 4 Phonics（課本 pp.72–73）' });
q('L14-Q6', '聽力：聽句子選意思', '請聽英文，選出意思正確的中文。', listen('Olivia likes to watch TV in her free time, and she wants to be a writer.', 0.9), 'Olivia 喜歡看電視，她想當作家。',
  [['Olivia 喜歡看電視，她想當歌手。', '細節聽錯', '前半句聽對了，但沒聽清楚職業'],
   ['Olivia 喜歡聽音樂，她想當作家。', '細節聽錯', '後半句聽對了，但沒聽清楚活動'],
   ['Olivia 喜歡聽音樂，她想當歌手。', '細節聽錯', '活動和職業都沒聽清楚']],
  ['句子分成兩半，and 前面說活動，後面說職業。', '前面的活動要用眼睛看。', '後面的職業，開頭是 r 的音。'],
  { concept: 'likes to watch TV 是喜歡看電視；wants to be a writer 是想當作家', ref: 'Review 2（課本 pp.75–78）' });
q('L14-Q7', '聽力：聽短對話', '請聽對話。Alice 為什麼想當警察？',
  listen("John: What do you like to do in your free time, Alice? Alice: I like to go swimming. John: Do you want to be a swimmer? Alice: No, I don't. I like to help people. I want to be a police officer.", 0.9), '她喜歡幫助別人',
  [['她喜歡去游泳', '對話資訊錯置', '這是她有空時做的事，不是想當警察的原因'],
   ['她的爸爸是警察', '文意推論過度', '對話沒有提到她的爸爸'],
   ['John 也想當警察', '文意推論過度', 'John 只有發問，沒有說自己想當什麼']],
  ['先聽到 police officer 在哪一句。', '原因就在那一句的前面。', 'I like to help … 是什麼意思？'],
  { concept: 'Alice 說 I like to help people. I want to be a police officer.，因為喜歡幫助別人，所以想當警察', ref: 'Unit 4 Story（課本 p.62）、Sentence A（課本 p.66）' });
save();
