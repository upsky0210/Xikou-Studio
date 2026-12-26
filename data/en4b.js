// 國小全科練習平台 — en4b（四下英語・康軒 Wonder World 6）
// 題目：依康軒四下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-25）。
// 規劃：docs/四下英語題庫規劃書-2026-12-24.md。共 15 關；Get Ready、More to Learn、讀者劇場、交通工具延伸（課本標選讀）不出題。
// zones：主題地名 2026-12-24 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en4b/en4b-questions-*.json 組裝，不要手改。
const EN4B = {
 "id": "en4b",
 "subj": "英語",
 "pub": "康軒",
 "sem": "四下",
 "grade": 4,
 "note": "題目依康軒四下英語（Wonder World 6）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。",
 "zones": [
  {
   "name": "驚喜街角",
   "unit": "Unit 1 A Surprise for Jello",
   "terrain": "street"
  },
  {
   "name": "冒險湖島",
   "unit": "Unit 2 City Adventure",
   "terrain": "isle"
  },
  {
   "name": "服裝展示館",
   "unit": "Unit 3 Clothes Shopping for a Wedding",
   "terrain": "gallery"
  },
  {
   "name": "失物招領廣場",
   "unit": "Unit 4 School Trip",
   "terrain": "fest"
  },
  {
   "name": "地球日綠谷",
   "unit": "Culture & Festivals",
   "terrain": "eco"
  }
 ],
 "levels": [
  {
   "id": "en4b-01",
   "z": 0,
   "name": "字彙與聽力",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "八個地點：bakery、bookstore、bank、hospital、park、post office、restaurant、supermarket。",
   "q": [
    [
     "請聽英文，選出你聽到的地點。",
     "bakery",
     [
      "bank",
      "bookstore",
      "park"
     ],
     [
      "先聽開頭，再聽這個字的結尾。",
      "開頭是 b 的音，結尾的音和 happy 的結尾一樣。",
      "想想賣麵包和蛋糕的店，念念看是不是一樣。"
     ],
     "正確概念：念的是 bakery（麵包店），結尾的音和 happy 一樣；bank 的結尾是 k 的音\n破誤：「bank」：開頭都是 ba，沒有聽完後面的音；「bookstore」：只聽到開頭是 b 的音就選了；「park」：把開頭的 b 聽成 p。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。",
     {
      "listen": "bakery",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的地點。",
     "hospital",
     [
      "restaurant",
      "supermarket",
      "bookstore"
     ],
     [
      "先聽開頭的音。",
      "開頭像輕輕呼一口氣，和 happy 一樣。",
      "這是生病的時候會去的地方。"
     ],
     "正確概念：念的是 hospital（醫院），開頭是 h 的音\n破誤：「restaurant」：音節數差不多，沒有聽清楚開頭；「supermarket」：聽到中間有 p 的音就選了；「bookstore」：聽到 s 的音就選了，沒有聽清楚開頭。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。",
     {
      "listen": "hospital",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "郵局",
     [
      "警察局",
      "公園",
      "銀行"
     ],
     [
      "先聽念了幾個字。",
      "念了兩個字，第一個字是 post。",
      "可以在這裡寄信、寄包裹。"
     ],
     "正確概念：念的是 post office（郵局）。警察是 police officer，開頭的字不一樣\n破誤：「警察局」：聽到 office 就想到 police officer（警察）；「公園」：聽到開頭是 p 的音，以為是 park；「銀行」：郵局和銀行都有櫃檯，把英文記混了。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。",
     {
      "listen": "post office",
      "rate": 0.8
     }
    ],
    [
     "「超級市場」的英文是哪一個？",
     "supermarket",
     [
      "bookstore",
      "restaurant",
      "bakery"
     ],
     [
      "這個字很長，由兩個部分合起來。",
      "後半部的意思是「市場」。",
      "前半部和 superman（超人）的開頭一樣。"
     ],
     "正確概念：超級市場是 supermarket：super 加上 market（市場）\n破誤：「bookstore」：store 是商店，但 bookstore 是書店；「restaurant」：restaurant 是餐廳，是坐下來吃飯的地方；「bakery」：bakery 是麵包店，只賣麵包和蛋糕。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。"
    ],
    [
     "Bob 的撲滿滿了。他想開一個自己的戶頭，把錢存進去。他可以去下面哪一個地方？",
     "bank",
     [
      "bakery",
      "bookstore",
      "supermarket"
     ],
     [
      "存錢要去哪一種地方？",
      "這個字很短，只有一個音節。",
      "開頭是 b 的音，結尾是 k 的音。"
     ],
     "正確概念：存錢、開戶頭可以去 bank（銀行）\n破誤：「bakery」：bakery 是麵包店，不能存錢；「bookstore」：bookstore 是書店，去那裡是花錢買書；「supermarket」：supermarket 是超級市場，去那裡是花錢買東西。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "媽媽要去公園，我要去書店。",
     [
      "媽媽要去銀行，我要去麵包店。",
      "媽媽要去銀行，我要去書店。",
      "媽媽要去公園，我要去麵包店。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "and 前面說媽媽，and 後面說我。",
      "媽媽要去有很多樹的地方，我要去有很多書的地方。"
     ],
     "正確概念：My mom is going to the park（媽媽要去公園），I'm going to the bookstore（我要去書店）\n破誤：「媽媽要去銀行，我要去麵包店。」：兩個地方都聽錯了；「媽媽要去銀行，我要去書店。」：把 park 聽成 bank；「媽媽要去公園，我要去麵包店。」：把 bookstore 聽成 bakery。\n回頭讀：Unit 1 Sentence A（課本 p.22）。",
     {
      "listen": "My mom is going to the park, and I'm going to the bookstore.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Eric 正要去哪裡？",
     "郵局",
     [
      "超級市場",
      "餐廳",
      "公園"
     ],
     [
      "先分清楚哪一句是 Eric 說的。",
      "Eric 先說 No，後面才說他要去的地方。",
      "他要去的地方可以寄信。"
     ],
     "正確概念：Eric 說 No, I'm not. I'm going to the post office.，他要去郵局\n破誤：「超級市場」：這是 Wendy 先猜的地方，Eric 回答 No；「餐廳」：這是 Wendy 自己要去的地方；「公園」：聽到開頭是 p 的音，以為是 park。\n回頭讀：Unit 1 Sentence B（課本 p.23）。",
     {
      "listen": "Wendy: Hi, Eric! Are you going to the supermarket? Eric: No, I'm not. I'm going to the post office. Where are you going, Wendy? Wendy: I'm going to the restaurant.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en4b-02",
   "z": 0,
   "name": "句型與文法",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "Where are you going? I'm going to the park. 分清楚「在哪裡、在做什麼、要去哪裡」。",
   "q": [
    [
     "選出正確的字填入空格：「Ren and Judy ____ to the bank.」",
     "are going",
     [
      "is going",
      "are go",
      "is go"
     ],
     [
      "先數一數主詞有幾個人。",
      "Ren and Judy 可以換成 they。",
      "說「正要去」，go 的後面要加上什麼？"
     ],
     "正確概念：Ren and Judy 是兩個人，用 are；說正要去某個地方，用 are going to\n破誤：「is going」：Ren and Judy 是兩個人，不能用 is；「are go」：are 後面的 go 要加 ing；「is go」：be 動詞和 go 的形式都不對。\n回頭讀：Unit 1 Sentence A（課本 p.22）。"
    ],
    [
     "看回答，選出正確的字填入空格：「A: ____ they going? B: They're going to the bookstore.」",
     "Where are",
     [
      "What are",
      "Where is",
      "What is"
     ],
     [
      "看回答，說的是東西、人，還是地點？",
      "問地點要用哪一個疑問詞？",
      "they 要配 am、is 還是 are？"
     ],
     "正確概念：回答是地點 the bookstore，用 Where 來問；they 要用 are\n破誤：「What are」：回答是地點，問地點不用 What；「Where is」：疑問詞對了，但是 they 要用 are；「What is」：疑問詞和 be 動詞都不對。\n回頭讀：Unit 1 Sentence A（課本 p.22）。"
    ],
    [
     "Sally 正要去公園。有人問她：「Are you going to the hospital?」她要怎麼回答？",
     "No, I'm not. I'm going to the park.",
     [
      "Yes, I am. I'm going to the park.",
      "No, I'm not. I'm going to the hospital.",
      "Yes, I am. I'm going to the hospital."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "問的地方和她要去的地方一樣嗎？",
      "後面那一句要說出她真正要去的地方。"
     ],
     "正確概念：不是要去醫院，先說 No, I'm not.，再說出自己要去的地方 I'm going to the park.\n破誤：「Yes, I am. I'm going to the park.」：她不是要去醫院，不能回答 Yes；「No, I'm not. I'm going to the hospital.」：說了不是，後面卻又說要去醫院；「Yes, I am. I'm going to the hospital.」：這是正要去醫院的人才會說的。\n回頭讀：Unit 1 Sentence B（課本 p.23）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "My brother is going to the supermarket.",
     [
      "My brother are going to the supermarket.",
      "My brother is going the supermarket.",
      "My brother are going the supermarket."
     ],
     [
      "My brother 可以換成 he，要配哪一個 be 動詞？",
      "再看 going 和地點的中間，少了什麼字？",
      "比比看課本的句子 I'm going to the park.，每個字都要有。"
     ],
     "正確概念：My brother 是一個人，用 is；going 後面要有 to，才接地點\n破誤：「My brother are going to the supermarket.」：My brother 是一個人，不能用 are；「My brother is going the supermarket.」：going 和地點的中間少了 to；「My brother are going the supermarket.」：be 動詞不對，也少了 to。\n回頭讀：Unit 1 Learn with Boka（課本 p.24）。"
    ],
    [
     "有人問：「What is he doing?」哪一個是合適的回答？",
     "He's reading a book.",
     [
      "He's in the bookstore.",
      "He's my brother.",
      "He's nine years old."
     ],
     [
      "先看疑問詞：What 和 Where 問的不一樣。",
      "這一句問的是他「正在做什麼」。",
      "找一句說出動作的回答，不是說地點，也不是介紹他是誰。"
     ],
     "正確概念：What is he doing? 問正在做什麼，回答要說動作：He's reading a book.（他正在看書）\n破誤：「He's in the bookstore.」：這是在回答 Where is he?（他在哪裡）；「He's my brother.」：這是在回答 Who is he?（他是誰）；「He's nine years old.」：這是在回答 How old is he?（他幾歲）。\n回頭讀：Unit 1 Grammar Tips（課本 p.25）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "He's going to the hospital.",
     [
      "I'm going to the hospital.",
      "He's in the bookstore.",
      "I'm in the bookstore."
     ],
     [
      "先聽問的是誰。",
      "問的是你的哥哥或弟弟，回答要用哪一個字開頭？",
      "句子的最後還有 going，問的是他正要去的地方。"
     ],
     "正確概念：Where is your brother going? 問他要去哪裡，回答 He's going to the hospital.\n破誤：「I'm going to the hospital.」：問的是 your brother，不是問你自己；「He's in the bookstore.」：這是在回答他「在哪裡」，不是「要去哪裡」；「I'm in the bookstore.」：人不對，也沒有回答要去哪裡。\n回頭讀：Unit 1 Sentence A（課本 p.22）。",
     {
      "listen": "Where is your brother going?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "Jane is going to the bank.",
     [
      "Bob is going to the park.",
      "David is going to the bank.",
      "David is going to the bakery."
     ],
     [
      "is going to 說的是現在在的地方，還是要去的地方？",
      "先找到名字那一列，再看最右邊那一欄。",
      "一句一句對，小心不要看成中間那一欄。"
     ],
     "正確概念：Jane 那一列，「正要去哪裡」是 bank，所以 Jane is going to the bank. 正確\n破誤：「Bob is going to the park.」：park 是 Bob 現在在的地方，他要去的是 bakery；「David is going to the bank.」：bank 是 David 現在在的地方，他要去的是 park；「David is going to the bakery.」：bakery 是 Bob 要去的地方，不是 David。\n回頭讀：Unit 1 Grammar Tips（課本 p.25）。",
     {
      "t": [
       [
        "名字",
        "現在在哪裡",
        "正要去哪裡"
       ],
       [
        "Bob",
        "park",
        "bakery"
       ],
       [
        "Jane",
        "bakery",
        "bank"
       ],
       [
        "David",
        "bank",
        "park"
       ]
      ],
      "cap": "他們要去哪裡？"
     }
    ]
   ]
  },
  {
   "id": "en4b-03",
   "z": 0,
   "name": "發音與閱讀",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "bl、pl、gl、cl 四組開頭的音；讀短文，找出細節（Find Details）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪兩個字母？",
     "bl",
     [
      "pl",
      "gl",
      "cl"
     ],
     [
      "四個選項的第二個字母都是 l，只要聽第一個音。",
      "開頭的音，兩片嘴唇先閉起來，喉嚨會振動。",
      "這個字是一種顏色。晚上關了燈，看到的就是這個顏色。"
     ],
     "正確概念：念的是 black（黑色的），開頭是 bl，和 block 一樣\n破誤：「pl」：pl 開頭的 p 是氣音，像 plane；「gl」：gl 開頭是 g 的音，像 glad；「cl」：cl 開頭是 c 的音，像 clean。\n回頭讀：Unit 1 Phonics（課本 pp.28–29）。",
     {
      "listen": "black",
      "rate": 0.8
     }
    ],
    [
     "請聽三個英文字。哪一個字的開頭和另外兩個不同？",
     "第二個字",
     [
      "第一個字",
      "第三個字",
      "三個字都一樣"
     ],
     [
      "每個字只注意最前面的音，可以按「慢速播放」。",
      "跟著念念看：開頭的音，有的要先閉起嘴唇，有的不用。",
      "有兩個字的開頭要閉嘴唇，有一個不用。不用閉的是第幾個？"
     ],
     "正確概念：念的是 plant、clean、play。plant 和 play 的開頭是 pl，clean 的開頭是 cl\n破誤：「第一個字」：第一個字是 plant，開頭和第三個字 play 一樣，都是 pl；「第三個字」：第三個字是 play，開頭和第一個字 plant 一樣，都是 pl；「三個字都一樣」：沒有聽出第二個字 clean 的開頭是 cl，不是 pl。\n回頭讀：Unit 1 Phonics（課本 pp.28–29）。",
     {
      "listen": "plant. clean. play.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，你聽到的字是「玻璃杯」。「____ass」的空格要填哪兩個字母？",
     "gl",
     [
      "cl",
      "gr",
      "pl"
     ],
     [
      "先聽第一個音：嘴唇要不要閉起來？喉嚨有沒有振動？",
      "再聽第二個音：舌頭要不要捲起來？",
      "念第二個音的時候，舌尖會碰到上排牙齒的後面，不用捲舌。"
     ],
     "正確概念：念的是 glass（玻璃杯），開頭是 gl，和 glad 一樣\n破誤：「cl」：填 cl 是 class（班級），第一個音是氣音，喉嚨不振動；「gr」：填 gr 是 grass（草），第二個音要捲舌；「pl」：pl 是 plant 的開頭，第一個音要閉嘴唇。\n回頭讀：Unit 1 Phonics（課本 pp.28–29）。",
     {
      "listen": "glass",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "clay",
     [
      "play",
      "plane",
      "class"
     ],
     [
      "先聽開頭，再聽後面的母音。",
      "後面的母音和 day 一樣。",
      "開頭和 clean 一樣，可以用它捏出各種形狀。"
     ],
     "正確概念：念的是 clay（黏土）：開頭是 cl，後面的 ay 和 day 一樣\n破誤：「play」：後面的音一樣，開頭是 p 的音；「plane」：母音很像，但開頭是 p，結尾還有 n 的音；「class」：開頭一樣，後面的母音和結尾不一樣。\n回頭讀：Unit 1 Phonics（課本 pp.28–29）。",
     {
      "listen": "clay",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，誰要去公園？",
     "Wendy and Bob",
     [
      "Dad and Bob",
      "Dad and Wendy",
      "Mom and Bob"
     ],
     [
      "在短文裡找到 park 這個字。",
      "看 park 那一句的最前面，寫的是誰？",
      "那一句還說他們帶著一顆球。"
     ],
     "正確概念：短文說 Wendy and Bob are going to the park with a ball.，要去公園的是 Wendy 和 Bob\n破誤：「Dad and Bob」：爸爸要去的是 post office；「Dad and Wendy」：爸爸要去的是 post office，和 Wendy 一起去的是 Bob；「Mom and Bob」：媽媽要去的是 supermarket。\n回頭讀：Unit 1 Reading（課本 pp.26–27）。",
     {
      "passage": "I'm Coco, a little cat. It's Sunday morning. Everyone is busy. Dad is going to the post office. Mom is going to the supermarket. Wendy and Bob are going to the park with a ball. Where am I going? I'm going to my bed. I like quiet Sundays!"
     }
    ],
    [
     "想知道「這篇短文是誰在說話」，要看哪一句？",
     "I'm Coco, a little cat.",
     [
      "It's Sunday morning.",
      "Everyone is busy.",
      "I'm going to my bed."
     ],
     [
      "找一句介紹自己的話。",
      "介紹自己常常放在短文的哪裡？",
      "那一句說出了名字，也說出是哪一種動物。"
     ],
     "正確概念：第一句 I'm Coco, a little cat. 說出名字和身分，所以是小貓 Coco 在說話\n破誤：「It's Sunday morning.」：這一句說的是時間；「Everyone is busy.」：這一句說大家都很忙，沒有說是誰在說話；「I'm going to my bed.」：這一句說的是要去哪裡，沒有說自己是誰。\n回頭讀：Reading Skills：Find Details（課本 pp.10–11）、Unit 1 Reading（課本 pp.26–27）。",
     {
      "passage": "I'm Coco, a little cat. It's Sunday morning. Everyone is busy. Dad is going to the post office. Mom is going to the supermarket. Wendy and Bob are going to the park with a ball. Where am I going? I'm going to my bed. I like quiet Sundays!"
     }
    ],
    [
     "這題問的是課本的故事。Jello 帶小狗 Lucky 出門，本來要去公園。Lucky 把她帶到哪裡？她在那裡看到什麼？",
     "麵包店，看到她想要的蛋糕",
     [
      "書店，看到她想要的故事書",
      "麵包店，看到正在買麵包的 Amy",
      "書店，看到正在買書的 Amy"
     ],
     [
      "那一天是 Jello 的什麼日子？",
      "Jello 問：Where are you going, Lucky? 接著她看著櫥窗。",
      "她說 I want that ... for my birthday.，生日最想要的是什麼？"
     ],
     "正確概念：故事裡 Lucky 想去 bakery，Jello 看到一個很棒的蛋糕，說 I want that cake for my birthday.\n破誤：「書店，看到她想要的故事書」：說要去書店的是 Amy，不是 Lucky；「麵包店，看到正在買麵包的 Amy」：地點對了，但是她看到的是蛋糕；「書店，看到正在買書的 Amy」：地點和看到的都記錯了。\n回頭讀：Unit 1 Story（課本 pp.17–19）。"
    ]
   ]
  },
  {
   "id": "en4b-04",
   "z": 1,
   "name": "字彙與聽力",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "八種交通工具：bike、bus、car、MRT、plane、scooter、taxi、train。",
   "q": [
    [
     "請聽英文，選出你聽到的交通工具。",
     "scooter",
     [
      "car",
      "taxi",
      "bus"
     ],
     [
      "先聽開頭的音。",
      "開頭是 s 的音，和 school 的開頭一樣。",
      "它有兩個輪子，要加油或充電才會跑。"
     ],
     "正確概念：念的是 scooter（機車），開頭是 sc，和 school 的開頭一樣\n破誤：「car」：聽到 c 的音就選了，沒有聽到前面的 s；「taxi」：都是兩個音節，沒有聽清楚開頭；「bus」：聽到 s 的音就選了，但 bus 的 s 在結尾。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。",
     {
      "listen": "scooter",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的交通工具。",
     "train",
     [
      "plane",
      "taxi",
      "bike"
     ],
     [
      "先聽有幾個音節，再聽開頭。",
      "開頭有兩個音連在一起，第二個音要捲舌。",
      "它在鐵軌上跑，有很多節車廂。"
     ],
     "正確概念：念的是 train（火車），開頭是 tr；plane 的開頭是 pl\n破誤：「plane」：中間的母音和結尾一樣，開頭不一樣；「taxi」：開頭都是 t，後面的音不一樣；「bike」：只聽到是一個音節就選了。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。",
     {
      "listen": "train",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "飛機",
     [
      "火車",
      "腳踏車",
      "機車"
     ],
     [
      "先聽開頭的音。",
      "開頭和 play 一樣，嘴唇要先閉起來。",
      "去澎湖、去國外，常常會搭它。"
     ],
     "正確概念：念的是 plane（飛機），開頭是 pl\n破誤：「火車」：火車是 train，中間的母音和結尾一樣，開頭不同；「腳踏車」：腳踏車是 bike；「機車」：機車是 scooter，有兩個音節。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。",
     {
      "listen": "plane",
      "rate": 0.8
     }
    ],
    [
     "「計程車」的英文是哪一個？",
     "taxi",
     [
      "car",
      "bus",
      "MRT"
     ],
     [
      "在台灣，這種車子大多是黃色的。",
      "它的中文外號「小黃」，英文念起來有兩個音節。",
      "開頭是 t 的音，裡面有一個字母 x。"
     ],
     "正確概念：計程車是 taxi，有兩個音節\n破誤：「car」：car 是汽車，說的是一般的車子；「bus」：bus 是公車，有固定的站牌；「MRT」：MRT 是捷運，要到車站搭。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。"
    ],
    [
     "它在自己的軌道上跑，有時候在地底下，有時候在高架橋上。每隔幾分鐘就有一班，不會遇到塞車。這是哪一種交通工具？",
     "MRT",
     [
      "bus",
      "taxi",
      "scooter"
     ],
     [
      "先找線索：它在哪裡跑？",
      "有軌道的，就不會在馬路上塞車。",
      "它的英文是三個大寫字母。"
     ],
     "正確概念：在軌道上跑、有時候在地底下的是 MRT（捷運）\n破誤：「bus」：公車在馬路上跑，會遇到塞車；「taxi」：計程車在馬路上跑，也沒有固定的班次；「scooter」：機車在馬路上騎，沒有軌道。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "可以搭公車去動物園，不能騎腳踏車去。",
     [
      "可以騎腳踏車去動物園，不能搭公車去。",
      "可以搭公車去公園，不能騎腳踏車去。",
      "可以騎腳踏車去公園，不能搭公車去。"
     ],
     [
      "有兩句話，分開聽。",
      "第一句說可以怎麼去，第二句說不能怎麼去。",
      "第一句的地點有很多動物，交通工具有很多座位。"
     ],
     "正確概念：We can get to the zoo by bus（可以搭公車去動物園），can't get there by bike（不能騎腳踏車去）\n破誤：「可以騎腳踏車去動物園，不能搭公車去。」：兩種交通工具的可以和不能聽反了；「可以搭公車去公園，不能騎腳踏車去。」：地點聽錯了，zoo 是動物園；「可以騎腳踏車去公園，不能搭公車去。」：地點和交通工具都聽錯了。\n回頭讀：Unit 2 Sentence B（課本 p.37）。",
     {
      "listen": "We can get to the zoo by bus. We can't get there by bike.",
      "rate": 0.85
     }
    ],
    [
     "請聽對話。他們可以怎麼去 Sunny Park？",
     "搭火車",
     [
      "騎腳踏車",
      "搭飛機",
      "搭公車"
     ],
     [
      "Jane 先問了一種，David 回答可以還是不可以？",
      "聽到 No, we can't. 以後，再往下聽。",
      "第二種交通工具在鐵軌上跑。"
     ],
     "正確概念：David 說 We can get there by train.，可以搭火車去\n破誤：「騎腳踏車」：這是 Jane 先問的，David 說太遠了，不行；「搭飛機」：把 train 聽成 plane；「搭公車」：對話裡沒有說到公車。\n回頭讀：Unit 2 Sentence B（課本 p.37）。",
     {
      "listen": "Jane: Can we get to Sunny Park by bike, David? David: No, we can't. It's too far away. Jane: How can we get there? David: We can get there by train. Jane: Great! Let's go!",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en4b-05",
   "z": 1,
   "name": "句型與文法",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "How can we get to the park? We can get there by bike. can 後面用原形動詞。",
   "q": [
    [
     "選出正確的字填入空格：「Sally ____ there by train.」",
     "can get",
     [
      "cans get",
      "can gets",
      "cans gets"
     ],
     [
      "Sally 是一個人。can 要不要跟著改變？",
      "不管主詞是誰，can 的樣子都一樣。",
      "can 後面的動詞要用原來的樣子。"
     ],
     "正確概念：不管主詞是誰，都用 can，後面接原形動詞 get\n破誤：「cans get」：can 不會因為主詞是一個人就加 s；「can gets」：can 後面的動詞用原形，不加 s；「cans gets」：兩個字都不能加 s。\n回頭讀：Unit 2 Grammar Tips（課本 p.38）。"
    ],
    [
     "看回答，選出正確的字填入空格：「A: ____ can we get to the night market? B: We can get there by bus.」",
     "How",
     [
      "Where",
      "What",
      "Who"
     ],
     [
      "看回答 by bus，說的是地點，還是方法？",
      "問「怎麼去」，要用哪一個疑問詞？",
      "這個字也用在 ____ are you? 裡。"
     ],
     "正確概念：回答是 by bus（搭公車），問的是方法，用 How\n破誤：「Where」：Where 問地點，但是回答說的是交通工具；「What」：What 問東西，不能用來問方法；「Who」：Who 問人。\n回頭讀：Unit 2 Sentence A（課本 p.36）。"
    ],
    [
     "醫院太遠了，不能騎腳踏車去，要搭計程車。有人問：「Can we get to the hospital by bike?」要怎麼回答？",
     "No, we can't. We can get there by taxi.",
     [
      "Yes, we can. We can get there by taxi.",
      "No, we can't. We can get there by bike.",
      "Yes, we can. We can get there by bike."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "問的是 by bike，題目說可以嗎？",
      "後面那一句要說出真正可以去的方法。"
     ],
     "正確概念：不能騎腳踏車去，先說 No, we can't.，再說可以怎麼去：We can get there by taxi.\n破誤：「Yes, we can. We can get there by taxi.」：不能騎腳踏車去，不能回答 Yes；「No, we can't. We can get there by bike.」：說了不行，後面卻又說可以騎腳踏車去；「Yes, we can. We can get there by bike.」：題目說太遠了，不能騎腳踏車去。\n回頭讀：Unit 2 Sentence B（課本 p.37）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "We can get to the bank by car.",
     [
      "We can get to the bank by a car.",
      "We can get the bank by car.",
      "We can get the bank by a car."
     ],
     [
      "先看 get 和地點的中間，要不要有 to？",
      "再看 by 的後面，要不要有 a？",
      "比比看課本的句子：We can get to the park by bike."
     ],
     "正確概念：「到某個地方」是 get to；「搭什麼車」是 by 直接加交通工具，不用 a\n破誤：「We can get to the bank by a car.」：by 後面直接接交通工具，不加 a；「We can get the bank by car.」：get 和地點的中間少了 to；「We can get the bank by a car.」：少了 to，by 後面又多了 a。\n回頭讀：Unit 2 Sentence A（課本 p.36）。"
    ],
    [
     "「He can gets to the zoo by taxi.」這一句有一個字要改，怎麼改才對？",
     "把 gets 改成 get",
     [
      "把 can 改成 cans",
      "把 He 改成 They",
      "把 by 改成 at"
     ],
     [
      "先看 can 後面的那個字。",
      "can 後面的動詞，要用原來的樣子。",
      "主詞是 He 的時候，can 後面的動詞要不要加 s？"
     ],
     "正確概念：can 後面接原形動詞，所以 gets 要改成 get；主詞是誰都一樣\n破誤：「把 can 改成 cans」：can 不加 s，這樣反而多一個錯；「把 He 改成 They」：主詞換成 They，can 後面還是不能用 gets；「把 by 改成 at」：搭什麼交通工具用 by，這個字沒有錯。\n回頭讀：Unit 2 Grammar Tips（課本 p.38）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "They can get there by MRT.",
     [
      "Yes, they can get there.",
      "I'm going to the hospital.",
      "They're going to the hospital."
     ],
     [
      "先聽第一個字，是問地點、時間，還是方法？",
      "問方法，回答要說出搭什麼交通工具。",
      "問的是他們，回答要用哪一個字開頭？"
     ],
     "正確概念：How can they get to …? 問他們可以怎麼去，回答 They can get there by MRT.\n破誤：「Yes, they can get there.」：用 How 問方法，不能用 Yes 回答；「I'm going to the hospital.」：問的是 they（他們），不是問你，也沒有說怎麼去；「They're going to the hospital.」：這是在回答要去哪裡，沒有說怎麼去。\n回頭讀：Unit 2 Sentence A（課本 p.36）。",
     {
      "listen": "How can they get to the hospital?",
      "rate": 0.9
     }
    ],
    [
     "上表是從學校出發的方法，○ 表示可以，× 表示不可以。哪一句正確？",
     "We can get to the zoo by MRT.",
     [
      "We can get to the night market by MRT.",
      "We can't get to the night market by bus.",
      "We can't get to the zoo by bus."
     ],
     [
      "先看句子說的是哪個地點，找到那一列。",
      "再看是 bus、MRT 還是 bike，找到那一格是 ○ 還是 ×。",
      "句子有 can 的要對到 ○，有 can't 的要對到 ×。"
     ],
     "正確概念：zoo 那一列，MRT 是 ○，所以 We can get to the zoo by MRT. 正確\n破誤：「We can get to the night market by MRT.」：night market 那一列，MRT 是 ×；「We can't get to the night market by bus.」：night market 那一列，bus 是 ○，可以搭公車去；「We can't get to the zoo by bus.」：zoo 那一列，bus 是 ○，可以搭公車去。\n回頭讀：Unit 2 Sentence B（課本 p.37）。",
     {
      "t": [
       [
        "地點",
        "bus",
        "MRT",
        "bike"
       ],
       [
        "zoo",
        "○",
        "○",
        "×"
       ],
       [
        "night market",
        "○",
        "×",
        "○"
       ],
       [
        "bank",
        "×",
        "○",
        "○"
       ]
      ],
      "cap": "從學校可以怎麼去？"
     }
    ]
   ]
  },
  {
   "id": "en4b-06",
   "z": 1,
   "name": "發音與閱讀",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "br、pr、gr、cr 四組開頭的音；讀旅行計畫，找出細節（Find Details）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪兩個字母？",
     "br",
     [
      "pr",
      "gr",
      "cr"
     ],
     [
      "四個選項的第二個字母都是 r，只要聽第一個音。",
      "開頭的音，兩片嘴唇先閉起來，喉嚨會振動。",
      "這是一種食物，早餐常常拿它來夾蛋。"
     ],
     "正確概念：念的是 bread（麵包），開頭是 br，和 brown 一樣\n破誤：「pr」：pr 開頭的 p 是氣音，像 prince；「gr」：gr 開頭是 g 的音，像 grass；「cr」：cr 開頭是 c 的音，像 crab。\n回頭讀：Unit 2 Phonics（課本 pp.42–43）。",
     {
      "listen": "bread",
      "rate": 0.8
     }
    ],
    [
     "請聽三個英文字。哪一個字的開頭和另外兩個不同？",
     "第三個字",
     [
      "第一個字",
      "第二個字",
      "三個字都一樣"
     ],
     [
      "每個字只注意最前面的音，可以按「慢速播放」。",
      "把手放在喉嚨上，跟著念念看：開頭的音，有的會振動，有的不會。",
      "有兩個字的開頭會讓喉嚨振動，有一個不會。不會振動的是第幾個？"
     ],
     "正確概念：念的是 grass、green、crab。grass 和 green 的開頭是 gr，crab 的開頭是 cr\n破誤：「第一個字」：第一個字是 grass，開頭和第二個字 green 一樣，都是 gr；「第二個字」：第二個字是 green，開頭和第一個字 grass 一樣，都是 gr；「三個字都一樣」：沒有聽出第三個字 crab 的開頭是 cr，不是 gr。\n回頭讀：Unit 2 Phonics（課本 pp.42–43）。",
     {
      "listen": "grass. green. crab.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，你聽到的字是「獎品」。「____ize」的空格要填哪兩個字母？",
     "pr",
     [
      "br",
      "pl",
      "cr"
     ],
     [
      "先聽第一個音：嘴唇要不要閉起來？",
      "嘴唇閉起來再吐氣，喉嚨不振動。再聽第二個音。",
      "念第二個音的時候要捲舌，舌尖不會碰到牙齒的後面。"
     ],
     "正確概念：念的是 prize（獎品），開頭是 pr，和 prince（王子）一樣\n破誤：「br」：br 是 brown 的開頭，喉嚨會振動；「pl」：pl 是 plane 的開頭，第二個音不用捲舌；「cr」：cr 是 crab 的開頭，嘴唇不用先閉起來。\n回頭讀：Unit 2 Phonics（課本 pp.42–43）。",
     {
      "listen": "prize",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "brown",
     [
      "crown",
      "crab",
      "green"
     ],
     [
      "先聽開頭，再聽中間的母音。",
      "開頭和 bread 一樣，中間的母音和 cow 一樣。",
      "這個字是一種顏色，樹幹和巧克力常常是這種顏色。"
     ],
     "正確概念：念的是 brown（棕色的）：開頭是 br，中間的 ow 和 cow 一樣\n破誤：「crown」：後面的音一樣，開頭是 cr；「crab」：開頭是 cr，後面的母音也不一樣；「green」：結尾都是 n 的音，開頭和母音不一樣。\n回頭讀：Unit 2 Phonics（課本 pp.42–43）。",
     {
      "listen": "brown",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Eric 一家人要怎麼從台東到綠島？",
     "搭飛機",
     [
      "搭火車",
      "騎腳踏車",
      "搭公車"
     ],
     [
      "先找到 Taitung（台東）和 the island（島）這兩個地方。",
      "First 說的是先到哪裡，Then 說的是接下來到哪裡。",
      "看 Then 那一句，by 的後面是什麼？"
     ],
     "正確概念：短文說 Then, we can get to the island by plane.，從台東到綠島是搭飛機\n破誤：「搭火車」：by train 是到台東的方法，不是到綠島；「騎腳踏車」：腳踏車是到了島上以後才騎的；「搭公車」：短文裡沒有說到公車。\n回頭讀：Unit 2 Reading（課本 pp.39–41）。",
     {
      "passage": "My name is Eric. My family is going to Green Island. How can we get there? First, we can get to Taitung by train. Then, we can get to the island by plane. On the island, we can ride bikes and see many fish. Dad has a map. I have a big hat. Let's go!"
     }
    ],
    [
     "依上面的短文，爸爸和 Eric 各帶了什麼？",
     "爸爸帶地圖，Eric 帶大帽子",
     [
      "爸爸帶地圖，Eric 帶大背包",
      "爸爸帶相機，Eric 帶大帽子",
      "爸爸帶相機，Eric 帶大背包"
     ],
     [
      "在短文的後半段找 has 和 have。",
      "Dad 後面說的是爸爸，I 後面說的是 Eric 自己。",
      "map 可以用來找路，hat 可以戴在頭上。"
     ],
     "正確概念：Dad has a map.（爸爸有地圖），I have a big hat.（Eric 有一頂大帽子）\n破誤：「爸爸帶地圖，Eric 帶大背包」：短文沒有說到背包；「爸爸帶相機，Eric 帶大帽子」：爸爸帶的是 map，短文沒有說到相機；「爸爸帶相機，Eric 帶大背包」：相機和背包，短文都沒有說到。\n回頭讀：Reading Skills：Find Details（課本 pp.10–11）、Unit 2 Reading（課本 pp.39–41）。",
     {
      "passage": "My name is Eric. My family is going to Green Island. How can we get there? First, we can get to Taitung by train. Then, we can get to the island by plane. On the island, we can ride bikes and see many fish. Dad has a map. I have a big hat. Let's go!"
     }
    ],
    [
     "這題問的是課本的故事。向 Kevin 問路的兩個女孩，本來想去哪裡？後來到了哪裡？",
     "想去 Wonder Park，到了 Happy Zoo",
     [
      "想去 Happy Zoo，到了 Wonder Park",
      "想去 Wonder Park，到了 Sunny Bakery",
      "想去 Happy Zoo，到了 Sunny Bakery"
     ],
     [
      "兩個女孩對 Kevin 說：We're going to ...",
      "Kevin 和 Jello 騎腳踏車去了哪裡？他們在那裡又看到誰？",
      "她們坐的是 101 公車，可是方向好像不對。"
     ],
     "正確概念：女孩說 We're going to Wonder Park.，最後卻在 Happy Zoo 又遇到 Kevin 和 Jello\n破誤：「想去 Happy Zoo，到了 Wonder Park」：兩個地方弄反了，要去 Happy Zoo 的是 Kevin 和 Jello；「想去 Wonder Park，到了 Sunny Bakery」：想去的地方對了，但是她們最後遇到了 Kevin 和 Jello；「想去 Happy Zoo，到了 Sunny Bakery」：兩個地方都記錯了。\n回頭讀：Unit 2 Story（課本 pp.31–33）。"
    ]
   ]
  },
  {
   "id": "en4b-07",
   "z": 1,
   "name": "綜合複習",
   "lesson": "Review 1",
   "draft": true,
   "intro": "Unit 1～2 一起複習：地點、交通工具，還有事情的先後（Sequence）。",
   "q": [
    [
     "這家店的師傅每天自己揉麵、烤麵包，店裡只賣麵包和蛋糕。這是什麼地方？",
     "bakery",
     [
      "supermarket",
      "restaurant",
      "bookstore"
     ],
     [
      "找出重要的線索：只賣什麼？",
      "這個字有三個音節。",
      "後半部念起來和 very 的結尾很像。"
     ],
     "正確概念：只賣麵包和蛋糕的店是 bakery（麵包店）\n破誤：「supermarket」：超級市場賣很多種東西，不是只賣麵包和蛋糕；「restaurant」：餐廳是坐下來吃飯的地方；「bookstore」：開頭都是 b 的音，但是 bookstore 是書店。\n回頭讀：Unit 1 Vocabulary（課本 pp.20–21）。"
    ],
    [
     "它有兩個輪子，不用加油，也不用充電。坐在上面，兩腳輪流踩踏板就會前進。這是哪一種交通工具？",
     "bike",
     [
      "scooter",
      "car",
      "bus"
     ],
     [
      "先看有幾個輪子。",
      "兩個輪子的有兩種，再看要不要加油。",
      "這個字只有一個音節，中間的母音和 I 一樣。"
     ],
     "正確概念：兩個輪子、用腳踩踏板的是 bike（腳踏車）\n破誤：「scooter」：機車也有兩個輪子，但是要加油或充電；「car」：汽車有四個輪子，也要加油或充電；「bus」：公車很大，有很多座位，不是用腳踩踏板的。\n回頭讀：Unit 2 Vocabulary（課本 pp.34–35）。"
    ],
    [
     "依序選出兩個空格的字：「Where are you ____? How can you ____ there?」",
     "going／get",
     [
      "go／get",
      "going／getting",
      "go／getting"
     ],
     [
      "第一格前面有 are，動詞要怎麼變？",
      "第二格前面有 can，動詞要用原來的樣子。",
      "兩格的動詞，一個要加 ing，一個不用。"
     ],
     "正確概念：are 後面用 going，表示正要去；can 後面用原形 get\n破誤：「go／get」：前面有 are，第一格要用 going；「going／getting」：前面有 can，第二格要用原形；「go／getting」：兩格的動詞形式放反了。\n回頭讀：Unit 1 Sentence A（課本 p.22）、Unit 2 Sentence A（課本 p.36）。"
    ],
    [
     "依上面的短文，Judy 去的地方，哪一個順序正確？",
     "郵局 → 書店 → 餐廳 → 公園",
     [
      "書店 → 郵局 → 餐廳 → 公園",
      "郵局 → 餐廳 → 書店 → 公園",
      "郵局 → 書店 → 公園 → 餐廳"
     ],
     [
      "找出表示順序的字：First、Next、Then。",
      "每一個順序的字後面，接的是哪一個地方？",
      "After lunch 是「午餐以後」，看看後面接了什麼地方。"
     ],
     "正確概念：First 郵局、Next 書店、Then 餐廳吃午餐，After lunch 才去公園\n破誤：「書店 → 郵局 → 餐廳 → 公園」：First 後面是 post office，要先去郵局；「郵局 → 餐廳 → 書店 → 公園」：Next 後面是 bookstore，書店在餐廳的前面；「郵局 → 書店 → 公園 → 餐廳」：After lunch 表示吃完午餐才去公園。\n回頭讀：Reading Skills：Sequence（課本 pp.10–11）、Review 1（課本 pp.46–47）。",
     {
      "passage": "It's Saturday. I'm Judy. First, I go to the post office by bike. Next, I go to the bookstore. I like books about dogs. Then, I have lunch at a restaurant with my grandma. After lunch, we go to the park. We sit under a big tree and read. What a nice day!"
     }
    ],
    [
     "請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的兩個音完全相同？",
     "第二組",
     [
      "第一組",
      "第三組",
      "三組都不相同"
     ],
     [
      "聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。",
      "每一組的第一個音都一樣，要注意第二個音：舌頭要不要捲起來？",
      "有一組的兩個字，第二個音都不用捲舌。是第幾組？"
     ],
     "正確概念：第二組是 glass 和 glue，開頭都是 gl；另外兩組都是一個有 l、一個有 r\n破誤：「第一組」：第一組是 grass 和 glad，開頭是 gr 和 gl；「第三組」：第三組是 clean 和 crab，開頭是 cl 和 cr；「三組都不相同」：沒有聽出第二組 glass 和 glue 的開頭都是 gl。\n回頭讀：Review 1 Three in a Row（課本 p.48）。",
     {
      "listen": "One. grass, glad. Two. glass, glue. Three. clean, crab.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "奶奶要搭計程車去醫院。",
     [
      "爺爺要搭計程車去醫院。",
      "奶奶要搭火車去醫院。",
      "爺爺要搭火車去醫院。"
     ],
     [
      "先聽是誰，再聽地點，最後聽交通工具。",
      "開頭的人，結尾是 ma 還是 pa？",
      "by 後面的字有兩個音節。"
     ],
     "正確概念：My grandma（奶奶）、the hospital（醫院）、by taxi（搭計程車）\n破誤：「爺爺要搭計程車去醫院。」：把 grandma 聽成 grandpa；「奶奶要搭火車去醫院。」：聽到 t 的音，就以為是 train；「爺爺要搭火車去醫院。」：人和交通工具都聽錯了。\n回頭讀：Review 1 Listen and Number（課本 p.45）。",
     {
      "listen": "My grandma is going to the hospital by taxi.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Ren 要去哪裡？他要怎麼去？",
     "搭公車去銀行",
     [
      "騎腳踏車去公園",
      "搭公車去公園",
      "騎腳踏車去銀行"
     ],
     [
      "先分清楚哪幾句是 Ren 說的。",
      "Ren 說了兩件事：要去的地方，還有去的方法。",
      "他要去的地方可以存錢。"
     ],
     "正確概念：Ren 說 I'm going to the bank. 和 I can get there by bus.，要搭公車去銀行\n破誤：「騎腳踏車去公園」：這是 Sally 要做的事；「搭公車去公園」：交通工具對了，但公園是 Sally 要去的地方；「騎腳踏車去銀行」：地點對了，但腳踏車是 Sally 騎的。\n回頭讀：Unit 1 Sentence A（課本 p.22）、Unit 2 Sentence A（課本 p.36）。",
     {
      "listen": "Sally: Where are you going, Ren? Ren: I'm going to the bank. Sally: How can you get there? Ren: I can get there by bus. What about you? Sally: I'm going to the park by bike.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en4b-08",
   "z": 2,
   "name": "字彙與聽力",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "八種衣物：dress、skirt、sweater、T-shirt、sneakers、socks、pants、shorts。",
   "q": [
    [
     "請聽英文，選出你聽到的衣物。",
     "sweater",
     [
      "skirt",
      "sneakers",
      "shirt"
     ],
     [
      "先聽有幾個音節。",
      "開頭是 s 的音，接著嘴巴要嘟起來。",
      "天氣冷的時候會穿它，念起來有兩個音節。"
     ],
     "正確概念：念的是 sweater（毛衣），開頭是 sw，有兩個音節\n破誤：「skirt」：開頭都是 s 的音，但 skirt 只有一個音節；「sneakers」：開頭都是 s 的音，都有兩個音節，中間的母音不一樣；「shirt」：只聽到 er 的音就選了，沒有聽清楚開頭。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。",
     {
      "listen": "sweater",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的衣物。",
     "socks",
     [
      "shorts",
      "sneakers",
      "skirts"
     ],
     [
      "先聽有幾個音節。",
      "開頭是 s 的音，中間的母音和 box 一樣。",
      "它穿在腳上，外面還要再穿鞋子。"
     ],
     "正確概念：念的是 socks（襪子），中間的母音和 box 一樣\n破誤：「shorts」：結尾都有 s 的音，開頭和中間的音不一樣；「sneakers」：開頭都是 s 的音，但 sneakers 有兩個音節；「skirts」：開頭和結尾都有 s 的音，中間不一樣。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。",
     {
      "listen": "socks",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "裙子",
     [
      "T 恤",
      "短褲",
      "毛衣"
     ],
     [
      "先聽開頭的音。",
      "開頭是 sk，和 sky 一樣。",
      "故事裡，媽媽覺得粉紅色的那一件很可愛。"
     ],
     "正確概念：念的是 skirt（裙子），開頭是 sk；shirt 的開頭是 sh\n破誤：「T 恤」：T 恤是 T-shirt，後面的 shirt 和 skirt 很像；「短褲」：短褲是 shorts，結尾有 s 的音；「毛衣」：毛衣是 sweater，有兩個音節。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。",
     {
      "listen": "skirt",
      "rate": 0.8
     }
    ],
    [
     "「短褲」的英文是哪一個？",
     "shorts",
     [
      "pants",
      "socks",
      "sweater"
     ],
     [
      "想一想「短的」英文怎麼說。",
      "有兩隻褲管的衣物，英文字尾要有 s。",
      "把「短的」那個字後面加上 s。"
     ],
     "正確概念：短褲是 shorts，short 是「短的」；長褲是 pants\n破誤：「pants」：pants 是長褲；「socks」：socks 是襪子；「sweater」：sweater 是毛衣，穿在上半身。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。"
    ],
    [
     "Eric 星期六要去爬山，要走很長的路。他需要一雙好走、不容易滑倒的鞋子。他應該穿什麼？",
     "sneakers",
     [
      "sweater",
      "pants",
      "socks"
     ],
     [
      "他需要的東西穿在身體的哪裡？",
      "找一個意思是鞋子的字。",
      "這個字的開頭是 sn，結尾有 s。"
     ],
     "正確概念：走長路、運動穿的鞋子是 sneakers（運動鞋）\n破誤：「sweater」：sweater 是毛衣，不是穿在腳上的；「pants」：pants 是長褲，不是鞋子；「socks」：socks 是襪子，穿在鞋子裡面。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "洋裝 700 元，長褲 500 元。",
     [
      "洋裝 500 元，長褲 700 元。",
      "裙子 700 元，短褲 500 元。",
      "裙子 500 元，短褲 700 元。"
     ],
     [
      "句子說了兩件衣物，分開聽。",
      "and 前面是第一件和它的價錢，後面是第二件和它的價錢。",
      "第一件的開頭是 dr 的音。它後面的數字，是 seven 還是 five？"
     ],
     "正確概念：The dress is seven hundred dollars（洋裝 700 元），the pants are five hundred dollars（長褲 500 元）\n破誤：「洋裝 500 元，長褲 700 元。」：衣物聽對了，兩個價錢放反了；「裙子 700 元，短褲 500 元。」：價錢聽對了，但是把 dress 聽成 skirt，把 pants 聽成 shorts；「裙子 500 元，短褲 700 元。」：衣物聽錯了，兩個價錢也放反了。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。",
     {
      "listen": "The dress is seven hundred dollars, and the pants are five hundred dollars.",
      "rate": 0.85
     }
    ],
    [
     "請聽對話。Bob 最後買了什麼？要付多少元？",
     "襪子，90 元",
     [
      "T 恤，200 元",
      "襪子，200 元",
      "T 恤，90 元"
     ],
     [
      "Bob 問了兩樣東西的價錢。",
      "聽最後一句：I want ... 後面是什麼？",
      "找到他要買的東西，再回想那一樣東西的價錢。"
     ],
     "正確概念：Bob 說 I want the socks, please.，襪子是 They're ninety dollars.，要付 90 元\n破誤：「T 恤，200 元」：這是 Bob 先問的，但他最後沒有買；「襪子，200 元」：東西對了，200 元是 T 恤的價錢；「T 恤，90 元」：90 元是襪子的價錢，他也沒有買 T 恤。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。",
     {
      "listen": "Bob: How much is the T-shirt, Judy? Judy: It's two hundred dollars. Bob: How much are the socks? Judy: They're ninety dollars. Bob: OK. I want the socks, please.",
      "rate": 0.85
     }
    ]
   ]
  },
  {
   "id": "en4b-09",
   "z": 2,
   "name": "句型與文法",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "How much is the dress? It's nine hundred dollars. 一件用 is，一雙、一條褲子用 are。",
   "q": [
    [
     "選出正確的字填入空格：「How ____ the pants?」（問長褲多少錢）",
     "much are",
     [
      "much is",
      "many are",
      "many is"
     ],
     [
      "問價錢，How 的後面要接哪一個字？",
      "再看 pants：結尾有 s，是複數的字。",
      "複數的字要配 is 還是 are？"
     ],
     "正確概念：問價錢用 How much；pants 是複數的字，用 are\n破誤：「much is」：pants 是複數的字，不能用 is；「many are」：How many 問的是數量，不是價錢；「many is」：疑問詞和 be 動詞都不對。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。"
    ],
    [
     "依序選出兩個空格的字：「The sweater is nice. ____ five hundred dollars. The socks are cute. ____ eighty dollars.」",
     "It's／They're",
     [
      "They're／It's",
      "It's／It's",
      "They're／They're"
     ],
     [
      "第一格說的是 sweater，第二格說的是 socks。",
      "一件的東西用 It，複數的字用 They。",
      "看前一句用的是 is 還是 are，也能幫你判斷。"
     ],
     "正確概念：The sweater 是一件，用 It's；The socks 是複數的字，用 They're\n破誤：「They're／It's」：兩個放反了；「It's／It's」：第一個對了，但是 socks 是複數的字；「They're／They're」：第二個對了，但是 sweater 只有一件。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。"
    ],
    [
     "一件裙子的價錢是 320 元。有人問：「How much is the skirt?」要怎麼回答？",
     "It's three hundred and twenty dollars.",
     [
      "They're three hundred and twenty dollars.",
      "It's three hundred and twelve dollars.",
      "They're three hundred and twelve dollars."
     ],
     [
      "問句裡是 is the skirt，回答要用哪一個字開頭？",
      "300 是 three hundred，再看 20 怎麼說。",
      "twelve 和 twenty 很像，哪一個是 20？"
     ],
     "正確概念：the skirt 是一件，用 It's；320 是 three hundred and twenty\n破誤：「They're three hundred and twenty dollars.」：價錢對了，但是 the skirt 是一件，不用 They；「It's three hundred and twelve dollars.」：twelve 是 12，這樣是 312 元；「They're three hundred and twelve dollars.」：開頭和價錢都不對。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "How much are these shorts?",
     [
      "How much is these shorts?",
      "How much are this shorts?",
      "How much is this shorts?"
     ],
     [
      "shorts 的結尾有 s，是複數的字。",
      "複數的字，前面用 this 還是 these？",
      "複數的字，be 動詞用 is 還是 are？兩個地方都要對。"
     ],
     "正確概念：shorts 是複數的字，前面用 these，be 動詞用 are\n破誤：「How much is these shorts?」：these shorts 是複數，不能用 is；「How much are this shorts?」：shorts 是複數的字，要用 these；「How much is this shorts?」：shorts 是複數的字，不能配 is 和 this。\n回頭讀：Unit 3 Grammar Tips（課本 pp.56–57）。"
    ],
    [
     "一件長褲的英文是 pants，為什麼要說「The pants are blue.」，不用 is？",
     "長褲有兩隻褲管，當成複數，所以用 are",
     [
      "pants 的字尾是 s，字尾是 s 就用 are",
      "這一句說的是衣服，說衣服就要用 are",
      "長褲常常一次買兩件，所以要用 are"
     ],
     [
      "想想看 pants 和 shorts 長得有什麼一樣的地方？",
      "裙子說 The skirt is ...，長褲為什麼不一樣？",
      "數一數，一件長褲有幾個可以讓腳穿過去的地方。"
     ],
     "正確概念：長褲、短褲都有兩隻褲管，英文當成複數，所以用 are 和 they\n破誤：「pants 的字尾是 s，字尾是 s 就用 are」：dress 的字尾也是 s，但是要說 The dress is blue.；「這一句說的是衣服，說衣服就要用 are」：裙子、洋裝也是衣服，但是用 is，例如 The skirt is red.；「長褲常常一次買兩件，所以要用 are」：只有一件長褲，也要用 are，和買幾件沒有關係。\n回頭讀：Unit 3 Grammar Tips（課本 pp.56–57）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "They're eight hundred dollars.",
     [
      "It's eight hundred dollars.",
      "They're under the table in my room.",
      "It's under the table in my room."
     ],
     [
      "先聽 How 後面是哪一個字，是問什麼？",
      "問的是價錢，要找有 dollars 的回答。",
      "sneakers 是一雙鞋子，要用哪一個字開頭？"
     ],
     "正確概念：How much are …? 問複數東西的價錢，回答 They're eight hundred dollars.\n破誤：「It's eight hundred dollars.」：sneakers 是複數的字，不用 It；「They're under the table in my room.」：這是在回答鞋子在哪裡；「It's under the table in my room.」：開頭不對，也沒有說價錢。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。",
     {
      "listen": "How much are the sneakers?",
      "rate": 0.9
     }
    ],
    [
     "依上面的價目表，哪一句正確？",
     "The shorts are three hundred and eighty dollars.",
     [
      "The sweater is two hundred and fifty dollars.",
      "The T-shirt is six hundred and fifty dollars.",
      "The socks are sixteen dollars."
     ],
     [
      "先看句子說的是哪一件衣物，找到那一列。",
      "再把英文的價錢換成數字，和表格比一比。",
      "小心 -teen 和 -ty 結尾的數字，不一樣大。"
     ],
     "正確概念：shorts 那一列是 380 元，也就是 three hundred and eighty dollars\n破誤：「The sweater is two hundred and fifty dollars.」：250 元是 T-shirt 的價錢；「The T-shirt is six hundred and fifty dollars.」：650 元是 sweater 的價錢；「The socks are sixteen dollars.」：sixteen 是 16，60 是 sixty。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）。",
     {
      "t": [
       [
        "衣物",
        "價錢"
       ],
       [
        "T-shirt",
        "250 元"
       ],
       [
        "sweater",
        "650 元"
       ],
       [
        "shorts",
        "380 元"
       ],
       [
        "socks",
        "60 元"
       ]
      ],
      "cap": "小星服飾店"
     }
    ]
   ]
  },
  {
   "id": "en4b-10",
   "z": 2,
   "name": "發音與閱讀",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "tr 和 dr 兩組開頭的音；用疑問詞找出短文的重點（Question Words）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪兩個字母？",
     "tr",
     [
      "dr",
      "gr",
      "cr"
     ],
     [
      "四個選項的第二個字母都是 r，只要聽第一個音。",
      "開頭的音是氣音，喉嚨不振動，舌尖在上排牙齒的後面。",
      "這是一種載貨的大車子。第一個音和 ten 的開頭一樣。"
     ],
     "正確概念：念的是 truck（卡車），開頭是 tr，和 tree、train 一樣\n破誤：「dr」：dr 開頭時喉嚨會振動，像 drum；「gr」：gr 開頭是 g 的音，像 grass；「cr」：cr 開頭是 c 的音，像 crab。\n回頭讀：Unit 3 Phonics（課本 pp.60–61）。",
     {
      "listen": "truck",
      "rate": 0.8
     }
    ],
    [
     "請聽三個英文字。哪一個字的開頭和另外兩個不同？",
     "第一個字",
     [
      "第二個字",
      "第三個字",
      "三個字都一樣"
     ],
     [
      "每個字只注意最前面的音，可以按「慢速播放」。",
      "把手放在喉嚨上，跟著念念看：開頭的音，有的會振動，有的是吐氣。",
      "有兩個字的開頭會讓喉嚨振動，有一個是吐氣的音。吐氣的是第幾個？"
     ],
     "正確概念：念的是 tree、draw、dress。draw 和 dress 的開頭是 dr，tree 的開頭是 tr\n破誤：「第二個字」：第二個字是 draw，開頭和第三個字 dress 一樣，都是 dr；「第三個字」：第三個字是 dress，開頭和第二個字 draw 一樣，都是 dr；「三個字都一樣」：沒有聽出第一個字 tree 的開頭是 tr，不是 dr。\n回頭讀：Unit 3 Phonics（課本 pp.60–61）。",
     {
      "listen": "tree. draw. dress.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，你聽到的字是「蜻蜓」。「____agonfly」的空格要填哪兩個字母？",
     "dr",
     [
      "tr",
      "br",
      "gr"
     ],
     [
      "先聽第一個音：嘴唇要不要閉起來？喉嚨有沒有振動？",
      "念第一個音的時候，舌尖在上排牙齒的後面。",
      "第一個音和 dog 的開頭一樣，喉嚨會振動。"
     ],
     "正確概念：念的是 dragonfly（蜻蜓），開頭是 dr，和 draw（畫圖）一樣\n破誤：「tr」：tr 是 truck 的開頭，第一個音是氣音；「br」：br 是 brown 的開頭，嘴唇要先閉起來；「gr」：gr 是 green 的開頭，聲音從喉嚨後面發出來。\n回頭讀：Unit 3 Phonics（課本 pp.60–61）。",
     {
      "listen": "dragonfly",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "drum",
     [
      "truck",
      "draw",
      "train"
     ],
     [
      "先聽開頭，再聽中間的母音。",
      "開頭和 dress 一樣，中間的母音和 bus 一樣。",
      "結尾時嘴唇會閉起來。它是一種可以打的樂器。"
     ],
     "正確概念：念的是 drum（鼓）：開頭是 dr，中間是短音 u，結尾是 m\n破誤：「truck」：中間的母音一樣，開頭是 tr，結尾是 k 的音；「draw」：開頭一樣，後面的母音不一樣；「train」：開頭是 tr，中間的母音也不一樣。\n回頭讀：Unit 3 Phonics（課本 pp.60–61）。",
     {
      "listen": "drum",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Sally 為什麼沒有買藍色的毛衣？",
     "家裡已經有五件毛衣了",
     [
      "家裡已經有藍色的毛衣了",
      "毛衣太小了，她已經穿不下",
      "毛衣太貴了，錢不夠"
     ],
     [
      "先找到說 sweater 的那幾句。",
      "But 的後面，常常會說出原因。",
      "她家裡有幾件？她「需要」新的嗎？"
     ],
     "正確概念：短文說 But she has five sweaters at home. She doesn't need a new one.，家裡已經有五件，不需要新的\n破誤：「家裡已經有藍色的毛衣了」：短文說她有五件，沒有說是什麼顏色；「毛衣太小了，她已經穿不下」：太小的是 Ren 的舊運動鞋；「毛衣太貴了，錢不夠」：短文說了價錢，但沒有說她的錢不夠。\n回頭讀：Unit 3 Reading（課本 pp.58–59）。",
     {
      "passage": "Ren and Sally are at Star Shop. Ren's old sneakers are too small. The white sneakers are seven hundred and eighty dollars. They look good on him. Sally likes a blue sweater. It's six hundred dollars. But she has five sweaters at home. She doesn't need a new one. She buys socks."
     }
    ],
    [
     "讀完上面的短文，老師問了兩個問題：「How much are the sneakers?」和「What does Sally buy?」這兩題各在問什麼？",
     "運動鞋的價錢／Sally 買的東西",
     [
      "運動鞋的數量／Sally 買的東西",
      "運動鞋的價錢／Sally 去的商店",
      "運動鞋的數量／Sally 去的商店"
     ],
     [
      "先看每一題最前面的疑問詞。",
      "How much 的回答裡，會有 dollars。",
      "What 問的是「什麼」，不是「哪裡」。"
     ],
     "正確概念：How much 問價錢；What 問什麼東西，What does Sally buy? 是問 Sally 買什麼\n破誤：「運動鞋的數量／Sally 買的東西」：問數量要用 How many，不是 How much；「運動鞋的價錢／Sally 去的商店」：問在哪裡要用 Where，不是 What；「運動鞋的數量／Sally 去的商店」：兩個疑問詞的意思都看錯了。\n回頭讀：Reading Skills：Question Words（課本 pp.10–11）、Unit 3 Reading（課本 pp.58–59）。",
     {
      "passage": "Ren and Sally are at Star Shop. Ren's old sneakers are too small. The white sneakers are seven hundred and eighty dollars. They look good on him. Sally likes a blue sweater. It's six hundred dollars. But she has five sweaters at home. She doesn't need a new one. She buys socks."
     }
    ],
    [
     "這題問的是課本的故事。Amy 最後買了什麼，穿去參加 Uncle John 的婚禮？多少錢？",
     "長褲，600 元",
     [
      "短褲，450 元",
      "洋裝，900 元",
      "長褲，900 元"
     ],
     [
      "Amy 說她不要裙子和洋裝，短褲又不適合。",
      "她說 I want to wear ... to the wedding.",
      "黃色洋裝是 nine hundred dollars。她最後買的，和洋裝的價錢一樣嗎？"
     ],
     "正確概念：Amy 說 I want to wear pants to the wedding.，價錢是 They're six hundred dollars.\n破誤：「短褲，450 元」：媽媽說短褲不適合穿去婚禮；「洋裝，900 元」：Amy 說她不要裙子，也不要洋裝；「長褲，900 元」：衣物對了，900 元是黃色洋裝的價錢。\n回頭讀：Unit 3 Story（課本 pp.49–51）。"
    ]
   ]
  },
  {
   "id": "en4b-11",
   "z": 3,
   "name": "字彙與聽力",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "七種隨身物品：jacket、smartphone、umbrella、watch、key、glasses、water bottle。",
   "q": [
    [
     "請聽英文，選出你聽到的東西。",
     "umbrella",
     [
      "water bottle",
      "smartphone",
      "jacket"
     ],
     [
      "先聽有幾個音節。",
      "這個字有三個音節，開頭的母音和 up 一樣。",
      "下雨天要帶著它。"
     ],
     "正確概念：念的是 umbrella（雨傘），有三個音節，開頭的母音和 up 一樣\n破誤：「water bottle」：聽到 b 和 l 的音就選了，沒有聽清楚開頭；「smartphone」：只記得是比較長的字，沒有聽清楚開頭；「jacket」：沒有聽到前面的母音，jacket 只有兩個音節。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。",
     {
      "listen": "umbrella",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的東西。",
     "jacket",
     [
      "backpack",
      "glasses",
      "watch"
     ],
     [
      "先聽開頭的音。",
      "開頭和 Jello 的名字一樣。",
      "天氣有點冷的時候，會把它穿在外面。"
     ],
     "正確概念：念的是 jacket（外套），開頭是 j 的音，和 Jello 一樣\n破誤：「backpack」：第一個音節的母音一樣，開頭是 b 的音；「glasses」：都是兩個音節，開頭是 gl；「watch」：只有一個音節，母音也不一樣。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。",
     {
      "listen": "jacket",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "水壺",
     [
      "手錶",
      "雨傘",
      "背包"
     ],
     [
      "先聽念了幾個字。",
      "念了兩個字，第一個字是「水」。",
      "上體育課、出門玩，口渴的時候會用到它。"
     ],
     "正確概念：念的是 water bottle（水壺）：water 是水，bottle 是瓶子\n破誤：「手錶」：手錶是 watch，開頭和 water 很像；「雨傘」：雨傘是 umbrella，是一個字；「背包」：背包是 backpack，開頭是 b 的音。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。",
     {
      "listen": "water bottle",
      "rate": 0.8
     }
    ],
    [
     "「眼鏡」的英文是哪一個字？",
     "glasses",
     [
      "glass",
      "watch",
      "key"
     ],
     [
      "眼鏡有左、右兩個鏡片，英文當成複數。",
      "這個字的開頭是 gl。",
      "它有兩個音節，字尾是 -es。"
     ],
     "正確概念：眼鏡是 glasses，有兩個鏡片，所以用複數；glass 是玻璃杯\n破誤：「glass」：glass 是玻璃或玻璃杯，不是眼鏡；「watch」：watch 是手錶；「key」：key 是鑰匙。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。"
    ],
    [
     "Judy 回到家，門鎖著。她拿出一個小小的金屬東西，插進門上的洞轉一轉，門就開了。她拿的是什麼？",
     "key",
     [
      "watch",
      "smartphone",
      "umbrella"
     ],
     [
      "插進鎖孔，可以開門的是什麼？",
      "這個字很短，只有三個字母。",
      "開頭是 k 的音，後面的母音和 see 一樣。"
     ],
     "正確概念：插進鎖孔開門的是 key（鑰匙）\n破誤：「watch」：watch 是手錶，戴在手上看時間；「smartphone」：smartphone 是智慧型手機，不能插進鎖孔；「umbrella」：umbrella 是雨傘，下雨的時候用。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "雨傘是 Eric 的，眼鏡是 Wendy 的。",
     [
      "雨傘是 Eric 的，手錶是 Wendy 的。",
      "外套是 Eric 的，眼鏡是 Wendy 的。",
      "外套是 Eric 的，手錶是 Wendy 的。"
     ],
     [
      "句子說了兩樣東西，分開聽。",
      "and 前面說的是 Eric 的，後面說的是 Wendy 的。",
      "第一樣下雨天會用到，第二樣戴在臉上。"
     ],
     "正確概念：It's Eric's umbrella（是 Eric 的雨傘），they're Wendy's glasses（是 Wendy 的眼鏡）\n破誤：「雨傘是 Eric 的，手錶是 Wendy 的。」：第二樣東西聽錯了，glasses 是眼鏡；「外套是 Eric 的，眼鏡是 Wendy 的。」：第一樣東西聽錯了，umbrella 是雨傘；「外套是 Eric 的，手錶是 Wendy 的。」：人都對了，兩樣東西都聽錯了。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。",
     {
      "listen": "It's Eric's umbrella, and they're Wendy's glasses.",
      "rate": 0.85
     }
    ],
    [
     "請聽對話。撿到的手機是誰的？是什麼顏色？",
     "Sally 的，紅色",
     [
      "Sally 的，黑色",
      "Ren 的，黑色",
      "Ren 的，紅色"
     ],
     [
      "Jane 先問是不是 Ren 的，他怎麼回答？",
      "聽 It's 後面說的是誰的名字。",
      "對話裡有兩支手機、兩種顏色，要配對清楚。"
     ],
     "正確概念：Ren 說 It's Sally's smartphone. Her smartphone is red.，手機是 Sally 的，紅色\n破誤：「Sally 的，黑色」：人對了，黑色的是 Ren 自己的手機；「Ren 的，黑色」：Ren 說 No, it isn't.，這支手機不是他的；「Ren 的，紅色」：顏色對了，但是手機不是 Ren 的。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。",
     {
      "listen": "Jane: Look! Is it your smartphone, Ren? Ren: No, it isn't. My smartphone is black. Jane: Whose smartphone is it? Ren: It's Sally's smartphone. Her smartphone is red.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en4b-12",
   "z": 3,
   "name": "句型與文法",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "Whose jacket is it? It's Kevin's jacket. 認識 's 的兩種意思。",
   "q": [
    [
     "看回答，選出正確的字填入空格：「A: ____ key is it? B: It's Bob's key.」",
     "Whose",
     [
      "Who's",
      "Who",
      "Where"
     ],
     [
      "看回答：說的是地點，還是「誰的」？",
      "空格後面直接接 key，要用意思是「誰的」的字。",
      "它和 Who is 縮寫的念法一樣，但是寫法不同。"
     ],
     "正確概念：問「誰的東西」用 Whose，後面直接接東西：Whose key is it?；Who's 是 Who is 的縮寫\n破誤：「Who's」：Who's 是 Who is，念起來一樣，但意思是「誰是」；「Who」：Who 問「誰」，不能直接接東西的名稱；「Where」：Where 問地點，但是回答說的是 Bob 的。\n回頭讀：Unit 4 Grammar Tips（課本 pp.70–71）。"
    ],
    [
     "選出正確的字填入空格：「A: Whose glasses are they? B: ____ David's glasses.」",
     "They're",
     [
      "It's",
      "Their",
      "There"
     ],
     [
      "看問句最後兩個字是 are they。",
      "回答要用 They 和 be 動詞合起來。",
      "縮寫要有一撇，表示 are 少寫了一個字母。"
     ],
     "正確概念：問 Whose glasses are they?，回答 They're（They are）David's glasses.\n破誤：「It's」：問句用 are they，回答也要用 They；「Their」：Their 是「他們的」，這樣句子裡沒有 be 動詞；「There」：There 是「那裡」，這樣句子裡沒有 be 動詞。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。"
    ],
    [
     "Sally 的運動鞋在地上。有人問：「Whose sneakers are they?」要怎麼回答？",
     "They're Sally's sneakers.",
     [
      "It's Sally's sneakers.",
      "They're Sally sneakers.",
      "It's Sally sneakers."
     ],
     [
      "問句是 are they，回答要用哪一個字開頭？",
      "「Sally 的」要在名字後面加上什麼？",
      "檢查兩個地方：開頭的字，還有名字後面的 's。"
     ],
     "正確概念：sneakers 是複數的字，用 They're；「Sally 的」是 Sally's\n破誤：「It's Sally's sneakers.」：sneakers 是複數的字，要用 They；「They're Sally sneakers.」：名字後面少了 's，沒有「的」的意思；「It's Sally sneakers.」：開頭不對，也少了 's。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。"
    ],
    [
     "要問「這是誰的雨傘？」，下面哪一句英文完全正確？",
     "Whose umbrella is it?",
     [
      "Whose is umbrella it?",
      "Whose umbrella it is?",
      "Whose umbrella are it?"
     ],
     [
      "Whose 是「誰的」，後面要先接什麼？",
      "「誰的雨傘」四個字要連在一起說。",
      "接下來是 be 動詞，再接 it。"
     ],
     "正確概念：Whose 後面直接接東西，再接 is it：Whose umbrella is it?\n破誤：「Whose is umbrella it?」：Whose 後面要直接接東西，umbrella 要放在 is 的前面；「Whose umbrella it is?」：問句的 is 要放在 it 的前面；「Whose umbrella are it?」：it 是一個東西，不能用 are。\n回頭讀：Unit 4 Grammar Tips（課本 pp.70–71）。"
    ],
    [
     "下面哪一句的 's 是「……的」的意思？",
     "Jane's watch is red.",
     [
      "Jane's happy today.",
      "Jane's in the park.",
      "Jane's my good friend."
     ],
     [
      "把每一句的 's 換成 is，念念看通不通。",
      "換成 is 還通的，就是 is 的縮寫。",
      "看 's 的後面：如果直接接一樣東西，而且後面還有 is，就是「……的」。"
     ],
     "正確概念：Jane's watch is red. 是「Jane 的手錶是紅色的」。句子裡已經有 is，所以 's 是「……的」；其他三句的 's 是 is\n破誤：「Jane's happy today.」：這裡的 Jane's 是 Jane is，意思是「Jane 今天很開心」；「Jane's in the park.」：這裡的 Jane's 是 Jane is，意思是「Jane 在公園裡」；「Jane's my good friend.」：這裡的 Jane's 是 Jane is，意思是「Jane 是我的好朋友」。\n回頭讀：Unit 4 Grammar Tips（課本 pp.70–71）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "It's Wendy's jacket.",
     [
      "It's a blue jacket.",
      "She's Wendy.",
      "She's in a blue jacket."
     ],
     [
      "先聽第一個字，是問什麼、哪裡，還是誰的？",
      "回答裡要說出是「誰的」。",
      "找名字後面有 's，而且後面接東西的那一句。"
     ],
     "正確概念：Whose jacket is it? 問外套是誰的，回答 It's Wendy's jacket.\n破誤：「It's a blue jacket.」：這是在說顏色，沒有回答是誰的；「She's Wendy.」：這是在回答她是誰，不是東西是誰的；「She's in a blue jacket.」：這是在說她穿什麼，沒有回答外套是誰的。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。",
     {
      "listen": "Whose jacket is it?",
      "rate": 0.9
     }
    ],
    [
     "依上面的失物招領表，哪一句正確？",
     "They're Jane's keys.",
     [
      "They're David's glasses.",
      "It's Jane's water bottle.",
      "It's Eric's umbrella."
     ],
     [
      "先看句子說的是哪一樣東西，找到那一列。",
      "再看 's 前面的名字，和表格一樣嗎？",
      "四句都對一次：東西和名字要在同一列。"
     ],
     "正確概念：keys 那一列是 Jane，所以 They're Jane's keys. 正確\n破誤：「They're David's glasses.」：眼鏡是 Eric 的，不是 David 的；「It's Jane's water bottle.」：水壺是 Judy 的，不是 Jane 的；「It's Eric's umbrella.」：雨傘是 David 的，不是 Eric 的。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。",
     {
      "t": [
       [
        "東西",
        "是誰的"
       ],
       [
        "umbrella",
        "David"
       ],
       [
        "keys",
        "Jane"
       ],
       [
        "glasses",
        "Eric"
       ],
       [
        "water bottle",
        "Judy"
       ]
      ],
      "cap": "失物招領表"
     }
    ]
   ]
  },
  {
   "id": "en4b-13",
   "z": 3,
   "name": "發音與閱讀",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "sp、st、sk 三組開頭的音；用故事地圖整理故事（Story Map）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪兩個字母？",
     "st",
     [
      "sp",
      "sk",
      "sn"
     ],
     [
      "四個選項的第一個字母都是 s，要聽第二個音。",
      "念第二個音時，嘴唇不用閉，聲音從嘴巴出來，不是從鼻子。",
      "它在晚上的天空裡發亮。第二個音和 ten 的開頭很像。"
     ],
     "正確概念：念的是 star（星星），開頭是 st，和 storm 一樣\n破誤：「sp」：sp 開頭要閉一下嘴唇，像 spoon；「sk」：sk 開頭的第二個音在喉嚨那邊，像 sky；「sn」：sn 開頭的第二個音從鼻子出來，像 sneakers。\n回頭讀：Unit 4 Phonics（課本 pp.74–75）。",
     {
      "listen": "star",
      "rate": 0.8
     }
    ],
    [
     "請聽三個英文字。哪一個字的開頭和另外兩個不同？",
     "第二個字",
     [
      "第一個字",
      "第三個字",
      "三個字都一樣"
     ],
     [
      "三個字的第一個音都是 s，要聽 s 後面的那個音。",
      "跟著念念看：s 的後面，有的要閉一下嘴唇，有的不用。",
      "有兩個字在 s 的後面要閉嘴唇，有一個不用。不用閉的是第幾個？"
     ],
     "正確概念：念的是 spoon、sky、sport。spoon 和 sport 的開頭是 sp，sky 的開頭是 sk\n破誤：「第一個字」：第一個字是 spoon，開頭和第三個字 sport 一樣，都是 sp；「第三個字」：第三個字是 sport，開頭和第一個字 spoon 一樣，都是 sp；「三個字都一樣」：只聽到都是 s，沒有聽出第二個字 sky 的開頭是 sk。\n回頭讀：Unit 4 Phonics（課本 pp.74–75）。",
     {
      "listen": "spoon. sky. sport.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，你聽到的字是「裙子」。「____irt」的空格要填哪兩個字母？",
     "sk",
     [
      "sh",
      "st",
      "sp"
     ],
     [
      "先聽開頭：是一個音，還是兩個音連在一起？",
      "第一個音是 s。念第二個音時，嘴唇不用閉起來。",
      "念第二個音時，舌尖不用碰牙齒，聲音在喉嚨那邊。"
     ],
     "正確概念：念的是 skirt（裙子），開頭是 sk，和 ski（滑雪）一樣；shirt 是襯衫\n破誤：「sh」：填 sh 是 shirt（襯衫），開頭只有一個音；「st」：st 是 storm 的開頭，舌尖要碰到上排牙齒的後面；「sp」：sp 是 spoon 的開頭，要閉一下嘴唇。\n回頭讀：Unit 4 Phonics（課本 pp.74–75）。",
     {
      "listen": "skirt",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "storm",
     [
      "store",
      "star",
      "spoon"
     ],
     [
      "先聽開頭，再聽結尾。",
      "結尾時嘴唇要閉起來。",
      "它會帶來很大的風和雨。"
     ],
     "正確概念：念的是 storm（暴風雨）：開頭是 st，結尾是 m；store（商店）沒有 m 的音\n破誤：「store」：前面的音一樣，但結尾沒有 m 的音；「star」：開頭一樣，後面的母音不一樣；「spoon」：第二個音要閉嘴唇，結尾是 n 的音。\n回頭讀：Unit 4 Phonics（課本 pp.74–75）。",
     {
      "listen": "storm",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，是誰把雨傘還給 Jane？",
     "一個男孩",
     [
      "公車司機",
      "一個女孩",
      "Jane 的朋友"
     ],
     [
      "Jane 下車以後，誰看到了雨傘？",
      "找 sees me 那一句，前面寫的是誰？",
      "接下來那一句用 He，表示是男生。"
     ],
     "正確概念：短文說 A boy sees me. He runs to Jane …，是一個男孩追上去把雨傘還給她\n破誤：「公車司機」：故事發生在公車上，但短文沒有說到司機；「一個女孩」：短文說的是 a boy；「Jane 的朋友」：短文沒有說這個人是 Jane 的朋友。\n回頭讀：Unit 4 Reading（課本 pp.72–73）。",
     {
      "passage": "I'm a yellow umbrella. I'm Jane's umbrella. It's a rainy day, and we are on the bus. Jane gets off the bus, but she forgets me! A boy sees me. He runs to Jane and says, \"Is it your umbrella?\" Jane is happy. She says, \"Yes! Thank you!\" We go home."
     }
    ],
    [
     "把上面的短文畫成故事地圖，「發生了什麼問題」那一格，要填哪一個？",
     "Jane 把雨傘忘在公車上",
     [
      "Jane 和黃色的雨傘",
      "下雨天，在公車上",
      "一個男孩把雨傘還給了 Jane"
     ],
     [
      "故事地圖有人物、時間和地點、問題、結果。",
      "「問題」是故事裡出了什麼差錯、要解決的事。",
      "找 but 的後面：Jane 下車的時候，忘了什麼？"
     ],
     "正確概念：問題是 she forgets me，Jane 把雨傘忘在公車上；男孩還給她是結果\n破誤：「Jane 和黃色的雨傘」：這是「人物」那一格；「下雨天，在公車上」：這是「時間和地點」那一格；「一個男孩把雨傘還給了 Jane」：這是「結果」那一格。\n回頭讀：Reading Skills：Story Map（課本 pp.10–11）、Unit 4 Reading（課本 pp.72–73）。",
     {
      "passage": "I'm a yellow umbrella. I'm Jane's umbrella. It's a rainy day, and we are on the bus. Jane gets off the bus, but she forgets me! A boy sees me. He runs to Jane and says, \"Is it your umbrella?\" Jane is happy. She says, \"Yes! Thank you!\" We go home."
     }
    ],
    [
     "這題問的是課本的故事。校外教學結束，大家下車以後，是誰忘了什麼東西？",
     "Amy 忘了背包",
     [
      "Amy 忘了水壺",
      "Jello 忘了背包",
      "Jello 忘了水壺"
     ],
     [
      "老師說 Don't forget your belongings.，請大家不要忘了東西。",
      "最後大喊 Oh, no! 的是誰？",
      "她喊的是 My ...!，那是裝東西的，可以背在背上。"
     ],
     "正確概念：故事最後，Amy 大喊 Oh, no! My backpack!，她把背包忘在車上了\n破誤：「Amy 忘了水壺」：故事裡的水壺是 Boka 的，已經找到主人了；「Jello 忘了背包」：Jello 的背包一開始就有人提醒她，拿回來了；「Jello 忘了水壺」：人和東西都記錯了。\n回頭讀：Unit 4 Story（課本 pp.63–65）。"
    ]
   ]
  },
  {
   "id": "en4b-14",
   "z": 3,
   "name": "綜合複習",
   "lesson": "Review 2",
   "draft": true,
   "intro": "Unit 3～4 一起複習：衣物、隨身物品、問價錢、問東西是誰的。",
   "q": [
    [
     "它穿在腳上，外面還要再穿鞋子。左腳一隻，右腳一隻。這是什麼？",
     "socks",
     [
      "sneakers",
      "shorts",
      "skirt"
     ],
     [
      "它穿在鞋子的裡面還是外面？",
      "一次要穿兩隻，所以字尾有 s。",
      "這個字只有一個音節，中間的母音和 box 一樣。"
     ],
     "正確概念：穿在鞋子裡面的是 socks（襪子）\n破誤：「sneakers」：sneakers 就是鞋子，穿在最外面；「shorts」：shorts 是短褲，不是穿在腳掌上；「skirt」：skirt 是裙子，只有一件，不分左右。\n回頭讀：Unit 3 Vocabulary（課本 pp.52–53）。"
    ],
    [
     "它戴在手腕上，看一眼就知道現在幾點幾分。這是什麼？",
     "watch",
     [
      "glasses",
      "smartphone",
      "jacket"
     ],
     [
      "先看它戴在身體的哪裡。",
      "這個字也有「看」的意思。",
      "開頭和 water 一樣，只有一個音節。"
     ],
     "正確概念：戴在手腕上看時間的是 watch（手錶）\n破誤：「glasses」：glasses 是眼鏡，戴在臉上；「smartphone」：手機也能看時間，但不是戴在手腕上的；「jacket」：jacket 是外套，穿在身上。\n回頭讀：Unit 4 Vocabulary（課本 pp.66–67）。"
    ],
    [
     "看回答，依序選出兩個空格的字：「A: ____ sweater is it? B: It's Ren's sweater. A: ____ is it? B: It's five hundred dollars.」",
     "Whose／How much",
     [
      "Who／How much",
      "Whose／How many",
      "Who／How many"
     ],
     [
      "第一個回答說的是「Ren 的」，要問「誰的」。",
      "第二個回答有 dollars，是在說價錢。",
      "「誰的」和「誰」的寫法不一樣，注意字尾。"
     ],
     "正確概念：回答是 Ren's，用 Whose 問；回答是幾元，用 How much 問\n破誤：「Who／How much」：Who 是「誰」，後面不能直接接 sweater；「Whose／How many」：How many 問數量，但回答說的是價錢；「Who／How many」：兩個疑問詞都不對。\n回頭讀：Unit 3 Sentence（課本 pp.54–55）、Unit 4 Sentence（課本 pp.68–69）。"
    ],
    [
     "看上面的訂購單回答：「Whose shorts are blue? How much are they?」",
     "Wendy 的，180 元",
     [
      "David 的，210 元",
      "Wendy 的，210 元",
      "David 的，90 元"
     ],
     [
      "先看懂問題：問誰的什麼東西？什麼顏色？多少錢？",
      "先找到 shorts，有兩列。",
      "兩列 shorts 裡面，哪一列是 blue？"
     ],
     "正確概念：blue shorts 只有第一列：Wendy 買的，180 元\n破誤：「David 的，210 元」：David 的短褲是黑色的；「Wendy 的，210 元」：人對了，210 元是 David 短褲的價錢；「David 的，90 元」：這一列是藍色的雨傘，不是短褲。\n回頭讀：Reading Skills：Find Details（課本 pp.10–11）、Review 2（課本 pp.78–79）。",
     {
      "t": [
       [
        "誰買的",
        "東西",
        "價錢"
       ],
       [
        "Wendy",
        "blue shorts",
        "180 元"
       ],
       [
        "David",
        "black shorts",
        "210 元"
       ],
       [
        "David",
        "blue umbrella",
        "90 元"
       ],
       [
        "Jane",
        "blue sweater",
        "460 元"
       ]
      ],
      "cap": "網路商店訂購單"
     }
    ],
    [
     "請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的兩個音完全相同？",
     "第三組",
     [
      "第一組",
      "第二組",
      "三組都不相同"
     ],
     [
      "聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。",
      "有的組是第一個音不同，有的組是第二個音不同，兩個音都要注意。",
      "有一組的兩個字，s 的後面都要閉一下嘴唇。是第幾組？"
     ],
     "正確概念：第三組是 spoon 和 spin，開頭都是 sp；另外兩組的開頭都不一樣\n破誤：「第一組」：第一組是 star 和 ski，開頭是 st 和 sk；「第二組」：第二組是 train 和 drain，開頭是 tr 和 dr；「三組都不相同」：沒有聽出第三組 spoon 和 spin 的開頭都是 sp。\n回頭讀：Review 2 Write, Read, and Play（課本 p.80）。",
     {
      "listen": "One. star, ski. Two. train, drain. Three. spoon, spin.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "David 的新手錶是 400 元。",
     [
      "David 的新外套是 400 元。",
      "Eric 的新手錶是 500 元。",
      "David 的新手錶是 500 元。"
     ],
     [
      "先聽是誰的東西，再聽是什麼東西。",
      "這樣東西戴在手腕上。",
      "最後聽 hundred 前面的數字，是 four 還是 five？"
     ],
     "正確概念：David's new watch（David 的新手錶）、four hundred dollars（400 元）\n破誤：「David 的新外套是 400 元。」：東西聽錯了，watch 是手錶；「Eric 的新手錶是 500 元。」：名字和價錢都聽錯了；「David 的新手錶是 500 元。」：把 four 聽成 five。\n回頭讀：Review 2 Listen and Number（課本 p.77）。",
     {
      "listen": "It's David's new watch. It's four hundred dollars.",
      "rate": 0.85
     }
    ],
    [
     "請聽對話。Wendy 自己的鑰匙在哪裡？",
     "在 Wendy 的外套裡",
     [
      "在 Judy 的外套裡",
      "在 Wendy 的背包裡",
      "在 Judy 的背包裡"
     ],
     [
      "對話裡有兩串鑰匙，先分清楚是誰的。",
      "Wendy 說 My keys are in ...，後面是什麼？",
      "那是天氣冷的時候會穿的東西。是誰的呢？"
     ],
     "正確概念：Wendy 說 My keys are in my jacket.，她的鑰匙在自己的外套裡\n破誤：「在 Judy 的外套裡」：外套是對的，但是 Wendy 說的是 my jacket；「在 Wendy 的背包裡」：背包是 Judy 的，不是 Wendy 的；「在 Judy 的背包裡」：要放進背包的是 Judy 的鑰匙，不是 Wendy 的。\n回頭讀：Unit 4 Sentence（課本 pp.68–69）。",
     {
      "listen": "Eric: Are they your keys, Wendy? Wendy: No, they aren't. My keys are in my jacket. Eric: Whose keys are they? Wendy: They're Judy's keys. This is her backpack. Let's put the keys in it.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en4b-15",
   "z": 4,
   "name": "世界地球日",
   "lesson": "Culture & Festivals",
   "draft": true,
   "intro": "reduce、reuse、recycle 三個好習慣，還有每天可以做到的愛地球小事。",
   "q": [
    [
     "請聽英文，選出意思正確的中文。",
     "我關掉電燈和電風扇。",
     [
      "我打開電燈和電風扇。",
      "我關掉電燈和電視。",
      "我打開電燈和電視。"
     ],
     [
      "有兩句話，動作是一樣的。",
      "turn on 和 turn off 的意思相反，注意聽後面那個字。",
      "第二樣東西在天氣熱的時候會吹出風來。"
     ],
     "正確概念：turn off 是關掉，lights 是電燈，fans 是電風扇\n破誤：「我打開電燈和電風扇。」：turn on 才是打開，turn off 是關掉；「我關掉電燈和電視。」：第二樣東西聽錯了，fans 是電風扇；「我打開電燈和電視。」：動作和第二樣東西都聽錯了。\n回頭讀：Earth Day Reading（課本 pp.82–85）。",
     {
      "listen": "I turn off the lights. I turn off the fans.",
      "rate": 0.9
     }
    ],
    [
     "把用過的紙和塑膠瓶收集起來，送到工廠做成新的東西。這是 3R 裡的哪一個？",
     "recycle",
     [
      "reuse",
      "reduce",
      "promise"
     ],
     [
      "三個 R 的字，開頭都是 re-。",
      "「減少」、「再使用」、「回收」，這裡說的是哪一個？",
      "東西送去工廠重做，像繞了一圈又回來。這個字裡面有 cycle（循環）。"
     ],
     "正確概念：收集起來做成新的東西是 recycle（回收）\n破誤：「reuse」：reuse 是把同一樣東西再拿來用一次，沒有送去工廠重做；「reduce」：reduce 是減少，少用一點、少丟一點；「promise」：promise 是承諾，不是 3R 裡的字。\n回頭讀：Earth Day Vocabulary（課本 p.81）。"
    ],
    [
     "下面哪一個做法是 reuse（再使用）？",
     "把空罐子洗乾淨，拿來當筆筒",
     [
      "把空罐子壓扁，交給回收車",
      "離開教室前，把電燈關掉",
      "洗手的時候，把水開小一點"
     ],
     [
      "re- 有「再一次」的意思，use 是「使用」。",
      "找一找，哪一個做法是同一樣東西又拿來用？",
      "東西沒有丟掉，也沒有送走，換了一種用法。"
     ],
     "正確概念：空罐子沒有丟掉，換一種用法繼續用，是 reuse（再使用）\n破誤：「把空罐子壓扁，交給回收車」：這是 recycle（回收），罐子會被做成新的東西；「離開教室前，把電燈關掉」：這是 reduce（減少），少用一點電；「洗手的時候，把水開小一點」：這是 reduce（減少），少用一點水。\n回頭讀：Earth Day Vocabulary（課本 p.81）。"
    ],
    [
     "這題問的是課本的短文 Caring for the Earth。為了照顧地球，短文裡的人出門時自己帶了哪兩樣東西？",
     "a shopping bag and a water bottle",
     [
      "a shopping bag and an old jacket",
      "a plastic bag and a water bottle",
      "a lunch box and an old jacket"
     ],
     [
      "在課本短文裡找 I bring my ... 的句子，有兩句。",
      "有一樣可以裝買來的東西，不用再拿塑膠袋。",
      "另一樣可以裝水，不用再買瓶裝水。"
     ],
     "正確概念：短文說 I bring my shopping bag. 和 I bring my water bottle.，可以少用塑膠袋和塑膠瓶\n破誤：「a shopping bag and an old jacket」：購物袋對了；舊外套是送給別人的，不是帶出門用的；「a plastic bag and a water bottle」：水壺對了；自己帶購物袋，就是為了不用塑膠袋；「a lunch box and an old jacket」：短文沒有說到便當盒；舊外套是送給別人的。\n回頭讀：Earth Day Reading（課本 p.84）。"
    ],
    [
     "依上面的短文，他們在海邊做什麼？",
     "撿垃圾，把可以回收的東西收起來",
     [
      "種樹，讓海邊有更多綠色的植物",
      "撿貝殼，帶回學校做成美勞作品",
      "賣瓶裝水，把賺到的錢捐出去"
     ],
     [
      "找出 picks up（撿起來）這兩個字，出現了兩次。",
      "Ren 和 Judy 撿起來的是什麼東西？",
      "We can recycle them. 這一句說那些東西可以怎麼處理？"
     ],
     "正確概念：Ren 撿塑膠瓶，Judy 撿罐子和紙，We can recycle them.（可以拿去回收）\n破誤：「種樹，讓海邊有更多綠色的植物」：種樹是課本短文說的，上面這篇沒有；「撿貝殼，帶回學校做成美勞作品」：他們撿的是瓶子、罐子和紙，不是貝殼；「賣瓶裝水，把賺到的錢捐出去」：短文說 We don't buy water.，沒有賣水。\n回頭讀：Earth Day Reading（課本 pp.82–85）。",
     {
      "passage": "Today is Earth Day. My class is at the beach. Ren picks up plastic bottles. Judy picks up cans and paper. We can recycle them. We don't buy water. We bring our water bottles. The beach is clean now. We are tired, but we are happy!"
     }
    ],
    [
     "David 的房間常常沒有人，電燈卻一直亮著。他想寫一個地球日的承諾，改掉這個習慣。哪一句最適合？",
     "I promise I will turn off the lights.",
     [
      "I promise I will turn on the lights.",
      "I promise I will recycle paper.",
      "I promise I will bring my water bottle."
     ],
     [
      "先想一想，David 的問題是什麼？",
      "四句都有 I promise I will，要看後面的做法。",
      "和電燈有關的有兩句，一句是打開，一句是關掉。"
     ],
     "正確概念：他忘了關燈，承諾要寫 turn off the lights（關掉電燈）\n破誤：「I promise I will turn on the lights.」：turn on 是打開，這樣會更浪費電；「I promise I will recycle paper.」：回收紙也很好，但是改不掉忘記關燈的習慣；「I promise I will bring my water bottle.」：帶水壺也很好，但是和電燈沒有關係。\n回頭讀：Earth Day Promise（課本 pp.86–87）。"
    ],
    [
     "請聽對話。Bob 在家裡做了什麼照顧地球的事？",
     "回收紙",
     [
      "把舊衣服送給別人",
      "走路上學",
      "搭公車上學"
     ],
     [
      "先分清楚哪一句是 Bob 說的。",
      "Bob 說了兩件事，只有一件是 at home。",
      "聽 at home 前面的那個動作，是 3R 裡的一個字。"
     ],
     "正確概念：Bob 說 I recycle paper at home.，他在家裡回收紙\n破誤：「把舊衣服送給別人」：這是 Sally 做的事；「走路上學」：這也是 Bob 做的，但不是在家裡做的事；「搭公車上學」：這是 Sally 做的事，也不是在家裡。\n回頭讀：Earth Day Reading（課本 pp.82–85）。",
     {
      "listen": "Sally: I go to school by bus. How about you, Bob? Bob: I walk to school, and I recycle paper at home. Sally: Good! I give away my old clothes. Bob: Great! Let's take good care of the Earth.",
      "rate": 0.9
     }
    ]
   ]
  }
 ]
};
