// 國小全科練習平台 — en6b（六下英語・康軒 Wonder World 10）
// 題目：依康軒六下英語教師手冊（教學篇）各單元的學習重點自行編寫；聽力對話與閱讀短文皆為原創。Claude Code 出題（2026-12-23）。
// 規劃：docs/六下英語題庫規劃書-2026-12-23.md。共 15 關；草寫、Reader's Theater、書末 Tenses（課本標 Optional）不出題。
// zones：主題地名 2026-12-23 老師同意，都用現有地形。
// levels[].q 為位置陣列：[題幹, 正解, [干擾x3], [提示x3], 詳解, 附件?]；由 tools/assemble.mjs 從 drafts/en6b/en6b-questions-*.json 組裝，不要手改。
const EN6B = {
 "id": "en6b",
 "subj": "英語",
 "pub": "康軒",
 "sem": "六下",
 "grade": 6,
 "note": "題目依康軒六下英語（Wonder World 10）各單元的學習重點自行編寫；聽力由瀏覽器英語語音朗讀，情境、對話與短文皆為原創。",
 "zones": [
  {
   "name": "運動競技場",
   "unit": "Unit 1 Sports",
   "terrain": "arena"
  },
  {
   "name": "週末野餐林",
   "unit": "Unit 2 Weekend Plans",
   "terrain": "forest"
  },
  {
   "name": "環球美食街",
   "unit": "Unit 3 Food Fair",
   "terrain": "street"
  },
  {
   "name": "五味夜市",
   "unit": "Unit 4 Potluck",
   "terrain": "nightmarket"
  },
  {
   "name": "世界慶典廣場",
   "unit": "Culture & Festivals",
   "terrain": "fest"
  }
 ],
 "levels": [
  {
   "id": "en6b-01",
   "z": 0,
   "name": "字彙與聽力",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "六種球類運動：baseball、badminton、volleyball、table tennis、soccer、tennis。",
   "q": [
    [
     "請聽英文，選出你聽到的運動。",
     "volleyball",
     [
      "baseball",
      "basketball",
      "badminton"
     ],
     [
      "先聽結尾，再聽開頭。",
      "開頭的音，上排牙齒輕輕碰到下唇，喉嚨會振動。",
      "有三個字的開頭要先閉起嘴唇，只有這個字不用。"
     ],
     "正確概念：念的是 volleyball（排球），開頭是 v 的音；baseball、basketball、badminton 開頭都是 b 的音\n破誤：「baseball」：結尾都是 ball，只聽結尾就作答；「basketball」：結尾都是 ball，沒聽清楚前面；「badminton」：記得有三個音節，但沒聽出開頭和結尾。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。",
     {
      "listen": "volleyball",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的運動。",
     "table tennis",
     [
      "tennis",
      "tee ball",
      "badminton"
     ],
     [
      "先數一數，一共念了幾個字。",
      "念了兩個字，再聽第二個字是什麼。",
      "第一個字是一種家具。"
     ],
     "正確概念：念的是 table tennis（桌球）。前面多了 table（桌子），就和 tennis（網球）不一樣\n破誤：「tennis」：只聽到後面的 tennis，漏了前面還有一個字；「tee ball」：聽到開頭是 t 的音就選了；「badminton」：只聽到結尾有 n 的音，沒聽出這是兩個字。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。",
     {
      "listen": "table tennis",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "羽毛球",
     [
      "棒球",
      "籃球",
      "網球"
     ],
     [
      "注意聽結尾有沒有 ball。",
      "這個字的結尾沒有 ball。",
      "故事裡的 Kevin 喜歡這種運動，他的殺球很厲害。"
     ],
     "正確概念：念的是 badminton（羽毛球）\n破誤：「棒球」：棒球是 baseball，開頭也是 b 的音；「籃球」：籃球是 basketball，開頭的音很像；「網球」：網球是 tennis，同樣要拿球拍。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。",
     {
      "listen": "badminton",
      "rate": 0.8
     }
    ],
    [
     "「足球」的英文是哪一個？",
     "soccer",
     [
      "volleyball",
      "baseball",
      "tennis"
     ],
     [
      "想一想哪一種運動主要用腳踢。",
      "這個字的結尾沒有 ball。",
      "它的開頭是 s 的音。"
     ],
     "正確概念：足球是 soccer，主要用腳踢球\n破誤：「volleyball」：volleyball 是用手打的排球；「baseball」：baseball 是用球棒打的棒球；「tennis」：tennis 是用球拍打的網球。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。"
    ],
    [
     "兩個人站在大球場的兩邊，各拿一支球拍，把一顆黃綠色、會彈跳的球打過網。場上沒有桌子。這是哪一種運動？",
     "tennis",
     [
      "table tennis",
      "badminton",
      "volleyball"
     ],
     [
      "把線索找出來：用什麼打？球長什麼樣子？",
      "要拿球拍，球會彈跳，又沒有桌子。",
      "把桌球的英文拿掉「桌子」，就是它。"
     ],
     "正確概念：在大球場上用球拍打黃綠色的球，是 tennis（網球）\n破誤：「table tennis」：桌球要在桌子上打，說明裡沒有桌子；「badminton」：羽毛球打的是羽毛做的球，不會彈跳；「volleyball」：排球是用手打，不拿球拍。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "媽媽喜歡打棒球，我喜歡踢足球。",
     [
      "媽媽喜歡打籃球，我喜歡踢足球。",
      "媽媽喜歡打棒球，我喜歡打排球。",
      "媽媽喜歡打籃球，我喜歡打排球。"
     ],
     [
      "句子說了兩個人，分開聽。",
      "but 前面說媽媽，but 後面說我。",
      "前面的運動有幾個音節？後面的運動，結尾聽得到 ball 嗎？"
     ],
     "正確概念：媽媽喜歡 baseball（棒球），我喜歡 soccer（足球）\n破誤：「媽媽喜歡打籃球，我喜歡踢足球。」：把 baseball 聽成 basketball；「媽媽喜歡打棒球，我喜歡打排球。」：前半句聽對了，但沒聽清楚 but 後面的運動；「媽媽喜歡打籃球，我喜歡打排球。」：兩種運動都沒有聽清楚。\n回頭讀：Unit 1 Sentence A（課本 p.12）。",
     {
      "listen": "My mom likes to play baseball, but I like to play soccer.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Zoe 喜歡做什麼運動？",
     "排球",
     [
      "網球",
      "羽毛球",
      "桌球"
     ],
     [
      "先分清楚哪一句是 Zoe 說的。",
      "Zoe 先說 No，後面才說她喜歡什麼。",
      "她喜歡的運動結尾是 ball。"
     ],
     "正確概念：Zoe 說 I like to play volleyball.，她喜歡打排球\n破誤：「網球」：這是 Peter 問的運動，Zoe 回答 No；「羽毛球」：這是 Peter 自己喜歡的運動；「桌球」：對話裡說的是 tennis，不是 table tennis，而且 Zoe 不喜歡。\n回頭讀：Unit 1 Sentence B（課本 p.13）。",
     {
      "listen": "Peter: Do you like to play tennis, Zoe? Zoe: No, I don't. I like to play volleyball. What about you? Peter: I like to play badminton.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-02",
   "z": 0,
   "name": "句型與文法",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "What sports do you like to play? I like to play baseball. Do you like to play …? Yes, I do. / No, I don't. 分清楚 play 和 go。",
   "q": [
    [
     "選出正確的字填入空格：「My sister ____ table tennis.」",
     "likes to play",
     [
      "like to play",
      "likes to plays",
      "like to plays"
     ],
     [
      "先看主詞是「我」還是「別人」。",
      "My sister 可以換成 she，第一個動詞要跟著變。",
      "再看 to 後面的動詞，要用原形。"
     ],
     "正確概念：主詞 My sister 是第三人稱單數，用 likes；後面接 to 加原形動詞 play\n破誤：「like to play」：My sister 是一個人，like 要加 s；「likes to plays」：to 後面的 play 用原形，不加 s；「like to plays」：s 加錯位置，要加在 like，不是 play。\n回頭讀：Unit 1 Sentence A（課本 p.12）、Sentence Practice（課本 p.14）。"
    ],
    [
     "選出正確的字填入空格：「What sports ____ Cindy like to play?」",
     "does",
     [
      "do",
      "is",
      "are"
     ],
     [
      "句子裡已經有動詞 like，所以要找一個助動詞。",
      "Cindy 是一個人，可以換成 she。",
      "問 they 的時候用 do；換成問 she，要用哪一個？"
     ],
     "正確概念：Cindy 是第三人稱單數，問句用 does，後面的 like 用原形\n破誤：「do」：do 用在 you、we、they，Cindy 是一個人；「is」：句子裡已經有動詞 like，不能再用 is 來問；「are」：句子裡已經有動詞 like，不能用 are 來問。\n回頭讀：Unit 1 Story：Let's Find Out（課本 p.9）。"
    ],
    [
     "Danny 不喜歡足球，他喜歡棒球。有人問他：「Do you like to play soccer?」他要怎麼回答？",
     "No, I don't. I like to play baseball.",
     [
      "Yes, I do. I like to play baseball.",
      "No, I don't. I like to play soccer.",
      "Yes, I do. I like to play soccer."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "後面那一句要說出他真正喜歡的運動。",
      "他喜歡的運動要用球棒打。"
     ],
     "正確概念：不喜歡就先說 No, I don't.，再說出自己喜歡的運動：I like to play baseball.\n破誤：「Yes, I do. I like to play baseball.」：他不喜歡足球，不能回答 Yes；「No, I don't. I like to play soccer.」：說了不喜歡，後面卻又說喜歡足球；「Yes, I do. I like to play soccer.」：這是喜歡足球的人才會說的。\n回頭讀：Unit 1 Sentence B（課本 p.13）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "Does he like to play volleyball?",
     [
      "Does he likes to play volleyball?",
      "Do he like to play volleyball?",
      "Do he likes to play volleyball?"
     ],
     [
      "先看開頭：he 要配哪一個助動詞？",
      "再看 like：助動詞後面的動詞要用什麼形式？",
      "這一句的 s 已經在 Does 上了，後面的 like 用原形。"
     ],
     "正確概念：he 用 Does 開頭；Does 後面的動詞用原形 like\n破誤：「Does he likes to play volleyball?」：前面已經有 Does，like 不能再加 s；「Do he like to play volleyball?」：he 要用 Does 來問；「Do he likes to play volleyball?」：Do 和 likes 都用錯了。\n回頭讀：Unit 1 Sentence Practice（課本 p.14）。"
    ],
    [
     "依序選出兩個空格的字：「On Sundays, I like to ____ hiking and ____ badminton.」",
     "go／play",
     [
      "play／go",
      "go／go",
      "play／play"
     ],
     [
      "看空格後面的字：哪一個是休閒活動？哪一個是球類運動？",
      "想想 swimming、camping 前面用哪個字，baseball、tennis 前面又用哪個字。",
      "球類運動用的字，也有「玩」的意思。"
     ],
     "正確概念：hiking、swimming、camping 等休閒活動常搭配 go；badminton、tennis 等球類運動搭配 play\n破誤：「play／go」：兩個字放反了；「go／go」：badminton 是球類運動，不用 go；「play／play」：hiking 是休閒活動，搭配 go，不用 play。\n回頭讀：Unit 1 Grammar Tips（課本 p.12）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "I like to play tennis.",
     [
      "I like to watch tennis.",
      "Yes, she likes to play tennis.",
      "She likes to play tennis."
     ],
     [
      "先聽問句想知道什麼。",
      "要回答自己喜歡從事的運動，不是別人的。",
      "從 I 開始回答，再注意動詞是「打」還是「看」。"
     ],
     "正確概念：問 What sports do you like to play?，要說出自己喜歡從事的運動：I like to play tennis.\n破誤：「I like to watch tennis.」：watch 是看比賽，問的是喜歡「打」什麼運動；「Yes, she likes to play tennis.」：問的是 you（你），不是 she（她）；「She likes to play tennis.」：問的是 you，要說自己，不是說她。\n回頭讀：Unit 1 Sentence A（課本 p.12）。",
     {
      "listen": "What sports do you like to play?",
      "rate": 0.9
     }
    ],
    [
     "依上面的表格，哪一句正確？",
     "David doesn't like to play tennis.",
     [
      "Kate likes to play baseball.",
      "Zoe doesn't like to play baseball.",
      "Kate doesn't like to play tennis."
     ],
     [
      "先看句子說的是誰，找到那一列。",
      "再看句子是 likes 還是 doesn't like，找到那一欄。",
      "一句一句對：人、喜歡或不喜歡、運動，三樣都要對。"
     ],
     "正確概念：David 那一列，「不喜歡」是 tennis，所以 David doesn't like to play tennis. 正確\n破誤：「Kate likes to play baseball.」：baseball 在 Kate 的「不喜歡」那一欄；「Zoe doesn't like to play baseball.」：baseball 在 Zoe 的「喜歡」那一欄；「Kate doesn't like to play tennis.」：tennis 在 Kate 的「喜歡」那一欄。\n回頭讀：Unit 1 Sentence Practice（課本 p.14）。",
     {
      "t": [
       [
        "名字",
        "喜歡",
        "不喜歡"
       ],
       [
        "Zoe",
        "baseball",
        "soccer"
       ],
       [
        "David",
        "soccer",
        "tennis"
       ],
       [
        "Kate",
        "tennis",
        "baseball"
       ]
      ],
      "cap": "運動小調查"
     }
    ]
   ]
  },
  {
   "id": "en6b-03",
   "z": 0,
   "name": "發音與閱讀",
   "lesson": "Unit 1",
   "draft": true,
   "intro": "短母音 a、e、i、o、u；讀短文，想一想作者為什麼要寫（Author's Purpose）。",
   "q": [
    [
     "請聽英文，中間的母音是哪一個字母？",
     "u",
     [
      "a",
      "e",
      "o"
     ],
     [
      "先跟著念一次，注意中間的音。",
      "嘴巴只要輕輕打開，音很短。",
      "嘴巴放鬆、短短地發聲，像肚子被輕輕碰到時發出的聲音。"
     ],
     "正確概念：念的是 hug（擁抱），中間是短音 u，和 sun、bug 一樣\n破誤：「a」：短音 a 嘴巴張得比較大，像 cat；「e」：短音 e 嘴巴往兩邊開，像 jet；「o」：短音 o 嘴巴張得很開，像說「啊」，例如 box。\n回頭讀：Unit 1 Phonics Sound It Out（課本 p.18）。",
     {
      "listen": "hug",
      "rate": 0.8
     }
    ],
    [
     "請聽三個英文字。哪一個字中間的母音和另外兩個不同？",
     "第三個字",
     [
      "第一個字",
      "第二個字",
      "三個字都一樣"
     ],
     [
      "每個字只注意中間的音，可以按「慢速播放」。",
      "跟著念念看：念中間的音時，嘴巴打開的大小一樣嗎？",
      "有一個字的母音，嘴巴開得比較小。是第幾個字？"
     ],
     "正確概念：念的是 pet、red、pig。pet 和 red 都是短音 e，pig 是短音 i\n破誤：「第一個字」：第一個字是 pet，母音和第二個字 red 一樣，都是短音 e；「第二個字」：第二個字是 red，母音和第一個字 pet 一樣，都是短音 e；「三個字都一樣」：沒有聽出第三個字 pig 的母音是短音 i。\n回頭讀：Unit 1 Phonics Sound It Out（課本 p.18）。",
     {
      "listen": "pet. red. pig.",
      "rate": 0.75
     }
    ],
    [
     "請聽三個英文字。哪一個字中間的母音和 box 一樣？",
     "第二個字",
     [
      "第一個字",
      "第三個字",
      "三個字都不是"
     ],
     [
      "先自己念 box，記住中間的音。",
      "念 box 中間的音，嘴巴要張得很開。",
      "聽一個字，就跟著念一次。哪一個字的嘴巴也張得一樣開？"
     ],
     "正確概念：念的是 hug、sock、jet。sock 和 box 中間都是短音 o\n破誤：「第一個字」：第一個字是 hug，母音是短音 u；「第三個字」：第三個字是 jet，母音是短音 e；「三個字都不是」：沒有聽出第二個字 sock 的母音和 box 一樣。\n回頭讀：Unit 1 Phonics Sound It Out（課本 p.18）。",
     {
      "listen": "hug. sock. jet.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "bag",
     [
      "big",
      "bug",
      "tag"
     ],
     [
      "先聽開頭，再聽中間。",
      "開頭要先閉起嘴唇，再分清楚中間的母音。",
      "念中間的音時，嘴巴往兩邊張大，下巴往下。"
     ],
     "正確概念：念的是 bag（袋子）：b 的音加上短音 a 和 g\n破誤：「big」：開頭和結尾一樣，中間是短音 i；「bug」：開頭和結尾一樣，中間是短音 u；「tag」：母音和結尾一樣，開頭是 t 的音。\n回頭讀：Unit 1 Phonics Sound It Out（課本 p.18）。",
     {
      "listen": "bag",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，打躲避球（dodgeball）需要什麼？",
     "軟的球",
     [
      "球拍",
      "球棒",
      "球網"
     ],
     [
      "在短文裡找 need 這個字。",
      "有一句是 don't need，另一句是 only need，不要看反了。",
      "看 You only need 後面寫了什麼。"
     ],
     "正確概念：短文說 You only need soft balls and good friends.，需要軟的球和好朋友\n破誤：「球拍」：短文說 You don't need a racket，不需要球拍；「球棒」：短文說 You don't need a racket or a bat，不需要球棒；「球網」：短文沒有提到球網。\n回頭讀：Unit 1 Writing：More Words（課本 p.15）。",
     {
      "passage": "Dodgeball is a fun team sport. Two teams play on one court. You throw soft balls at the other team. Can you move fast? Then the balls can't hit you! You don't need a racket or a bat. You only need soft balls and good friends. Our dodgeball team plays every Friday after school. Come and join us!"
     }
    ],
    [
     "上面這篇短文，作者最主要的用意是什麼？",
     "介紹躲避球，邀請同學來參加",
     [
      "比較躲避球和棒球哪個比較好玩",
      "提醒同學打躲避球時不要受傷",
      "記錄上星期五躲避球比賽的結果"
     ],
     [
      "想一想作者希望讀的人看完以後做什麼。",
      "前面大多在說明這項運動，再看最後一句。",
      "最後一句 Come and join us! 是在對讀者說話。"
     ],
     "正確概念：前面介紹躲避球怎麼玩，最後說 Come and join us!，作者想介紹這項運動並邀請大家加入\n破誤：「比較躲避球和棒球哪個比較好玩」：短文只提到不用球棒，沒有比較兩種運動；「提醒同學打躲避球時不要受傷」：短文說球是軟的，但沒有提醒受傷的事；「記錄上星期五躲避球比賽的結果」：短文說每週五練習，沒有寫比賽結果。\n回頭讀：Reading Skills：Author's Purpose（課本 p.4）、Unit 1 Reading（課本 pp.16–17）。",
     {
      "passage": "Dodgeball is a fun team sport. Two teams play on one court. You throw soft balls at the other team. Can you move fast? Then the balls can't hit you! You don't need a racket or a bat. You only need soft balls and good friends. Our dodgeball team plays every Friday after school. Come and join us!"
     }
    ],
    [
     "這題問的是課本的故事。Unit 1 的故事裡，怎麼介紹 Emma？",
     "她來自印度，喜歡打桌球",
     [
      "她來自印度，喜歡打羽毛球",
      "她來自日本，喜歡打桌球",
      "她來自日本，喜歡打羽毛球"
     ],
     [
      "回想影片裡 Emma 站在哪裡、手上拿什麼。",
      "故事說 She can move very fast.，她是這項運動的高手。",
      "她的運動要用桌子；她的國家以咖哩聞名。"
     ],
     "正確概念：故事說 She's from India. … She likes to play table tennis.，Emma 來自印度，喜歡打桌球\n破誤：「她來自印度，喜歡打羽毛球」：喜歡羽毛球的是 Kevin；「她來自日本，喜歡打桌球」：運動對了，但她不是從日本來的；「她來自日本，喜歡打羽毛球」：國家和運動都記錯了。\n回頭讀：Unit 1 Story（課本 p.8）。"
    ]
   ]
  },
  {
   "id": "en6b-04",
   "z": 1,
   "name": "字彙與聽力",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "六種週末活動：have a haircut、have a party、have a picnic、stay at home、study in the library、take a trip。",
   "q": [
    [
     "請聽英文，選出你聽到的活動。",
     "have a picnic",
     [
      "have a party",
      "have a haircut",
      "take a trip"
     ],
     [
      "先聽最後一個字。",
      "最後一個字的開頭是 p 的音，再聽它的結尾。",
      "最後一個字的結尾是 k 的音。"
     ],
     "正確概念：念的是 have a picnic（野餐）；party 的結尾沒有 k 的音\n破誤：「have a party」：最後一個字開頭都是 p，沒聽完就作答；「have a haircut」：聽到 have a 就選了，沒聽清楚最後的字；「take a trip」：只聽到中間的 a，沒聽出第一個字。\n回頭讀：Unit 2 Vocabulary（課本 pp.22–23）。",
     {
      "listen": "have a picnic",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的活動。",
     "take a trip",
     [
      "take a walk",
      "have a party",
      "stay at home"
     ],
     [
      "先聽第一個字的開頭。",
      "再聽最後一個字。",
      "最後一個字的開頭是 t 和 r 連在一起的音。"
     ],
     "正確概念：念的是 take a trip（旅行）；take a walk 是散步\n破誤：「take a walk」：前兩個字一樣，沒聽清楚最後的字；「have a party」：只聽到中間的 a，第一個字聽錯了；「stay at home」：把 take 聽成母音相同的 stay。\n回頭讀：Unit 2 Vocabulary（課本 pp.22–23）。",
     {
      "listen": "take a trip",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "剪頭髮",
     [
      "洗頭髮",
      "舉辦派對",
      "去野餐"
     ],
     [
      "先聽最後一個字。",
      "最後一個字可以分成兩個小字。",
      "後面的小字是用剪刀做的動作。"
     ],
     "正確概念：念的是 have a haircut。hair 是頭髮，cut 是剪，合起來是剪頭髮\n破誤：「洗頭髮」：聽到 hair 就想到頭髮，沒注意後面是 cut；「舉辦派對」：舉辦派對是 have a party；「去野餐」：野餐是 have a picnic。\n回頭讀：Unit 2 Vocabulary（課本 pp.22–23）。",
     {
      "listen": "have a haircut",
      "rate": 0.8
     }
    ],
    [
     "「待在家裡」的英文是哪一個？",
     "stay at home",
     [
      "study at home",
      "study in the library",
      "stay in the library"
     ],
     [
      "分成兩部分想：「待在」和「家裡」。",
      "「待在」和「讀書」的英文開頭都是 st，要分清楚。",
      "「待在」的英文和 play、day 的母音一樣。"
     ],
     "正確概念：stay 是待著、留著，at home 是在家\n破誤：「study at home」：study 是讀書，這是「在家讀書」；「study in the library」：動詞和地點都不對，這是「在圖書館讀書」；「stay in the library」：動詞對了，但地點是圖書館。\n回頭讀：Unit 2 Vocabulary（課本 pp.22–23）。"
    ],
    [
     "快要期中考了，Betty 想找一個安靜、又有很多書的地方準備考試。選出最合適的字填入：「She's going to ____.」",
     "study in the library",
     [
      "have a party",
      "take a trip",
      "have a haircut"
     ],
     [
      "先找出情境的重點：安靜、很多書、準備考試。",
      "想一想哪個地方有很多書。",
      "故事裡的 Amy 也打算去那裡。"
     ],
     "正確概念：安靜又有很多書的地方是 library（圖書館），study in the library 是在圖書館讀書\n破誤：「have a party」：派對很熱鬧，不適合準備考試；「take a trip」：旅行時很難準備考試；「have a haircut」：剪頭髮和準備考試沒有關係。\n回頭讀：Unit 2 Vocabulary（課本 p.23）、Story（課本 p.21）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Tony 今晚要舉辦派對。",
     [
      "Tony 明天要舉辦派對。",
      "Tony 今晚要去野餐。",
      "Tony 明天要去野餐。"
     ],
     [
      "先聽活動，再聽句子最後的時間。",
      "活動和時間的字，開頭都有很像的字，要聽到最後。",
      "時間的字後半是 night。"
     ],
     "正確概念：have a party 是舉辦派對，tonight 是今晚\n破誤：「Tony 明天要舉辦派對。」：把 tonight 聽成 tomorrow；「Tony 今晚要去野餐。」：把 party 聽成 picnic；「Tony 明天要去野餐。」：時間和活動都沒聽清楚。\n回頭讀：Unit 2 Sentence A（課本 p.24）。",
     {
      "listen": "Tony is going to have a party tonight.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Kate 明天要做什麼？",
     "和家人去旅行",
     [
      "自己去剪頭髮",
      "和家人去野餐",
      "和 Paul 去剪頭髮"
     ],
     [
      "先分清楚誰問、誰答。",
      "Kate 最後一句才說自己的計畫。",
      "注意最後的 with 後面是誰。"
     ],
     "正確概念：Kate 說 I'm going to take a trip with my family.，她要和家人去旅行\n破誤：「自己去剪頭髮」：要剪頭髮的是 Paul；「和家人去野餐」：聽到和家人一起，但把 trip 聽成 picnic；「和 Paul 去剪頭髮」：剪頭髮是 Paul 自己的計畫，Kate 沒有要一起去。\n回頭讀：Unit 2 Sentence A（課本 p.24）。",
     {
      "listen": "Kate: What are you going to do tomorrow, Paul? Paul: I'm going to have a haircut. What about you? Kate: I'm going to take a trip with my family.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-05",
   "z": 1,
   "name": "句型與文法",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "What are you going to do tomorrow? I'm going to have a picnic. 看時間詞，分清楚過去、現在和未來。",
   "q": [
    [
     "選出正確的字填入空格：「Danny ____ have a picnic tomorrow.」",
     "is going to",
     [
      "are going to",
      "is going",
      "are going"
     ],
     [
      "先看主詞 Danny，要用哪個 be 動詞？",
      "再看 going 後面還有沒有字。",
      "going 和後面的動詞中間，要有一個小字連起來。"
     ],
     "正確概念：說未來的計畫用 be going to 加原形動詞；Danny 是一個人，用 is\n破誤：「are going to」：Danny 是一個人，不用 are；「is going」：going 和 have 中間少了 to；「are going」：be 動詞用錯，也少了 to。\n回頭讀：Unit 2 Sentence A（課本 p.24）、Grammar Tips（課本 p.25）。"
    ],
    [
     "選出正確的字填入空格：「____ they going to take a trip next week?」",
     "Are",
     [
      "Do",
      "Is",
      "Did"
     ],
     [
      "看到 going to，前面要用哪一類的字？",
      "要用 be 動詞，再看主詞 they。",
      "把問句變成直述句：They ____ going to …，空格要填什麼？"
     ],
     "正確概念：be going to 的問句把 be 動詞放到最前面；they 用 Are\n破誤：「Do」：後面有 going to，要用 be 動詞來問，不用 Do；「Is」：they 是兩個人以上，不用 Is；「Did」：next week 是未來，而且後面有 going to，不用 Did。\n回頭讀：Unit 2 Sentence B（課本 p.25）。"
    ],
    [
     "Cindy 今晚沒有要辦派對，她要待在家裡。有人問她：「Are you going to have a party tonight?」她要怎麼回答？",
     "No, I'm not. I'm going to stay at home.",
     [
      "Yes, I am. I'm going to stay at home.",
      "No, I'm not. I'm going to have a party.",
      "Yes, I am. I'm going to have a party."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "再看後面那一句是不是她真正的計畫。",
      "她的計畫是哪裡都不去。"
     ],
     "正確概念：沒有要辦派對，先說 No, I'm not.，再說自己的計畫：I'm going to stay at home.\n破誤：「Yes, I am. I'm going to stay at home.」：她沒有要辦派對，不能回答 Yes；「No, I'm not. I'm going to have a party.」：說了沒有，後面卻又說要辦派對；「Yes, I am. I'm going to have a party.」：這是要辦派對的人才會說的。\n回頭讀：Unit 2 Sentence B（課本 p.25）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "She is going to study in the library.",
     [
      "She is going to studies in the library.",
      "She going to study in the library.",
      "She going to studies in the library."
     ],
     [
      "先看 going 前面有沒有少字。",
      "再看 to 後面的動詞是什麼形式。",
      "She 後面要有 be 動詞；to 後面的動詞不用變化。"
     ],
     "正確概念：She 後面要有 is；going to 後面用原形動詞 study\n破誤：「She is going to studies in the library.」：to 後面要用原形動詞，不加 s 或 es；「She going to study in the library.」：going 前面少了 be 動詞；「She going to studies in the library.」：少了 be 動詞，動詞也不是原形。\n回頭讀：Unit 2 Sentence A（課本 p.24）、Grammar Tips（課本 p.25）。"
    ],
    [
     "依序選出兩個空格的時間：「____, I stayed at home. ____, I'm going to have a picnic.」",
     "Last Friday／Next week",
     [
      "Last Friday／Last week",
      "Next Friday／Next week",
      "Next Friday／Last week"
     ],
     [
      "先看兩句的動詞，哪一句已經發生、哪一句還沒？",
      "stayed 有 -ed，going to 是打算要做。",
      "last 是「上一個」，next 是「下一個」。"
     ],
     "正確概念：stayed 是過去式，配 Last Friday；I'm going to 是未來，配 Next week\n破誤：「Last Friday／Last week」：I'm going to 說的是未來，不能配 Last week；「Next Friday／Next week」：stayed 說的是過去，不能配 Next Friday；「Next Friday／Last week」：過去和未來放反了。\n回頭讀：Unit 2 Grammar Tips（課本 p.25）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "I'm going to have a haircut.",
     [
      "Yes, I am. I have a haircut.",
      "He had a haircut yesterday.",
      "He is going to have a haircut."
     ],
     [
      "先聽第一個字，再聽最後的時間。",
      "問的是還沒做的事，回答也要用一樣的句型。",
      "問「你」，就用「我」開頭回答。"
     ],
     "正確概念：問 What are you going to do …?，用 I'm going to … 說出自己的計畫\n破誤：「Yes, I am. I have a haircut.」：這是在回答是不是，沒有說出打算做什麼；「He had a haircut yesterday.」：問的是「你」今天下午的計畫，這句說的是他昨天做的事；「He is going to have a haircut.」：問的是 you，要說自己，不是說他。\n回頭讀：Unit 2 Sentence A（課本 p.24）。",
     {
      "listen": "What are you going to do this afternoon?",
      "rate": 0.9
     }
    ],
    [
     "依上面的計畫表，哪一句正確？",
     "He is going to have a picnic tomorrow.",
     [
      "He is going to take a trip tomorrow.",
      "He is going to take a trip this afternoon.",
      "He is going to have a picnic next week."
     ],
     [
      "先看每一句最後的時間。",
      "在表格找到那個時間，再看右邊的計畫。",
      "活動和時間要在同一列。"
     ],
     "正確概念：表格裡 tomorrow 那一列是 have a picnic\n破誤：「He is going to take a trip tomorrow.」：旅行是 next week 的計畫；「He is going to take a trip this afternoon.」：今天下午的計畫是去圖書館讀書；「He is going to have a picnic next week.」：野餐是 tomorrow 的計畫。\n回頭讀：Unit 2 Sentence Practice（課本 p.26）。",
     {
      "t": [
       [
        "時間",
        "Paul 的計畫"
       ],
       [
        "this afternoon",
        "study in the library"
       ],
       [
        "tomorrow",
        "have a picnic"
       ],
       [
        "next week",
        "take a trip"
       ]
      ],
      "cap": "Paul 的計畫表"
     }
    ]
   ]
  },
  {
   "id": "en6b-06",
   "z": 1,
   "name": "發音與閱讀",
   "lesson": "Unit 2",
   "draft": true,
   "intro": "長母音 a、e、i、o、u；用疑問詞 Who、What、Where、When 找出短文的重點（Question Words）。",
   "q": [
    [
     "請聽英文，這個字的母音，聽起來像哪一個字母的名字？",
     "O",
     [
      "A",
      "E",
      "I"
     ],
     [
      "長母音念起來就像字母自己的名字。",
      "注意念的時候，嘴巴的形狀有沒有變圓。",
      "這個音和 home 的母音一樣。"
     ],
     "正確概念：念的是 boat（船），oa 念長音 o，和 home、row 一樣\n破誤：「A」：長音 a 像 cake 的母音；「E」：長音 e 像 tea 的母音；「I」：長音 i 像 lime 的母音。\n回頭讀：Unit 2 Phonics Sound It Out（課本 p.30）。",
     {
      "listen": "boat",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字的母音念法和其他三個不同？可以按喇叭聽每個字。",
     "pet",
     [
      "tea",
      "cheese",
      "Pete"
     ],
     [
      "每個字都聽一次，不要只看字母。",
      "有三個字念長音 e，只是拼法不同。",
      "有三個字的母音可以拉長，只有一個字的母音短短的。"
     ],
     "正確概念：tea、cheese、Pete 都念長音 e；pet 念短音 e\n破誤：「tea」：ea 念長音 e，和 Pete、cheese 一樣；「cheese」：ee 念長音 e，和 Pete、tea 一樣；「Pete」：字尾的 e 不發音，前面的 e 念長音。\n回頭讀：Unit 2 Phonics Sound It Out（課本 p.30）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字的母音和 lime 一樣？可以按喇叭聽每個字。",
     "pie",
     [
      "pink",
      "big",
      "gift"
     ],
     [
      "先念 lime，記住中間的音。",
      "lime 念的是長音 i，像字母 I 的名字。",
      "有三個字的母音短短的，找出母音可以拉長的那一個。"
     ],
     "正確概念：lime 的 i_e 和 pie 的 ie 都念長音 i\n破誤：「pink」：pink 的 i 念短音；「big」：big 的 i 念短音；「gift」：gift 的 i 念短音。\n回頭讀：Unit 2 Phonics Sound It Out（課本 p.30）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "wait",
     [
      "wet",
      "white",
      "what"
     ],
     [
      "四個字的開頭和結尾都很像，要聽中間。",
      "中間是長音，像某個字母的名字。",
      "中間的音和 cake 一樣。"
     ],
     "正確概念：念的是 wait（等待），ai 念長音 a，和 cake、tray 一樣\n破誤：「wet」：開頭和結尾一樣，中間是短音 e；「white」：開頭和結尾一樣，中間是長音 i；「what」：開頭和結尾一樣，中間的母音不同。\n回頭讀：Unit 2 Phonics Sound It Out（課本 p.30）。",
     {
      "listen": "wait",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，Zoe 一家人要在哪裡露營？",
     "湖邊",
     [
      "海邊",
      "河邊",
      "公園"
     ],
     [
      "問「哪裡」，先找表示地方的字。",
      "找到 They are going to camp 那一句。",
      "看 by 後面的字，日月潭的英文名字裡也有它。"
     ],
     "正確概念：短文說 They are going to camp by a lake.，lake 是湖\n破誤：「海邊」：海邊是 at the beach，短文沒有寫；「河邊」：河邊是 by the river，短文寫的不是 river；「公園」：公園是 at the park，短文沒有寫。\n回頭讀：Unit 2 Reading（課本 pp.28–29）。",
     {
      "passage": "It's Thursday today. Zoe's family is going to go camping this Saturday. They are going to camp by a lake. Dad is going to cook dinner. Zoe and her brother are going to fly a kite. Mom is going to take a lot of pictures. At night, they are going to sing songs and look at the stars."
     }
    ],
    [
     "依上面的短文，哪一個問題的答案是「Dad」？",
     "Who is going to cook dinner?",
     [
      "What is Dad going to do?",
      "When are they going to camp?",
      "Who is going to fly a kite?"
     ],
     [
      "Dad 是人，要用哪個疑問詞來問？",
      "What 問事情，When 問時間，都不是問人。",
      "再回短文看看 Dad 做的是哪一件事。"
     ],
     "正確概念：問人用 Who；短文說 Dad is going to cook dinner.\n破誤：「What is Dad going to do?」：What 問的是做什麼事，答案是 cook dinner；「When are they going to camp?」：When 問的是時間，答案是 this Saturday；「Who is going to fly a kite?」：放風箏的是 Zoe 和她的兄弟，不是爸爸。\n回頭讀：Reading Skills：Question Words（課本 p.4）、Unit 2 Reading（課本 p.29）。",
     {
      "passage": "It's Thursday today. Zoe's family is going to go camping this Saturday. They are going to camp by a lake. Dad is going to cook dinner. Zoe and her brother are going to fly a kite. Mom is going to take a lot of pictures. At night, they are going to sing songs and look at the stars."
     }
    ],
    [
     "這題問的是課本的故事。Unit 2 的故事裡，Amy 為什麼打算去圖書館？",
     "快要期中考了，她要去讀書",
     [
      "她借的書到期了，要去還書",
      "她和 Kevin 約好在那裡碰面",
      "她要找書準備爸爸的生日"
     ],
     [
      "回想其他人聽到 Amy 的計畫時，為什麼嚇一跳。",
      "大家都忘了一件學校的事。",
      "故事最後一句是 The midterm exam is coming."
     ],
     "正確概念：Amy 說 I'm going to study in the library.，因為 The midterm exam is coming.（期中考快到了）\n破誤：「她借的書到期了，要去還書」：故事沒有提到還書；「她和 Kevin 約好在那裡碰面」：Kevin 本來的計畫是打籃球和野餐；「她要找書準備爸爸的生日」：爸爸要過生日的是 Emma。\n回頭讀：Unit 2 Story（課本 p.21）。"
    ]
   ]
  },
  {
   "id": "en6b-07",
   "z": 1,
   "name": "綜合複習",
   "lesson": "Review 1",
   "draft": true,
   "intro": "Unit 1～2 一起複習：運動、週末計畫、喜歡做的事和打算要做的事，還有長短母音。",
   "q": [
    [
     "兩隊隔著高高的網子，用手把球打到對面，球不能落在自己這邊的地上。這是哪一種運動？",
     "volleyball",
     [
      "badminton",
      "table tennis",
      "baseball"
     ],
     [
      "把線索找出來：有沒有網子？用什麼打？",
      "有網子，又不用拿球拍。",
      "這個字的開頭是 v。"
     ],
     "正確概念：用手把球打過高網的是 volleyball（排球）\n破誤：「badminton」：羽毛球也有網子，但要拿球拍打；「table tennis」：桌球的網子很矮，也要拿球拍打；「baseball」：棒球場上沒有隔開兩隊的網子。\n回頭讀：Unit 1 Vocabulary（課本 pp.10–11）。"
    ],
    [
     "Tony 下個月要搭飛機去日本玩五天。選出最合適的字填入他說的話：「I'm going to ____ next month.」",
     "take a trip",
     [
      "stay at home",
      "have a haircut",
      "have a party"
     ],
     [
      "先想想「搭飛機去玩五天」是什麼活動。",
      "選項裡只有一個是出遠門。",
      "這個活動的動詞不是 have，也不是 stay。"
     ],
     "正確概念：take a trip 是旅行\n破誤：「stay at home」：要搭飛機出國，不是待在家裡；「have a haircut」：出國玩五天和剪頭髮沒有關係；「have a party」：情境裡沒有提到派對。\n回頭讀：Unit 2 Vocabulary（課本 p.23）。"
    ],
    [
     "David 剛認識 Kate，想知道她平常喜歡做哪些運動。他要怎麼問？",
     "What sports do you like to play?",
     [
      "What sports are you going to play?",
      "What do you like to eat?",
      "Where are you going to play?"
     ],
     [
      "先分清楚：問的是喜好，還是接下來的計畫？",
      "問喜好時，句子裡會有 like to。",
      "再看問的是不是運動。"
     ],
     "正確概念：問平常喜歡的運動：What sports do you like to play?；be going to 用來問計畫\n破誤：「What sports are you going to play?」：這是問接下來打算做什麼運動，不是問平常的喜好；「What do you like to eat?」：這是問喜歡吃什麼；「Where are you going to play?」：這是問打算在哪裡玩。\n回頭讀：Unit 1 Sentence A（課本 p.12）、Unit 2 Sentence A（課本 p.24）。"
    ],
    [
     "依序選出兩個空格的字：「Peter ____ at home last night. He ____ at home tomorrow, too.」",
     "stayed／is going to stay",
     [
      "is going to stay／stayed",
      "stays／is going to stay",
      "stayed／is going to stayed"
     ],
     [
      "先圈出兩句的時間詞。",
      "last night 表示過去，tomorrow 表示未來。",
      "stay 是規則動詞，過去式加 -ed；be going to 後面的動詞用原形。"
     ],
     "正確概念：last night 表示過去，stay 是規則動詞，過去式是 stayed（不是每個動詞都加 -ed，例如 go 的過去式是 went）；tomorrow 表示未來，用 be going to 加原形動詞：is going to stay\n破誤：「is going to stay／stayed」：兩個放反了，last night 是過去，tomorrow 是未來；「stays／is going to stay」：last night 是過去，要用過去式，不用 stays；「stayed／is going to stayed」：be going to 後面用原形動詞，不用過去式。\n回頭讀：Unit 2 Grammar Tips（課本 p.25）。"
    ],
    [
     "下面四個字，哪一個字的母音是短母音？可以按喇叭聽每個字。",
     "hat",
     [
      "kite",
      "goat",
      "sail"
     ],
     [
      "長母音聽起來像字母自己的名字。",
      "一個字裡有兩個母音字母時，常常念長音。",
      "找一找哪個字只有一個母音字母。"
     ],
     "正確概念：hat 的 a 念短音；kite、goat、sail 都念長母音\n破誤：「kite」：i_e 念長音 i；「goat」：oa 念長音 o；「sail」：ai 念長音 a。\n回頭讀：Review 1 Phonics Review（課本 p.34）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "Betty 喜歡打羽球，但今天要去圖書館讀書。",
     [
      "Betty 喜歡打籃球，但今天要去圖書館讀書。",
      "Betty 喜歡打羽球，但今天要去同學家讀書。",
      "Betty 喜歡打籃球，但今天要去同學家讀書。"
     ],
     [
      "句子分成兩半，but 前面說喜好，後面說計畫。",
      "運動的字結尾沒有 ball。",
      "最後的地點有很多書可以借。"
     ],
     "正確概念：likes to play badminton 是喜歡打羽球（羽毛球）；is going to study in the library 是打算去圖書館讀書\n破誤：「Betty 喜歡打籃球，但今天要去圖書館讀書。」：把 badminton 聽成也是 b 開頭的 basketball；「Betty 喜歡打羽球，但今天要去同學家讀書。」：只聽到 study，沒聽清楚地點是 library；「Betty 喜歡打籃球，但今天要去同學家讀書。」：運動和地點都沒聽清楚。\n回頭讀：Review 1 Sentence Review（課本 p.31）。",
     {
      "listen": "Betty likes to play badminton, but she's going to study in the library today.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Cindy 星期日要做什麼？",
     "去看祖父母",
     [
      "和 Danny 踢足球",
      "看足球比賽",
      "帶狗去散步"
     ],
     [
      "先聽 Cindy 說 Yes 還是 No。",
      "她說 No 以後，I'm going to 後面才是她的計畫。",
      "她要去看的是爸爸或媽媽的父母。"
     ],
     "正確概念：Cindy 說 I'm going to visit my grandparents.，她要去看祖父母\n破誤：「和 Danny 踢足球」：這是 Danny 問的，Cindy 回答 No；「看足球比賽」：聽到 soccer 就選了，對話沒有說要看比賽；「帶狗去散步」：帶狗散步是 walk the dog。\n回頭讀：Unit 2 Sentence B（課本 p.25）、More Words（課本 p.27）。",
     {
      "listen": "Danny: Are you going to play soccer on Sunday, Cindy? Cindy: No, I'm not. I'm going to visit my grandparents. Danny: Have fun!",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-08",
   "z": 2,
   "name": "字彙與聽力",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "各國的食物：sushi、bibimbap、tacos、sausages；國家：Japan、South Korea、Mexico、Germany。",
   "q": [
    [
     "請聽英文，選出你聽到的食物。",
     "sausages",
     [
      "sandwiches",
      "sushi",
      "tacos"
     ],
     [
      "先聽開頭，再數一數有幾個音節。",
      "開頭是 s 的音，一共有三個音節，再比較第一個母音。",
      "三個音節的字不只一個。念第一個音節時，嘴巴是往兩邊張大，還是比較圓？"
     ],
     "正確概念：念的是 sausages（香腸），有三個音節；sandwiches 的第一個母音不同，中間的音節有 w 的音\n破誤：「sandwiches」：也是三個音節，但第一個母音不同，中間的音節有 w 的音；「sushi」：開頭都是 s 的音，但只有兩個音節；「tacos」：只聽到結尾有 s 的音。\n回頭讀：Unit 3 Vocabulary（課本 pp.38–39）。",
     {
      "listen": "sausages",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的國家。",
     "Germany",
     [
      "Japan",
      "Mexico",
      "Italy"
     ],
     [
      "先聽開頭，再數一數有幾個音節。",
      "開頭的音和 jet 一樣。",
      "一共有三個音節，結尾和 happy 一樣。"
     ],
     "正確概念：念的是 Germany（德國），G 念的音和 jet 的 j 一樣，有三個音節\n破誤：「Japan」：開頭的音一樣，但 Japan 只有兩個音節；「Mexico」：都是三個音節，沒聽清楚開頭；「Italy」：都是三個音節，結尾也很像。\n回頭讀：Unit 3 Vocabulary（課本 pp.38–39）。",
     {
      "listen": "Germany",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "南韓",
     [
      "南非",
      "日本",
      "越南"
     ],
     [
      "先數一數，念了幾個字。",
      "念了兩個字，前面的字是方向，後面的字才是重點。",
      "這個國家有名的食物是 bibimbap。"
     ],
     "正確概念：念的是 South Korea。South 是南方，South Korea 是南韓\n破誤：「南非」：只聽到 South（南方）就作答；「日本」：日本是 Japan；「越南」：看到「南」就選了，越南是 Vietnam。\n回頭讀：Unit 3 Vocabulary（課本 pp.38–39）。",
     {
      "listen": "South Korea",
      "rate": 0.8
     }
    ],
    [
     "「墨西哥夾餅」的英文是哪一個？",
     "tacos",
     [
      "nachos",
      "sausages",
      "pancakes"
     ],
     [
      "回想故事裡 Jello 吃了什麼。",
      "這個字很短，只有兩個音節。",
      "它的開頭和 table 一樣。"
     ],
     "正確概念：tacos 是墨西哥夾餅，餅皮裡包著肉、蔬菜、番茄和起司\n破誤：「nachos」：nachos 是烤起司辣味玉米片，也來自墨西哥；「sausages」：sausages 是香腸；「pancakes」：pancakes 是煎餅，沒有對摺夾料。\n回頭讀：Unit 3 Vocabulary（課本 p.38）、Reading（課本 p.44）。"
    ],
    [
     "一碗白飯上面放了蛋、肉和好幾種顏色的蔬菜，吃之前要先拌一拌。這是南韓有名的食物。它的英文是什麼？",
     "bibimbap",
     [
      "sushi",
      "ramen",
      "pho"
     ],
     [
      "先找線索：是飯還是麵？來自哪一國？",
      "是飯，吃之前要拌，來自南韓。",
      "這個字有三個音節，跟著念時，嘴唇要閉起來好幾次。"
     ],
     "正確概念：bibimbap 是韓式拌飯，來自南韓\n破誤：「sushi」：壽司也有飯，但不用拌，而且是日本的食物；「ramen」：拉麵是麵，不是飯；「pho」：pho 是越南的河粉，不是飯。\n回頭讀：Unit 3 Vocabulary（課本 pp.38–39）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "漢堡是美國最有名的食物。",
     [
      "漢堡是英國最有名的食物。",
      "披薩是美國最有名的食物。",
      "披薩是英國最有名的食物。"
     ],
     [
      "先聽開頭的食物，再聽最後的國家。",
      "食物的開頭是 h 的音。",
      "國家的名字念了三個字母。"
     ],
     "正確概念：Hamburgers 是漢堡，the USA 是美國；「最有名」是課本的介紹\n破誤：「漢堡是英國最有名的食物。」：英國是 the UK；「披薩是美國最有名的食物。」：沒聽清楚第一個字，披薩是 pizza；「披薩是英國最有名的食物。」：食物和國家都沒聽清楚。\n回頭讀：Unit 3 Writing：More Words（課本 p.43）。",
     {
      "listen": "Hamburgers are the most famous food in the USA.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Betty 想吃什麼？",
     "墨西哥夾餅",
     [
      "壽司",
      "韓式拌飯",
      "香腸"
     ],
     [
      "先聽 Betty 答應了還是婉拒了。",
      "Betty 說了 I'd like to try some …，聽後面的字。",
      "這種食物來自墨西哥。"
     ],
     "正確概念：Betty 婉拒壽司，說 I'd like to try some tacos.，她想吃墨西哥夾餅\n破誤：「壽司」：想吃壽司的是 Tony，Betty 說 No, thank you.；「韓式拌飯」：對話裡沒有提到 bibimbap；「香腸」：對話裡沒有提到 sausages。\n回頭讀：Unit 3 Sentence B（課本 p.41）。",
     {
      "listen": "Tony: Would you like to try some sushi, Betty? Betty: No, thank you. I'd like to try some tacos. Tony: OK. I'd like some sushi.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-09",
   "z": 2,
   "name": "句型與文法",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "What is the most famous food in Japan? Would you like to try some sushi? 分清楚 is 和 are。",
   "q": [
    [
     "選出正確的字填入空格：「Tacos ____ the most famous food in Mexico.」",
     "are",
     [
      "is",
      "am",
      "do"
     ],
     [
      "先看主詞的字尾。",
      "主詞的字尾有 s，是複數。",
      "想想 They 後面會用哪個 be 動詞。"
     ],
     "正確概念：Tacos 是複數，be 動詞用 are\n破誤：「is」：Tacos 有 s，是複數，不用 is；「am」：am 只能配 I；「do」：句子裡沒有其他動詞，要用 be 動詞。\n回頭讀：Unit 3 Sentence A、Grammar Tips（課本 p.40）。"
    ],
    [
     "選出正確的字填入空格：「____ you like to try some sausages?」",
     "Would",
     [
      "Are",
      "Does",
      "Is"
     ],
     [
      "這句是有禮貌地問別人想不想吃。",
      "回答時會說 Yes, I'd like to …。",
      "I'd 是哪兩個字縮成的？第二個字就是答案。"
     ],
     "正確概念：客氣地問別人想不想吃：Would you like to try some …? 回答的 I'd 就是 I would\n破誤：「Are」：句子裡已經有動詞 like，不能用 Are 來問；「Does」：you 不能配 Does；「Is」：you 不能配 Is，而且後面已經有動詞 like。\n回頭讀：Unit 3 Sentence B（課本 p.41）。"
    ],
    [
     "Zoe 怕辣，不想吃韓式拌飯。有人問她：「Would you like to try some bibimbap?」她要怎麼客氣地婉拒，並說出原因？",
     "No, thank you. It looks spicy.",
     [
      "Yes, please. It looks spicy.",
      "No, thank you. It looks yummy.",
      "Yes, please. It looks yummy."
     ],
     [
      "先決定要答應還是婉拒。",
      "再看後面那句，是不是她不想吃的原因。",
      "她怕的味道，課本故事裡的 Jello 也怕。"
     ],
     "正確概念：婉拒說 No, thank you.；原因是看起來很辣：It looks spicy.\n破誤：「Yes, please. It looks spicy.」：Yes, please. 是答應要吃；「No, thank you. It looks yummy.」：婉拒了，卻說看起來很好吃，不是她的原因；「Yes, please. It looks yummy.」：這是想吃的人才會說的。\n回頭讀：Unit 3 Story（課本 p.36）、Sentence B（課本 p.41）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "Sushi is the most famous food in Japan.",
     [
      "Sushi is most famous food in Japan.",
      "Sushi are the most famous food in Japan.",
      "Sushi are most famous food in Japan."
     ],
     [
      "先看 Sushi 要配 is 還是 are。",
      "再看「最有名的」前面有沒有少字。",
      "說「最…的」時，most 前面要有一個小字。"
     ],
     "正確概念：sushi 不可數，用 is；「最有名的食物」是 the most famous food，the 不能少\n破誤：「Sushi is most famous food in Japan.」：most famous food 前面少了 the；「Sushi are the most famous food in Japan.」：sushi 不可數，要用 is；「Sushi are most famous food in Japan.」：be 動詞用錯，也少了 the。\n回頭讀：Unit 3 Sentence A、Grammar Tips（課本 p.40）。"
    ],
    [
     "依序選出兩個空格的字：「Bibimbap ____ from South Korea. Sausages ____ from Germany.」",
     "is／are",
     [
      "are／is",
      "is／is",
      "are／are"
     ],
     [
      "先看兩個主詞的字尾。",
      "一個字尾有 s，一個沒有。",
      "字尾有 s 的食物，可以換成 they。"
     ],
     "正確概念：bibimbap 不可數，用 is；sausages 是複數，用 are\n破誤：「are／is」：兩個放反了；「is／is」：Sausages 有 s，是複數，要用 are；「are／are」：Bibimbap 不可數，要用 is。\n回頭讀：Unit 3 Grammar Tips（課本 p.40）。"
    ],
    [
     "依課本 Unit 3 的介紹，請聽問句，選出最合適的回答。",
     "Sausages are the most famous.",
     [
      "Tacos are the most famous.",
      "Sushi is the most famous.",
      "Pho is the most famous."
     ],
     [
      "先聽問的是什麼，再聽句尾的國家。",
      "四個回答都是食物，要聽清楚問的是哪一個國家。",
      "句尾的國家在歐洲，國名開頭的音和 jet 一樣。"
     ],
     "正確概念：依課本的介紹，德國最有名的食物是香腸：Sausages are the most famous food in Germany.\n破誤：「Tacos are the most famous.」：墨西哥夾餅是墨西哥有名的食物，問的是德國；「Sushi is the most famous.」：壽司是日本有名的食物，問的是德國；「Pho is the most famous.」：河粉是越南有名的食物，問的是德國。\n回頭讀：Unit 3 Sentence A（課本 p.40）。",
     {
      "listen": "What is the most famous food in Germany?",
      "rate": 0.9
     }
    ],
    [
     "上面是美食展的攤位表。Kate 說：「I'd like to try some food from Vietnam.」她應該去哪一攤、吃什麼？",
     "C 攤的 pho",
     [
      "C 攤的 tacos",
      "B 攤的 pho",
      "B 攤的 tacos"
     ],
     [
      "先找出 Kate 說的國家。",
      "在「國家」那一欄找到它，再看同一列。",
      "from 後面的國家，開頭是 V。"
     ],
     "正確概念：Vietnam（越南）那一列是 C 攤，食物是 pho（河粉）\n破誤：「C 攤的 tacos」：攤位對了，但 tacos 在 B 攤；「B 攤的 pho」：食物對了，但 pho 在 C 攤；「B 攤的 tacos」：這是墨西哥的食物。\n回頭讀：Unit 3 Writing：More Words（課本 p.43）。",
     {
      "t": [
       [
        "攤位",
        "國家",
        "食物"
       ],
       [
        "A",
        "South Korea",
        "bibimbap"
       ],
       [
        "B",
        "Mexico",
        "tacos"
       ],
       [
        "C",
        "Vietnam",
        "pho"
       ]
      ],
      "cap": "美食展攤位表"
     }
    ]
   ]
  },
  {
   "id": "en6b-10",
   "z": 2,
   "name": "發音與閱讀",
   "lesson": "Unit 3",
   "draft": true,
   "intro": "bl／br、cl／cr、gl／gr、pl／pr 的開頭音；讀食物謎語，找出細節（Find Details）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪一組字母？",
     "br",
     [
      "bl",
      "pr",
      "cr"
     ],
     [
      "開頭有兩個子音，一個一個聽。",
      "第一個音要先閉起嘴唇，喉嚨會振動。",
      "跟著念第二個音：舌尖沒有碰到上排牙齒的後面。"
     ],
     "正確概念：念的是 bread（麵包），開頭是 br\n破誤：「bl」：第一個音對了，bl 的第二個音像 black；「pr」：第二個音對了，但開頭是 b 的音，喉嚨會振動；「cr」：第二個音對了，但開頭是 b 的音，要先閉起嘴唇。\n回頭讀：Unit 3 Phonics Sound It Out（課本 p.46）。",
     {
      "listen": "bread",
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
      "三個字的第一個音都一樣，要聽第二個音。可以按「慢速播放」。",
      "跟著念念看：念第二個音時，舌尖有沒有碰到上排牙齒的後面？",
      "有兩個字會碰到，有一個不會。不會的是第幾個字？"
     ],
     "正確概念：念的是 grass、glad、glue。glad 和 glue 開頭是 gl，grass（草）開頭是 gr\n破誤：「第二個字」：第二個字是 glad，開頭和第三個字 glue 一樣，都是 gl；「第三個字」：第三個字是 glue，開頭和第二個字 glad 一樣，都是 gl；「三個字都一樣」：沒有聽出第一個字 grass 的開頭是 gr。\n回頭讀：Unit 3 Phonics Sound It Out（課本 p.46）。",
     {
      "listen": "grass. glad. glue.",
      "rate": 0.75
     }
    ],
    [
     "請聽三個英文字。哪一個字開頭的兩個音和 play 一樣？",
     "第三個字",
     [
      "第一個字",
      "第二個字",
      "三個字都不是"
     ],
     [
      "先自己念 play，記住開頭的兩個音。",
      "第一個音只吹氣，喉嚨不振動；聽聽看哪些字也是這樣。",
      "再比第二個音：舌尖要碰到上排牙齒的後面，和 play 一樣。"
     ],
     "正確概念：念的是 pray、black、plane。plane（飛機）和 play 開頭都是 pl\n破誤：「第一個字」：第一個字是 pray，開頭是 pr，第二個音不同；「第二個字」：第二個字是 black，開頭是 bl，第一個音不同；「三個字都不是」：沒有聽出第三個字 plane 的開頭也是 pl。\n回頭讀：Unit 3 Phonics Sound It Out（課本 p.46）。",
     {
      "listen": "pray. black. plane.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "clown",
     [
      "crown",
      "brown",
      "down"
     ],
     [
      "四個字的後半都一樣，只要聽開頭。",
      "開頭先是 k 的音，再聽第二個音。",
      "第二個音，舌頭要頂住上面的牙齒後面。"
     ],
     "正確概念：念的是 clown（小丑），開頭是 cl；crown（皇冠）開頭是 cr\n破誤：「crown」：開頭是 cr，第二個音不同；「brown」：開頭是 br，兩個音都不同；「down」：後半一樣，但開頭只有一個子音。\n回頭讀：Unit 3 Phonics Sound It Out（課本 p.46）。",
     {
      "listen": "clown",
      "rate": 0.8
     }
    ],
    [
     "上面有三則食物謎語（Riddle）。Riddle 1 說的是哪一種食物？",
     "pho",
     [
      "ramen",
      "hamburger",
      "sausage"
     ],
     [
      "先看 Riddle 1 說自己來自哪裡。",
      "再看它是什麼樣子：一碗熱熱的 noodle soup。",
      "這個字只有三個字母。"
     ],
     "正確概念：Riddle 1 來自 Vietnam（越南），是一碗熱湯麵，答案是 pho（河粉）\n破誤：「ramen」：拉麵也是湯麵，但課本介紹的是日本的食物，謎語說來自越南；「hamburger」：漢堡是 Riddle 2 的答案；「sausage」：香腸是 Riddle 3 的答案。\n回頭讀：Unit 3 Reading（課本 pp.44–45）、More Words（課本 p.43）。",
     {
      "passage": "Riddle 1: I'm from Vietnam. I'm a bowl of hot noodle soup. I have beef and green vegetables.\nRiddle 2: I'm from the USA. I'm round. There is meat inside my soft bread.\nRiddle 3: I'm from Germany. I'm long. You can eat me with bread or rice."
     }
    ],
    [
     "Riddle 2 說的是漢堡（hamburger）。依這則謎語的內容，哪一個食材組合最能支持這個答案？",
     "meat and soft bread",
     [
      "noodles and hot soup",
      "noodles and vegetables",
      "bread and rice"
     ],
     [
      "先回到 Riddle 2，不要看到別則去了。",
      "在這則謎語裡，找出和「吃的東西」有關的字。",
      "看 inside 這個字：什麼東西夾在什麼東西裡面？"
     ],
     "正確概念：Riddle 2 說 There is meat inside my soft bread.，軟麵包裡夾著肉，就是漢堡\n破誤：「noodles and hot soup」：這是 Riddle 1 的食材，說的是湯麵；「noodles and vegetables」：這也是 Riddle 1 的食材，不是漢堡；「bread and rice」：這是 Riddle 3 說可以搭配香腸一起吃的東西。\n回頭讀：Reading Skills：Find Details（課本 p.5）、Unit 3 Reading（課本 p.45）。",
     {
      "passage": "Riddle 1: I'm from Vietnam. I'm a bowl of hot noodle soup. I have beef and green vegetables.\nRiddle 2: I'm from the USA. I'm round. There is meat inside my soft bread.\nRiddle 3: I'm from Germany. I'm long. You can eat me with bread or rice."
     }
    ],
    [
     "這題問的是課本的故事。Unit 3 的故事最後，大家發現忘了做什麼？",
     "買狗吃的食物",
     [
      "買一個大披薩",
      "吃韓式拌飯",
      "把推車還回去"
     ],
     [
      "回想大家一開始為什麼去超市。",
      "大家在美食展吃得很飽，就直接回家了。",
      "回到家，等著他們的是 Lucky。"
     ],
     "正確概念：故事最後說 We forgot to buy dog food.，忘了買狗食\n破誤：「買一個大披薩」：Boka 在美食展已經拿到大披薩了；「吃韓式拌飯」：Amy 吃了韓式拌飯，還覺得太辣；「把推車還回去」：故事沒有提到還推車。\n回頭讀：Unit 3 Story（課本 pp.35–37）。"
    ]
   ]
  },
  {
   "id": "en6b-11",
   "z": 3,
   "name": "字彙與聽力",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "五種味道：bitter、salty、sour、spicy、sweet。",
   "q": [
    [
     "請聽英文，選出你聽到的味道。",
     "salty",
     [
      "spicy",
      "sour",
      "sweet"
     ],
     [
      "四個字開頭都是 s，要聽後面。",
      "先數一數有幾個音節，再聽中間。",
      "這個字有兩個音節，中間有 t 的音。"
     ],
     "正確概念：念的是 salty（鹹的）。salt 是鹽，加上 y 變成「鹹的」\n破誤：「spicy」：開頭是 s、結尾是 y，沒聽清楚中間；「sour」：開頭都是 s，沒聽到最後；「sweet」：開頭都是 s，沒聽清楚後面。\n回頭讀：Unit 4 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "salty",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "bitter",
     [
      "butter",
      "spicy",
      "sweet"
     ],
     [
      "先聽開頭的音。",
      "開頭是 b 的音，再聽第一個母音。",
      "念第一個母音時，嘴角輕輕往兩邊拉，音短短的。"
     ],
     "正確概念：念的是 bitter（苦的），第一個母音是短音 i；butter 是奶油\n破誤：「butter」：開頭和結尾一樣，中間是短音 u，意思是奶油；「spicy」：都有兩個音節，沒聽清楚開頭；「sweet」：聽到中間有 t 的音就選了。\n回頭讀：Unit 4 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "bitter",
      "rate": 0.8
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "酸的",
     [
      "鹹的",
      "甜的",
      "辣的"
     ],
     [
      "先聽開頭，再聽結尾。",
      "這個字沒有 t，也沒有 p 的音。",
      "課本的味道圖把檸檬放在這一類。"
     ],
     "正確概念：念的是 sour（酸的）\n破誤：「鹹的」：鹹的是 salty，開頭也是 s；「甜的」：甜的是 sweet，開頭也是 s；「辣的」：辣的是 spicy，開頭也是 s。\n回頭讀：Unit 4 Vocabulary（課本 pp.50–51）。",
     {
      "listen": "sour",
      "rate": 0.8
     }
    ],
    [
     "「辣的」英文是哪一個？",
     "spicy",
     [
      "salty",
      "sour",
      "bitter"
     ],
     [
      "回想故事裡 Jello 吃了咖哩，大喊什麼。",
      "這個字的結尾是 y。",
      "這個字的開頭是 sp。"
     ],
     "正確概念：辣的是 spicy，中間的 c 念 s 的音\n破誤：「salty」：salty 是鹹的，也是 s 開頭、y 結尾；「sour」：sour 是酸的；「bitter」：bitter 是苦的。\n回頭讀：Unit 4 Vocabulary（課本 pp.50–51）。"
    ],
    [
     "姐姐泡紅茶時，不小心加了太多糖。選出最合適的字填入：「The tea is too ____.」",
     "sweet",
     [
      "salty",
      "spicy",
      "sour"
     ],
     [
      "先找線索：紅茶裡加了什麼？",
      "糖加太多，紅茶會變成什麼味道？",
      "糖果和蛋糕吃起來，也是這種味道。"
     ],
     "正確概念：糖加太多會太甜：too sweet\n破誤：「salty」：加了太多鹽才會太鹹；「spicy」：加了太多辣椒才會太辣；「sour」：加了太多檸檬才會太酸。\n回頭讀：Unit 4 Vocabulary（課本 p.51）。"
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "湯很鹹，但雞肉很辣。",
     [
      "湯很酸，但雞肉很辣。",
      "湯很鹹，但雞肉很甜。",
      "湯很酸，但雞肉很甜。"
     ],
     [
      "句子說了兩樣食物，分開聽。",
      "but 前面說湯，but 後面說雞肉。",
      "兩個味道的字，結尾都是 y。"
     ],
     "正確概念：salty 是鹹的，spicy 是辣的\n破誤：「湯很酸，但雞肉很辣。」：把 salty 聽成 sour；「湯很鹹，但雞肉很甜。」：把 spicy 聽成 sweet；「湯很酸，但雞肉很甜。」：兩種味道都沒聽清楚。\n回頭讀：Unit 4 Sentence A（課本 p.52）。",
     {
      "listen": "The soup is salty, but the chicken is spicy.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話。Peter 覺得他的咖啡怎麼樣？",
     "太苦了",
     [
      "很甜",
      "太燙了",
      "太酸了"
     ],
     [
      "對話裡有兩樣飲料，先分清楚是誰的。",
      "Peter 回答咖啡，Cindy 回答果汁。",
      "聽 Peter 說的 too 後面那個字，開頭是 b 的音。"
     ],
     "正確概念：Peter 說 It's too bitter.，咖啡太苦了\n破誤：「很甜」：很甜的是 Cindy 的果汁；「太燙了」：對話說的是味道，沒有說溫度；「太酸了」：太酸是 too sour。\n回頭讀：Unit 4 Sentence A（課本 p.52）。",
     {
      "listen": "Cindy: How is the coffee, Peter? Peter: It's too bitter. How is your juice? Cindy: It's sweet. I like it.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-12",
   "z": 3,
   "name": "句型與文法",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "How is the bibimbap? It's spicy. How are the chips? They're salty. Is the bibimbap salty?",
   "q": [
    [
     "「How are the chips?」請用代名詞代替 the chips，選出正確的字填入回答：「____ salty.」",
     "They're",
     [
      "They is",
      "Them are",
      "Them is"
     ],
     [
      "先看問句問的是什麼東西。",
      "chips 字尾有 s，是複數，想想要用哪個代名詞當主詞。",
      "回答裡要有主詞，也要有 be 動詞；問句的 be 動詞是 are。"
     ],
     "正確概念：chips 是複數，當主詞的代名詞是 They，配 be 動詞 are，縮寫成 They're\n破誤：「They is」：They 要配 are，不配 is；「Them are」：Them 不能放在句子開頭當主詞，要用 They；「Them is」：Them 不能當主詞，複數也不配 is。\n回頭讀：Unit 4 Grammar Tips（課本 p.52）。"
    ],
    [
     "選出正確的字填入空格：「How ____ the sausages?」",
     "are",
     [
      "is",
      "do",
      "does"
     ],
     [
      "先看句子裡有沒有別的動詞。",
      "沒有別的動詞，所以用 be 動詞，再看 sausages 的字尾。",
      "sausages 可以換成 they。"
     ],
     "正確概念：sausages 是複數，用 are：How are the sausages?\n破誤：「is」：sausages 是複數，不用 is；「do」：句子裡沒有其他動詞，要用 be 動詞；「does」：句子裡沒有其他動詞，而且 sausages 是複數。\n回頭讀：Unit 4 Grammar Tips（課本 p.52）。"
    ],
    [
     "這碗湯不辣，是酸的。有人問：「Is the soup spicy?」要怎麼回答？",
     "No, it isn't. It's sour.",
     [
      "Yes, it is. It's sour.",
      "No, it isn't. It's spicy.",
      "Yes, it is. It's spicy."
     ],
     [
      "先決定要回答 Yes 還是 No。",
      "再看後面那句說的是不是真正的味道。",
      "真正的味道，和檸檬一樣。"
     ],
     "正確概念：湯不辣，先說 No, it isn't.，再說真正的味道：It's sour.\n破誤：「Yes, it is. It's sour.」：湯不辣，不能回答 Yes；「No, it isn't. It's spicy.」：說了不辣，後面卻又說很辣；「Yes, it is. It's spicy.」：這是湯很辣時才會說的。\n回頭讀：Unit 4 Sentence B（課本 p.53）。"
    ],
    [
     "下面哪一句英文完全正確？",
     "The noodles are too salty.",
     [
      "The noodles is too salty.",
      "The noodles are too salt.",
      "The noodles is too salt."
     ],
     [
      "先看 noodles 要配 is 還是 are。",
      "再看 too 後面的字，是說味道，還是說一種調味料。",
      "「鹽」加上 y，才是「鹹的」。"
     ],
     "正確概念：noodles 是複數，用 are；味道要用 salty，salt 是鹽\n破誤：「The noodles is too salty.」：noodles 是複數，要用 are；「The noodles are too salt.」：salt 是鹽，說味道要用 salty；「The noodles is too salt.」：be 動詞和味道的字都用錯了。\n回頭讀：Unit 4 Vocabulary（課本 p.51）、Grammar Tips（課本 p.52）。"
    ],
    [
     "依序選出兩個空格的字：「How is the pizza? ____ spicy. How are the French fries? ____ salty.」",
     "It's／They're",
     [
      "They're／It's",
      "It's／It's",
      "They're／They're"
     ],
     [
      "看兩個問句用的是 is 還是 are。",
      "問句用 is，回答也用 is；問句用 are，回答也用 are。",
      "pizza 沒有 s，French fries 有 s。"
     ],
     "正確概念：How is …? 用 It's 回答；How are …? 用 They're 回答\n破誤：「They're／It's」：兩個放反了；「It's／It's」：French fries 是複數，要用 They're；「They're／They're」：這裡問的是 is the pizza，要用 It's。\n回頭讀：Unit 4 Grammar Tips（課本 p.52）。"
    ],
    [
     "請聽問句，選出最合適的回答。",
     "It's too spicy.",
     [
      "They're too spicy.",
      "Yes, it is.",
      "It's on the table."
     ],
     [
      "先聽第一個字是 How 還是 Where。",
      "How 問的是怎麼樣，要說出味道。",
      "問的是一樣東西，回答也要用單數。"
     ],
     "正確概念：問咖哩怎麼樣，用 It's 加上味道回答\n破誤：「They're too spicy.」：問的是 is the curry，要用 It's 回答；「Yes, it is.」：這是在回答是不是，沒有說出味道如何；「It's on the table.」：這是回答 Where 的問句。\n回頭讀：Unit 4 Story（課本 p.49）、Sentence A（課本 p.52）。",
     {
      "listen": "How is the curry?",
      "rate": 0.9
     }
    ],
    [
     "依上面的試吃表，哪一句正確？",
     "Tony's tacos are spicy.",
     [
      "Tony's tacos are bitter.",
      "David's coffee is spicy.",
      "Kate's lemonade is bitter."
     ],
     [
      "先看句子說的是誰，找到那一列。",
      "再看那一列最右邊的味道。",
      "名字、食物、味道，三樣都要在同一列。"
     ],
     "正確概念：Tony 那一列是 tacos、spicy，所以 Tony's tacos are spicy. 正確\n破誤：「Tony's tacos are bitter.」：bitter 是 David 的咖啡；「David's coffee is spicy.」：spicy 是 Tony 的墨西哥夾餅；「Kate's lemonade is bitter.」：Kate 的檸檬水是 sour。\n回頭讀：Unit 4 Sentence Practice（課本 p.54）。",
     {
      "t": [
       [
        "名字",
        "吃了什麼",
        "味道"
       ],
       [
        "Tony",
        "tacos",
        "spicy"
       ],
       [
        "Kate",
        "lemonade",
        "sour"
       ],
       [
        "David",
        "coffee",
        "bitter"
       ]
      ],
      "cap": "試吃紀錄表"
     }
    ]
   ]
  },
  {
   "id": "en6b-13",
   "z": 3,
   "name": "發音與閱讀",
   "lesson": "Unit 4",
   "draft": true,
   "intro": "兩種 th、wh／ph、sh／ch 的音；用心智圖整理食物的口感和味道（Mind Map）。",
   "q": [
    [
     "請聽英文，這個字的開頭是哪一組字母？",
     "sh",
     [
      "ch",
      "th",
      "wh"
     ],
     [
      "先跟著念，注意舌頭和嘴巴的位置。",
      "這個音可以拉長，像請別人安靜的聲音。",
      "這個字的意思是貝殼，在沙灘上撿得到。"
     ],
     "正確概念：念的是 shell（貝殼），開頭是 sh\n破誤：「ch」：ch 的音比較短、比較用力，像 cheese；「th」：th 的舌頭要放在牙齒中間，像 thief；「wh」：wh 的嘴巴要先嘟起來，像 whale。\n回頭讀：Unit 4 Phonics Sound It Out（課本 p.58）。",
     {
      "listen": "shell",
      "rate": 0.8
     }
    ],
    [
     "下面四個字，哪一個字的 th 念法和其他三個不同？可以按喇叭聽每個字。",
     "thief",
     [
      "these",
      "this",
      "that"
     ],
     [
      "把手放在喉嚨上，跟著每個字念一次。",
      "有三個字念 th 時，喉嚨會震動。",
      "找一找哪個字的 th 只有吹氣，像 three 的開頭。"
     ],
     "正確概念：these、this、that 的 th 喉嚨會震動；thief（小偷）的 th 只吹氣，不震動\n破誤：「these」：these 的 th 喉嚨會震動，和 this、that 一樣；「this」：this 的 th 喉嚨會震動，和 these、that 一樣；「that」：that 的 th 喉嚨會震動，和 these、this 一樣。\n回頭讀：Unit 4 Phonics Sound It Out（課本 p.58）。",
     {
      "speakOptions": true
     }
    ],
    [
     "哪一個字的開頭，念起來和 fish 一樣？可以按喇叭聽每個字。",
     "photo",
     [
      "whale",
      "shop",
      "prince"
     ],
     [
      "要聽聲音，不要只看字母。",
      "f 的音，有時候會用兩個字母來拼。",
      "念這個音時，上排牙齒輕輕碰到下唇，只吹氣，喉嚨不振動。"
     ],
     "正確概念：photo 的 ph 念 f 的音，和 fish 的開頭一樣\n破誤：「whale」：wh 念的是 w 的音，像 white；「shop」：sh 是 fish 結尾的音，不是開頭的音；「prince」：pr 的 p 還是念 p 的音。\n回頭讀：Unit 4 Phonics Sound It Out（課本 p.58）。",
     {
      "speakOptions": true
     }
    ],
    [
     "請聽英文，選出你聽到的字。",
     "chips",
     [
      "ships",
      "shops",
      "tips"
     ],
     [
      "先聽開頭，再聽中間的母音。",
      "開頭的音很短、很用力，不能拉長。",
      "嘴巴嘟起來，先頂住再放開，像打噴嚏「哈啾」的「啾」。"
     ],
     "正確概念：念的是 chips（洋芋片），開頭是 ch；ships（船）開頭是 sh\n破誤：「ships」：開頭是 sh，音可以拉長；「shops」：開頭和中間的母音都不同；「tips」：開頭只有 t 的音。\n回頭讀：Unit 4 Phonics（課本 p.58）、Review 2 Phonics Review（課本 p.62）。",
     {
      "listen": "chips",
      "rate": 0.8
     }
    ],
    [
     "依上面的短文，他們吃的炸雞怎麼樣？",
     "酥脆，味道鹹",
     [
      "酥脆，味道甜",
      "柔軟，味道鹹",
      "柔軟，味道甜"
     ],
     [
      "先在短文裡找到 fried chicken。",
      "答案在它的下一句，有兩個形容詞。",
      "一個字說咬起來的感覺，一個字說味道。"
     ],
     "正確概念：短文說 It's crispy and salty.，crispy 是酥脆的，salty 是鹹的\n破誤：「酥脆，味道甜」：甜的是珍珠奶茶和芒果冰；「柔軟，味道鹹」：柔軟的是芒果冰；「柔軟，味道甜」：這是芒果冰的口感和味道。\n回頭讀：Unit 4 Reading（課本 pp.56–57）。",
     {
      "passage": "Peter's friend Yuna is visiting Taiwan. Tonight they are at a night market. First, they try some fried chicken. It's crispy and salty. Next, they have bubble tea. The tea is sweet, and the bubbles are chewy. Last, they share some mango ice. It's soft and sweet. Yuna loves the night market!"
     }
    ],
    [
     "把上面的短文畫成心智圖，每種食物分成「口感」和「味道」兩類。chewy 這個字應該寫在哪裡？",
     "bubble tea 的「口感」",
     [
      "bubble tea 的「味道」",
      "mango ice 的「口感」",
      "mango ice 的「味道」"
     ],
     [
      "先在短文裡找到 chewy，看它說的是哪一種食物。",
      "再想一想：chewy 是嘗到的味道，還是咬起來的感覺？",
      "chewy 是「有嚼勁的」，說的是珍珠。"
     ],
     "正確概念：短文說 the bubbles are chewy，bubbles 是珍珠奶茶的珍珠；chewy（有嚼勁的）是口感\n破誤：「bubble tea 的『味道』」：chewy 說的是咬起來的感覺，不是味道；味道是 sweet；「mango ice 的『口感』」：芒果冰的口感是 soft；「mango ice 的『味道』」：芒果冰的味道是 sweet。\n回頭讀：Reading Skills：Mind Map（課本 p.5）、Unit 4 Reading（課本 p.57）。",
     {
      "passage": "Peter's friend Yuna is visiting Taiwan. Tonight they are at a night market. First, they try some fried chicken. It's crispy and salty. Next, they have bubble tea. The tea is sweet, and the bubbles are chewy. Last, they share some mango ice. It's soft and sweet. Yuna loves the night market!"
     }
    ],
    [
     "這題問的是課本的故事。Unit 4 的故事裡，Jello 被咖哩辣到了，Amy 的媽媽請她喝什麼？",
     "牛奶",
     [
      "開水",
      "果汁",
      "珍珠奶茶"
     ],
     [
      "回想 Jello 的嘴巴噴火以後，誰走過來幫忙。",
      "Amy 的媽媽說 It helps.，意思是「這個有幫助」。",
      "這種飲料是白色的。"
     ],
     "正確概念：故事裡 Amy 的媽媽說 Have some milk. It helps.，請 Jello 喝牛奶\n破誤：「開水」：喝水也是常見的做法，但故事裡不是水；「果汁」：故事裡沒有人拿果汁；「珍珠奶茶」：珍珠奶茶出現在後面的練習，不是故事裡。\n回頭讀：Unit 4 Story（課本 p.49）。"
    ]
   ]
  },
  {
   "id": "en6b-14",
   "z": 3,
   "name": "綜合複習",
   "lesson": "Review 2",
   "draft": true,
   "intro": "Unit 3～4 一起複習：各國食物、味道、問想不想吃和好不好吃，還有開頭的子音。",
   "q": [
    [
     "依課本的介紹，選出正確的國家：「Sausages are the most famous food in ____.」",
     "Germany",
     [
      "Japan",
      "Mexico",
      "South Korea"
     ],
     [
      "先想想 sausages 是什麼食物。",
      "課本把長長的香腸和一個歐洲國家放在一起。",
      "這個國家的國旗是黑、紅、金三色。"
     ],
     "正確概念：Sausages are the most famous food in Germany. 依課本的介紹，香腸是德國最有名的食物\n破誤：「Japan」：課本介紹日本的食物是 sushi；「Mexico」：課本介紹墨西哥的食物是 tacos；「South Korea」：課本介紹南韓的食物是 bibimbap。\n回頭讀：Unit 3 Sentence A（課本 p.40）。"
    ],
    [
     "Cindy 做巧克力蛋糕時忘了加糖，吃起來像沒加糖的黑咖啡。選出最合適的字填入：「The cake is ____.」",
     "bitter",
     [
      "sweet",
      "salty",
      "spicy"
     ],
     [
      "先找線索：忘了加什麼？吃起來像什麼？",
      "沒加糖的黑咖啡是什麼味道？",
      "故事裡的 Boka 吃了蛋糕，也說了這個字。"
     ],
     "正確概念：沒加糖的黑咖啡是苦的：bitter\n破誤：「sweet」：忘了加糖，就不會甜；「salty」：情境沒有提到加鹽；「spicy」：情境沒有提到加辣椒。\n回頭讀：Unit 4 Vocabulary（課本 p.50）、Story（課本 p.48）。"
    ],
    [
     "依序選出兩個空格的字：「What ____ the most famous food in Mexico? Tacos ____ the most famous food in Mexico.」",
     "is／are",
     [
      "are／is",
      "is／is",
      "are／are"
     ],
     [
      "問句和回答分開看，各找出主詞。",
      "問句問的是 food，沒有 s；回答的主詞字尾有 s。",
      "回答的主詞可以換成 they。"
     ],
     "正確概念：問句固定用 What is the most famous food …?；回答時 Tacos 是複數，用 are\n破誤：「are／is」：兩個放反了；「is／is」：Tacos 是複數，要用 are；「are／are」：問句問的是 the most famous food，要用 is。\n回頭讀：Unit 3 Sentence A（課本 p.40）。"
    ],
    [
     "同學正在吃麵，你想知道那碗麵的味道怎麼樣。你要怎麼問？",
     "How are the noodles?",
     [
      "Where are the noodles?",
      "Would you like some noodles?",
      "Whose noodles are they?"
     ],
     [
      "先想清楚：是要請他吃，還是要問怎麼樣？",
      "問「怎麼樣」要用哪一個疑問詞？",
      "這個疑問詞也用在 ____ are you?"
     ],
     "正確概念：問食物的味道怎麼樣，用 How is／are …?；noodles 是複數，用 are\n破誤：「Where are the noodles?」：Where 問的是麵在哪裡；「Would you like some noodles?」：這是問對方想不想吃麵；「Whose noodles are they?」：Whose 問的是誰的麵。\n回頭讀：Unit 4 Sentence A、Grammar Tips（課本 p.52）。"
    ],
    [
     "請聽三組英文字，每組有兩個字。哪一組的兩個字，開頭的念法完全相同？",
     "第二組",
     [
      "第一組",
      "第三組",
      "三組都不相同"
     ],
     [
      "聽到 One、Two、Three，就是要換下一組了。可以按「慢速播放」。",
      "有的組是第一個音不同，有的組是第二個音不同，都要注意。",
      "有一組的兩個字，開頭都要先閉起嘴唇，第二個音也一樣。是第幾組？"
     ],
     "正確概念：第二組是 black 和 blue，開頭都是 bl；另外兩組的開頭都不一樣\n破誤：「第一組」：第一組是 ship 和 chair，開頭是 sh 和 ch；「第三組」：第三組是 clown 和 crown，開頭是 cl 和 cr；「三組都不相同」：沒有聽出第二組 black 和 blue 的開頭都是 bl。\n回頭讀：Review 2 Phonics Review（課本 p.62）。",
     {
      "listen": "One. ship, chair. Two. black, blue. Three. clown, crown.",
      "rate": 0.75
     }
    ],
    [
     "請聽英文，選出意思正確的中文。",
     "我想吃墨西哥夾餅，但是太辣了。",
     [
      "我想吃墨西哥夾餅，但是太鹹了。",
      "我想吃香腸，但是太辣了。",
      "我想吃香腸，但是太鹹了。"
     ],
     [
      "句子分成兩半，but 前面說食物，後面說味道。",
      "食物的字只有兩個音節。",
      "too 後面的字，開頭是 sp 的音。"
     ],
     "正確概念：I'd like to try some tacos 是想吃墨西哥夾餅，too spicy 是太辣\n破誤：「我想吃墨西哥夾餅，但是太鹹了。」：把 spicy 聽成 salty；「我想吃香腸，但是太辣了。」：沒聽清楚食物，香腸是 sausages；「我想吃香腸，但是太鹹了。」：食物和味道都沒聽清楚。\n回頭讀：Unit 3 Sentence B（課本 p.41）、Unit 4 Vocabulary（課本 p.51）。",
     {
      "listen": "I'd like to try some tacos, but they're too spicy.",
      "rate": 0.9
     }
    ],
    [
     "請聽對話，選出正確的說法。",
     "拌飯很鹹，Paul 想吃一點。",
     [
      "拌飯很辣，Paul 想吃一點。",
      "拌飯很鹹，Paul 不想吃。",
      "拌飯很辣，Paul 不想吃。"
     ],
     [
      "要聽兩件事：拌飯的味道、Paul 最後的回答。",
      "Zoe 先說 No, it isn't.，後面才是真正的味道。",
      "最後一句是答應還是婉拒？"
     ],
     "正確概念：Zoe 說 It's salty.，拌飯很鹹；Paul 說 Yes, please.，他想吃\n破誤：「拌飯很辣，Paul 想吃一點。」：spicy 是 Paul 問的，Zoe 回答 No；「拌飯很鹹，Paul 不想吃。」：Paul 最後說 Yes, please.，是想吃；「拌飯很辣，Paul 不想吃。」：味道和 Paul 的回答都沒聽清楚。\n回頭讀：Unit 4 Sentence B（課本 p.53）、Story（課本 p.49）。",
     {
      "listen": "Paul: Is the bibimbap spicy, Zoe? Zoe: No, it isn't. It's salty. Would you like to try some? Paul: Yes, please.",
      "rate": 0.9
     }
    ]
   ]
  },
  {
   "id": "en6b-15",
   "z": 4,
   "name": "世界節慶",
   "lesson": "Culture & Festivals",
   "draft": true,
   "intro": "first 到 tenth 的序數；潑水節、滾起司大賽、番茄大戰、亡靈節。",
   "q": [
    [
     "請聽英文，選出你聽到的字。",
     "third",
     [
      "first",
      "second",
      "tenth"
     ],
     [
      "先聽開頭，再聽結尾。",
      "開頭的舌頭要放在牙齒中間。",
      "開頭只吹氣，喉嚨不振動；結尾的音，舌頭會頂一下。"
     ],
     "正確概念：念的是 third（第三），開頭是 th\n破誤：「first」：中間的母音一樣，但開頭是 f 的音；「second」：記得是前面幾個，但沒聽清楚開頭；「tenth」：聽到 th 的音就選了，但 tenth 的 th 在結尾。\n回頭讀：Culture & Festivals Listen and Say（課本 p.63）。",
     {
      "listen": "third",
      "rate": 0.8
     }
    ],
    [
     "「第九」的英文，哪一個拼對了？",
     "ninth",
     [
      "nineth",
      "nighth",
      "ninteth"
     ],
     [
      "從 nine 變過來，想想有沒有字母要去掉。",
      "大部分序數在後面加 th，但這個字要先改一下。",
      "nine 字尾的 e 不見了。"
     ],
     "正確概念：nine 變成「第九」時，要先去掉 e，再加 th：ninth\n破誤：「nineth」：直接在 nine 後面加 th，忘了去掉 e；「nighth」：和 eighth 的拼法弄混了；「ninteth」：多寫了 te。\n回頭讀：Culture & Festivals Listen and Say（課本 p.63）。"
    ],
    [
     "Songkran（潑水節）是哪一個國家的新年？",
     "Thailand",
     [
      "Spain",
      "Mexico",
      "the UK"
     ],
     [
      "四個節慶，只有一個在亞洲。",
      "課本的圖片裡，有大象和人們一起玩水。",
      "這個國家的首都是曼谷。"
     ],
     "正確概念：Songkran is the Thai New Year. 潑水節是泰國的新年，Thailand 是泰國\n破誤：「Spain」：課本介紹西班牙的是番茄大戰；「Mexico」：課本介紹墨西哥的是亡靈節；「the UK」：課本介紹英國的是滾起司大賽。\n回頭讀：Culture & Festivals：Songkran（課本 p.64）。"
    ],
    [
     "墨西哥的 Day of the Dead（亡靈節），人們會做什麼？",
     "打掃墓地，懷念過世的家人",
     [
      "把水倒在佛像上，祈求好運",
      "追著起司，從山坡上跑下來",
      "穿上舊衣服，互相丟番茄"
     ],
     [
      "從節慶的英文名字想：Dead 是什麼意思？",
      "家人會準備花、蠟燭、照片和食物。",
      "這些東西，是準備給不在世上的親人。"
     ],
     "正確概念：亡靈節時，家人會清理墓地，帶花、蠟燭、照片和食物，懷念過世的親人\n破誤：「把水倒在佛像上，祈求好運」：這是泰國潑水節的活動；「追著起司，從山坡上跑下來」：這是英國滾起司大賽的活動；「穿上舊衣服，互相丟番茄」：這是西班牙番茄大戰的活動。\n回頭讀：Culture & Festivals：Day of the Dead（課本 p.67）。"
    ],
    [
     "依上面的短文，番茄大戰在什麼時候、哪個國家舉行？",
     "八月，西班牙",
     [
      "四月，西班牙",
      "八月，泰國",
      "四月，泰國"
     ],
     [
      "先找到 Tomato Fight Festival 那一句。",
      "往後讀兩句：一句說月份，一句說國家。",
      "月份的開頭是 Au，國家的開頭是 Sp。"
     ],
     "正確概念：短文說 It's in August. In a town in Spain, …，番茄大戰八月在西班牙舉行\n破誤：「四月，西班牙」：國家對了，但四月是潑水節；「八月，泰國」：月份對了，但泰國的是潑水節；「四月，泰國」：這是潑水節的時間和國家。\n回頭讀：Culture & Festivals：Tomato Fight Festival（課本 p.66）。",
     {
      "passage": "Betty and Paul are making festival posters. Betty's poster is about Songkran. It's in April. In Thailand, people play with water in the streets. Paul's poster is about the Tomato Fight Festival. It's in August. In a town in Spain, people throw tomatoes at each other. Betty and Paul like these two festivals because everyone gets wet and has fun!"
     }
    ],
    [
     "依上面的短文，潑水節和番茄大戰有什麼相同的地方？",
     "大家都會弄溼，玩得很開心",
     [
      "都在同一個國家的街上舉行",
      "都在天氣很熱的四月舉行",
      "都會互相丟番茄，街道變紅"
     ],
     [
      "「相同的地方」是兩個節慶都有的事。",
      "看最後一句，because 後面說了原因。",
      "everyone 是「每個人」，後面說了兩件事。"
     ],
     "正確概念：最後一句說 everyone gets wet and has fun，兩個節慶都會弄溼，也都很好玩\n破誤：「都在同一個國家的街上舉行」：一個在泰國，一個在西班牙；「都在天氣很熱的四月舉行」：番茄大戰在八月；「都會互相丟番茄，街道變紅」：丟番茄的只有番茄大戰。\n回頭讀：Culture & Festivals（課本 p.64、p.66）。",
     {
      "passage": "Betty and Paul are making festival posters. Betty's poster is about Songkran. It's in April. In Thailand, people play with water in the streets. Paul's poster is about the Tomato Fight Festival. It's in August. In a town in Spain, people throw tomatoes at each other. Betty and Paul like these two festivals because everyone gets wet and has fun!"
     }
    ],
    [
     "請聽英文，這段話介紹的是哪一個節慶？",
     "滾起司大賽",
     [
      "番茄大戰",
      "潑水節",
      "亡靈節"
     ],
     [
      "先聽是哪個國家、幾月。",
      "再聽大家在做什麼動作，注意 run 這個字。",
      "hill 是山坡。哪一個節慶是在山坡上舉行的？"
     ],
     "正確概念：五月最後一個星期一，在英國的陡坡上賽跑，是 Cheese Rolling Festival（滾起司大賽）\n破誤：「番茄大戰」：番茄大戰在八月，大家互相丟番茄，不是賽跑；「潑水節」：潑水節在四月的泰國，大家玩水；「亡靈節」：亡靈節在十一月的墨西哥，家人懷念親人。\n回頭讀：Culture & Festivals：Cheese Rolling Festival（課本 p.65）。",
     {
      "listen": "It is on the last Monday of May in the UK. People run down a steep hill. Many people fall. The first person at the finish line is the winner.",
      "rate": 0.9
     }
    ]
   ]
  }
 ]
};
