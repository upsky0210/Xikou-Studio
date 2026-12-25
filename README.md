# 溪口練功王國（國小全科練習平台）

選課本 → 走進 3D 冒險地圖（一個單元一區）→ 闖關。每關 7 題四選一，每題 3 段提示，第一次就答對 +10 EXP；答錯要等 2 秒才能再選，同一題錯兩次要先看提示；一關第一次就答對 5 題以上是「精熟」，一區全部精熟拿徽章（在那一區插旗），集滿徽章開放王城。
純靜態網站（原生 HTML／CSS／JS，沒有框架、不用打包），可以直接放 GitHub Pages，也可以裝成 PWA。
外觀是立體的冒險 RPG：後面是 three.js 畫的 3D 王國（低多邊形＋卡通光影＋描邊），前面是厚實的遊戲介面；字型一律用思源黑體。

**網址：https://upsky0210.github.io/Xikou-Studio/**

> 這個 repo 放了全部的檔案（方便在不同電腦修改），只有教師用書 `source/` 不上傳：repo 是公開的，教師用書有版權。在別台電腦要用教師用書，請另外複製 `source/` 資料夾。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 畫面骨架（3D 地圖、名牌、上方列、畫面） |
| `css/style.css` | 樣式（遊戲介面、iPad／手機觸控尺寸） |
| `js/books.js` | **書目清單**：有哪些書、各自的資料檔 |
| `js/loader.js` | 依書目清單載入資料檔（點進哪本書才下載那本） |
| `js/engine.js` | **答題規則**：洗牌、判定、EXP、提示、防亂點（鎖 2 秒、先看提示）、過關、精熟、徽章。改了要跑 `node tools/engine-test.mjs` |
| `js/terrain.js` | 地形（礦坑、磨坊……）的名稱、代表色、小圖路徑 |
| `js/3d/world.js` | **3D 地圖主程式**：鏡頭、拖曳縮放、點選、名牌、小勇者、升旗；給 `ui.js` 用的 `window.World` |
| `js/3d/land.js` | 王國配置（三區一排來回往上走）、地形、道路、溪流、橋、樹、雲 |
| `js/3d/landmarks.js` | 每個地方的 3D 地標、徽章旗、關卡石台 |
| `js/3d/hero.js` | 小勇者 |
| `js/3d/kit.js` | 3D 工具：材質、拼模型的 Kit、描邊 |
| `vendor/three/` | three.js r160（MIT，從 3D 校園複製一份放在自己網站裡） |
| `img/zone/`、`img/hero.webp` | 3D 地標畫成的小圖（由 `tools/render-sprites.mjs` 產生） |
| `js/save.js` | **儲存層**：進度只透過這裡讀寫（登入存 Firestore，沒登入存這台裝置） |
| `js/ui.js` | 各個畫面 |
| `js/main.js` | 啟動、註冊 service worker |
| `data/mn6.js` | 六上數學南一的題庫（由 `tools/assemble.mjs` 組裝，不要手改題目） |
| `data/fig/` | 題目用的圖（SVG，由 `tools/make-figures.mjs` 產生） |
| `questions.json` | 正式題目的作者端原始檔（含每個干擾項的迷思、verify 驗算欄位） |
| `drafts/` | 還在抽驗的題目原始檔，和產生出來的抽驗清單 |
| `sw.js`、`manifest.webmanifest`、`icons/` | PWA：離線可開、主畫面圖示（王城的 3D 圖） |
| `fonts/` | 思源黑體（放在自己網站裡，學校擋 Google Fonts 也能用） |
| `tools/check-data.mjs` | 檢查題庫格式（7 題、3 干擾、3 提示、分數標記、等值干擾項），和原始檔比對 |
| `tools/verify-answers.mjs` | 依 verify 欄位，用分數精確重算每一題的答案；`checks` 再驗算干擾項和詳解裡的每個算式 |
| `tools/make-figures.mjs` | 依題目的數字畫出題目用的圖；改了題目的數字要一起改這裡再跑一次 |
| `tools/assemble.mjs` | 把原始檔的題目組裝進資料檔 |
| `tools/review-sheet.mjs` | 產生給老師抽驗用的 Markdown 清單 |
| `tools/render-sprites.mjs`、`tools/sprites.html` | 把 3D 地標畫成 `img/zone/*.webp`、小勇者、App 圖示（要有 Edge 或 Chrome） |
| `tools/smoke-test.mjs` | **自動試玩**：用 Edge 無畫面模式，手機和電腦各把網站從頭點一遍（含錯題複習、修練場、每本書、斷網），截圖在 `smoke-shots/`（不上傳）；`--all` 把每一題都答一遍 |
| `tools/guess-test.mjs` | **選項露餡檢查**：不看懂題目、只靠考試技巧能猜對幾題（挑最長、挑最像別人的、絕對詞…），結果見 `docs/選項露餡檢查-2026-12-14.md` |

## 新增一本書

1. 照 `data/mn6.js` 的格式寫一個資料檔，例如 `data/gk3.js`：

   ```js
   const GK3 = {
     id: 'gk3', subj: '國語', pub: '康軒', sem: '三上', grade: 3, note: '說明文字',
     zones: [   // 一個單元一區
       { name: '注音森林', unit: '第一單元的課本名稱', terrain: 'garden' },
       // ……
       { name: '溪口王城', unit: '全冊總複習', terrain: 'castle', final: true },   // 最後一區，集滿前面的徽章才開放
     ],
     levels: [ /* 見下一節 */ ],
   };
   ```

   `terrain` 可以用的地形寫在 `js/terrain.js`（mine 礦坑、mill 磨坊、oasis 綠洲、arena 競技場、palace 宮殿、garden 花園、mountain 山脈、maze 迷宮、castle 王城）。
   要新的地形：在 `js/3d/landmarks.js` 加一個模型函式（放進 `BUILDERS`），在 `js/terrain.js` 加名稱和顏色，再跑 `node tools/render-sprites.mjs` 產生小圖。
   `zones` 也可以只寫名稱字串，地圖上會用一般的城鎮小屋。地圖會依區域數量自動排（三區一排），不用另外寫座標。

2. 在 `js/books.js` 加一行（`global` 要和上面的物件名稱一樣）：

   ```js
   { id: 'gk3', title: '三上國語', pub: '康軒版', file: 'data/gk3.js', global: 'GK3', color: '#4f8a2b' },
   ```

3. 檢查格式：

   ```bash
   node tools/check-data.mjs data/gk3.js GK3
   ```

不用改引擎。沒有關卡的區域會自動顯示「尚未開放」。

## 新增一關

### 1. 在資料檔的 `levels` 加上關卡

```js
{
  id: 'mn6-07',          // 整本書裡不能重複；題號 L07 會對到這一關
  z: 3,                  // 屬於第幾區（zones 的索引，從 0 開始；單元一＝0）
  name: '關卡名稱',
  lesson: '對應課次',
  intro: '進關前看到的說明',
  draft: true,           // 抽驗通過前先標成草稿，畫面會顯示「草稿・待抽驗」
  q: [],                 // 先留空，第 3 步用程式填
}
```

### 2. 在題目原始檔寫題目（和 questions.json 同格式）

每題有 `id`（L07-Q1）、`stem`、`answer`、`distractors`（每個干擾項附它鎖的迷思）、`hints`（3 段）、`explanation`、`attachment`、`verify`（給程式驗算）。

- 正解存**文字**，選項顯示時會洗牌，判定用文字比對。
- 第 6、7 題是素養題，畫面會標示。
- **分數**寫成 `{{3/4}}`，帶分數寫 `{{2 1/3}}`，畫面會排成上下的分數。分數答案一律寫最簡分數，干擾項不能和正解等值。
- 詳解可以用 `\n` 換行；以「驗算提示」開頭的那一行會用黃底框起來。
- 附件：表格 `{ t: [['標題1', '標題2'], ['資料', '資料']] }`（第一列是標題）、條列 `{ list: ['第一點', '第二點'] }`、短文直接寫字串、圖形 `{ fig: 'data/fig/檔名.svg', alt: '說明' }`。附件會顯示在題幹上面，題幹要寫「上表」「上面」。
- `verify` 的寫法見 `tools/verify-answers.mjs` 開頭。

### 3. 驗算、組裝、檢查、產生抽驗清單

```bash
node tools/verify-answers.mjs drafts/questions-L07-L08.json
```

```bash
node tools/assemble.mjs data/mn6.js MN6 questions.json drafts/questions-L03-L04.json drafts/questions-L05-L06.json drafts/questions-L07-L08.json
```

```bash
node tools/check-data.mjs data/mn6.js MN6 questions.json drafts/questions-L03-L04.json drafts/questions-L05-L06.json drafts/questions-L07-L08.json
```

```bash
node tools/review-sheet.mjs drafts/抽驗清單-L07-L08.md drafts/questions-L07-L08.json
```

### 4. 抽驗通過後

把草稿的題目搬進 `questions.json`，拿掉關卡的 `draft: true`，再跑一次組裝和檢查。

還沒寫好題目的關，`q` 留空陣列，畫面會當作尚未開放。

## 雲端存檔（P2）

- Firebase 專案 `xikou-studio-83723`（Spark 免費方案），設定碼在 `js/save.js`。Firebase 的程式從 gstatic 載入（13.1.0）。
- 登入：學校 Google 帳號（學生 `@st.skps.tp.edu.tw`、老師 `@skps.tp.edu.tw`），其他帳號會被登出。也可以「先不登入」，進度只存這台裝置。
- 開站順序：先到首頁選角色（貓劍士／兔探險家），選好了才跳出登入視窗（每個分頁第一次打開時；同一台 iPad 換下一位同學也會再問）。沒登入時首頁和選單都有「登入學校帳號」，隨時可以登入。
- 登入後如果這台裝置還留著沒登入時玩的進度，會先問「這是你玩的嗎」（`Save.guestLeft`、`Save.takeGuest`），答「是」才併進帳號；答「不是」就留在這台裝置，不再問同一個人。
- 開站時沒網路：先用這台裝置的副本玩，網路回來（或回到分頁、下一次存檔）會補連、和雲端合併。`sw.js` 會把 Firebase 的程式放進快取，沒網路也載得到。
- 進度存在 Firestore `progress/{uid}`，每人一份，只能讀寫自己那份。規則在 `firestore.rules`，改了要貼到 Firebase 控制台 → Firestore Database → 規則 → 發布。
- 畫面只用 `Save.load()`、`Save.save(state)`、`Save.clear()`；寫入最多每 15 秒一次，過關、切到背景、登出時馬上寫。進度格式寫在 `save.js` 開頭的註解裡。
- 登出會清掉這台裝置上這個人的副本（共用 iPad）。
- 同一個帳號可以同時開兩台裝置（學校 iPad 沒關、回家用電腦）：存檔是「逐關逐題合併」，不是整份蓋過去。每次寫入前先讀雲端那一份、合併再寫；回到分頁時隔一分鐘以上也會重新對一次，把別台裝置的進度併進畫面。合併規則：答對過就算答對、有一邊第一次就答對就算、提示次數取多的、過關和徽章有一邊有就有。
- 「清除進度」會記下清除時間（`reset`），別台裝置上的舊進度不會把它補回來。
- 兩台裝置各過了同一區的不同關時，合併後打開地圖會補發那一區的徽章（`Engine.syncBadges`）。
- 改了 `js/save.js` 要跑 `node tools/save-test.mjs`（不連網路，用假的 Firebase 跑 22 種情境）。

## 首頁書架和錯題複習（2026-11-23）

- 首頁是三款教材（`js/books.js` 的 `SHELVES`），網址 `#/s/6a` 是六上教材的五本課本。每本書用 `shelf` 指定放在哪一款。教材加 `hidden: true` 就先藏著：首頁、徽章冊、老師頁、我們班都不列，知道網址才進得去（`#/s/6b`）；要開放就刪掉它。
- 錯題複習：網址 `#/r/mn6`，地圖上方的「錯題複習」按鈕。規則在 `js/engine.js` 開頭，間隔和次數是 `REVIEW_DAYS`（2026-12-11 起是 `[1, 3, 7]`；改次數時要更新 `REVIEW_OLD`，讓改規則前已經學會的題目仍算學會），一次幾題是 `REVIEW_MAX`。
- 寵物（還沒放進遊戲）：`js/3d/pets.js`，造型預覽 `tools/pet-preview.html`（加 `?still=1` 停住）。

## 每日修練場、題目回報（2026-12-11 做好，2026-12-12 打開給大家）

- 每日修練場：網址 `#/d/6a`，教材頁最上面的黃色按鈕。一天 20 題、弱科多出題、只出過關的關、一天做完第一場 +20 EXP。
  規則在 `js/engine.js` 的「每日修練場」那一段（`DAILY_*`、`dailyPlan`、`finishDaily`），存檔的 `daily` 欄位和合併規則在 `js/save.js`。
- 題目回報：詳解下面的「這題怪怪的」（登入學校帳號才有），送到 Firestore 的 `reports`；老師在 `reports.html` 用教師帳號看、處理完刪掉。
- 規格和老師要檢閱的地方：`docs/每日修練場與題目回報-檢閱清單-2026-12-11.md`。原本藏在 `?beta=1`，2026-12-12 老師說拿掉，`js/ui.js` 已經沒有 `BETA` 開關。

## 老師頁（2026-12-19）

- `teacher.html`：教師帳號登入，看一個班每個人過幾關、檢查作業（單元＋期限）、最多人第一次就答錯的題目。`teacher.html?demo=1` 是假資料的示範畫面，不登入。
- 班級從 Google Classroom 建立一次，名單存 Firestore `classes/{課程編號}`；平常打開不用再授權 Classroom。進度是老師帳號唯讀 `progress`。
- 畫面 `js/teacher.js`、統計 `js/class-stats.js`、示範資料 `js/teacher-demo.js`、雲端讀寫在 `js/save.js` 的「老師頁」那一段。改了統計要跑 `node tools/teacher-test.mjs`。
- 學生看的「我們班」：老師頁每個班有一個開關（預設關）。算法 `js/our-class.js`、畫面在 `js/ui.js`、示範 `index.html?demo=class#/c`，改了要跑 `node tools/class-test.mjs`。學生讀不到同學的進度檔，只讀得到各自寫的一小份好消息（`classes/{班}/news`）。每週三面旗子的獎勵（神祕地點、煙火、紀念徽章）和這學期的旗子牆也在這裡，示範加 `&flags=0`～`3`。
- 要先做的設定、發布規則、管理員名單（Firestore `staff`）：`docs/老師頁設定步驟-2026-12-19.md`。管理員的示範畫面：`teacher.html?demo=1&admin=1`。

## 3D 地圖

- 用 three.js r160（`vendor/three/`，ES module）。不能跑 3D 的瀏覽器、直接雙擊開 `index.html`（file://）時，會自動改成平面地圖，其他功能一樣。
- 右上角選單可以把 3D 關掉（存在這台裝置）。關掉後是平面地圖，比較省電。
- 學校的 iPad 跑不動時會自動降畫質（先降解析度，再關影子），記在這台裝置；在選單切換一次 3D 開關就會重設。
- 地圖上沒有人在操作時每秒只畫 30 張；闖關時地圖停住不畫。
- 改了 `js/3d/` 的模型，跑一次 `node tools/render-sprites.mjs`，讓面板和徽章用的小圖、App 圖示跟著更新。

## 本機預覽

```bash
python -m http.server 5180
```

再打開 http://localhost:5180 。直接雙擊 `index.html` 也能玩，但是沒有 3D 地圖（改用平面地圖），也不會啟用離線功能。

## 上線（GitHub Pages）

repo：https://github.com/upsky0210/Xikou-Studio （`main` 分支的根目錄直接發布）

改完之後在這個資料夾執行：

```bash
git add -A
```

```bash
git commit -m "說明改了什麼"
```

```bash
git push
```

大約 1 分鐘後網站就是新版。`.gitignore` 只擋 `source/`（教師用書）。
在別台電腦：`git clone https://github.com/upsky0210/Xikou-Studio.git`，改完一樣 add、commit、push；開始改之前先 `git pull` 拿最新版。
iPad 的描述檔（Web Clip）網址填 `https://upsky0210.github.io/Xikou-Studio/`，勾「全螢幕」。

## 改了程式之後

`sw.js` 會先上網拿最新版，所以一般改程式不用動它。
如果改了 `sw.js` 裡 `CORE` 的檔案清單，把 `VERSION` 加一。

改了畫面（`js/ui.js`、`css/`、`index.html`）或題庫，推上去以前跑一次自動試玩，最後印「自動試玩全部通過」才算好：

```bash
node tools/smoke-test.mjs          # 約 3 分鐘
node tools/smoke-test.mjs --only phone --part 1   # 只跑手機的上半（2 是下半，desktop 是電腦）；四份同時跑約 1 分鐘
node tools/smoke-test.mjs --all    # 再把每一題在手機畫面答一遍，要跑很久（改了很多題目時）
node tools/smoke-test.mjs --books en4,ns5   # 只答這幾本書的每一題，手機和電腦各一遍（可以分組同時跑，不要超過 6 組）
```

## 授權

- Noto Sans TC：SIL OFL 1.1
- three.js：MIT（`vendor/three/LICENSE`）
- 3D 模型、小圖、App 圖示都是用程式畫的
- 題目內容為自編。五年級部分題目改作自 [JDPS-SS](https://github.com/shanechen07/JDPS-SS)（作者陳煥文，CC BY-NC-SA 4.0，2026-11-08 授權改作）；改作的題目在作者端題目檔用 `source` 欄位標示，含改作題的書（目前是 `data/mn5.js`）同樣以 CC BY-NC-SA 4.0 分享
