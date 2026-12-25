// 國小全科練習平台 — en5b（五下英語・康軒 Wonder World 8）
// 題目：依康軒五下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-24）。
// 規劃：docs/五下英語題庫規劃書-2026-12-24.md。共 15 關；More to Learn、Reader's Theater、世界特殊職業（課本標 Optional）不出題。
// zones：主題地名 2026-12-24 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en5b/en5b-questions-*.json 組裝，不要手改。
const EN5B = {
 "id": "en5b",
 "subj": "英語",
 "pub": "康軒",
 "sem": "五下",
 "grade": 5,
 "note": "題目依康軒五下英語（Wonder World 8）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。",
 "zones": [
  {
   "name": "昨日鐘塔",
   "unit": "Unit 1 The Farewell",
   "terrain": "clocktower"
  },
  {
   "name": "回憶美術館",
   "unit": "Unit 2 Friends Forever",
   "terrain": "gallery"
  },
  {
   "name": "露營山林",
   "unit": "Unit 3 A New Friend",
   "terrain": "forest"
  },
  {
   "name": "夢想競技場",
   "unit": "Unit 4 Kevin's Dream Job",
   "terrain": "arena"
  },
  {
   "name": "感恩廣場",
   "unit": "Culture & Festivals",
   "terrain": "fest"
  }
 ],
 "levels": [
  {
   "id": "en5b-01",
   "z": 0,
   "name": "字彙與聽力",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "五種過去的時間：yesterday、last night、two days ago、two hours ago、an hour ago。",
   "q": [
    [
     "請聽英文，選出你聽到的時間。",
     "an hour ago",
     [
      "two hours ago",
      "two days ago",
      "last night"
     ],
     [
      "先聽開頭：說的是「一」還是「二」？",
      "再聽中間：說的是小時，還是天？",
      "開頭的 an 就是「一」，不是 two。"
     ],
     "正確概念：念的是 an hour ago（一小時前）。hour 的 h 不發音，前面用 an\n破誤：「two hours ago」：開頭是 two，而且 hours 後面有 s 的音；「two days ago」：結尾都有 ago，但前面說的是「天」，不是「小時」；「last night」：這個時間沒有 ago。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。",
     {
      "listen": "an hour ago",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的時間。",
     "two days ago",
     [
      "two hours ago",
      "an hour ago",
      "yesterday"
     ],
     [
      "先數一數，一共念了幾個字。",
      "念了三個字，最後一個是 ago。",
      "中間那個字，和 Sunday、Monday 後面的音很像。"
     ],
     "正確概念：念的是 two days ago（兩天前），中間是 days\n破誤：「two hours ago」：開頭和結尾一樣，中間說的是「小時」；「an hour ago」：結尾都有 ago，但開頭是 an，不是 two；「yesterday」：裡面也有 day 的音，但是沒有 ago。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。",
     {
      "listen": "two days ago",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "昨天晚上",
     [
      "今天早上",
      "兩天以前",
      "一小時前"
     ],
     [
      "一共念了兩個字，注意聽第二個字。",
      "第二個字和 Good night! 的後面一樣。",
      "前面的 last 表示「前一個」。"
     ],
     "正確概念：念的是 last night（昨天晚上）\n破誤：「今天早上」：今天早上是 this morning；「兩天以前」：兩天以前是 two days ago；「一小時前」：一小時前是 an hour ago。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。",
     {
      "listen": "last night",
      "rate": 0.8
     }
    ],
    [
     "「昨天」的英文是哪一個？",
     "yesterday",
     [
      "today",
      "two days ago",
      "two hours ago"
     ],
     [
      "昨天是「一天前」，不是兩天前。",
      "這個時間只用一個英文字就能說完。",
      "它和 today 都有 day，但是比較長。"
     ],
     "正確概念：昨天是 yesterday，今天是 today\n破誤：「today」：today 是今天；「two days ago」：two days ago 是兩天前，也就是前天；「two hours ago」：two hours ago 是兩小時前。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。"
    ],
    [
     "依上面的表格，Penny 是什麼時候在書店（bookstore）？",
     "two hours ago",
     [
      "an hour ago",
      "two days ago",
      "yesterday morning"
     ],
     [
      "先找出現在是幾點。",
      "再找 bookstore 那一列是幾點。",
      "用現在的時間減掉那一列的時間，差幾個小時？"
     ],
     "正確概念：現在是 5:00，她 3:00 在書店，5 減 3 等於 2，是 two hours ago（兩小時前）\n破誤：「an hour ago」：一小時前是下午 4:00，她在公園；「two days ago」：表格說的都是今天下午，不是兩天前；「yesterday morning」：表格說的都是今天下午，沒有寫昨天早上。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。",
     {
      "t": [
       [
        "時間",
        "Penny 在哪裡"
       ],
       [
        "下午 3:00",
        "bookstore"
       ],
       [
        "下午 4:00",
        "park"
       ],
       [
        "下午 5:00（現在）",
        "home"
       ]
      ],
      "cap": "Penny 今天下午的行程"
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Helen 兩小時前在郵局。",
     [
      "Helen 兩天前在郵局。",
      "Helen 兩小時前在公園。",
      "Helen 兩天前在公園。"
     ],
     [
      "句子有三個重點：誰、在哪裡、什麼時候。",
      "地點念了兩個字，不是一個字。",
      "最後的時間，中間說的是「小時」還是「天」？"
     ],
     "正確概念：post office 是郵局，two hours ago 是兩小時前\n破誤：「Helen 兩天前在郵局。」：聽到 two 就選了，沒聽清楚後面是 hours；「Helen 兩小時前在公園。」：把 post office 聽成開頭也是 p 的 park；「Helen 兩天前在公園。」：時間和地點都沒聽清楚。\n回頭讀：Unit 1 Sentence B（課本 p.21）。",
     {
      "listen": "Helen was at the post office two hours ago.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Penny 昨天晚上在哪裡？",
     "超市",
     [
      "餐廳",
      "書店",
      "購物中心"
     ],
     [
      "先分清楚哪一句是 Penny 說的。",
      "Penny 先回答，後來才反問 Raj。",
      "她去的地方可以買菜、買牛奶。"
     ],
     "正確概念：Penny 說 I was at the supermarket with my dad.，她昨晚在超市\n破誤：「餐廳」：在餐廳的是 Raj，不是 Penny；「書店」：書店是 bookstore，對話沒有說到；「購物中心」：購物中心是 mall，對話沒有說到。\n回頭讀：Unit 1 Sentence A（課本 p.20）。",
     {
      "listen": "Raj: Where were you last night, Penny? Penny: I was at the supermarket with my dad. Where were you, Raj? Raj: I was at the restaurant.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-02",
   "z": 0,
   "name": "句型與文法",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "Where were you last night? I was at the supermarket. Where was he yesterday? 分清楚 is 和 was。",
   "q": [
    [
     "選出正確的字填入空格：「My parents ____ at the restaurant last night.」",
     "were",
     [
      "was",
      "are",
      "is"
     ],
     [
      "先看時間：last night 是現在還是過去？",
      "再看主詞：My parents 是一個人還是兩個人？",
      "現在說 My parents are …，把 are 換成過去式。"
     ],
     "正確概念：My parents 是兩個人，現在用 are，過去用 were；last night 是過去的時間\n破誤：「was」：was 搭配 I、he、she，My parents 是兩個人；「are」：主詞搭配對了，但 last night 是過去的時間；「is」：主詞和時間都不合。\n回頭讀：Unit 1 Grammar Tips（課本 p.22）。"
    ],
    [
     "依照回答，選出正確的問句開頭。「____ your brother two hours ago?」「He was at the bookstore.」",
     "Where was",
     [
      "Where were",
      "When was",
      "When were"
     ],
     [
      "先看回答：說的是地點還是時間？",
      "問地點和問時間，要用不同的疑問詞。",
      "再看 your brother 是一個人還是很多人。"
     ],
     "正確概念：回答說的是地點，所以用 Where 問；your brother 是一個人，過去式用 was\n破誤：「Where were」：your brother 是一個人，要用 was；「When was」：When 問時間，回答說的是地點；「When were」：疑問詞和 be 動詞都不合。\n回頭讀：Unit 1 Sentence B（課本 p.21）。"
    ],
    [
     "有人問：「Where were Bill and John yesterday?」哪一個回答最合適？",
     "They were at the zoo.",
     [
      "They are at the zoo.",
      "He was at the zoo.",
      "He is at the zoo."
     ],
     [
      "先數一數，問的是幾個人。",
      "再看時間是 yesterday，回答要用現在式還是過去式？",
      "Bill and John 可以換成「他們」。"
     ],
     "正確概念：Bill and John 是兩個人，用 They 回答；yesterday 是過去的時間，用 were\n破誤：「They are at the zoo.」：問的是昨天，要用過去式；「He was at the zoo.」：問的是兩個人，不能用 He；「He is at the zoo.」：人稱和時間都不合。\n回頭讀：Unit 1 Sentence B（課本 p.21）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "I was at the mall, and they were at the park.",
     [
      "I were at the mall, and they was at the park.",
      "I was at the mall, and they was at the park.",
      "I were at the mall, and they were at the park."
     ],
     [
      "把句子分成兩半，一半一半檢查。",
      "現在式說 I am、they are，過去式各變成什麼？",
      "am 的過去式和 is 的過去式一樣。"
     ],
     "正確概念：I 的過去式 be 動詞用 was，they 用 were\n破誤：「I were at the mall, and they was at the park.」：兩個 be 動詞剛好放反了；「I was at the mall, and they was at the park.」：前半句對，they 要搭配 were；「I were at the mall, and they were at the park.」：後半句對，I 要搭配 was。\n回頭讀：Unit 1 Grammar Tips（課本 p.22）。"
    ],
    [
     "依序選出兩個空格的字：「Olivia ____ at the bookstore yesterday. She ____ at home now.」",
     "was／is",
     [
      "is／was",
      "was／was",
      "is／is"
     ],
     [
      "先圈出兩句的時間。",
      "yesterday 是昨天，now 是現在。",
      "現在用原來的 be 動詞，昨天要換成過去式。"
     ],
     "正確概念：yesterday 是過去的時間，用 was；now 是現在，用 is\n破誤：「is／was」：兩個放反了，yesterday 是過去，now 是現在；「was／was」：第二句有 now，要用現在式；「is／is」：第一句有 yesterday，要用過去式。\n回頭讀：Unit 1 Grammar Tips（課本 p.22）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "I was at the zoo.",
     [
      "I'm at the zoo now.",
      "He was at the zoo.",
      "He's at the zoo now."
     ],
     [
      "先聽開頭：問的是誰在哪裡？",
      "再聽結尾：問的是什麼時候？",
      "回答要說自己，而且要用過去式。"
     ],
     "正確概念：問 Where were you two days ago?，要說自己兩天前在哪裡：I was at the zoo.\n破誤：「I'm at the zoo now.」：問的是兩天前，不是現在；「He was at the zoo.」：問的是 you（你），不是 he（他）；「He's at the zoo now.」：問的不是他，也不是現在。\n回頭讀：Unit 1 Sentence A（課本 p.20）。",
     {
      "listen": "Where were you two days ago?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "Helen was at the park an hour ago.",
     [
      "Helen was at the park two hours ago.",
      "John was at the park an hour ago.",
      "John was at the bookstore two hours ago."
     ],
     [
      "先看句子說的是誰，找到那一欄。",
      "再看句子的時間，找到那一列。",
      "欄和列交叉的格子，要和句子的地點一樣。"
     ],
     "正確概念：Helen 那一欄、an hour ago 那一列是 park，所以 Helen was at the park an hour ago. 正確\n破誤：「Helen was at the park two hours ago.」：兩小時前 Helen 在 bookstore；「John was at the park an hour ago.」：一小時前 John 在 bookstore；「John was at the bookstore two hours ago.」：兩小時前 John 在 park。\n回頭讀：Unit 1 Sentence B（課本 p.21）。",
     {
      "t": [
       [
        "時間",
        "John",
        "Helen"
       ],
       [
        "last night",
        "supermarket",
        "home"
       ],
       [
        "two hours ago",
        "park",
        "bookstore"
       ],
       [
        "an hour ago",
        "bookstore",
        "park"
       ]
      ],
      "cap": "他們在哪裡？"
     }
    ]
   ]
  },
  {
   "id": "en5b-03",
   "z": 0,
   "name": "發音與閱讀",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "kn、wr、mb 裡不發音的字母；用疑問詞找出短文的重點（Question Words）。",
   "q": [
    [
     "請聽英文，這個字最後念出來的是哪一個音？",
     "m 的音",
     [
      "b 的音",
      "n 的音",
      "p 的音"
     ],
     [
      "跟著念一次，注意最後嘴巴的樣子。",
      "念完時，嘴脣是閉起來的。",
      "這個音和 mom 最後的音一樣。"
     ],
     "正確概念：念的是 climb（爬）。mb 在字尾時，這一課的例字都只念 m，b 不發音\n破誤：「b 的音」：拼字最後有 b，但是 b 不發音；「n 的音」：念 n 時嘴巴是打開的；「p 的音」：念 p 時會送出一口氣。\n回頭讀：Unit 1 Phonics（課本 pp.26–27）。",
     {
      "listen": "climb",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。",
     "kite",
     [
      "knot",
      "knee",
      "knife"
     ],
     [
      "每個字都聽一次，只注意開頭的音。",
      "四個字都是 k 開頭，但不是每個 k 都會發音。",
      "看看哪個字的 k 後面沒有接 n。"
     ],
     "正確概念：knot、knee、knife 的 kn 念 n，k 不發音；kite 的 k 要念出來\n破誤：「knot」：knot 的 k 不發音，開頭念 n，和另外兩個字一樣；「knee」：knee 的 k 不發音，開頭念 n，和另外兩個字一樣；「knife」：knife 的 k 不發音，開頭念 n，和另外兩個字一樣。\n回頭讀：Unit 1 Phonics（課本 pp.26–27）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字開頭的音和 wrong 一樣？可以按喇叭聽每個字。",
     "red",
     [
      "wet",
      "leg",
      "knee"
     ],
     [
      "先念 wrong，聽聽開頭是什麼音。",
      "wr 在一起時，有一個字母不發音。",
      "不發音的是 w，剩下的字母念什麼音？"
     ],
     "正確概念：wrong 的 wr 念 r 的音，w 不發音，和 red 開頭的音一樣\n破誤：「wet」：wet 的 w 有發音，wrong 的 w 不發音；「leg」：l 的音要把舌尖頂在上排牙齒後面；「knee」：knee 開頭念 n 的音。\n回頭讀：Unit 1 Phonics（課本 pp.26–27）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "lamb",
     [
      "lamp",
      "climb",
      "leg"
     ],
     [
      "先聽開頭，是 l 的音。",
      "再聽最後：是輕輕閉上嘴脣，還是送出一口氣？",
      "這個字是一種小動物，最後的字母不發音。"
     ],
     "正確概念：念的是 lamb（小羊），mb 只念 m；lamp（燈）最後要念出 p 的音\n破誤：「lamp」：lamp 最後會念出 p 的音，lamb 的 b 不發音；「climb」：結尾都是 mb，但開頭和母音不同；「leg」：開頭都是 l 的音，後面不同。\n回頭讀：Unit 1 Phonics（課本 pp.26–27）。",
     {
      "listen": "lamb",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，昨天中午，紅雨傘在哪裡？",
     "餐廳的桌子底下",
     [
      "郵局的椅子上面",
      "書店的書架旁邊",
      "爺爺的背包裡面"
     ],
     [
      "「中午」是短文裡的哪兩個字？",
      "找到 At noon，再往後讀一句。",
      "under the table 是什麼意思？"
     ],
     "正確概念：短文說 At noon, I was at the restaurant …. The umbrella was under the table.，中午時雨傘在餐廳的桌子底下\n破誤：「郵局的椅子上面」：在郵局時，雨傘還拿在手上；「書店的書架旁邊」：到書店時，Olivia 手上已經沒有雨傘了；「爺爺的背包裡面」：爺爺和她一起在餐廳，短文沒有提到背包。\n回頭讀：Unit 1 Reading（課本 pp.23–25）。",
     {
      "passage": "Where is my red umbrella? Yesterday morning, I was at the post office. The umbrella was in my hand. At noon, I was at the restaurant with my grandpa. The umbrella was under the table. At three o'clock, I was at the bookstore. It was a rainy day, but my hands were empty. Oh no! My umbrella is still at the restaurant! — Olivia\n（empty 空的）"
     }
    ],
    [
     "看完上面的短文，有人回答：「Her grandpa.」他回答的是哪一個問題？",
     "Who was with Olivia at noon?",
     [
      "Where was Olivia at noon?",
      "What was under the table?",
      "When was Olivia at the bookstore?"
     ],
     [
      "先想：Her grandpa 說的是人、地方、東西還是時間？",
      "不同的疑問詞，問的是不同的事。",
      "找出專門用來問「人」的疑問詞。"
     ],
     "正確概念：Her grandpa（她的爺爺）是人，要用 Who（誰）來問；Where 問地點、What 問事物、When 問時間\n破誤：「Where was Olivia at noon?」：這是問地點，要回答餐廳；「What was under the table?」：這是問東西，要回答雨傘；「When was Olivia at the bookstore?」：這是問時間，要回答三點。\n回頭讀：Reading Skills：Question Words（課本 p.10）。",
     {
      "passage": "Where is my red umbrella? Yesterday morning, I was at the post office. The umbrella was in my hand. At noon, I was at the restaurant with my grandpa. The umbrella was under the table. At three o'clock, I was at the bookstore. It was a rainy day, but my hands were empty. Oh no! My umbrella is still at the restaurant! — Olivia\n（empty 空的）"
     }
    ],
    [
     "這題問的是課本的故事。Unit 1 的故事裡，朋友們送給 Joe 哪些東西？",
     "卡片、玩具熊和相簿",
     [
      "卡片、籃球和故事書",
      "手工餅乾和玩具熊",
      "手工餅乾和故事書"
     ],
     [
      "回想 Joe 打開門時，朋友們手上拿著什麼。",
      "Joe 也準備了吃的東西送給大家，不要弄反了。",
      "有一樣東西裡面放了很多照片。"
     ],
     "正確概念：朋友們送 Joe 卡片（card）、玩具熊（toy bear）和相簿（photo album），Joe 送大家自己做的餅乾\n破誤：「卡片、籃球和故事書」：卡片對了，但是沒有籃球和故事書；「手工餅乾和玩具熊」：餅乾是 Joe 送給朋友的；「手工餅乾和故事書」：餅乾是 Joe 送的，故事裡沒有故事書。\n回頭讀：Unit 1 Story（課本 p.17）。"
    ]
   ]
  },
  {
   "id": "en5b-04",
   "z": 1,
   "name": "字彙與聽力",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "六個地點：library、museum、coffee shop、movie theater、night market、sports center。",
   "q": [
    [
     "請聽英文，選出你聽到的地點。",
     "museum",
     [
      "movie theater",
      "mall",
      "supermarket"
     ],
     [
      "先聽開頭，再數一數有幾個音節。",
      "開頭是 m 的音，一共有三個音節。",
      "重音在第二個音節，結尾嘴脣會閉起來。"
     ],
     "正確概念：念的是 museum（博物館），有三個音節，開頭和結尾都是 m 的音\n破誤：「movie theater」：開頭都是 m 的音，但 movie theater 是兩個字；「mall」：開頭都是 m 的音，但 mall 只有一個音節；「supermarket」：只聽到中間有 m 的音。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。",
     {
      "listen": "museum",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的地點。",
     "sports center",
     [
      "coffee shop",
      "supermarket",
      "movie theater"
     ],
     [
      "先聽開頭，是 s 的音。",
      "一共念了兩個字，第二個字是「中心」。",
      "第一個字和運動有關。"
     ],
     "正確概念：念的是 sports center（運動中心）：sports 是運動，center 是中心\n破誤：「coffee shop」：也是兩個字，但開頭是 c 的音；「supermarket」：開頭都是 s 的音，但它是一個字；「movie theater」：也是兩個字，結尾都是 ter，但開頭是 m 的音。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。",
     {
      "listen": "sports center",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "圖書館",
     [
      "書店",
      "博物館",
      "電影院"
     ],
     [
      "先聽開頭，是 l 的音。",
      "這個地方要輕聲說話。",
      "在這裡，書可以借回家，不用買。"
     ],
     "正確概念：念的是 library（圖書館），可以借書\n破誤：「書店」：書店是 bookstore，那裡的書是用買的；「博物館」：博物館是 museum；「電影院」：電影院是 movie theater。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。",
     {
      "listen": "library",
      "rate": 0.8
     }
    ],
    [
     "「電影院」的英文是哪一個？",
     "movie theater",
     [
      "museum",
      "sports center",
      "night market"
     ],
     [
      "先想想「電影」的英文怎麼說。",
      "這個地方的名字有兩個字，第一個字就是「電影」。",
      "第一個字的開頭是 m，結尾是 ie。"
     ],
     "正確概念：movie 是電影，movie theater 是電影院\n破誤：「museum」：museum 是博物館，開頭也是 m；「sports center」：sports center 是運動中心；「night market」：night market 是夜市。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。"
    ],
    [
     "傍晚以後，路邊擺滿一攤一攤的小吃和遊戲，可以吃蚵仔煎，也可以套圈圈。到了白天，攤位大多收起來了。這是哪裡？",
     "night market",
     [
      "supermarket",
      "amusement park",
      "coffee shop"
     ],
     [
      "把線索找出來：什麼時間？賣什麼？",
      "晚上才熱鬧，而且都是攤位。",
      "它的名字裡有「晚上」這個英文字。"
     ],
     "正確概念：晚上擺攤，有小吃和遊戲的地方是 night market（夜市）\n破誤：「supermarket」：名字裡也有 market，但它是在室內買菜的超市，白天也開；「amusement park」：遊樂園也可以玩，但主要是白天開放，不是路邊的攤位；「coffee shop」：咖啡店是在店裡喝咖啡，不能套圈圈。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Dev 昨天在圖書館，他媽媽在咖啡店。",
     [
      "Dev 昨天在圖書館，他媽媽在運動中心。",
      "Dev 昨天在博物館，他媽媽在咖啡店。",
      "Dev 昨天在博物館，他媽媽在運動中心。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "but 前面說 Dev，後面說他媽媽。",
      "Dev 的地方有很多書，媽媽的地方有飲料。"
     ],
     "正確概念：Dev 在 library（圖書館），他媽媽在 coffee shop（咖啡店）\n破誤：「Dev 昨天在圖書館，他媽媽在運動中心。」：前半句聽對了，但沒聽清楚媽媽的地點；「Dev 昨天在博物館，他媽媽在咖啡店。」：後半句聽對了，但沒聽清楚 Dev 的地點；「Dev 昨天在博物館，他媽媽在運動中心。」：兩個地點都沒聽清楚。\n回頭讀：Unit 2 Sentence B（課本 p.35）。",
     {
      "listen": "Dev was at the library yesterday, but his mom was at the coffee shop.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Olivia 昨天在哪裡？",
     "博物館",
     [
      "運動中心",
      "電影院",
      "夜市"
     ],
     [
      "先聽 Olivia 說 Yes 還是 No。",
      "她說 No 以後，後面那一句才是她真的去的地方。",
      "那裡可以看展覽，開頭是 m 的音。"
     ],
     "正確概念：Olivia 說 No, I wasn't. I was at the museum with my mom.，她昨天在博物館\n破誤：「運動中心」：這是 John 問的地方，Olivia 回答 No；「電影院」：聽到 m 的音就選了，電影院是 movie theater；「夜市」：夜市是 night market，對話沒有說到。\n回頭讀：Unit 2 Sentence A（課本 p.34）。",
     {
      "listen": "John: Were you at the sports center yesterday, Olivia? Olivia: No, I wasn't. I was at the museum with my mom. John: Was it fun? Olivia: Yes, it was!",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-05",
   "z": 1,
   "name": "句型與文法",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "Were you at the library yesterday? Yes, I was. / No, I wasn't. 還有 last 加時間的說法。",
   "q": [
    [
     "選出正確的字填入空格：「Was Raj at the coffee shop yesterday?」「No, he ____. He was at home.」",
     "wasn't",
     [
      "weren't",
      "isn't",
      "aren't"
     ],
     [
      "先看問句開頭的 be 動詞是哪一個。",
      "回答要用和問句同一個 be 動詞，再加上「不」。",
      "「不」可以縮寫成 n't，接在 be 動詞後面。"
     ],
     "正確概念：問句用 Was，回答 No, he wasn't.。wasn't 是 was not 的縮寫\n破誤：「weren't」：he 是一個人，不能用 weren't；「isn't」：問句用 Was，回答也要用過去式；「aren't」：主詞和時間都不合。\n回頭讀：Unit 2 Sentence B（課本 p.35）。"
    ],
    [
     "依序選出兩個空格的字：「____ Bill and Dev at the movie theater last night?」「Yes, they ____.」",
     "Were／were",
     [
      "Was／was",
      "Are／are",
      "Were／are"
     ],
     [
      "先數一數，問的是幾個人。",
      "再看時間是 last night，要用現在式還是過去式？",
      "問句和回答要用同一個 be 動詞。"
     ],
     "正確概念：Bill and Dev 是兩個人，last night 是過去的時間，問句和回答都用 were\n破誤：「Was／was」：Bill and Dev 是兩個人，不能用 was；「Are／are」：last night 是過去的時間，不能用 are；「Were／are」：問句對了，但回答也要用過去式。\n回頭讀：Unit 2 Sentence A（課本 p.34）。"
    ],
    [
     "Helen 兩天前在運動中心。有人問：「Was Helen at the movie theater two days ago?」哪一個回答正確？",
     "No, she wasn't. She was at the sports center.",
     [
      "Yes, she was. She was at the sports center.",
      "No, she wasn't. She was at the movie theater.",
      "Yes, she was. She was at the movie theater."
     ],
     [
      "先比一比：問的地方和她真正在的地方一樣嗎？",
      "不一樣，要回答 Yes 還是 No？",
      "後面那一句，要說出她真正在的地方。"
     ],
     "正確概念：Helen 不在電影院，先說 No, she wasn't.，再說出她真正在的地方\n破誤：「Yes, she was. She was at the sports center.」：她不在電影院，不能回答 Yes；「No, she wasn't. She was at the movie theater.」：說了不在，後面又說她在電影院；「Yes, she was. She was at the movie theater.」：她兩天前在運動中心，不在電影院。\n回頭讀：Unit 2 Sentence B（課本 p.35）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "She wasn't at the zoo, and we weren't at the park.",
     [
      "She weren't at the zoo, and we wasn't at the park.",
      "She wasn't at the zoo, and we wasn't at the park.",
      "She weren't at the zoo, and we weren't at the park."
     ],
     [
      "把句子分成兩半，一半一半檢查。",
      "she 是一個人，we 是兩個人以上。",
      "先想肯定句：she 搭配 was，we 搭配什麼？"
     ],
     "正確概念：she 搭配 wasn't，we 搭配 weren't\n破誤：「She weren't at the zoo, and we wasn't at the park.」：兩個 be 動詞剛好放反了；「She wasn't at the zoo, and we wasn't at the park.」：前半句對，we 要搭配 weren't；「She weren't at the zoo, and we weren't at the park.」：後半句對，she 要搭配 wasn't。\n回頭讀：Unit 2 Grammar Tips（課本 p.36）。"
    ],
    [
     "依序選出兩個空格的字：「We were at the night market ____. We are at the library ____.」",
     "last Friday／now",
     [
      "now／last Friday",
      "last Friday／yesterday",
      "now／yesterday"
     ],
     [
      "先看兩句的 be 動詞：哪一個是過去式？",
      "were 要搭配過去的時間，are 要搭配現在的時間。",
      "last 加上星期幾，是「上星期幾」的意思。"
     ],
     "正確概念：last Friday（上星期五）是過去的時間，搭配 were；now（現在）搭配 are\n破誤：「now／last Friday」：兩個放反了，were 說過去，are 說現在；「last Friday／yesterday」：第二句用 are，要搭配現在的時間；「now／yesterday」：兩個時間都和 be 動詞不合。\n回頭讀：Unit 2 Grammar Tips（課本 p.36）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "No, I wasn't. I was at home.",
     [
      "No, he wasn't. He was at home.",
      "No, I'm not. I'm at home now.",
      "No, he isn't. He's at home now."
     ],
     [
      "先聽開頭：Were you … 是在問誰？",
      "再聽結尾：last night 是什麼時候？",
      "回答要說自己，而且要用過去式。"
     ],
     "正確概念：問 Were you …?，要用 I was 或 I wasn't 回答，後面再說出自己在哪裡\n破誤：「No, he wasn't. He was at home.」：問的是 you（你），不是 he（他）；「No, I'm not. I'm at home now.」：問的是昨天晚上，不是現在；「No, he isn't. He's at home now.」：人稱和時間都不合。\n回頭讀：Unit 2 Sentence A（課本 p.34）。",
     {
      "listen": "Were you at the movie theater last night?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "Bill and Penny weren't at the museum.",
     [
      "Raj wasn't at the museum.",
      "Bill and Penny weren't at the library.",
      "Helen was at the museum."
     ],
     [
      "一句一句對：先找人，再看地點。",
      "注意句子裡有沒有 n't，有的話是說「不在」。",
      "說「不在」的句子，要在表格裡找到不一樣的地點才算對。"
     ],
     "正確概念：Bill 和 Penny 昨天都在 library，不在 museum，所以 Bill and Penny weren't at the museum. 正確\n破誤：「Raj wasn't at the museum.」：Raj 昨天就在 museum；「Bill and Penny weren't at the library.」：Bill 和 Penny 昨天都在 library；「Helen was at the museum.」：Helen 昨天在 night market。\n回頭讀：Unit 2 Sentence B（課本 p.35）。",
     {
      "t": [
       [
        "名字",
        "昨天在哪裡"
       ],
       [
        "Bill",
        "library"
       ],
       [
        "Helen",
        "night market"
       ],
       [
        "Raj",
        "museum"
       ],
       [
        "Penny",
        "library"
       ]
      ],
      "cap": "昨天的地點"
     }
    ]
   ]
  },
  {
   "id": "en5b-06",
   "z": 1,
   "name": "發音與閱讀",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "f、ph、gh 都念 f 的音；看圖片說明和票根，找出細節（Find Details）。",
   "q": [
    [
     "請聽英文，這個字最後念出來的是哪一個音？",
     "f 的音",
     [
      "g 的音",
      "s 的音",
      "p 的音"
     ],
     [
      "跟著念一次，注意最後嘴巴的樣子。",
      "念完時，上排牙齒輕輕碰到下脣。",
      "這個音和 fish 開頭的音一樣。"
     ],
     "正確概念：念的是 laugh（笑）。laugh 和 cough 的 gh 都念 f 的音\n破誤：「g 的音」：拼字有 g，但這裡的 gh 不念 g；「s 的音」：s 的音要從牙齒中間送氣，嘴脣不會碰到牙齒；「p 的音」：念 p 時，兩片嘴脣要先閉起來。\n回頭讀：Unit 2 Phonics（課本 pp.40–41）。",
     {
      "listen": "laugh",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。",
     "pig",
     [
      "phone",
      "photo",
      "fish"
     ],
     [
      "每個字都聽一次，只注意開頭的音。",
      "不要只看拼字，ph 在一起會變成另一個音。",
      "有三個字開頭都是 f 的音，找出不是的那一個。"
     ],
     "正確概念：phone、photo 的 ph 和 fish 的 f 都念 f 的音；pig 開頭念 p 的音\n破誤：「phone」：phone 的 ph 念 f 的音，和另外兩個字一樣；「photo」：photo 的 ph 念 f 的音，和另外兩個字一樣；「fish」：fish 的 f 念 f 的音，和另外兩個字一樣。\n回頭讀：Unit 2 Phonics（課本 pp.40–41）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字開頭的音和 phone 一樣？可以按喇叭聽每個字。",
     "farm",
     [
      "park",
      "hat",
      "very"
     ],
     [
      "先念 phone，聽聽開頭是什麼音。",
      "ph 兩個字母在一起，只念一個音。",
      "念這個音時，上排牙齒碰到下脣，喉嚨不振動。"
     ],
     "正確概念：phone 的 ph 念 f 的音，和 farm 開頭的音一樣\n破誤：「park」：park 的 p 單獨出現，念 p 的音；「hat」：hat 開頭念 h 的音，phone 的 h 不單獨念；「very」：v 的音喉嚨會振動，phone 開頭的音不會。\n回頭讀：Unit 2 Phonics（課本 pp.40–41）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "cough",
     [
      "coffee",
      "laugh",
      "cup"
     ],
     [
      "先聽開頭，是 c 的音。",
      "再數音節：這個字只有一個音節。",
      "最後是 f 的音。感冒時常常會這樣。"
     ],
     "正確概念：念的是 cough（咳嗽），只有一個音節，gh 念 f 的音\n破誤：「coffee」：前面聽起來很像，但 coffee 有兩個音節；「laugh」：結尾都是 f 的音，但開頭是 l；「cup」：開頭一樣，但結尾是 p 的音。\n回頭讀：Unit 2 Phonics（課本 pp.40–41）。",
     {
      "listen": "cough",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Penny 的博物館門票多少錢？",
     "50 元",
     [
      "30 元",
      "70 元",
      "100 元"
     ],
     [
      "「門票」是短文裡的哪一個字？",
      "找到 ticket，再往後讀一句。",
      "要找的數字後面有 dollars（元），不是 o'clock。"
     ],
     "正確概念：短文說 This is my ticket. It was 50 dollars.，門票是 50 元\n破誤：「30 元」：短文說的 three 是三點鐘，不是價錢；「70 元」：短文說的 seven 是七點鐘，不是價錢；「100 元」：短文沒有出現這個價錢。\n回頭讀：Unit 2 Reading（課本 pp.37–39）。",
     {
      "passage": "Penny's Photos\nPhoto 1: Last Saturday, my dad and I were at the museum. This is my ticket. It was 50 dollars.\nPhoto 2: It was three o'clock. We were at the coffee shop. My milk was yummy, but Dad's coffee was too hot!\nPhoto 3: It was seven o'clock. We were at the night market. The fish balls were great. Dad and I were so happy!\n（ticket 門票）"
     }
    ],
    [
     "依上面的短文，第三張照片（Photo 3）拍的應該是哪一個畫面？",
     "晚上，父女在夜市吃魚丸，笑得很開心",
     [
      "下午，父女在夜市吃魚丸，笑得很開心",
      "晚上，父女在咖啡店喝飲料，笑得很開心",
      "下午，父女在咖啡店喝飲料，笑得很開心"
     ],
     [
      "先找到 Photo 3 那一段，不要看別段。",
      "找出三個細節：時間、地點、吃什麼。",
      "seven o'clock、night market、fish balls 各是什麼意思？"
     ],
     "正確概念：第三張照片的細節是七點、night market（夜市）、fish balls（魚丸）和 happy（開心）\n破誤：「下午，父女在夜市吃魚丸，笑得很開心」：第三張是七點，下午三點是第二張；「晚上，父女在咖啡店喝飲料，笑得很開心」：時間對了，但咖啡店是第二張的地點；「下午，父女在咖啡店喝飲料，笑得很開心」：這些都是第二張照片的細節。\n回頭讀：Reading Skills：Find Details（課本 p.11）。",
     {
      "passage": "Penny's Photos\nPhoto 1: Last Saturday, my dad and I were at the museum. This is my ticket. It was 50 dollars.\nPhoto 2: It was three o'clock. We were at the coffee shop. My milk was yummy, but Dad's coffee was too hot!\nPhoto 3: It was seven o'clock. We were at the night market. The fish balls were great. Dad and I were so happy!\n（ticket 門票）"
     }
    ],
    [
     "這題問的是課本的故事。Unit 2 的故事裡，大家看完照片，很想念 Joe。Amy 提議做什麼？",
     "馬上打電話給 Joe",
     [
      "馬上寫一張卡片給 Joe",
      "馬上寄一本相簿給 Joe",
      "馬上到機場去接 Joe"
     ],
     [
      "回想 Amy 說的話：Hey! Let's … him now!",
      "他們接著就等 Joe 接起來。",
      "Joe 那邊是半夜三點，他正在睡覺。"
     ],
     "正確概念：Amy 說 Let's call him now!，提議馬上打電話給 Joe。那時英國是凌晨三點\n破誤：「馬上寫一張卡片給 Joe」：卡片是 Unit 1 送給 Joe 的禮物；「馬上寄一本相簿給 Joe」：相簿也是 Unit 1 送給 Joe 的禮物；「馬上到機場去接 Joe」：他們兩週前在機場送 Joe 離開，不是去接他。\n回頭讀：Unit 2 Story（課本 p.31）。"
    ]
   ]
  },
  {
   "id": "en5b-07",
   "z": 1,
   "name": "綜合複習",
   "lesson": "Review 1",
   "draft": true,
   "intro": "Unit 1～2 一起複習：過去的時間、地點、was 和 were，還有事情的先後（Sequence）。",
   "q": [
    [
     "今天是星期三，Helen 星期一在動物園。選出最合適的時間：「Helen was at the zoo ____.」",
     "two days ago",
     [
      "yesterday",
      "two hours ago",
      "an hour ago"
     ],
     [
      "從星期三往回數，要數幾天才到星期一？",
      "數到的是「天」，不是「小時」。",
      "星期二是 yesterday，再往前一天呢？"
     ],
     "正確概念：從星期三往回數兩天是星期一，所以是 two days ago（兩天前）\n破誤：「yesterday」：星期三的昨天是星期二；「two hours ago」：她是兩「天」前在動物園，不是兩小時前；「an hour ago」：一小時前還是星期三。\n回頭讀：Unit 1 Vocabulary（課本 pp.18–19）。"
    ],
    [
     "館裡展出恐龍的骨頭和很久以前的陶器，旁邊有牌子說明它們的歷史。參觀的人只能看，不能帶走。這是哪裡？",
     "museum",
     [
      "library",
      "movie theater",
      "supermarket"
     ],
     [
      "把線索找出來：展出什麼？可以帶走嗎？",
      "這裡展出古老、珍貴的東西。",
      "這個字的開頭和結尾都是 m。"
     ],
     "正確概念：展出古老、珍貴的物品給人參觀的地方是 museum（博物館）\n破誤：「library」：圖書館主要是看書、借書的地方；「movie theater」：電影院是看電影的地方；「supermarket」：超市的東西可以買回家。\n回頭讀：Unit 2 Vocabulary（課本 pp.32–33）。"
    ],
    [
     "依序選出兩個空格的字：「Where ____ Penny two hours ago?」「She and her dad ____ at the park.」",
     "was／were",
     [
      "were／was",
      "was／was",
      "were／were"
     ],
     [
      "先看兩句的主詞：各是幾個人？",
      "Penny 是一個人；She and her dad 是兩個人。",
      "一個人（he、she）的過去式用哪一個？"
     ],
     "正確概念：Penny 是一個人，用 was；She and her dad 是兩個人，用 were\n破誤：「were／was」：兩個剛好放反了；「was／was」：She and her dad 是兩個人，要用 were；「were／were」：Penny 是一個人，要用 was。\n回頭讀：Unit 1 Grammar Tips（課本 p.22）、Review 1（課本 pp.43–46）。"
    ],
    [
     "依上面的短文，Raj 星期六去這些地方的先後順序是哪一個？",
     "運動中心→圖書館→餐廳→夜市",
     [
      "夜市→運動中心→餐廳→圖書館",
      "運動中心→餐廳→圖書館→夜市",
      "圖書館→運動中心→餐廳→夜市"
     ],
     [
      "短文沒有照時間寫，先把每個地方的時間圈出來。",
      "從 in the morning 開始，再往下找比較晚的時間。",
      "two in the afternoon 和 six in the evening，哪一個比較早？"
     ],
     "正確概念：早上在 sports center，下午兩點在 library，傍晚六點在 restaurant，晚上七點在 night market\n破誤：「夜市→運動中心→餐廳→圖書館」：這是短文寫出來的順序，不是真正發生的先後；「運動中心→餐廳→圖書館→夜市」：圖書館是下午兩點，餐廳是傍晚六點，先去的是圖書館；「圖書館→運動中心→餐廳→夜市」：運動中心是早上，圖書館是下午兩點。\n回頭讀：Reading Skills：Sequence（課本 p.10）、Review 1 Reading（課本 pp.43–46）。",
     {
      "passage": "Raj's Busy Saturday\nIt was a busy day! At seven at night, I was at the night market with Dev. In the morning, I was at the sports center. My team was great! At six in the evening, I was at the restaurant with my family. Oh, and at two in the afternoon, I was at the library.\n（evening 傍晚、晚上）"
     }
    ],
    [
     "哪一組的兩個字，開頭的音相同？可以按喇叭聽每一組。",
     "phone, fish",
     [
      "knife, kite",
      "wrong, wet",
      "photo, park"
     ],
     [
      "不要只看拼字，要聽開頭的音。",
      "kn 的 k 不發音，wr 的 w 也不發音。",
      "ph 兩個字母在一起，念哪一個音？"
     ],
     "正確概念：phone 的 ph 念 f 的音，和 fish 開頭一樣\n破誤：「knife, kite」：knife 的 k 不發音，開頭念 n；kite 開頭念 k；「wrong, wet」：wrong 的 w 不發音，開頭念 r；wet 開頭念 w；「photo, park」：photo 的 ph 念 f 的音；park 開頭念 p。\n回頭讀：Unit 1 Phonics（課本 pp.26–27）、Unit 2 Phonics（課本 pp.40–41）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Alice 兩天前在書店，Bill 在家。",
     [
      "Alice 兩小時前在書店，Bill 在家。",
      "Alice 兩天前在家，Bill 在書店。",
      "Alice 兩小時前在家，Bill 在書店。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "先聽 Alice 在哪裡，再聽時間。",
      "時間說的是「天」；but 後面才是 Bill。"
     ],
     "正確概念：Alice 兩天前（two days ago）在書店，Bill 在家（at home）\n破誤：「Alice 兩小時前在書店，Bill 在家。」：聽到 two 就選了，後面是 days，不是 hours；「Alice 兩天前在家，Bill 在書店。」：兩個人的地點弄反了；「Alice 兩小時前在家，Bill 在書店。」：時間和地點都弄錯了。\n回頭讀：Review 1（課本 pp.43–46）。",
     {
      "listen": "Alice was at the bookstore two days ago, but Bill was at home.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Alice 昨天在哪裡？",
     "博物館",
     [
      "電影院",
      "公園",
      "圖書館"
     ],
     [
      "題目問的是 Alice，不是 Helen。",
      "對話後半段，Helen 說的 she 是誰？",
      "She was at the … 後面那個字，開頭和結尾都是 m 的音。"
     ],
     "正確概念：Helen 說 Alice 沒有和她在一起，She was at the museum.，Alice 在博物館\n破誤：「電影院」：在電影院的是 Helen，不是 Alice；「公園」：這是 Bill 問 Helen 的地方，Helen 回答 No；「圖書館」：圖書館是 library，對話沒有說到。\n回頭讀：Unit 2 Sentence B（課本 p.35）。",
     {
      "listen": "Bill: Were you at the park yesterday, Helen? Helen: No, I wasn't. I was at the movie theater. Bill: Was Alice with you? Helen: No, she wasn't. She was at the museum.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-08",
   "z": 2,
   "name": "字彙與聽力",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "七種休閒活動：go camping、go hiking、go shopping、go swimming、listen to music、play basketball、watch TV。",
   "q": [
    [
     "請聽英文，選出你聽到的活動。",
     "go hiking",
     [
      "go biking",
      "go camping",
      "go shopping"
     ],
     [
      "第一個字都一樣，注意聽第二個字的開頭。",
      "第二個字開頭是輕輕吐氣的音。",
      "開頭和 hat 一樣。"
     ],
     "正確概念：念的是 go hiking（去健行），hiking 開頭是 h 的音；go biking（去騎腳踏車）的 biking 開頭是 b 的音\n破誤：「go biking」：後面聽起來一樣，但開頭是 b 的音；「go camping」：結尾都是 ing，但中間的音不同；「go shopping」：結尾都是 ing，但開頭是 sh 的音。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "go hiking",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的活動。",
     "go shopping",
     [
      "go swimming",
      "go camping",
      "go hiking"
     ],
     [
      "第一個字都一樣，注意聽第二個字的開頭。",
      "開頭的音，像叫人安靜時的「噓」。",
      "這個活動要帶錢包。"
     ],
     "正確概念：念的是 go shopping（去購物），shopping 開頭是 sh 的音\n破誤：「go swimming」：開頭是 s 的音，不是 sh 的音；「go camping」：中間都有 p 的音，但開頭是 c；「go hiking」：結尾都是 ing，但前面不同。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "go shopping",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "聽音樂",
     [
      "看電視",
      "打籃球",
      "去游泳"
     ],
     [
      "一共念了三個字，開頭的動詞是什麼？",
      "最後一個字，是學校的一門課。",
      "做這件事要用耳朵。"
     ],
     "正確概念：念的是 listen to music（聽音樂），listen 後面要接 to\n破誤：「看電視」：看電視是 watch TV；「打籃球」：打籃球是 play basketball；「去游泳」：去游泳是 go swimming。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "listen to music",
      "rate": 0.8
     }
    ],
    [
     "「去露營」的英文是哪一個？",
     "go camping",
     [
      "go hiking",
      "go swimming",
      "go shopping"
     ],
     [
      "Amy 和 Emma 就是在做這個活動時認識的。",
      "這個活動常常要搭帳篷過夜。",
      "第二個字的開頭是 c。"
     ],
     "正確概念：去露營是 go camping\n破誤：「go hiking」：go hiking 是去健行；「go swimming」：go swimming 是去游泳；「go shopping」：go shopping 是去購物。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。"
    ],
    [
     "Helen 的袋子裡有泳衣、蛙鏡和毛巾，她正要出門。她最可能要去做什麼？",
     "go swimming",
     [
      "go hiking",
      "go camping",
      "play basketball"
     ],
     [
      "把線索找出來：她帶了哪些東西？",
      "這些東西都是在水裡活動時用的。",
      "第二個字的開頭是 sw。"
     ],
     "正確概念：泳衣、蛙鏡、毛巾都是 go swimming（去游泳）要帶的東西\n破誤：「go hiking」：健行要帶水壺、穿好走的鞋子，不用穿泳衣；「go camping」：露營要帶帳篷和睡袋；「play basketball」：打籃球要帶球，不用戴蛙鏡。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Dev 喜歡去健行，他爸爸喜歡聽音樂。",
     [
      "Dev 喜歡去健行，他爸爸喜歡看電視。",
      "Dev 喜歡騎腳踏車，他爸爸喜歡聽音樂。",
      "Dev 喜歡騎腳踏車，他爸爸喜歡看電視。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "but 前面說 Dev，後面說他爸爸。",
      "Dev 的活動開頭是 h 的音；爸爸的活動要用耳朵。"
     ],
     "正確概念：Dev 喜歡 go hiking（去健行），他爸爸喜歡 listen to music（聽音樂）\n破誤：「Dev 喜歡去健行，他爸爸喜歡看電視。」：前半句聽對了，但沒聽清楚爸爸的活動；「Dev 喜歡騎腳踏車，他爸爸喜歡聽音樂。」：把 hiking 聽成 biking；「Dev 喜歡騎腳踏車，他爸爸喜歡看電視。」：兩個活動都沒聽清楚。\n回頭讀：Unit 3 Sentence B（課本 p.53）。",
     {
      "listen": "Dev likes to go hiking, but his dad likes to listen to music.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。John 有空的時候喜歡做什麼？",
     "去露營",
     [
      "打籃球",
      "去游泳",
      "去購物"
     ],
     [
      "先分清楚哪一句是 John 說的。",
      "John 先說 No，後面才說他喜歡什麼。",
      "他和家人一起做的活動，開頭是 c 的音。"
     ],
     "正確概念：John 說 No, I don't. I like to go camping with my family.，他喜歡去露營\n破誤：「打籃球」：這是 Alice 問的活動，John 回答 No；「去游泳」：這是 Alice 自己喜歡的活動；「去購物」：去購物是 go shopping，對話沒有說到。\n回頭讀：Unit 3 Sentence B（課本 p.53）。",
     {
      "listen": "Alice: Do you like to play basketball in your free time, John? John: No, I don't. I like to go camping with my family. How about you? Alice: I like to go swimming.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-09",
   "z": 2,
   "name": "句型與文法",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "What do you like to do in your free time? I like to go hiking. 分清楚 go to 和 go。",
   "q": [
    [
     "選出正確的字填入空格：「Penny ____ shopping in her free time.」",
     "likes to go",
     [
      "like to go",
      "likes to goes",
      "like to goes"
     ],
     [
      "先看主詞：Penny 可以換成 I 還是 she？",
      "第一個動詞要跟著主詞變。",
      "再看 to 後面的動詞，要用原形。"
     ],
     "正確概念：Penny 是第三人稱單數，用 likes；to 後面的動詞用原形 go\n破誤：「like to go」：Penny 是一個人，like 要加 s；「likes to goes」：to 後面的 go 用原形，不加 es；「like to goes」：該加的地方沒加，不該加的地方加了。\n回頭讀：Unit 3 Sentence A（課本 p.52）。"
    ],
    [
     "依序選出兩個空格的字：「What ____ Raj ____ to do in his free time?」",
     "does／like",
     [
      "do／like",
      "does／likes",
      "do／likes"
     ],
     [
      "先看問的是誰：Raj 是一個人。",
      "想一想，he 要搭配哪一個助動詞？",
      "助動詞已經變化了，後面的動詞用原形。"
     ],
     "正確概念：Raj 是第三人稱單數，問句用 does；does 後面的動詞用原形 like\n破誤：「do／like」：Raj 是一個人，要用 does；「does／likes」：前面已經有 does，like 不能再加 s；「do／likes」：兩個字都用錯了。\n回頭讀：Unit 3 Sentence A（課本 p.52）。"
    ],
    [
     "Bill 不喜歡露營，他喜歡看電視。有人問他：「Do you like to go camping in your free time?」他要怎麼回答？",
     "No, I don't. I like to watch TV.",
     [
      "Yes, I do. I like to watch TV.",
      "No, I don't. I like to go camping.",
      "Yes, I do. I like to go camping."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "後面那一句，要說出他真正喜歡的事。",
      "他喜歡的事，在家裡客廳就可以做。"
     ],
     "正確概念：不喜歡就先說 No, I don't.，再說出自己喜歡的事：I like to watch TV.\n破誤：「Yes, I do. I like to watch TV.」：他不喜歡露營，不能回答 Yes；「No, I don't. I like to go camping.」：說了不喜歡，後面卻又說喜歡露營；「Yes, I do. I like to go camping.」：這是喜歡露營的人才會說的。\n回頭讀：Unit 3 Sentence B（課本 p.53）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "I like to go hiking with my mom.",
     [
      "I like go hiking with my mom.",
      "I like to go to hiking with my mom.",
      "I like go to hiking with my mom."
     ],
     [
      "這四句只差在 to 的位置和數量。",
      "先看 like 和 go 中間，需要 to 嗎？",
      "再看 hiking 是地點還是活動？活動直接接在 go 後面。"
     ],
     "正確概念：like to 後面接原形動詞 go；hiking 是活動，直接說 go hiking\n破誤：「I like go hiking with my mom.」：like 和 go 中間少了 to；「I like to go to hiking with my mom.」：hiking 是活動，不是地點，前面不加 to；「I like go to hiking with my mom.」：to 放錯了位置。\n回頭讀：Unit 3 Sentence A（課本 p.52）、Unit 3 Grammar Tips（課本 p.54）。"
    ],
    [
     "依序選出兩個空格的字：「On Sundays, I ____ swimming, and my parents ____ the supermarket.」",
     "go／go to",
     [
      "go to／go",
      "go／go",
      "go to／go to"
     ],
     [
      "看空格後面的字：哪一個是活動？哪一個是地點？",
      "「去某個地點」，要多一個表示方向的小字。",
      "這個小字也出現在 ____ the park 前面。"
     ],
     "正確概念：去地點用 go to（go to the supermarket）；去做活動用 go 加上 -ing 的字（go swimming）\n破誤：「go to／go」：兩個放反了，swimming 是活動，supermarket 是地點；「go／go」：the supermarket 是地點，前面要有 to；「go to／go to」：swimming 是活動，前面不加 to。\n回頭讀：Unit 3 Grammar Tips（課本 p.54）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "She likes to go swimming.",
     [
      "I like to go swimming.",
      "She was at home last night.",
      "I was at home last night."
     ],
     [
      "先聽開頭的疑問詞，問的是「什麼」。",
      "再聽問的是誰：是你，還是 Alice？",
      "回答要說出一個活動，而且用 She 開頭。"
     ],
     "正確概念：問 What does Alice like to do …?，要用 She likes to 說出她喜歡的活動\n破誤：「I like to go swimming.」：問的是 Alice，要用 She 回答，不是說自己；「She was at home last night.」：這是回答昨晚在哪裡，不是喜歡做什麼；「I was at home last night.」：問的不是自己，也不是問昨晚在哪裡。\n回頭讀：Unit 3 Sentence A（課本 p.52）。",
     {
      "listen": "What does Alice like to do in her free time?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "Dev doesn't like to go hiking.",
     [
      "Alice doesn't like to go camping.",
      "Helen likes to go camping.",
      "Alice likes to watch TV."
     ],
     [
      "先看句子說的是誰，找到那一列。",
      "再看句子是 likes 還是 doesn't like，找到那一欄。",
      "人、喜歡或不喜歡、活動，三樣都要對。"
     ],
     "正確概念：Dev 那一列，「不喜歡」是 go hiking，所以 Dev doesn't like to go hiking. 正確\n破誤：「Alice doesn't like to go camping.」：go camping 在 Alice 的「喜歡」那一欄；「Helen likes to go camping.」：go camping 在 Helen 的「不喜歡」那一欄；「Alice likes to watch TV.」：watch TV 在 Alice 的「不喜歡」那一欄。\n回頭讀：Unit 3 Sentence B（課本 p.53）。",
     {
      "t": [
       [
        "名字",
        "喜歡",
        "不喜歡"
       ],
       [
        "Alice",
        "go camping",
        "watch TV"
       ],
       [
        "Dev",
        "watch TV",
        "go hiking"
       ],
       [
        "Helen",
        "go hiking",
        "go camping"
       ]
      ],
      "cap": "休閒活動小調查"
     }
    ]
   ]
  },
  {
   "id": "en5b-10",
   "z": 2,
   "name": "發音與閱讀",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "c 的兩種念法；從線索想出短文沒有直接說的事（Make Inferences）。",
   "q": [
    [
     "請聽英文。這個字的開頭是字母 c，在這裡念哪一個音？",
     "s 的音",
     [
      "k 的音",
      "sh 的音",
      "ch 的音"
     ],
     [
      "跟著念一次，注意開頭的音。",
      "這個字是「城市」，c 後面接的是 i。",
      "開頭的音和 sun 一樣。"
     ],
     "正確概念：念的是 city（城市）。這一課的例字裡，c 後面接 e、i、y 時，念 s 的音\n破誤：「k 的音」：c 在 cat、cup 裡才念 k 的音；「sh 的音」：sh 的音嘴脣要往前噘，像 shop；「ch 的音」：c 和 h 在一起時才常念這個音，像 chair。\n回頭讀：Unit 3 Phonics（課本 pp.58–59）。",
     {
      "listen": "city",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。",
     "cent",
     [
      "cap",
      "cot",
      "cup"
     ],
     [
      "四個字都是 c 開頭，要聽念法，不要只看拼字。",
      "看看 c 後面接的是哪一個字母。",
      "這一課的例字裡，c 後面接 e、i、y 時念法會變。"
     ],
     "正確概念：cap、cot、cup 的 c 念 k 的音；cent 的 c 後面接 e，念 s 的音\n破誤：「cap」：cap 的 c 念 k 的音，和另外兩個字一樣；「cot」：cot 的 c 念 k 的音，和另外兩個字一樣；「cup」：cup 的 c 念 k 的音，和另外兩個字一樣。\n回頭讀：Unit 3 Phonics（課本 pp.58–59）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字裡的 c，念法和 dance 的 c 一樣？可以按喇叭聽每個字。",
     "rice",
     [
      "cat",
      "cold",
      "cup"
     ],
     [
      "先念 dance，聽聽 c 念什麼音。",
      "dance 的 c 後面接的是哪一個字母？",
      "找一個 c 後面也接同一個字母的字。"
     ],
     "正確概念：dance 和 rice 的 c 後面都接 e，念 s 的音\n破誤：「cat」：cat 的 c 後面接 a，念 k 的音；「cold」：cold 的 c 後面接 o，念 k 的音；「cup」：cup 的 c 後面接 u，念 k 的音。\n回頭讀：Unit 3 Phonics（課本 pp.58–59）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "cup",
     [
      "cap",
      "cot",
      "cat"
     ],
     [
      "開頭都一樣，注意聽中間和結尾。",
      "結尾是 p 的音。",
      "中間的母音和 sun 一樣。"
     ],
     "正確概念：念的是 cup（杯子），中間是短音 u；cap（帽子）中間是短音 a\n破誤：「cap」：開頭和結尾一樣，中間是短音 a；「cot」：開頭一樣，中間是短音 o，結尾是 t；「cat」：開頭一樣，中間是短音 a，結尾是 t。\n回頭讀：Unit 3 Phonics（課本 pp.58–59）。",
     {
      "listen": "cup",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Helen 現在在做什麼？",
     "在家聽音樂",
     [
      "在家看電視",
      "在車上聽音樂",
      "在車上看電視"
     ],
     [
      "找到 Helen 的那一段。",
      "有一句是 isn't，表示「沒有在做」，不要看反了。",
      "She's 後面那個字，做的時候要用耳朵。"
     ],
     "正確概念：短文說 Helen is at home. … She's listening to pop music，她在家聽流行音樂\n破誤：「在家看電視」：短文說 She isn't watching TV，她沒有在看電視；「在車上聽音樂」：在車上的是 Bill 的爸爸媽媽；「在車上看電視」：地點和活動都不對。\n回頭讀：Unit 3 Vocabulary（課本 p.50）、Reading（課本 pp.55–57）。",
     {
      "passage": "It's Saturday morning. Bill has a big bag. There is a tent in it. His mom and dad are in the car. \"Let's go!\" says Dad.\nHelen is at home. She isn't watching TV. She's listening to pop music, and her feet are moving!\nRaj is at the door. He has a towel and goggles in his bag. But look! It's raining hard. \"Oh no! Not today!\" says Raj.\n（tent 帳篷　towel 毛巾　goggles 蛙鏡）"
     }
    ],
    [
     "從上面的短文推論，Raj 為什麼說「Not today!」？",
     "他想去游泳，但是雨下得很大",
     [
      "他想去游泳，但是忘了帶蛙鏡",
      "他想去露營，但是雨下得很大",
      "他想去露營，但是忘了帶帳篷"
     ],
     [
      "短文沒有直接說，要從線索想出來。",
      "線索一：他的袋子裡有什麼？這些東西用來做什麼？",
      "線索二：But look! 後面說了什麼天氣？"
     ],
     "正確概念：毛巾和蛙鏡是游泳用的東西，外面又下大雨，把兩個線索合起來，最可能是今天不能去游泳了\n破誤：「他想去游泳，但是忘了帶蛙鏡」：蛙鏡（goggles）就在他的袋子裡；「他想去露營，但是雨下得很大」：有帳篷的是 Bill，不是 Raj；「他想去露營，但是忘了帶帳篷」：帳篷是 Bill 的，短文沒有說 Raj 忘了帶東西。\n回頭讀：Reading Skills：Make Inferences（課本 p.11）。",
     {
      "passage": "It's Saturday morning. Bill has a big bag. There is a tent in it. His mom and dad are in the car. \"Let's go!\" says Dad.\nHelen is at home. She isn't watching TV. She's listening to pop music, and her feet are moving!\nRaj is at the door. He has a towel and goggles in his bag. But look! It's raining hard. \"Oh no! Not today!\" says Raj.\n（tent 帳篷　towel 毛巾　goggles 蛙鏡）"
     }
    ],
    [
     "這題問的是課本的故事。Unit 3 的故事最後，Amy 對 Emma 說：「Nice to see you again.」為什麼要說 again（再一次）？",
     "她們兩天前在露營地就認識了",
     [
      "她們兩天前在籃球場就認識了",
      "她們從小就在印度一起長大",
      "她們從小就是住隔壁的鄰居"
     ],
     [
      "回想故事開頭，Amy 和爸爸在哪裡？",
      "那天晚上，兩個女孩一起看星星、聽音樂。",
      "Emma 走進教室的時候，故事寫了 Two days later。"
     ],
     "正確概念：Amy 和 Emma 在露營地（campsite）認識，兩天後（Two days later）Emma 轉到 Amy 班上，所以說 again\n破誤：「她們兩天前在籃球場就認識了」：她們認識的地方不是籃球場；「她們從小就在印度一起長大」：Emma 來自印度，但 Amy 不是；「她們從小就是住隔壁的鄰居」：故事沒有說她們是鄰居。\n回頭讀：Unit 3 Story（課本 pp.48–49）。"
    ]
   ]
  },
  {
   "id": "en5b-11",
   "z": 3,
   "name": "字彙與聽力",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "七種職業：artist、basketball player、dentist、engineer、police officer、singer、writer。",
   "q": [
    [
     "請聽英文，選出你聽到的職業。",
     "engineer",
     [
      "singer",
      "dentist",
      "police officer"
     ],
     [
      "先數一數有幾個音節。",
      "一共有三個音節，最後一個音節念得最重。",
      "開頭是母音，和 egg 開頭很像。"
     ],
     "正確概念：念的是 engineer（工程師），有三個音節，重音在最後\n破誤：「singer」：中間都有 n 的音，但 singer 只有兩個音節；「dentist」：前面都有短音 e 的音，但開頭是 d；「police officer」：結尾都有 r 的音，但它是兩個字，開頭是 p。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。",
     {
      "listen": "engineer",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的職業。",
     "singer",
     [
      "dancer",
      "teacher",
      "engineer"
     ],
     [
      "先聽開頭，再數音節。",
      "開頭是 s 的音，只有兩個音節。",
      "把結尾的 er 拿掉，剩下的動詞是「唱歌」。"
     ],
     "正確概念：念的是 singer（歌手），sing 是唱歌\n破誤：「dancer」：結尾一樣，但開頭是 d 的音；「teacher」：結尾一樣，但開頭是 t 的音；「engineer」：中間聽起來像，但它有三個音節。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。",
     {
      "listen": "singer",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "牙醫",
     [
      "藝術家",
      "工程師",
      "作家"
     ],
     [
      "先聽開頭，是 d 的音。",
      "結尾是 ist，但結尾是 ist 的職業不只一個。",
      "這種人會幫你檢查嘴巴裡面。"
     ],
     "正確概念：念的是 dentist（牙醫），幫人檢查和治療牙齒\n破誤：「藝術家」：藝術家是 artist，結尾也是 ist；「工程師」：工程師是 engineer；「作家」：作家是 writer。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。",
     {
      "listen": "dentist",
      "rate": 0.8
     }
    ],
    [
     "「作家」的英文是哪一個？",
     "writer",
     [
      "dentist",
      "singer",
      "artist"
     ],
     [
      "先想「寫」的英文動詞是什麼。",
      "「寫」的英文，第一個字母不發音。",
      "這個字的開頭是 wr。"
     ],
     "正確概念：write 是寫，writer 是作家\n破誤：「dentist」：dentist 是牙醫；「singer」：singer 是歌手，結尾也是 er；「artist」：artist 是藝術家。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。"
    ],
    [
     "這個人的工作是畫油畫、捏陶土，作品常常放在美術館展覽，也有人會買回家收藏。這是哪一種職業？",
     "artist",
     [
      "writer",
      "engineer",
      "singer"
     ],
     [
      "把線索找出來：做出什麼樣的作品？",
      "畫和陶土作品，都是「藝術」。",
      "「藝術」的英文是 art，再加上職業的字尾。"
     ],
     "正確概念：創作圖畫、陶土等藝術作品的人是 artist（藝術家）\n破誤：「writer」：作家的工作是寫故事或文章；「engineer」：工程師的工作是設計和建造機器、橋梁或程式等；「singer」：歌手的工作是唱歌。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Raj 想當警察，Penny 想當牙醫。",
     [
      "Raj 想當警察，Penny 想當藝術家。",
      "Raj 想當籃球員，Penny 想當牙醫。",
      "Raj 想當籃球員，Penny 想當藝術家。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "Raj 的職業念了兩個字，第一個字開頭是 p 的音。",
      "Penny 的職業開頭是 d 的音。"
     ],
     "正確概念：police officer 是警察，dentist 是牙醫\n破誤：「Raj 想當警察，Penny 想當藝術家。」：把 dentist 聽成結尾也是 ist 的 artist；「Raj 想當籃球員，Penny 想當牙醫。」：後半句聽對了，但沒聽清楚 Raj 想當什麼；「Raj 想當籃球員，Penny 想當藝術家。」：兩個職業都沒聽清楚。\n回頭讀：Unit 4 Sentence B（課本 p.67）。",
     {
      "listen": "Raj wants to be a police officer, but Penny wants to be a dentist.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Dev 將來想當什麼？",
     "工程師",
     [
      "籃球員",
      "歌手",
      "牙醫"
     ],
     [
      "喜歡做的事，不一定就是想做的工作。",
      "Dev 先說 No，後面才說出他想當什麼。",
      "這個職業前面用 an，不是 a。"
     ],
     "正確概念：Dev 說 No, I don't. I want to be an engineer.，他想當工程師\n破誤：「籃球員」：Dev 喜歡打籃球，但是他不想當籃球員；「歌手」：這是 Helen 想當的職業；「牙醫」：牙醫是 dentist，對話沒有說到。\n回頭讀：Unit 4 Sentence B（課本 p.67）。",
     {
      "listen": "Helen: You like to play basketball, Dev. Do you want to be a basketball player? Dev: No, I don't. I want to be an engineer. Helen: Cool! I want to be a singer.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-12",
   "z": 3,
   "name": "句型與文法",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "What do you want to be? I want to be a writer. 還有 a 和 an、職業常見的字尾。",
   "q": [
    [
     "選出正確的字填入空格：「Olivia ____ a singer.」",
     "wants to be",
     [
      "want to be",
      "wants being",
      "want being"
     ],
     [
      "先看主詞：Olivia 可以換成 I 還是 she？",
      "第一個動詞要跟著主詞變。",
      "再看後面：「想要做某事」是 want to 加上原形動詞。"
     ],
     "正確概念：Olivia 是第三人稱單數，用 wants；「想當」是 want to be，中間要有 to\n破誤：「want to be」：Olivia 是一個人，want 要加 s；「wants being」：wants 後面要接 to，再接原形動詞 be；「want being」：want 少了 s，後面也要用 to be。\n回頭讀：Unit 4 Sentence B（課本 p.67）。"
    ],
    [
     "依序選出兩個空格的字：「What ____ your friends ____ to be?」",
     "do／want",
     [
      "does／want",
      "do／wants",
      "does／wants"
     ],
     [
      "先看問的是誰：your friends 是一個人還是很多人？",
      "可以換成 they，they 搭配哪一個助動詞？",
      "助動詞後面的動詞用原形。"
     ],
     "正確概念：your friends 是複數，用 do；助動詞後面的動詞用原形 want\n破誤：「does／want」：your friends 是很多人，不能用 does；「do／wants」：助動詞後面的動詞用原形，不加 s；「does／wants」：兩個字都用錯了。\n回頭讀：Unit 4 Sentence A（課本 p.66）。"
    ],
    [
     "John 想當作家，不想當歌手。有人問：「Does John want to be a singer?」哪一個回答正確？",
     "No, he doesn't. He wants to be a writer.",
     [
      "Yes, he does. He wants to be a writer.",
      "No, he doesn't. He wants to be a singer.",
      "Yes, he does. He wants to be a singer."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "後面那一句，要說出他真正想當的職業。",
      "他想做的工作要寫故事。"
     ],
     "正確概念：John 不想當歌手，先說 No, he doesn't.，再說 He wants to be a writer.\n破誤：「Yes, he does. He wants to be a writer.」：他不想當歌手，不能回答 Yes；「No, he doesn't. He wants to be a singer.」：說了不想，後面卻又說想當歌手；「Yes, he does. He wants to be a singer.」：John 不想當歌手。\n回頭讀：Unit 4 Sentence B（課本 p.67）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "They want to be singers, and I want to be an engineer.",
     [
      "They want to be singer, and I want to be an engineer.",
      "They want to be singers, and I want to be a engineer.",
      "They want to be singer, and I want to be a engineer."
     ],
     [
      "把句子分成兩半，一半一半檢查。",
      "前半句：They 是很多人，職業要不要加 s？",
      "後半句：engineer 開頭念的是母音，前面用 a 還是 an？"
     ],
     "正確概念：They 是複數，職業用複數 singers；engineer 開頭是母音的音，前面用 an\n破誤：「They want to be singer, and I want to be an engineer.」：They 是很多人，前面又沒有 a，要用 singers；「They want to be singers, and I want to be a engineer.」：engineer 開頭是母音的音，前面要用 an；「They want to be singer, and I want to be a engineer.」：職業的單複數和 a、an 都用錯了。\n回頭讀：Unit 4 Sentence A（課本 p.66）、Unit 4 Vocabulary（課本 pp.64–65）。"
    ],
    [
     "teach（教）加上 -er 變成 teacher（老師），sing（唱歌）加上 -er 變成 singer（歌手）。依照這個規則，paint（畫畫）變成 painter，最可能是什麼意思？",
     "畫畫的人",
     [
      "上課的教室",
      "下課的時間",
      "畫好的圖畫"
     ],
     [
      "先看 teacher 和 singer，指的是人、地點還是東西？",
      "動詞加上 -er，常常表示「做這件事的……」。",
      "把 teacher 的「教書的＿」換成畫畫。"
     ],
     "正確概念：-er、-or、-ist 這些字尾通常表示做某種工作的人，所以 painter 是畫畫的人（畫家）。但不是每個 er 結尾的字都是，例如 water\n破誤：「上課的教室」：-er 接在這些動詞後面，通常不是指地點；「下課的時間」：-er 接在這些動詞後面，通常不是指時間；「畫好的圖畫」：畫好的圖畫是做出來的東西，不是做這件事的人。\n回頭讀：Unit 4 Grammar Tips（課本 p.68）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "She wants to be a dentist.",
     [
      "I want to be a dentist.",
      "She likes to go hiking on Sundays.",
      "I like to go hiking on Sundays."
     ],
     [
      "先聽問的是誰：你，還是 Alice？",
      "再聽最後兩個字，問的是喜歡做的事，還是想當的職業？",
      "回答用 She 開頭，而且要說出職業。"
     ],
     "正確概念：問 What does Alice want to be?，要用 She wants to be 說出職業\n破誤：「I want to be a dentist.」：問的是 Alice，要用 She 回答，不是說自己；「She likes to go hiking on Sundays.」：這是回答喜歡做什麼，不是想當什麼；「I like to go hiking on Sundays.」：人稱不對，回答的也不是職業。\n回頭讀：Unit 4 Sentence B（課本 p.67）。",
     {
      "listen": "What does Alice want to be?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "Raj wants to be a police officer.",
     [
      "Raj wants to be a basketball player.",
      "Alice wants to be a writer.",
      "Helen wants to be an artist."
     ],
     [
      "句子說 wants to be，要看表格的哪一欄？",
      "不要看成「喜歡做的事」那一欄。",
      "一句一句對：先找人，再看最右邊那一欄。"
     ],
     "正確概念：wants to be 說的是想當的職業。Raj 那一列是 police officer，所以 Raj wants to be a police officer. 正確\n破誤：「Raj wants to be a basketball player.」：打籃球是他喜歡做的事，不是想當的職業；「Alice wants to be a writer.」：寫故事是她喜歡做的事，她想當 artist；「Helen wants to be an artist.」：畫圖是她喜歡做的事，她想當 writer。\n回頭讀：Unit 4 Sentence B（課本 p.67）。",
     {
      "t": [
       [
        "名字",
        "喜歡做的事",
        "想當的職業"
       ],
       [
        "Alice",
        "write stories",
        "artist"
       ],
       [
        "Raj",
        "play basketball",
        "police officer"
       ],
       [
        "Helen",
        "draw pictures",
        "writer"
       ]
      ],
      "cap": "夢想職業小調查"
     }
    ]
   ]
  },
  {
   "id": "en5b-13",
   "z": 3,
   "name": "發音與閱讀",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "g 的兩種念法；讀短文，找出細節（Find Details）。",
   "q": [
    [
     "請聽英文。這個字是字母 g 開頭，念起來和哪一個字的開頭一樣？",
     "juice",
     [
      "goat",
      "kite",
      "zoo"
     ],
     [
      "跟著念一次，注意開頭的音。",
      "這個字是「巨人」，g 後面接的是 i。",
      "把四個字都念一次，再和 giant 比一比開頭。"
     ],
     "正確概念：念的是 giant（巨人）。這一課的例字裡，g 後面接 e、i、y 時，念起來和 juice 的開頭一樣\n破誤：「goat」：goat 的 g 後面接 o，念法和 giant 的 g 不同；「kite」：kite 的開頭是 k，念法和 giant 不同；「zoo」：zoo 的開頭是 z，念法和 giant 不同。\n回頭讀：Unit 4 Phonics（課本 pp.72–73）。",
     {
      "listen": "giant",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字開頭的音和其他三個不同？可以按喇叭聽每個字。",
     "gym",
     [
      "gate",
      "goat",
      "gum"
     ],
     [
      "四個字都是 g 開頭，要聽念法，不要只看拼字。",
      "看看 g 後面接的是哪一個字母。",
      "這一課的例字裡，g 後面接 e、i、y 時念法會變。"
     ],
     "正確概念：gate、goat、gum 開頭都念 g 的音；gym 的 g 後面接 y，念 j 的音\n破誤：「gate」：gate 的 g 念 g 的音，和另外兩個字一樣；「goat」：goat 的 g 念 g 的音，和另外兩個字一樣；「gum」：gum 的 g 念 g 的音，和另外兩個字一樣。\n回頭讀：Unit 4 Phonics（課本 pp.72–73）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字裡的 g，念法和 bridge 的 g 一樣？可以按喇叭聽每個字。",
     "page",
     [
      "pig",
      "gate",
      "gum"
     ],
     [
      "先念 bridge，聽聽最後的音。",
      "bridge 的 g 後面接的是哪一個字母？",
      "找一個 g 後面也接同一個字母的字。"
     ],
     "正確概念：bridge 和 page 的 g 後面都接 e，念 j 的音\n破誤：「pig」：pig 的 g 在字尾，後面沒有 e，念 g 的音；「gate」：gate 的 g 後面接 a，念 g 的音；「gum」：gum 的 g 後面接 u，念 g 的音。\n回頭讀：Unit 4 Phonics（課本 pp.72–73）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "gum",
     [
      "gym",
      "goat",
      "gate"
     ],
     [
      "先聽結尾，嘴脣是閉起來的。",
      "再聽開頭，g 念的是和 goat 一樣的音。",
      "中間的母音和 sun 一樣。"
     ],
     "正確概念：念的是 gum（口香糖），開頭是 g 的音，中間是短音 u；gym（體育館）開頭是 j 的音\n破誤：「gym」：結尾一樣，但 gym 的 g 念 j 的音，中間是短音 i；「goat」：開頭一樣，但中間是長音 o，結尾是 t；「gate」：開頭一樣，但中間是長音 a，結尾是 t。\n回頭讀：Unit 4 Phonics（課本 pp.72–73）。",
     {
      "listen": "gum",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Ms. Lee 星期日在書店做什麼？",
     "念自己寫的故事給孩子聽",
     [
      "教孩子怎麼寫自己的故事",
      "帶警犬去找走失的孩子",
      "幫忙客人找想買的新書"
     ],
     [
      "先找到 On Sundays 這兩個字。",
      "再往後讀一句：She reads …。",
      "read 是念，她念的是誰的故事？念給誰聽？"
     ],
     "正確概念：短文說 She reads her stories to the children there.，她念自己寫的故事給孩子聽\n破誤：「教孩子怎麼寫自己的故事」：短文說的是 reads her stories，不是教寫作；「帶警犬去找走失的孩子」：幫助走失孩子的是故事裡的警犬 Coco；「幫忙客人找想買的新書」：短文沒有說她幫客人找書。\n回頭讀：Unit 4 Reading（課本 pp.69–71）。",
     {
      "passage": "Ms. Lee is a police officer. She works from Monday to Friday. In her free time, she likes to write stories. Her stories are about Coco, a police dog. Coco helps lost children. On Sundays, Ms. Lee is at the bookstore. She reads her stories to the children there. \"I like to help people, and I like to write, too,\" she says. \"I'm a police officer and a writer!\"\n（lost 走失的）"
     }
    ],
    [
     "依上面的短文，Ms. Lee 寫的故事，主角是誰？",
     "一隻幫助走失孩子的警犬",
     [
      "一位幫助走失小狗的警察",
      "一隻在書店裡走失的小狗",
      "一位喜歡寫故事的警察"
     ],
     [
      "找到 Her stories are about …。",
      "about 後面說的就是故事的主角。",
      "Coco 是什麼動物？牠會幫助誰？"
     ],
     "正確概念：短文說 Her stories are about Coco, a police dog. Coco helps lost children.，主角是幫助走失孩子的警犬 Coco\n破誤：「一位幫助走失小狗的警察」：主角是狗，幫助的是孩子，剛好說反了；「一隻在書店裡走失的小狗」：走失的是孩子，書店是她念故事的地方；「一位喜歡寫故事的警察」：這是 Ms. Lee 自己，不是她故事裡的主角。\n回頭讀：Reading Skills：Find Details（課本 p.11）。",
     {
      "passage": "Ms. Lee is a police officer. She works from Monday to Friday. In her free time, she likes to write stories. Her stories are about Coco, a police dog. Coco helps lost children. On Sundays, Ms. Lee is at the bookstore. She reads her stories to the children there. \"I like to help people, and I like to write, too,\" she says. \"I'm a police officer and a writer!\"\n（lost 走失的）"
     }
    ],
    [
     "這題問的是課本的故事。Unit 4 的故事最後，Kevin 說他想當什麼樣的人？",
     "像林老師一樣的好老師",
     [
      "像 Amy 一樣的籃球員",
      "像 Emma 一樣的作家",
      "像 Jello 一樣的警察"
     ],
     [
      "故事最後，誰走進了教室？",
      "那時 Kevin 的數學還沒寫完。",
      "Kevin 說：I want to be … just like you, Mr. Lin."
     ],
     "正確概念：Kevin 看到林老師走進來，說 I want to be a nice teacher just like you, Mr. Lin.\n破誤：「像 Amy 一樣的籃球員」：想當籃球員的是 Amy，Kevin 最後說的不是這個；「像 Emma 一樣的作家」：想當作家的是 Emma，Kevin 最後說的不是這個；「像 Jello 一樣的警察」：想當警察的是 Jello，Kevin 最後說的不是這個。\n回頭讀：Unit 4 Story（課本 p.63）。"
    ]
   ]
  },
  {
   "id": "en5b-14",
   "z": 3,
   "name": "綜合複習",
   "lesson": "Review 2",
   "draft": true,
   "intro": "Unit 3～4 一起複習：休閒活動、職業、like to 和 want to be，還有 c 和 g 的兩種念法。",
   "q": [
    [
     "穿上好走的鞋子，背著水壺，沿著山路慢慢往上走，一邊看風景。下午就下山回家，不在山上過夜。這是哪一種活動？",
     "go hiking",
     [
      "go camping",
      "go shopping",
      "go swimming"
     ],
     [
      "把線索找出來：在哪裡？做什麼？",
      "在山上走路，而且當天就回家。",
      "第二個字的開頭是 h。"
     ],
     "正確概念：沿著山路走、欣賞風景是 go hiking（去健行）\n破誤：「go camping」：露營常常要搭帳篷過夜，這裡說不過夜；「go shopping」：購物是去商店買東西；「go swimming」：游泳是在水裡的活動。\n回頭讀：Unit 3 Vocabulary（課本 pp.50–51）。"
    ],
    [
     "這個人的工作是設計橋梁，還要計算橋能承受多重，確定車子走在上面很安全。這是哪一種職業？",
     "engineer",
     [
      "artist",
      "police officer",
      "writer"
     ],
     [
      "把線索找出來：設計什麼？要計算什麼？",
      "這個工作要用到很多數學和科學。",
      "這個字有三個音節，前面用 an。"
     ],
     "正確概念：設計和建造橋梁、機器等的人是 engineer（工程師）\n破誤：「artist」：藝術家創作圖畫、雕塑等作品，不計算橋能承受多重；「police officer」：警察的工作是保護大家的安全、指揮交通等；「writer」：作家的工作是寫故事或文章。\n回頭讀：Unit 4 Vocabulary（課本 pp.64–65）。"
    ],
    [
     "依序選出兩個空格的字：「Penny ____ sing songs in her free time. She ____ a singer.」",
     "likes to／wants to be",
     [
      "wants to be／likes to",
      "likes to／likes to",
      "wants to be／wants to be"
     ],
     [
      "看空格後面的字：哪一個是動作？哪一個是職業？",
      "喜歡「做」某件事，和想「當」某種人，說法不同。",
      "「當」某種人，要用到 be。"
     ],
     "正確概念：sing 是動作，用 likes to sing（喜歡唱歌）；a singer 是職業，用 wants to be a singer（想當歌手）\n破誤：「wants to be／likes to」：兩個剛好放反了；「likes to／likes to」：a singer 是職業，前面要有 be；「wants to be／wants to be」：sing 是動詞，前面不能放 be。\n回頭讀：Unit 3 Sentence A（課本 p.52）、Unit 4 Sentence B（課本 p.67）。"
    ],
    [
     "從上面的短文推論，Ms. Wang 最可能是做什麼工作的人？",
     "牙醫",
     [
      "歌手",
      "老師",
      "警察"
     ],
     [
      "短文沒有直接說，要從線索想出來。",
      "她拿著小鏡子，男孩坐在大椅子上張開嘴巴，她在看什麼？",
      "最後一句提醒男孩刷哪裡？"
     ],
     "正確概念：小鏡子、大椅子、張開嘴巴、提醒刷牙，把這些線索合起來，最可能是牙醫（dentist）\n破誤：「歌手」：男孩張開嘴巴不是在唱歌，是在讓她檢查；「老師」：老師也會提醒刷牙，但大椅子、小鏡子和張開嘴巴更像在看牙齒；「警察」：短文沒有和警察工作有關的線索。\n回頭讀：Reading Skills：Make Inferences（課本 p.11）、Review 2（課本 pp.75–78）。",
     {
      "passage": "Ms. Wang is at work now. She has a small mirror in her hand. A boy is in the big chair, and his mouth is open. \"Do you like candy?\" she asks. \"Yes, I do,\" says the boy. \"I like to eat candy at night.\" Ms. Wang smiles. \"I see. Please brush your teeth after that!\"\n（mirror 鏡子　brush 刷）"
     }
    ],
    [
     "哪一組的兩個字，開頭的音相同？可以按喇叭聽每一組。",
     "city, sun",
     [
      "cup, cent",
      "gum, gym",
      "goat, giant"
     ],
     [
      "開頭字母一樣，念法不一定一樣。",
      "看看 c 和 g 後面接的是哪一個字母。",
      "有一組的開頭字母不同，念出來卻一樣。"
     ],
     "正確概念：city 的 c 後面接 i，念 s 的音，和 sun 開頭一樣\n破誤：「cup, cent」：cup 開頭念 k 的音，cent 開頭念 s 的音；「gum, gym」：gum 開頭念 g 的音，gym 開頭念 j 的音；「goat, giant」：goat 開頭念 g 的音，giant 開頭念 j 的音。\n回頭讀：Unit 3 Phonics（課本 pp.58–59）、Unit 4 Phonics（課本 pp.72–73）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Olivia 喜歡看電視，她想當作家。",
     [
      "Olivia 喜歡看電視，她想當歌手。",
      "Olivia 喜歡聽音樂，她想當作家。",
      "Olivia 喜歡聽音樂，她想當歌手。"
     ],
     [
      "句子分成兩半，and 前面說活動，後面說職業。",
      "前面的活動要用眼睛看。",
      "後面的職業，開頭是 r 的音。"
     ],
     "正確概念：likes to watch TV 是喜歡看電視；wants to be a writer 是想當作家\n破誤：「Olivia 喜歡看電視，她想當歌手。」：前半句聽對了，但沒聽清楚職業；「Olivia 喜歡聽音樂，她想當作家。」：後半句聽對了，但沒聽清楚活動；「Olivia 喜歡聽音樂，她想當歌手。」：活動和職業都沒聽清楚。\n回頭讀：Review 2（課本 pp.75–78）。",
     {
      "listen": "Olivia likes to watch TV in her free time, and she wants to be a writer.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Alice 為什麼想當警察？",
     "她喜歡幫助別人",
     [
      "她喜歡去游泳",
      "她的爸爸是警察",
      "John 也想當警察"
     ],
     [
      "先聽到 police officer 在哪一句。",
      "原因就在那一句的前面。",
      "I like to help … 是什麼意思？"
     ],
     "正確概念：Alice 說 I like to help people. I want to be a police officer.，因為喜歡幫助別人，所以想當警察\n破誤：「她喜歡去游泳」：這是她有空時做的事，不是想當警察的原因；「她的爸爸是警察」：對話沒有提到她的爸爸；「John 也想當警察」：John 只有發問，沒有說自己想當什麼。\n回頭讀：Unit 4 Story（課本 p.62）、Sentence A（課本 p.66）。",
     {
      "listen": "John: What do you like to do in your free time, Alice? Alice: I like to go swimming. John: Do you want to be a swimmer? Alice: No, I don't. I like to help people. I want to be a police officer.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en5b-15",
   "z": 4,
   "name": "父親節",
   "lesson": "Culture & Festivals",
   "draft": true,
   "intro": "和爸爸一起做的事，還有皇帝企鵝、海馬、鴯鶓三種動物爸爸。",
   "q": [
    [
     "請聽英文，說話的孩子喜歡和爸爸一起做什麼？",
     "煮東西",
     [
      "打籃球",
      "逛超市",
      "玩電動"
     ],
     [
      "先聽 I like to 後面的動詞。",
      "這個動詞後來又出現一次，加上了 ing。",
      "做這件事的地方是廚房。"
     ],
     "正確概念：cook 是煮東西；be good at cooking 是很會煮東西\n破誤：「打籃球」：打籃球是 play basketball；「逛超市」：去購物是 go shopping；「玩電動」：玩電動遊戲是 play video games。\n回頭讀：Culture & Festivals：My Dad（課本 p.80）。",
     {
      "listen": "I like to cook with my dad. My father is good at cooking.",
      "rate": 0.9
     }
    ],
    [
     "課本〈My Dad〉裡，有一位爸爸的工作是教別人運動。他教的是什麼？",
     "yoga",
     [
      "basketball",
      "biking",
      "swimming"
     ],
     [
      "課本說 He is a … teacher.，空格是什麼？",
      "做這種運動時，常常會鋪一張墊子。",
      "這種運動要慢慢伸展身體，配合呼吸。"
     ],
     "正確概念：課本說 He is a yoga teacher.，這位爸爸是瑜珈老師\n破誤：「basketball」：籃球是另一個孩子和爸爸最喜歡的運動，不是爸爸的工作；「biking」：騎腳踏車是另一對父子週末的活動；「swimming」：課本這一篇沒有說到游泳。\n回頭讀：Culture & Festivals：My Dad（課本 p.81）。"
    ],
    [
     "依照課本的介紹，皇帝企鵝（emperor penguin）爸爸怎麼照顧蛋？",
     "把蛋放在腳上保暖兩個月",
     [
      "把蛋放在育兒袋裡帶著走",
      "坐在好幾顆蛋上面八個星期",
      "把蛋埋在雪裡，每天回來看"
     ],
     [
      "皇帝企鵝住在很冷的地方，蛋不能直接碰到冰。",
      "課本說 safe and warm on his feet。",
      "feet 是身體的哪個部位？"
     ],
     "正確概念：皇帝企鵝爸爸把蛋放在腳上保護和保暖兩個月，這段時間不離開蛋\n破誤：「把蛋放在育兒袋裡帶著走」：這是海馬爸爸的做法；「坐在好幾顆蛋上面八個星期」：這是鴯鶓爸爸的做法；「把蛋埋在雪裡，每天回來看」：雪地很冷，課本說牠這段時間不離開蛋。\n回頭讀：Culture & Festivals：Three Cheers for Great Dads!（課本 p.84）。"
    ],
    [
     "依照課本的介紹，鴯鶓（emu）爸爸坐在蛋上的八個星期，還有什麼特別的地方？",
     "不吃東西，也不喝水",
     [
      "每天出去找食物吃",
      "把蛋移到自己腳上",
      "把蛋放進育兒袋中"
     ],
     [
      "課本用了 doesn't，說牠「不」做某些事。",
      "eat 和 drink 各是什麼意思？",
      "一直坐著孵蛋，就沒有時間做這兩件事。"
     ],
     "正確概念：鴯鶓爸爸坐在蛋上八個星期，During this time, he doesn't eat or drink anything.\n破誤：「每天出去找食物吃」：課本說 he doesn't eat or drink anything；「把蛋移到自己腳上」：把蛋放在腳上的是皇帝企鵝爸爸；「把蛋放進育兒袋中」：用育兒袋帶著蛋的是海馬爸爸。\n回頭讀：Culture & Festivals：Three Cheers for Great Dads!（課本 p.85）。"
    ],
    [
     "依上面的短文，這種魚爸爸把蛋放在哪裡？",
     "嘴巴裡",
     [
      "育兒袋裡",
      "石頭底下",
      "水草上面"
     ],
     [
      "找到 The dad keeps the eggs in …。",
      "in his 後面那個字，是身體的一個部位。",
      "因為放在這裡，牠好幾天都不能吃東西。"
     ],
     "正確概念：短文說 The dad keeps the eggs in his mouth.，mouth 是嘴巴\n破誤：「育兒袋裡」：短文沒有說到育兒袋；「石頭底下」：短文沒有說到石頭；「水草上面」：短文沒有說到水草。\n回頭讀：Culture & Festivals：Three Cheers for Great Dads!（課本 pp.84–85）。",
     {
      "passage": "John and Penny are reading about animal dads.\n\"Look at this fish!\" says John. \"The dad keeps the eggs in his mouth. He can't eat for many days.\"\n\"Wow!\" says Penny. \"Now look at the red fox. The dad brings food home for the mom and the babies. He likes to play with the babies, too.\"\n\"They are great dads!\" says John.\n（red fox 赤狐）"
     }
    ],
    [
     "依上面的短文，這兩種動物爸爸有什麼不同？",
     "魚爸爸不能吃東西，狐狸爸爸帶食物回家",
     [
      "魚爸爸帶食物回家，狐狸爸爸不能吃東西",
      "魚爸爸陪寶寶玩，狐狸爸爸在家保護蛋",
      "魚爸爸離開寶寶，狐狸爸爸陪在旁邊"
     ],
     [
      "把短文分成兩段：一段說魚，一段說狐狸。",
      "找出兩段裡都說到「吃」的句子：can't eat 和 brings food。",
      "哪一種爸爸不能吃？哪一種爸爸帶食物？"
     ],
     "正確概念：魚爸爸 can't eat for many days（好幾天不能吃東西），狐狸爸爸 brings food home（帶食物回家）\n破誤：「魚爸爸帶食物回家，狐狸爸爸不能吃東西」：兩種動物剛好說反了；「魚爸爸陪寶寶玩，狐狸爸爸在家保護蛋」：陪寶寶玩的是狐狸爸爸，狐狸也不會生蛋；「魚爸爸離開寶寶，狐狸爸爸陪在旁邊」：短文說魚爸爸把蛋放在嘴巴裡，沒有離開。\n回頭讀：Culture & Festivals：Three Cheers for Great Dads!（課本 pp.84–85）。",
     {
      "passage": "John and Penny are reading about animal dads.\n\"Look at this fish!\" says John. \"The dad keeps the eggs in his mouth. He can't eat for many days.\"\n\"Wow!\" says Penny. \"Now look at the red fox. The dad brings food home for the mom and the babies. He likes to play with the babies, too.\"\n\"They are great dads!\" says John.\n（red fox 赤狐）"
     }
    ],
    [
     "請聽英文，這段話介紹的是哪一種動物爸爸？",
     "海馬",
     [
      "皇帝企鵝",
      "鴯鶓",
      "袋鼠"
     ],
     [
      "先聽牠住在哪裡。",
      "再聽牠長得像什麼：很小，頭像一種動物。",
      "牠住在 sea，頭像 horse，把兩個意思合起來想。"
     ],
     "正確概念：seahorse（海馬）住在海裡，頭像馬，爸爸把蛋放在育兒袋（pouch）裡\n破誤：「皇帝企鵝」：皇帝企鵝把蛋放在腳上，長得也不像馬；「鴯鶓」：鴯鶓是住在陸地上的大鳥；「袋鼠」：袋鼠也有育兒袋，但住在陸地上，而且是媽媽才有。\n回頭讀：Culture & Festivals：Three Cheers for Great Dads!（課本 p.85）。",
     {
      "listen": "This dad lives in the sea. He is small, and his head looks like a horse. He carries the eggs in his pouch.",
      "rate": 0.9
     }
    ]
   ]
  }
 ]
};
