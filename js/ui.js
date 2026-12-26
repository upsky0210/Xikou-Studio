/* 畫面：首頁（選課本）→ 3D 冒險地圖（一個單元一區）→ 區域面板（關卡）→ 關卡說明 → 答題 → 結算
   網址用 #/ 分頁（PWA 全螢幕沒有上一頁按鈕，畫面上一律有「返回」）：
     #/                 首頁（三款教材）
     #/s/6a             六上教材：五本課本
     #/b/mn6            這本書的冒險地圖
     #/b/mn6/z/0        地圖上選了第 0 區（打開區域面板）
     #/p/mn6/mn6-01     這一關的說明 → 闖關
     #/x/mn6/mn6-12     這一關的挑戰關（試玩版，網址要有 ?fill=1）
     #/r/mn6            這本書的錯題複習
     #/d/6a             六上教材的每日修練場
   3D 地圖在 js/3d/world.js（window.World）；裝置跑不動 3D 或在選單關掉時，改用平面地圖（mode-flat）。 */
(function () {
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $('#app'), fx = $('#fx');
  const FILL = window.Fill || null;    // 自己填答案（js/fill.js，網址加 ?fill=1 才有作用）
  const SHAPES = window.Shapes || null;    // 花窗工坊（js/shapes.js，第 12 關的挑戰關，也要 ?fill=1）
  const RPG = window.Rpg || null;      // 寵物和戰鬥區（js/rpg.js）；檔案沒載入時照樣能答題
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  // 課本書名兩字一組、組內不斷行：放不下時斷成「六上／國語」，不會變成「六上國／語」
  const pairs = (s) => (String(s).match(/.{1,2}/gu) || []).map((p) => `<span class="nw">${esc(p)}</span>`).join('');

  /* 題目文字：先跳脫 HTML，再把分數排成上下的樣子。
     資料裡寫 {{3/4}}（四分之三）、{{2 1/3}}（二又三分之一）；分子、分母也可以是 □。 */
  const FRAC = /\{\{\s*(?:(\d+)\s+)?([^{}\/\s]+)\s*\/\s*([^{}\/\s]+)\s*\}\}/g;
  const rich = (s) => esc(s).replace(FRAC, (_, w, n, d) =>
    `${w ? `<span class="frac-w">${w}</span>` : ''}<span class="frac" role="img" aria-label="${w ? w + '又' : ''}${d}分之${n}"><span class="fn">${n}</span><span class="fd">${d}</span></span>`);
  const plain = (s) => String(s).replace(FRAC, (_, w, n, d) => (w ? w + ' ' : '') + n + '/' + d);
  const CN = '一二三四五六七八九十';
  const LIT_START = 5;   // 第 6、7 題是素養題
  // 第 6、7 題的標籤：預設都叫「素養題」；書可以在資料檔用 qTags 改成自己的名稱（例如國語：主旨與寓意、短文閱讀），
  // 單獨一關也可以有自己的 qTags（例如單元統整的第 6 題考順敘、讀報，不是考主旨）
  const qTagsOf = (book, level) => (level && level.qTags) || book.qTags;
  const qTagOf = (book, level, i) => { const t = qTagsOf(book, level); return i < LIT_START ? '' : (t && t[i - LIT_START]) || '素養題'; };
  const qTagRule = (book, level) => { const t = qTagsOf(book, level); return t ? `第 6 題是「${esc(t[0])}」、第 7 題是「${esc(t[1])}」` : '第 6、7 題是素養題'; };

  /* ---------- 小圖示（SVG） ---------- */
  const svg = (d, vb = '0 0 24 24') => `<svg class="i" viewBox="${vb}" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = {
    jewel: svg('M7 3h10l4.5 5.5L12 21.5 2.5 8.5z'),   // 實心寶石（EXP、經驗寶石）
    trophy: svg('M6 2.5h12v2h3v2.8a4.3 4.3 0 0 1-4.1 4.3A6 6 0 0 1 13.3 15v3h3.2v3.5h-9V18h3.2v-3A6 6 0 0 1 7.1 11.6 4.3 4.3 0 0 1 3 7.3V4.5h3zm12 4V9a2.3 2.3 0 0 0 1-1.7V6.5zM6 6.5h-1v.8A2.3 2.3 0 0 0 6 9z'),
    shield: svg('M12 1.8l8.5 3.2v6.2c0 5.3-3.6 9.9-8.5 11.6C7.1 21.1 3.5 16.5 3.5 11.2V5z'),
    back: svg('M10.8 4.6L3.4 12l7.4 7.4v-4.8h9.8V9.4h-9.8z'),
    bulb: svg('M12 1.8a7.2 7.2 0 0 0-4.2 13v2.4h8.4v-2.4A7.2 7.2 0 0 0 12 1.8zM8.8 19h6.4v1.4a1.8 1.8 0 0 1-1.8 1.8h-2.8a1.8 1.8 0 0 1-1.8-1.8z'),
    menu: svg('M3.5 5.5h17v3h-17zm0 5h17v3h-17zm0 5h17v3h-17z'),
    close: svg('M6.3 4.2L12 9.9l5.7-5.7 2.1 2.1-5.7 5.7 5.7 5.7-2.1 2.1-5.7-5.7-5.7 5.7-2.1-2.1 5.7-5.7-5.7-5.7z'),
    check: svg('M9.2 16.7L4.5 12l-2.1 2.1 6.8 6.8L21.6 8.5l-2.1-2.1z'),
    lock: svg('M7 10V7.3a5 5 0 0 1 10 0V10h1.4c.9 0 1.6.7 1.6 1.6v8.8c0 .9-.7 1.6-1.6 1.6H5.6c-.9 0-1.6-.7-1.6-1.6v-8.8c0-.9.7-1.6 1.6-1.6zm2.7 0h4.6V7.3a2.3 2.3 0 0 0-4.6 0z'),
    expand: svg('M3 3h7.5v3H6v4.5H3zm10.5 0H21v7.5h-3V6h-4.5zM3 13.5h3V18h4.5v3H3zm15 0h3V21h-7.5v-3H18z'),
    hero: svg('M12 2a4.2 4.2 0 1 1 0 8.4A4.2 4.2 0 0 1 12 2zm0 9.8c4.6 0 8.3 2.4 8.3 5.6V22H3.7v-4.6c0-3.2 3.7-5.6 8.3-5.6z'),
    sword: svg('M20.3 2.2H22v1.7L12.1 14l1.8 1.8-1.4 1.4-1.6-1.6-3.6 3.6a1.6 1.6 0 1 1-2.3-2.3l3.6-3.6-1.6-1.6 1.4-1.4L10.2 12z'),
    go: svg('M8.6 3.5L17.1 12l-8.5 8.5-2.1-2.1L12.9 12 6.5 5.6z'),
    crown: svg('M3 7.2l4.6 3.6L12 4l4.4 6.8L21 7.2 19.4 18H4.6zM4.6 19.5h14.8V22H4.6z'),
    book: svg('M5 3.5A2.5 2.5 0 0 1 7.5 1H20v17H7.5a1 1 0 0 0 0 2H20v2.6H7.5A2.5 2.5 0 0 1 5 20.1z'),
    gem: svg('M7 3h10l4.5 5.5L12 21.5 2.5 8.5zm1.1 2L5.7 8h3.6l1.2-3zm4.3 0l1.2 3h3.6l-2.4-3zM9.4 10H5.9l5 6.8zm5.2 0l-1.5 6.8 5-6.8zm-1 0h-3.2L12 17.2z'),
    speaker: svg('M3 9h4l5-4.5v15L7 15H3zm12.5-1.8a6 6 0 0 1 0 9.6l-1.4-1.5a4 4 0 0 0 0-6.6zm2.6-2.9a10 10 0 0 1 0 15.4l-1.4-1.5a8 8 0 0 0 0-12.4z'),
    redo: svg('M12 3.2a8.8 8.8 0 1 1-8.5 11.1l3-.8A5.7 5.7 0 1 0 8 8.1l2.4 2.4H2.6V2.7l3.2 3.2A8.8 8.8 0 0 1 12 3.2z'),
    star: svg('M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.2l-6.2 3.7 1.6-7L2 9.2l7.1-.6z'),
    flag: svg('M4.5 2h2.4v20H4.5zm3.6 1.2h12.4l-2.9 4.6 2.9 4.6H8.1z'),
    bell: svg('M12 1.5c.9 0 1.6.7 1.6 1.6v.6a6.6 6.6 0 0 1 5 6.4v5.1l2 2.6v1.2H3.4v-1.2l2-2.6v-5.1a6.6 6.6 0 0 1 5-6.4v-.6c0-.9.7-1.6 1.6-1.6zM9.2 20.3h5.6a2.8 2.8 0 0 1-5.6 0z'),
  };

  /* ---------- 英語聽力：用瀏覽器內建的英語語音朗讀（不錄音、不上網） ----------
     題目附件 {listen: '要念的英文', rate?: 0.6～1, speakOptions?: true}
     iPad Safari 規定要使用者按了按鈕才能出聲，所以不自動播放，一律按「播放」
     選語音：各裝置列出的英語語音品質差很多，用評分挑最清楚的
       - 一律用美式英語（en-US）：發音題的 er／ir／ur、ar、or 要靠美式的捲舌音分辨；裝置完全沒有美式語音才用別的英語
       - 線上的高品質語音優先（Chrome 的 Google US English、Edge 的 Natural、Apple 的 Enhanced／Premium）
       - Windows 舊版語音（Microsoft Zira／David／Mark Desktop）字尾子音會被吃掉，只在沒有別的語音時才用
       - iPad／Mac 的特效語音（Albert、Bubbles、Zarvox…）一律排除
       - 沒有網路時只用本機語音；線上語音念到一半失敗，改用本機語音重念一次
     對話（"Kevin: … Amy: …"）：拆成一人一段，男生女生用不同聲音（沒有男聲就把音調壓低），不念出「Kevin:」 */
  const Say = (() => {
    const ok = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    const NOVELTY = /\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Kathy|Princess|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
    const LEGACY = /^Microsoft (Zira|David|Mark|Hazel|George|Susan|Catherine|James|Linda|Richard|Heera|Ravi|Sean)\b(?!.*(Online|Natural))/i;
    const MALE = /\b(male|david|mark|guy|davis|tony|andrew|brian|christopher|eric|roger|steffan|jason|daniel|alex|aaron|evan|nathan|tom|arthur|oliver|rishi|gordon|lee|ryan|thomas|liam)\b/i;
    const BOYS = /^(Kevin|Tom|Ben|Tony|Mike|Jack|Sam|Peter|Bill|John|David|Eric|Andy|Leo|Max|Bob|Danny|Paul|Joe|Boka|Tommy|Ken|Nick|Luke|Tim|Mark|Josh|Raj|Dev|Ren)$/i;
    let netBad = false;   // 線上語音念失敗過（網路不通），這次開網頁改用本機語音
    let main = null, male = null, female = null;
    const score = (v) => {
      let s = /^en[-_]US/i.test(v.lang) ? 10 : /^en[-_]GB/i.test(v.lang) ? 6 : 3;
      if (/(Natural|Neural|Online|Enhanced|Premium|Siri)/i.test(v.name)) s += 50;
      else if (/^Google/i.test(v.name)) s += 40;
      else if (/\b(Samantha|Ava|Allison|Susan|Nicky|Zoe|Evan|Nathan|Tom|Aaron|Joelle|Noelle)\b/i.test(v.name)) s += 30;
      if (LEGACY.test(v.name)) s -= 20;
      if (v.localService) s += 1;
      return s;
    };
    const pick = () => {
      const online = navigator.onLine !== false && !netBad;
      const en = speechSynthesis.getVoices()
        .filter((v) => /^en([-_]|$)/i.test(v.lang) && !NOVELTY.test(v.name) && (online || v.localService))
        .sort((a, b) => score(b) - score(a));
      main = en.find((v) => /^en[-_]US/i.test(v.lang)) || en[0] || null;   // 有美式就用美式（英式的高品質語音也不搶先）
      const us = en.filter((v) => /^en[-_]US/i.test(v.lang) && !LEGACY.test(v.name));
      male = us.find((v) => MALE.test(v.name)) || null;
      female = us.find((v) => !MALE.test(v.name)) || null;
    };
    if (ok) {
      pick();
      speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', pick);
      addEventListener('online', pick); addEventListener('offline', pick);
    }
    // 某個說話者用哪個聲音：男生配男聲、女生配女聲；裝置沒有就用主要聲音改音調
    const styleFor = (who) => {
      if (!who) return { voice: main, pitch: 1 };
      const mainMale = !!main && MALE.test(main.name);
      if (BOYS.test(who)) return male ? { voice: male, pitch: 1 } : { voice: main, pitch: mainMale ? 1 : 0.7 };
      return female ? { voice: female, pitch: 1 } : { voice: main, pitch: mainMale ? 1.25 : 1 };
    };
    // "Kevin: I cleaned… Amy: I visited…" → [{who:'Kevin', text:'I cleaned…'}, {who:'Amy', text:'I visited…'}]
    const turns = (text) => {
      const p = text.split(/(?:^|\s)([A-Z][a-z]+):\s+/);
      if (p.length < 3) return [{ who: '', text }];
      const out = p[0].trim() ? [{ who: '', text: p[0].trim() }] : [];
      for (let i = 1; i < p.length; i += 2) if (p[i + 1] && p[i + 1].trim()) out.push({ who: p[i], text: p[i + 1].trim() });
      return out;
    };
    let lit = null, seq = 0, keep = [];
    const off = () => { if (lit) lit.classList.remove('on'); lit = null; };
    function stop() { seq++; keep = []; if (ok) speechSynthesis.cancel(); off(); }
    // opt.words：慢速播放時句子一字一字念（每個字分開排進佇列，字和字之間自然停頓），單字和兩個字的片語照常念
    function speak(text, rate, btn, opt = {}) {
      if (!ok || !text) return;
      stop(); pick();
      const my = seq;
      let list = turns(text);
      if (opt.words) list = list.flatMap((t) => {
        const w = t.text.split(/\s+/).filter(Boolean);
        return w.length >= 3 ? w.map((x) => ({ who: t.who, text: x, word: true })) : [t];
      });
      if (btn) { lit = btn; btn.classList.add('on'); }
      // opt.onstate('start'|'end'|'fail')：真的開始出聲、念完、沒出聲（4 秒內都沒開始念，或念到一半出錯）
      let started = false;
      const fire = (st) => { if (my === seq && opt.onstate) opt.onstate(st); };
      // 每一段都在按按鈕當下排進佇列（iPad 只准按按鈕時出聲，不能等上一段念完才 speak）
      keep = list.map((t, i) => {
        const st = styleFor(t.who);
        const u = new SpeechSynthesisUtterance(t.text);
        if (st.voice) { u.voice = st.voice; u.lang = st.voice.lang; } else u.lang = 'en-US';
        u.rate = t.word ? Math.max(rate || 0.85, 0.8) : rate || 0.85;   // 一字一字念時單字本身不用拖太慢
        u.pitch = st.pitch;
        u.onstart = () => { if (!started) { started = true; fire('start'); } };
        u.onend = () => { if (my === seq && i === list.length - 1) { off(); fire('end'); } };
        u.onerror = (e) => {
          if (my !== seq || e.error === 'canceled' || e.error === 'interrupted') return;
          if (st.voice && !st.voice.localService && !opt.retry) { netBad = true; speak(text, rate, btn, { ...opt, retry: true }); return; }
          off(); fire('fail');
        };
        return u;
      });
      keep.forEach((u) => speechSynthesis.speak(u));
      setTimeout(() => { if (my === seq && !started) { speechSynthesis.cancel(); off(); fire('fail'); } }, 4000);
    }
    // 只剩舊版或沒有清楚語音時，畫面提醒（語音還沒載入時先不判斷）
    const poor = () => ok && !!main && (LEGACY.test(main.name) || score(main) < 10);
    // 畫面上標出用的是哪一種英語（語音還沒載入時寫「瀏覽器預設」）
    const accent = () => { if (ok && !main) pick(); return !main ? '瀏覽器預設英語' : /^en[-_]US/i.test(main.lang) ? '美式英語（en-US）' : /^en[-_]GB/i.test(main.lang) ? '英式英語（en-GB）' : '英語（' + main.lang + '）'; };
    // 裝置上一個英語語音都沒有：有些瀏覽器照樣回報「念完了」，其實沒有聲音
    const silent = () => ok && !speechSynthesis.getVoices().some((v) => /^en([-_]|$)/i.test(v.lang));
    return { ok, speak, stop, poor, accent, silent };
  })();
  const isListen = (a) => !!a && (typeof a.listen === 'string' || a.speakOptions === true);
  // 聽力附件：播放、慢速播放；speakOptions 時每個選項 A～D 都能點來聽；答對後才顯示念的內容
  function listenHTML(a, q, solved, plays = 0, shown = false) {
    const rate = a.rate || 0.85, slow = Math.max(0.5, Math.round(rate * 70) / 100);
    return `<div class="attach listen"><div class="attach-hd">${ICON.speaker} 聽力</div><div class="listen-body">
      ${a.listen ? `<div class="say-row"><button class="btn gold say" type="button" data-say="main" data-rate="${rate}">${ICON.speaker} <span class="lbl">播放</span></button>
        <button class="btn say" type="button" data-say="main" data-rate="${slow}" data-words="1"><span class="lbl">慢速播放</span></button></div>
        <p class="listen-tip">可以重複播放，聽清楚再作答。<span class="play-n">${plays ? `已播放 ${plays} 次。` : ''}</span></p>` : ''}
      <p class="listen-meta">語音：<span class="accent">${Say.ok ? Say.accent() : '無'}</span>${a.listen ? `・播放 ${rate} 倍速・慢速 ${slow} 倍速（一個字一個字念）` : ''}</p>
      ${a.speakOptions ? `<div class="say-opts"><span>點選項聽聽看</span>${q.options.map((_, k) =>
        `<button class="say-k" type="button" data-say="opt" data-k="${k}" aria-label="念出選項 ${'ABCD'[k]}">${ICON.speaker}<b>${'ABCD'[k]}</b></button>`).join('')}</div>` : ''}
      ${Say.ok ? (Say.poor() ? '<p class="listen-warn">這台裝置的英語語音比較不清楚。聽不清楚可以按「慢速播放」，或換一台有網路的裝置。</p>' : '')
        : '<p class="listen-warn">這台裝置不能播放語音。請換一台裝置，或請老師念給你聽。</p>'}
      <div class="listen-fail"${Say.ok && !(plays && Say.silent()) ? ' hidden' : ''}><p class="listen-warn">沒有聽到聲音嗎？這台裝置可能沒有英語語音，或是聲音被關掉了。先檢查音量；還是不行，可以看文字作答。</p>
        ${a.listen && !solved && !shown ? '<button class="btn show-script" type="button">看文字</button>' : ''}</div>
      ${(solved || shown) && a.listen ? `<p class="listen-script"><b>剛剛念的是：</b><span lang="en">${esc(a.listen)}</span></p>` : ''}
    </div></div>`;
  }

  let state = null;       // 進度（Save.load 讀進來）
  let run = null;         // 目前這次闖關
  // 自動試玩檢查（tools/smoke-test.mjs）用：只有被程式遙控的瀏覽器（navigator.webdriver）才有，學生的瀏覽器不會有
  if (navigator.webdriver) window.__xk = { run: () => run, state: () => state };
  let lastResult = null;
  let world = null;       // window.World（3D 地圖），沒有就是 null（平面地圖）
  let bookSeen = {};      // 這次打開網站後，看過哪本書的地圖（第一次進地圖先看全景）
  const lastZone = {};    // 每本書最後玩的區域（小勇者站在那裡）
  let celebrate = null;   // 剛拿到徽章：回地圖時播放升旗
  let routeSeq = 0;

  const persist = () => Save.save(state);
  if (RPG) RPG.use(() => state);          // 寵物的選擇存在進度裡：讓 js/rpg.js 隨時拿得到最新的一份

  /* ---------- 顏色小工具（區域的代表色 → 淺色、深色） ---------- */
  function mix(hex, to, t) {
    const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
    const ch = (x, s) => (x >> s) & 255;
    const c = [16, 8, 0].map((s) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t));
    return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  }
  const accVars = (c) => `--acc:${c};--acc2:${mix(c, '#ffffff', 0.78)};--acc3:${mix(c, '#000000', 0.28)}`;

  /* ---------- 模式：title（首頁）、map（3D 地圖）、flat（平面地圖）、play（闖關） ---------- */
  function setMode(m) {
    document.body.className = 'mode-' + m;
    if (m !== 'play') window.scrollTo(0, 0);
  }

  /* ---------- 上方列 ---------- */
  /* EXP：在某一本書裡（地圖、關卡、答題）只算這本書，和書架書卡上的數字一樣；首頁才顯示全部的書加起來。
     徽章按鈕打開的是整本徽章冊（每本書都列），所以一直算全部。 */
  function updateTop(book) {
    let exp = 0, badges = 0;
    for (const b of Object.values(state.books)) { exp += b.exp || 0; badges += Object.keys(b.badges || {}).length; }
    const bookExp = book ? (state.books[book.id] ? state.books[book.id].exp || 0 : 0) : Engine.totalExp(state);   // 首頁：加上每日修練場的 EXP
    $('#expNum').textContent = bookExp;
    const pill = $('#expNum').closest('.pill');
    if (pill) pill.title = book ? '這本書的 EXP' : '全部的書加起來的 EXP';
    $('#badgeNum').textContent = badges;
    const q = $('#qExp');
    if (q) q.textContent = bookExp;
    document.title = book ? book.subj + book.sem + '・' + book.pub + '｜溪口練功王國' : '溪口練功王國';
  }

  /* ---------- 等級（全部的書 EXP 加起來，再加上每日修練場的；規則在 engine.js 的 levelOf、totalExp） ---------- */
  const totalExp = () => Engine.totalExp(state);
  function levelHTML(total, cls = '') {
    const { lv, into, need } = Engine.levelOf(total);
    return `<span class="lvl ${cls}" title="全部的書加起來 ${total} EXP，再 ${need - into} EXP 升到 Lv.${lv + 1}">
      <b>Lv.${lv}</b><span class="lvbar"><i style="width:${Math.round(into / need * 100)}%"></i></span><small>${into}／${need}</small></span>`;
  }

  /* ---------- 共用 ---------- */
  const unitLabel = (zi) => (zi.final ? '最終關' : zi.byZone ? `第 ${zi.no} 區` : '單元' + (CN[zi.no - 1] || zi.no));
  const zoneName = (book, z) => Engine.zoneInfo(book, z).name;
  const terrainOf = (zi) => Terrain.get(zi.terrain || 'generic');

  // 王城：前面各區的徽章都拿到，而且有關卡資料，才開放
  function finalOpen(book, zi) {
    const s = state.books[book.id];
    const all = Engine.regularZones(book).every((r) => s && s.badges[r.index]);
    return all && Engine.islandLevels(book, zi.index).length > 0;
  }
  function badgeCount(book) {
    const s = state.books[book.id], reg = Engine.regularZones(book);
    return { have: reg.filter((r) => s && s.badges[r.index]).length, need: reg.length };
  }

  /* 一關的 7 顆經驗寶石（每題一顆，依存檔裡每題的作答紀錄）：
       亮寶石 bright＝第一次作答就答對（first === true）
       暗寶石 dim＝曾經答錯、重試後答對（first === false 且 ok）
       空位＝還沒答對；正在作答的那一題外框會閃 */
  // order：闖關時照這次的出題順序排（重練會洗牌），寶石才會從左到右一顆一顆亮
  function gemsHTML(book, level, nowIndex = -1, order = null) {
    const saved = state.books[book.id] && state.books[book.id].levels[level.id];
    const marks = level.q.map((_, i) => {
      const q = saved && saved.q[i];
      return q && q.ok ? (q.first === true ? 'bright' : 'dim') : '';
    });
    const n = (k) => marks.filter((m) => m === k).length;
    return `<span class="gems" role="img" aria-label="亮寶石 ${n('bright')} 顆、暗寶石 ${n('dim')} 顆、空位 ${n('')} 個">${(order || marks.map((_, i) => i)).map((i) =>
      `<i class="${marks[i]}${i === nowIndex ? ' now' : ''}"></i>`).join('')}</span>`;
  }
  const gemLegend = '<p class="gem-legend"><i class="g bright"></i>第一次就答對 <i class="g dim"></i>重試才答對 <i class="g"></i>還沒答對</p>';

  /* 附件（素養題用）：
       表格 {t: [[標題...], [資料...]]}、條列 {list: [...]}、短文 "文字" 或 {text}
       圖形 {fig: 'data/fig/檔名.svg', alt: '給看不到圖的人的說明', text?: '圖下方的說明'} */
  function attachHTML(a) {
    if (!a) return '';
    // 表格、條列可帶 cap（資料標題），顯示在「資料」後面
    const capHTML = a.cap ? `<div class="attach-cap">${esc(a.cap)}</div>` : '';
    if (Array.isArray(a.t)) {
      const [head, ...rows] = a.t;
      return `<div class="attach"><div class="attach-hd">${ICON.book} 資料</div>${capHTML}<div class="table-wrap"><table>
        <thead><tr>${head.map((c) => `<th>${rich(c)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    }
    if (Array.isArray(a.list)) {
      return `<div class="attach"><div class="attach-hd">${ICON.book} 資料</div>${capHTML}<ul>${a.list.map((x) => `<li>${rich(x)}</li>`).join('')}</ul></div>`;
    }
    if (typeof a.passage === 'string') {
      return `<div class="attach"><div class="attach-hd">${ICON.book} 短文</div><p class="passage">${rich(a.passage).replace(/\n/g, '<br>')}</p></div>`;
    }
    if (a.fig) {
      return `<figure class="attach fig" style="margin:2px 0 16px"><div class="attach-hd">${ICON.gem} 圖</div><img src="${esc(a.fig)}" alt="${esc(a.alt || '')}">
        ${a.text ? `<p>${rich(a.text).replace(/\n/g, '<br>')}</p>` : ''}</figure>`;
    }
    const text = typeof a === 'string' ? a : a.text;
    return text ? `<div class="attach"><div class="attach-hd">${ICON.book} 資料</div><p>${rich(text).replace(/\n/g, '<br>')}</p></div>` : '';
  }
  // 「正確概念」等段落的句尾沒有標點時，顯示時補上句號（題庫裡有的書有寫、有的書沒寫）
  const ended = (s) => /[。！？!?.…；][」』）)]*\s*$/.test(s) ? s : s + '。';
  function explainHTML(text) {
    return String(text).split('\n').map((line) => (/^(正確概念|破誤|回頭讀)：/.test(line) ? ended(line) : line)).map((line) =>
      /^(驗算提示|證據提示)/.test(line) ? `<p class="check">${rich(line)}</p>` : `<p>${rich(line)}</p>`).join('');
  }

  function showError(err) {
    setMode(world ? 'map' : 'flat');
    app.innerHTML = `<section class="win err-win"><div class="ribbon">出了一點問題</div>
      <h2>資料讀不到</h2><p>${esc(err && err.message || err)}</p>
      <p><a class="btn gold" href="#/">回首頁</a></p></section>`;
  }

  // 可以點進去的區域：有關卡的區域，或王城（看建造進度）；其他「尚未開放」的不能點
  const enterable = (book, z) => Engine.islandLevels(book, z).length > 0 || Engine.zoneInfo(book, z).final;
  async function zoneEnterable(id, z) { try { return enterable(await Loader.loadBook(id), z); } catch { return false; } }

  /* ---------- 3D 地圖要的資料（每一區的狀態、名牌） ---------- */
  function currentZone(book) {
    if (lastZone[book.id] !== undefined) return lastZone[book.id];
    for (const zi of Engine.regularZones(book)) {
      const levels = Engine.islandLevels(book, zi.index);
      if (levels.some((l) => !Engine.levelSummary(state, book.id, l).done)) return zi.index;
    }
    const reg = Engine.regularZones(book);
    return reg.length ? reg[reg.length - 1].index : 0;
  }
  function zoneStatus(book, zi) {
    const levels = Engine.islandLevels(book, zi.index);
    const star = levels.filter((l) => Engine.levelSummary(state, book.id, l).star).length;
    if (zi.final && !finalOpen(book, zi)) {
      const { have, need } = badgeCount(book);
      return have >= need ? '建造中' : `徽章 ${have}／${need}`;
    }
    return levels.length ? `精熟 ${star}／${levels.length} 關` : '尚未開放';
  }
  function worldVM(book) {
    const s = state.books[book.id];
    return {
      id: book.id,
      current: currentZone(book),
      zones: book.zones.map((_, z) => {
        const zi = Engine.zoneInfo(book, z), t = terrainOf(zi);
        const sums = Engine.islandLevels(book, z).map((l) => Engine.levelSummary(state, book.id, l));
        const badge = !!(s && s.badges[z]);
        const status = zoneStatus(book, zi);
        return {
          index: z, terrain: t.key, final: zi.final, color: t.color, badge,
          locked: (zi.final && !finalOpen(book, zi)) || !enterable(book, z),
          levels: sums.map((x) => ({ state: x.star ? 'done' : x.done || x.okCount ? 'going' : 'todo' })),
          next: sums.findIndex((x) => !x.done),
          label: `<span class="in"><span class="no">${zi.final ? ICON.crown : zi.no}</span><span class="tx"><b>${esc(zi.name)}</b><small>${esc(status)}</small></span>${badge ? `<span class="got">${ICON.shield}</span>` : ''}</span>`,
          aria: `${unitLabel(zi)}，${zi.name}，${status}${badge ? '，已得徽章' : ''}`,
        };
      }),
    };
  }

  /* ---------- 首頁（選教材）、教材頁（選課本） ---------- */
  const SHELF_KEY = 'xk-shelf';       // 上次打開哪一款教材（記在這台裝置）
  const SUBJ = ['國語', '數學', '英語', '自然', '社會'];
  const SUBJ_ART = { 國語: 'gallery', 數學: 'arena', 英語: 'school', 自然: 'volcano', 社會: 'temple' };
  const subjOf = (b) => b.title.slice(2);
  const shelfBooks = (id) => window.BOOKS.filter((b) => b.shelf === id).sort((a, b) => SUBJ.indexOf(subjOf(a)) - SUBJ.indexOf(subjOf(b)));
  const shelfOf = (bookId) => { const e = window.BOOKS.find((b) => b.id === bookId); return e && window.SHELVES.find((s) => s.id === e.shelf); };
  function lastShelf() { try { return window.SHELVES.find((s) => s.id === localStorage.getItem(SHELF_KEY)) || null; } catch { return null; } }
  function bookSum(id) {
    const s = state.books[id];
    return { done: s ? Object.values(s.levels).filter((l) => l.done).length : 0, exp: s ? s.exp || 0 : 0, due: Engine.reviewCount(state, id) };
  }
  const dueTag = (n, short) => (n ? `<span class="due">${ICON.redo} ${short ? '' : '今天可以'}複習 ${n} 題</span>` : '');
  function titleWorld(bookId) {       // 首頁和教材頁後面的 3D 背景
    if (!world) return;
    Loader.loadBook(bookId).then((book) => {
      if (!document.body.classList.contains('mode-title')) return;
      world.setBook(worldVM(book));
      world.title();
    }).catch((e) => console.warn(e));
  }

  function renderShelf(shelf) {
    setMode('title');
    updateTop(null);
    try { localStorage.setItem(SHELF_KEY, shelf.id); } catch { /* 私密模式：不記 */ }
    const list = shelfBooks(shelf.id);
    const books = list.map((b) => {
      const { done, exp, due } = bookSum(b.id);
      return `<a class="book" href="#/b/${b.id}" style="--c:${b.color};--c2:${mix(b.color, '#000000', 0.35)}">
        <span class="pages"></span>
        <span class="cover"><small>${esc(b.pub)}</small><b>${esc(subjOf(b))}</b>${b.draft ? '<span class="tag draft">草稿・待抽驗</span>' : ''}
          <img class="art" src="img/zone/${SUBJ_ART[subjOf(b)] || 'generic'}.webp" alt="">
          <span class="prog">${dueTag(due, true)}<em><span class="nw">已過關 ${done}／${b.n} 關</span> <span class="nw">${exp} EXP</span></em></span></span></a>`;
    }).join('');
    app.innerHTML = `
      <section class="title-screen shelf-page">
        <div class="shelf-head"><a class="pill" href="#/">${ICON.back}<b>換教材</b></a>
          <h1>${esc(shelf.title)}</h1><p class="tagline">選一本課本，展開你的冒險</p></div>
        ${dailyCard(shelf)}
        <div class="shelf">${books}</div>
        <p class="title-foot">${Save.user ? `進度存在雲端（${esc(Save.user.name)}）` : '進度只存在這台裝置'}</p>
      </section>`;
    titleWorld(list[0].id);
  }
  // 每日修練場的入口：首頁教材卡上的小標籤、教材頁最上面的大按鈕
  const dailyTag = (sh) => `<span class="due daily-tag">${Engine.dailyDone(state, sh.id) ? `${ICON.check} 今日修練完成` : `${ICON.sword} 今日修練場`}</span>`;
  function dailyCard(sh) {
    const done = Engine.dailyDone(state, sh.id), n = shelfBooks(sh.id).length;
    return `<a class="daily-card${done ? ' done' : ''}" href="#/d/${sh.id}"><span class="ico gold">${done ? ICON.check : ICON.sword}</span>
      <span><b>今日修練場${done ? '　今天做完了！' : ''}</b><small>${done ? '還可以再練一場，題目會換（不另外加 EXP）'
        : `${n > 1 ? `${n} 科混合 ${Engine.DAILY_Q} 題，弱的科目多練一點` : `最多 ${Engine.DAILY_Q} 題，從過關的關卡出題`} · 做完 +${Engine.DAILY_EXP} EXP`}</small></span>${ICON.go}</a>`;
  }

  function renderHome() {
    setMode('title');
    updateTop(null);
    const last = lastShelf();
    const shelves = window.openShelves().map((sh) => {
      const sum = shelfBooks(sh.id).map((b) => bookSum(b.id));
      const total = (k) => sum.reduce((a, x) => a + x[k], 0);
      return `<a class="book set" href="#/s/${sh.id}" style="--c:${sh.color};--c2:${mix(sh.color, '#000000', 0.35)}">
        <span class="pages"></span>
        <span class="cover"><small>${last === sh ? '上次打開' : sum.length + ' 本課本'}</small><b>${pairs(sh.title)}</b>
          <img class="art" src="img/zone/${sh.art}.webp" alt="">
          <span class="prog">${dueTag(total('due'))}${dailyTag(sh)}<em>${shelfBooks(sh.id).map(subjOf).join('、')}</em><em>已過關 ${total('done')} 關 · ${total('exp') + Engine.dailyExp(state, sh.id)} EXP</em></span></span></a>`;
    }).join('');
    app.innerHTML = `
      <section class="title-screen">
        <div class="logo">
          <span class="kicker">${ICON.crown} 溪口國小</span>
          <h1 class="logotype" data-text="溪口練功王國">溪口練功王國</h1>
          <p class="tagline">選你的教材，展開你的冒險</p>
          <button class="hero-chip" id="heroChip" type="button"><img src="${heroImg()}" alt=""><span><small>你的夥伴</small><b>${esc(heroName())}</b>${levelHTML(totalExp())}</span><em>${ICON.hero} 換角色</em></button>
          ${RPG ? RPG.homeHTML(state) : ''}
          ${Save.user ? '' : `<button class="login-chip" id="homeLogin" type="button">${G_ICON}<span><b>登入學校帳號</b><small>現在沒登入，進度只存在這台裝置</small></span></button>
          <button class="home-guest" id="homeGuest" type="button">${ICON.hero}<span>訪客（免帳號）直接玩</span></button>`}
        </div>
        <div>
          <div id="classSlot">${classCard()}</div>
          <div class="shelf">${shelves}</div>
          <p class="title-foot">題目為自編；部分題目改作自 JDPS-SS（陳煥文，CC BY-NC-SA 4.0） · ${Save.user ? `進度存在雲端（${esc(Save.user.name)}）` : '進度只存在這台裝置'}</p>
        </div>
        <button class="credits-chip" id="creditsBtn" type="button" aria-label="製作資訊">${ICON.star}<b>CREDITS</b></button>
      </section>`;
    $('#heroChip').onclick = () => openHeroPick();
    if (RPG) RPG.bindHome(app, renderHome);
    $('#creditsBtn').onclick = openCredits;
    // 沒登入的人：首頁就看得到登入的入口，不用去選單找
    if ($('#homeLogin')) $('#homeLogin').onclick = () => openLogin();
    // 訪客（免帳號）：記下選擇，叫學生直接點下面的教材
    if ($('#homeGuest')) $('#homeGuest').onclick = () => {
      Save.useGuest();
      toast(`${ICON.hero} 訪客模式：直接點下面的教材開始，進度只存在這台裝置`);
      $('.shelf').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    // 一進站先選角色（共用的 iPad：每次打開網站，下一位同學都可以重選），選好了再問要不要登入
    let asked = false;
    try { asked = sessionStorage.getItem('xk-hero-asked') === '1'; sessionStorage.setItem('xk-hero-asked', '1'); } catch { asked = true; }
    if (!asked) openHeroPick(true, () => { if (Save.user) showNotice(); else openLogin(true); });
    else showNotice();
    titleWorld((last ? shelfBooks(last.id)[0] : window.BOOKS[0]).id);
  }

  /* ---------- 冒險地圖 ---------- */
  function mapChrome(book, z) {
    const sh = shelfOf(book.id), due = Engine.reviewCount(state, book.id);
    return `<div class="mapbar"><a class="pill" href="#/${sh ? 's/' + sh.id : ''}">${ICON.back}<b>${sh ? esc(sh.title) : '首頁'}</b></a>
        <span class="pill"><b>${esc(book.subj + book.sem)}</b><small>${esc(book.pub)}版</small></span>
        <a class="pill redo${due ? ' on' : ''}" href="#/r/${book.id}" aria-label="錯題複習${due ? `，今天可以練 ${due} 題` : ''}">${ICON.redo}<b>錯題複習</b>${due ? `<em>${due}</em>` : ''}</a></div>
      ${world ? `<div class="maptools"><button class="round" id="ovBtn" type="button" aria-label="看整張地圖">${ICON.expand}<span>整張地圖</span></button>
        <button class="round" id="heroBtn" type="button" aria-label="找到小勇者">${ICON.hero}<span>小勇者在哪</span></button></div>` : ''}
      ${z === null && world ? '<p class="maptip">點一個地方，看看裡面的關卡</p>' : ''}`;
  }

  function questCard(book, level) {
    const no = book.levels.indexOf(level) + 1;
    const sum = Engine.levelSummary(state, book.id, level);
    // 精熟＝金獎盃；過關但還沒精熟＝提醒再練一次
    const cls = sum.star ? 'done' : sum.done ? 'going passed' : sum.okCount ? 'going' : 'todo';
    const st = sum.star ? `${ICON.trophy}<span>精熟</span><small>${sum.firstCount * Engine.EXP_PER_Q} EXP</small>`
      : sum.done ? `<span>已過關</span><small>再練拿精熟</small>`
      : sum.okCount ? `<span>進行中</span><small>${sum.okCount}／${sum.total} 題</small>` : `<span class="go">${ICON.go}</span>`;
    return `<li><a class="quest ${cls}" href="#/p/${book.id}/${encodeURIComponent(level.id)}">
      <span class="qno">${no}</span>
      <span class="qt"><b>${esc(level.name)}${level.draft ? ' <span class="tag draft">草稿・待抽驗</span>' : ''}</b><small>${esc(level.lesson)}</small>${gemsHTML(book, level)}</span>
      <span class="qst">${st}</span></a></li>`;
  }

  function soonCard(book, level) {
    const no = book.levels.indexOf(level) + 1;
    return `<li><div class="quest soon" aria-disabled="true">
      <span class="qno">${no}</span>
      <span class="qt"><b>${esc(level.name)}</b><small>${esc(level.lesson || '')}</small></span>
      <span class="qst">${ICON.lock}<span>尚未開放</span></span></div></li>`;
  }

  function medalHTML(book, zi, cls = '') {
    const t = terrainOf(zi), s = state.books[book.id], got = !!(s && s.badges[zi.index]);
    return `<div class="medal ${got ? '' : 'no'} ${cls}" style="${accVars(t.color)}"><span class="disc"><img src="${t.img}" alt=""></span>
      ${cls === 'mini' ? '' : `<b>${esc(zi.name)}</b><small>${got ? '已獲得' : '還沒拿到'}</small>`}</div>`;
  }

  function zonePanel(book, z) {
    const zi = Engine.zoneInfo(book, z), t = terrainOf(zi);
    const levels = Engine.islandLevels(book, z);
    const s = state.books[book.id], badge = !!(s && s.badges[z]);
    let body;
    if (zi.final && !finalOpen(book, zi)) {
      const { have, need } = badgeCount(book);
      body = `<div class="zlocked">
          <p class="banner">${ICON.lock}<span>${have >= need ? '八枚徽章都集滿了！王城還在建造中，下一輪開放。' : `集滿 ${need} 枚徽章，王城的大門就會打開。現在有 ${have} 枚。`}</span></p>
          <div class="row-medals">${Engine.regularZones(book).map((r) => medalHTML(book, r, 'mini')).join('')}</div>
          <p class="crane">工人正在搭鷹架、蓋城牆，每拿到一枚徽章，王城前的大道就會升起一面旗子。</p></div>`;
    } else if (!levels.length) {
      body = '<p class="banner">這一區的關卡還在準備中。</p>';
    } else {
      // 列出課名、還沒有題目的關：照順序排進清單，標「尚未開放」
      const all = book.levels.filter((l) => l.z === z);
      const soon = all.length - levels.length;
      body = `<div class="zbadge${badge ? ' got' : ''}"><span class="medal-mini">${ICON.shield}</span>
          <span>${badge ? `已經拿到「${esc(zi.name)}」的徽章！`
            : soon ? `這一區還有 ${soon} 關尚未開放。全部開放、每一關都精熟後，就能拿到「${esc(zi.name)}」的徽章。`
            : `把這一區的 ${levels.length} 關都練到精熟（第一次就答對 ${Engine.masterNeed(levels[0].q.length)} 題以上），就能拿到「${esc(zi.name)}」的徽章。`}</span></div>
        <ol class="quests">${all.map((l) => Engine.playable(l) ? questCard(book, l) : soonCard(book, l)).join('')}</ol>`;
    }
    return `<aside class="zpanel win" style="${accVars(t.color)}" aria-label="${esc(zi.name)}">
      <button class="round x" id="zClose" type="button" aria-label="關閉">${ICON.close}</button>
      <div class="zhead"><img class="zimg" src="${t.img}" alt="">
        <div class="zt"><small>${unitLabel(zi)}${zi.terrain ? " · " + esc(t.label) : ""}</small><h2>${esc(zi.name)}</h2>${zi.unit ? `<p>${esc(zi.unit)}</p>` : ''}</div></div>
      <div class="scroll">${body}</div></aside>`;
  }

  function flatMap(book) {
    const cards = book.zones.map((_, z) => {
      const zi = Engine.zoneInfo(book, z), t = terrainOf(zi);
      const s = state.books[book.id], badge = !!(s && s.badges[z]);
      const locked = (zi.final && !finalOpen(book, zi)) || !Engine.islandLevels(book, z).length;
      const tagName = enterable(book, z) ? 'a' : 'div';
      return `<${tagName} class="fzone${badge ? ' got' : ''}${locked ? ' locked' : ''}"${tagName === 'a' ? ` href="#/b/${book.id}/z/${z}"` : ''} style="${accVars(t.color)}">
        ${badge ? `<span class="gotb" title="已得徽章">${ICON.shield}</span>` : ''}<img src="${t.img}" alt=""><small>${unitLabel(zi)}${zi.terrain ? " · " + esc(t.label) : ""}</small><b>${esc(zi.name)}</b><span class="st">${esc(zoneStatus(book, zi))}</span></${tagName}>`;
    }).join('');
    return `<div class="flat">${mapChrome(book, null)}<div class="flat-zones">${cards}</div>
      <p class="note">${esc(book.note || '')}</p></div>`;
  }

  // 面板擋住的範圍（3D 鏡頭會把選到的地方放在面板以外的空白處中間）
  function topInset() {
    const bar = $('.mapbar'), hud = $('#hud');
    if (bar) return bar.getBoundingClientRect().bottom + 6;
    return hud ? hud.offsetHeight : 0;
  }
  function panelInsets() {
    const panel = $('.zpanel');
    const ins = { l: 0, r: 0, t: topInset(), b: 0 };
    if (panel) {
      if (matchMedia('(min-width: 860px), (orientation: landscape) and (min-width: 600px)').matches) ins.r = panel.offsetWidth + 16;
      else ins.b = panel.offsetHeight;
    }
    return ins;
  }

  function renderMap(book, z) {
    const fixed = Engine.syncDone(state, book);        // 每一題都答對、卻沒記成過關的關：補算
    if (fixed) { Save.save(state, { now: true }); shareNews(); }
    const late = Engine.syncBadges(state, book);       // 別台裝置的進度併進來後，整區都過了：補發徽章
    if (late.length) {
      Save.save(state, { now: true });
      toast(`${ICON.shield} 補發徽章：${late.map((i) => '「' + esc(zoneName(book, i)) + '」').join('')}`);
    }
    const zi = z === null ? null : Engine.zoneInfo(book, z);
    if (z !== null && (!zi || z < 0 || z >= book.zones.length || !enterable(book, z))) { location.hash = '#/b/' + book.id; return; }
    updateTop(book);
    if (!world) {
      setMode('flat');
      app.innerHTML = flatMap(book) + (z !== null ? zonePanel(book, z) : '');
    } else {
      setMode('map');
      app.innerHTML = mapChrome(book, z) + (z !== null ? zonePanel(book, z) : '');
      document.body.classList.toggle('has-panel', z !== null);
      world.setBook(worldVM(book));
      const first = !bookSeen[book.id];
      bookSeen[book.id] = true;
      world.map({ z, focus: z !== null ? 'zone' : first ? 'overview' : 'keep', insets: panelInsets() });
      $('#ovBtn').onclick = () => { if (z !== null) location.hash = '#/b/' + book.id; world.map({ z: null, focus: 'overview', insets: { l: 0, r: 0, t: topInset(), b: 0 } }); };
      $('#heroBtn').onclick = () => { location.hash = '#/b/' + book.id + '/z/' + currentZone(book); };
      if (celebrate && celebrate.book === book.id && z === celebrate.z) {
        const c = celebrate;
        celebrate = null;
        setTimeout(() => { world.celebrate(c.z); toast(`${ICON.shield} 「${zoneName(book, c.z)}」插上了徽章旗！`); }, 900);
      }
    }
    const close = $('#zClose');
    if (close) close.onclick = () => { location.hash = '#/b/' + book.id; };
  }

  function toast(html) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = html;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  /* ---------- 關卡說明 ---------- */
  function renderIntro(book, level) {
    updateTop(book);
    const zi = Engine.zoneInfo(book, level.z), t = terrainOf(zi);
    const sum = Engine.levelSummary(state, book.id, level);
    const resume = !sum.done && sum.okCount > 0;
    const no = book.levels.indexOf(level) + 1;
    const backTo = '#/b/' + book.id + '/z/' + level.z;
    setMode(world ? 'map' : 'flat');
    app.innerHTML = (world ? mapChrome(book, level.z) : '') + `
      <div class="modal"><section class="win brief" style="${accVars(t.color)}">
        <div class="ribbon">${ICON.sword} 第 ${no} 關</div>
        <div class="zline"><img src="${t.img}" alt="">${unitLabel(zi)} · ${esc(zi.name)}</div>
        <h2>${esc(level.name)}</h2>
        <p class="lesson">${esc(level.lesson)}</p>
        <p class="lead">${esc(level.intro)}</p>
        <ul class="rules">
          <li><span class="ico shield">${ICON.gem}</span>共 ${level.q.length} 題，${sum.done ? '再練一次時題目順序會打亂' : qTagRule(book, level)}。</li>
          <li><span class="ico gold">${ICON.jewel}</span>第一次作答就答對 +${Engine.EXP_PER_Q} EXP；答錯不扣分，等 ${Engine.LOCK_MS / 1000} 秒可以再選。</li>
          <li><span class="ico jade">${ICON.bulb}</span>每題有 3 段提示，看提示不扣 EXP。同一題錯兩次，要先看提示才能再選。</li>
          <li><span class="ico gold">${ICON.trophy}</span>第一次就答對 ${Engine.masterNeed(level.q.length)} 題以上就是「精熟」。這一區每一關都精熟，才拿得到徽章。</li>
        </ul>
        <div>${gemsHTML(book, level)}</div>${gemLegend}
        ${FILL && level.q.some((_, k) => FILL.of(level, k)) ? `<p class="banner">${ICON.bulb}<span>試玩版：有 ${level.q.filter((_, k) => FILL.of(level, k)).length} 題要自己算出答案、用數字鍵盤填進去。先準備好紙和筆！</span></p>` : ''}
        ${SHAPES && SHAPES.of(level) ? `<a class="btn gold big wide sh-enter" href="#/x/${book.id}/${level.id}">${ICON.star} 挑戰關：花窗工坊</a>` : ''}
        ${level.draft ? `<p class="banner draft">${ICON.book}<span>這一關是草稿，老師抽驗通過後才是正式版。題目有錯請告訴老師。</span></p>` : ''}
        ${sum.star ? `<p class="banner">${ICON.trophy}<span>你已經精熟這一關了，這次是複習，不會再加 EXP。</span></p>`
          : sum.done ? `<p class="banner">${ICON.trophy}<span>你已經過關，但還沒精熟。這次第一次就答對 ${Engine.masterNeed(level.q.length)} 題以上，就能拿到精熟（不會再加 EXP）。</span></p>` : ''}
        ${resume ? `<p class="banner">${ICON.go}<span>上次答對了 ${sum.okCount} 題，會從還沒答對的題目接著做。</span></p>` : ''}
        <div class="row"><a class="btn" href="${backTo}">${ICON.back} 回到${esc(zi.name)}</a>
          <button class="btn gold big" id="start" type="button">${ICON.sword} ${sum.done ? '再練一次' : resume ? '繼續闖關' : '開始闖關'}</button></div>
      </section></div>`;
    if (world) {
      world.setBook(worldVM(book));
      world.map({ z: level.z, focus: 'zone', insets: { l: 0, r: 0, t: topInset(), b: 0 } });
    }
    $('.modal').addEventListener('click', (e) => { if (e.target.classList.contains('modal')) location.hash = backTo; });
    $('#start').onclick = () => {
      run = Engine.startRun(state, book.id, level);
      Engine.enterQuestion(run);
      lastZone[book.id] = level.z;
      if (world) world.play(level.z);
      renderQuestion(book);
    };
    $('#start').focus({ preventScroll: true });
  }

  /* ---------- 答題 ---------- */
  function hintButton(shown, must) {
    const left = Engine.HINTS_PER_Q - shown;
    return `<button class="btn hintbtn${must ? ' must' : ''}" id="hint" type="button">${ICON.bulb} 看提示 ${shown + 1}／${Engine.HINTS_PER_Q}
      <span class="dots">${Array.from({ length: Engine.HINTS_PER_Q }, (_, k) => `<i class="${k < shown ? 'used' : ''}"></i>`).join('')}</span><span class="sr" hidden>還有 ${left} 段</span></button>`;
  }

  /* 答對後的回饋、新打開的提示在畫面下面看不到時，才往下捲一點，讓它的開頭露出來；
     而且不把題目的圖捲到上方列底下（以前用 scrollIntoView 會把詳解整段捲進來，圖的上半部跑出畫面，
     學生會以為圖壞了）。圖比畫面還高時就不捲，讓學生自己往下滑。
     keep＝答對後用：不只是圖，短文、表格、題目也都不捲出畫面；詳解因此還在畫面外時，下面出現「看詳解」按鈕。 */
  function showBelow(el, keep) {
    if (!el) return;
    const vh = window.innerHeight, r = el.getBoundingClientRect();
    const need = Math.min(r.bottom, r.top + 140) - (vh - 12);     // 露出回饋的開頭（約 140px）就好
    if (need <= 0) return;
    const fig = keep ? $('.qcard .attach, .qcard .listen') || $('.qcard .stem') : $('.qcard .attach.fig'), bar = $('.qbar');
    const room = fig ? fig.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8 : Infinity;
    const dy = Math.min(need, room);
    if (dy > 0) window.scrollBy({ top: dy, behavior: 'smooth' });
  }
  // 答對後詳解還在畫面外：下面浮出「看詳解」，按了才捲過去；看得到詳解就收起來
  function peekExplain() {
    const ex = $('.play .explain'), fb = $('.fb.ok');
    if (!ex || !('IntersectionObserver' in window)) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'peek'; b.className = 'btn gold peek'; b.hidden = true;
    b.innerHTML = `${ICON.check} 答對了！看詳解 <span aria-hidden="true">↓</span>`;
    $('.play').appendChild(b);
    const see = new IntersectionObserver((es) => {
      const e = es[es.length - 1];
      b.hidden = e.isIntersecting || e.boundingClientRect.top < 0;
    }, { rootMargin: '0px 0px -60px 0px' });
    see.observe(ex);
    b.onclick = () => {
      const bar = $('.qbar'), top = (fb || ex).getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 12;
      window.scrollBy({ top, behavior: 'smooth' });
      const nx = $('#next'); if (nx) nx.focus({ preventScroll: true });
    };
  }

  function renderQuestion(book, feedback, picked) {
    setMode('play');
    const q = run.current, i = run.index;
    const it = run.fix && run.fix[i];              // 錯題複習、每日修練場：這一題原本在哪一關、第幾題
    const level = it ? it.level : run.level, qi = it ? it.i : i;
    const bk = (it && it.book) || book;            // 每日修練場的題目來自好幾本書
    const zi = Engine.zoneInfo(bk, level.z), t = terrainOf(zi);
    const solved = run.ok[i];
    const wrong = run.wrongPicks[i];
    const shown = run.shown[i];
    const short = q.options.every((o) => plain(o).length <= 14);
    // 防亂點：答錯後先鎖 2 秒；同一題錯兩次以上，要先打開提示才能再選
    const mustHint = !solved && Engine.needHint(run);
    const wait = solved || mustHint ? 0 : Math.max(0, run.lockUntil - Date.now());
    const hold = mustHint || wait > 0;
    const fill = FILL && FILL.of(level, qi);      // 這一題要自己填答案（試玩版）
    const again = fill ? '填' : '選';
    const opts = fill ? '' : q.options.map((o, k) => {
      const isWrong = wrong.includes(o), isRight = solved && o === q.answer;
      const cls = (isRight ? 'right' : isWrong ? 'wrong' : hold ? 'hold' : '') + (o === picked ? ' just' : '');
      return `<button class="opt ${cls}" data-k="${k}" type="button" ${solved || isWrong || hold ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span class="t">${rich(o)}</span></button>`;
    }).join('');
    const hints = q.hints.slice(0, shown).map((h, k) => `<li><span class="hn">${k + 1}</span><b>提示 ${k + 1}</b>${rich(h)}</li>`).join('');
    let fb = '';
    if (feedback && feedback.ok) {
      fb = `<div class="fb ok"><b>答對了！</b>${feedback.gained ? `<span class="gain">${ICON.jewel} +${feedback.gained} EXP</span>`
        : it ? `<span class="sub">${fixNote(run, i)}</span>`
        : run.review ? '<span class="sub">複習模式不加 EXP</span>' : '<span class="sub">重試答對不加 EXP，但你學會了！</span>'}</div>`;
    } else if (mustHint) {
      fb = `<div class="fb no"><b>先看提示，再${again}一次。</b><span class="sub">這一題已經答錯 ${wrong.length} 次了。按下面的「看提示」，讀完再想想。</span></div>`;
    } else if (feedback) {
      fb = `<div class="fb no"><b>再想想看。</b><span class="sub">${wait ? `<span id="waitTxt">等 ${Engine.LOCK_MS / 1000} 秒才能再${again}。</span>` : ''}${shown < Engine.HINTS_PER_Q ? '卡住的話，可以打開提示。' : '把提示再讀一次，回頭看看題目的條件。'}</span>${wait ? `<span class="lockbar" aria-hidden="true"><i style="animation-duration:${wait}ms"></i></span>` : ''}</div>`;
    }
    const nextLeft = run.ok.filter((x) => !x).length;
    const no = bk.levels.indexOf(level) + 1;
    if (RPG) RPG.mark(run, state);
    const bookExp = run.daily ? Engine.totalExp(state) : state.books[book.id] ? state.books[book.id].exp : 0;
    const qkey = bk.id + '/' + level.id + '/' + qi;
    // 題目回報：看到詳解以後才有，只有登入學校帳號的人看得到
    const flag = Save.user ? `<button class="btn flag" id="flagBtn" type="button"${reported.has(qkey) ? ' disabled' : ''}>${reported.has(qkey) ? `${ICON.check} 已回報，謝謝你` : `${ICON.flag} 這題怪怪的`}</button>` : '';
    app.innerHTML = `
      <div class="play" style="${accVars(t.color)}">
        <div class="qbar">
          <button class="btn" id="quit" type="button">${ICON.back} 離開</button>
          <div class="qtitle"><img src="${t.img}" alt=""><span><small>${run.daily ? esc(bk.subj) + ' · ' : ''}${esc(zi.name)} · 第 ${no} 關${run.daily ? ' · 每日修練場' : it ? ' · 錯題複習' : run.review ? ' · 複習' : ''}</small><b>${esc(level.name)}</b></span></div>
          ${run.daily ? '' : it ? fixDots(i) : gemsHTML(book, level, i, run.order)}
          <span class="pill exp" id="qExpPill" title="${run.daily ? '全部的 EXP' : '這本書的 EXP'}"><i class="ico gold" aria-hidden="true">${ICON.jewel}</i><b id="qExp">${bookExp}</b><small>EXP</small></span>
          ${RPG ? RPG.battleHTML(run, state, feedback, mustHint, heroImg()) : ''}
        </div>
        <section class="win qcard">
          <div class="ribbon">第 ${Engine.position(run)} 題</div>
          <div class="qhd">${qTagOf(bk, level, qi) ? `<span class="tag lit">${esc(qTagOf(bk, level, qi))}</span>` : ''}${level.draft ? '<span class="tag draft">草稿・待抽驗</span>' : ''}<span class="qcount">${run.ok.filter(Boolean).length}／${run.ok.length} 題答對</span></div>
          ${isListen(q.attach) ? listenHTML(q.attach, q, solved, (run.plays || {})[i] || 0, !!(run.scriptShown || {})[i]) : attachHTML(q.attach)}
          <p class="stem">${rich(q.stem)}</p>
          ${fill ? FILL.html({ spec: fill, q, text: run.typed && run.typed.i === i ? run.typed.text : '', solved, tried: wrong, hold, must: mustHint, just: feedback ? (feedback.ok ? 'pulse' : 'shake') : '' }, esc) : `<div class="opts${short ? ' two' : ''}">${opts}</div>`}
          <div aria-live="polite">${fb}</div>
          ${solved ? `<div class="explain"><div class="attach-hd">${ICON.book} 詳解</div>${explainHTML(q.explain)}</div>` : ''}
          <div class="hints">
            ${hints ? `<ol>${hints}</ol>` : ''}
            ${!solved && shown < Engine.HINTS_PER_Q ? hintButton(shown, mustHint) : ''}
          </div>
          ${solved ? `<div class="nextrow">${flag}<button class="btn gold big" id="next" type="button">${nextLeft ? '下一題' : '看結算'} ${ICON.go}</button></div>` : ''}
        </section>
      </div>`;

    const pick = (text, rect) => {
      const res = Engine.answer(state, run, text);
      if (res.blocked) return;
      persist();
      if (res.ok && run.ok.every(Boolean)) settle(book);     // 最後一題答對就算過關，不必等按「看結算」
      renderQuestion(book, res, text);
      updateTop(run && run.daily ? null : book);
      if (res.gained) flyExp(rect, '+' + res.gained);
      if (res.ok) {
        const r = run;
        setTimeout(() => showBelow($('.explain') || $('.fb.ok'), true), 150);
        setTimeout(() => { if (run === r && r.index === i && !$('#peek')) peekExplain(); }, 700);     // 等上面的捲動停下來再看
      }
    };
    app.querySelectorAll('.opt').forEach((btn) => {
      btn.onclick = () => pick(q.options[+btn.dataset.k], btn.getBoundingClientRect());
    });
    if (fill && !solved && !mustHint) {
      const box = $('#fillBox'), tip = $('#fillTip');
      app.querySelectorAll('.padkey').forEach((b) => { b.onclick = () => {
        box.textContent = FILL.press(box.textContent, b.dataset.key);
        run.typed = { i, text: box.textContent };      // 打到一半去看提示，回來還在
      }; });
      $('#fillGo').onclick = () => {
        const typed = box.textContent, j = FILL.judge(q, typed, wrong);
        if (j.kind === 'ok' || j.kind === 'no') run.typed = null;
        if (j.kind === 'ok') pick(q.answer, box.getBoundingClientRect());
        else if (j.kind === 'no') pick(String(Number(typed)), box.getBoundingClientRect());
        else { tip.textContent = FILL.TIP[j.kind]; tip.classList.add('warn'); }     // 不算作答
      };
    }
    if (wait > 0) {
      // 時間到：把還能選的選項打開（題目沒換、也沒有再答錯才動）
      const r = run, until = run.lockUntil;
      setTimeout(() => {
        if (run !== r || r.lockUntil !== until || r.index !== i || r.ok[i]) return;
        app.querySelectorAll('.opt.hold, .fill .hold').forEach((b) => { b.disabled = false; b.classList.remove('hold'); });
        app.querySelectorAll('#waitTxt, .lockbar').forEach((el) => el.remove());
        if ($('#fillTip')) $('#fillTip').textContent = FILL.TIP.ask;
      }, wait + 30);
    }
    // 播放：按鈕顯示「播放中…」（css 的 .say.on）、記播放次數、4 秒都沒出聲就跳出「沒有聽到聲音嗎？」和「看文字」
    const r0 = run;
    app.querySelectorAll('[data-say]').forEach((b) => {
      b.onclick = () => {
        const main = b.dataset.say === 'main';
        Say.speak(main ? q.attach.listen : plain(q.options[+b.dataset.k]), +b.dataset.rate || q.attach.rate, b, {
          words: b.dataset.words === '1',
          onstate: (st) => {
            if (run !== r0 || r0.index !== i) return;
            const ac = app.querySelector('.listen-meta .accent'); if (ac) ac.textContent = Say.accent();
            if (st === 'start' && main) {
              r0.plays = r0.plays || {}; r0.plays[i] = (r0.plays[i] || 0) + 1;
              const n = app.querySelector('.play-n'); if (n) n.textContent = `已播放 ${r0.plays[i]} 次。`;
            }
            const f = app.querySelector('.listen-fail');
            if (f) f.hidden = st !== 'fail' && !Say.silent() && f.hidden;
          },
        });
      };
    });
    const ss = app.querySelector('.show-script');
    if (ss) ss.onclick = () => { run.scriptShown = run.scriptShown || {}; run.scriptShown[i] = true; renderQuestion(book, feedback && !feedback.ok ? feedback : null); };
    const hb = $('#hint');
    if (hb) hb.onclick = () => {
      Engine.revealHint(state, run);
      persist();
      renderQuestion(book, feedback && !feedback.ok ? feedback : null);
      const items = app.querySelectorAll('.hints li');
      if (items.length) showBelow(items[items.length - 1]);
    };
    const fl = $('#flagBtn');
    if (fl) fl.onclick = () => openReport({ book: bk, level, qi, q, key: qkey, mode: run.daily ? 'daily' : it ? 'fix' : run.review ? 'review' : 'play' });
    const nb = $('#next');
    if (nb) nb.onclick = () => {
      Say.stop();
      if (Engine.next(run)) { Engine.enterQuestion(run); renderQuestion(book); window.scrollTo(0, 0); }
      else finishRun(book);
    };
    $('#quit').onclick = () => {
      Say.stop();
      const back = run.daily ? '#/d/' + run.daily : run.fix && !run.practice ? '#/r/' + book.id : '#/b/' + book.id + '/z/' + level.z;
      run = null;
      if (location.hash === back) route(); else location.hash = back;
    };
  }

  /* ---------- 錯題複習 ---------- */
  // 答題畫面上方的進度點：亮＝一選就對、暗＝答錯過、空＝還沒做
  function fixDots(now) {
    return `<span class="gems" role="img" aria-label="錯題複習，第 ${now + 1} 題，共 ${run.ok.length} 題">${run.ok.map((ok, k) =>
      `<i class="${ok ? (run.tries[k] ? 'bright' : 'dim') : ''}${k === now ? ' now' : ''}"></i>`).join('')}</span>`;
  }
  // 複習時答對一題，告訴學生接下來什麼時候再練
  function fixNote(r, i) {
    if (r.daily) return r.tries[i] ? '一選就對！' : '重試答對，把詳解再讀一遍';
    if (r.practice) return '訂正完成，這一題之後會出現在錯題複習';
    if (!r.tries[i]) return '明天再練一次';
    if (r.fix[i].learnedNow) return '一選就對，這一題學會了！';
    const D = Engine.REVIEW_DAYS, n = r.fix[i].n + 1, left = D.length - n;   // n＝現在練對幾次、left＝還要練對幾次
    return `一選就對！${D[n]} 天後再練一次${left > 1 ? `，還要再對 ${left} 次才學會` : '就學會了'}`;
  }
  function startFix(book, items, practice) {
    run = Engine.startReview(book.id, items, practice);
    Engine.enterQuestion(run);
    if (world) world.play(run.level.z);
    renderQuestion(book);
    window.scrollTo(0, 0);
  }
  function renderReview(book) {
    updateTop(book);
    const { due, later, learned } = Engine.reviewList(state, book);
    const D = Engine.REVIEW_DAYS, n = Math.min(due.length, Engine.REVIEW_MAX);
    const byLevel = new Map();
    for (const x of due) byLevel.set(x.level, (byLevel.get(x.level) || 0) + 1);
    const byWait = new Map();
    for (const x of later) byWait.set(x.wait, (byWait.get(x.wait) || 0) + 1);
    setMode(world ? 'map' : 'flat');
    app.innerHTML = (world ? mapChrome(book, null) : '') + `
      <div class="modal"><section class="win brief fixbook">
        <div class="ribbon">${ICON.redo} 錯題複習</div>
        <h2>${esc(book.subj + book.sem)}</h2>
        <div class="stats three">
          <div class="hot"><small>今天可以練</small><b>${due.length}</b><span>題</span></div>
          <div><small>還沒到時間</small><b>${later.length}</b><span>題</span></div>
          <div><small>學會了</small><b>${learned.length}</b><span>題</span></div>
        </div>
        ${due.length ? `<ul class="fixlist">${[...byLevel].slice(0, 4).map(([l, k]) => `<li><span>第 ${book.levels.indexOf(l) + 1} 關　${esc(l.name)}</span><b>${k} 題</b></li>`).join('')}${byLevel.size > 4 ? `<li><span>還有其他 ${byLevel.size - 4} 關</span></li>` : ''}</ul>`
          : `<p class="banner">${ICON.check}<span>${later.length ? '今天的錯題都練完了！' : learned.length ? '目前沒有要複習的題目，都學會了！' : '目前沒有要複習的題目。闖關時答錯的題目，隔天會出現在這裡。'}</span></p>`}
        ${later.length ? `<p class="fixwait">${[...byWait].sort((a, b) => a[0] - b[0]).map(([w, k]) => `${w === 1 ? '明天' : w + ' 天後'}可以練 <b>${k}</b> 題`).join('、')}</p>` : ''}
        <ul class="rules">
          <li><span class="ico shield">${ICON.redo}</span>第一次答錯的題目，隔 ${D[0]} 天可以練；${D.length > 1 ? `一選就對，再過 ${D.slice(1).join('、')} 天練下一次。` : ''}</li>
          <li><span class="ico gold">${ICON.check}</span>${D.length > 1 ? `${D.length} 次都一選就對` : '一選就對'}就是學會了；答錯就從隔天重新開始。</li>
          <li><span class="ico jade">${ICON.bulb}</span>一樣有提示；不加 EXP，也不影響精熟和徽章。</li>
        </ul>
        <div class="row"><a class="btn" href="#/b/${book.id}">${ICON.back} 回到地圖</a>
          ${due.length ? `<button class="btn gold big" id="startFix" type="button">${ICON.sword} 開始複習 ${n} 題</button>` : ''}</div>
      </section></div>`;
    if (world) {
      world.setBook(worldVM(book));
      world.map({ z: null, focus: bookSeen[book.id] ? 'keep' : 'overview', insets: { l: 0, r: 0, t: topInset(), b: 0 } });
      bookSeen[book.id] = true;
    }
    $('.modal').addEventListener('click', (e) => { if (e.target.classList.contains('modal')) location.hash = '#/b/' + book.id; });
    const sb = $('#startFix');
    if (sb) { sb.onclick = () => startFix(book, due, false); sb.focus({ preventScroll: true }); }
  }
  function renderFixResult(book) {
    setMode('play');
    const r = run, right = r.tries.filter((x) => x === true).length, total = r.ok.length;
    const learned = r.fix.filter((x) => x.learnedNow).length, miss = Engine.missed(r), left = Engine.reviewCount(state, book.id);
    app.innerHTML = `
      <div class="play"><section class="win result">
        <div class="ribbon${miss.length ? '' : ' gold'}">${ICON.redo} ${r.practice ? '訂正完成！' : '複習完成！'}</div>
        <div class="hero-wrap">${miss.length ? '' : '<div class="rays" aria-hidden="true"></div>'}<img class="hero-img" src="${heroImg()}" alt=""></div>
        <h2>${r.practice ? '剛才答錯的題目' : '錯題複習'}</h2>
        <div class="stats ${r.practice ? 'two' : 'three'}">
          <div class="hot"><small>一選就對</small><b>${right}／${total}</b><span>題</span></div>
          ${r.practice ? '' : `<div><small>這次學會</small><b>${learned}</b><span>題</span></div>`}
          <div><small>提示使用</small><b>${r.hintsUsed}</b><span>次</span></div>
        </div>
        <p class="banner">${ICON.bulb}<span>${r.practice ? '這是馬上訂正，不算進複習次數。明天打開「錯題複習」，再練一次才記得牢。'
          : miss.length ? `答錯的 ${miss.length} 題，明天會再出現。` : '這次每一題都一選就對！'}</span></p>
        ${RPG ? RPG.resultHTML(r, state, book) : ''}
        <div class="row"><a class="btn${left && !r.practice ? '' : ' gold big'}" href="#/b/${book.id}">${ICON.back} 回到地圖</a>
          ${left && !r.practice ? `<button class="btn gold big" id="moreFix" type="button">${ICON.sword} 再練 ${Math.min(left, Engine.REVIEW_MAX)} 題</button>` : ''}</div>
      </section></div>`;
    run = null;
    window.scrollTo(0, 0);
    const mb = $('#moreFix');
    if (mb) mb.onclick = () => startFix(book, Engine.reviewList(state, book).due, false);
    if (!miss.length) confetti(60);
  }

  // 第一次就答對：+EXP 從按鈕飛到右上角
  function flyExp(fromRect, text) {
    const target = $('#qExpPill');
    if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = document.createElement('div');
    el.className = 'fly';
    el.innerHTML = `${ICON.jewel} ${text}`;
    fx.appendChild(el);
    const sx = fromRect.left + fromRect.width / 2 - 40, sy = fromRect.top + fromRect.height / 2 - 20;
    el.style.transform = `translate(${sx}px, ${sy}px) scale(1.2)`;
    const tr = target.getBoundingClientRect();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transform = `translate(${tr.left + tr.width / 2 - 40}px, ${tr.top}px) scale(.6)`;
      el.style.opacity = '0.2';
    }));
    setTimeout(() => { el.remove(); const p = $('#qExpPill'); if (p) { p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); } }, 820);
  }

  function confetti(n = 90) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#ffcb3d', '#5a75ff', '#ff5f6d', '#2fc48a', '#ffffff', '#b47cff'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--dx', (Math.random() - 0.5) * 200 + 'px');
      c.style.setProperty('--rot', (Math.random() * 900 - 450) + 'deg');
      c.style.animationDuration = 2.2 + Math.random() * 2 + 's';
      c.style.animationDelay = Math.random() * 0.6 + 's';
      fx.appendChild(c);
      setTimeout(() => c.remove(), 5200);
    }
  }

  /* 最後一題答對時就入帳（過關、精熟、徽章、修練場的 EXP），結果先記在 run.settled，按「看結算」再顯示。
     這樣答完就離開、或直接關掉網頁，也不會只有 EXP 沒有過關。 */
  function settle(book) {
    if (run.settled || (run.fix && !run.daily)) return;
    if (run.daily) return settleDaily();
    const energy = OurClass.mine(state);
    const before = totalExp() - (run.expGained || 0);   // EXP 是每答對一題就加，所以扣回這次拿的
    const res = Engine.finish(state, run, book);
    Save.save(state, { now: true }); updateTop(book);
    res.lvBefore = Engine.levelOf(before).lv;
    res.energy = OurClass.mine(state) - energy;
    shareNews();
    if (res.badge !== null) celebrate = { book: book.id, z: res.badge };
    run.settled = { res };
  }
  function finishRun(book) {
    if (run.fix && !run.daily) { Save.save(state, { now: true }); return renderFixResult(book); }
    settle(book);                     // 已經入帳就不會再算一次；接著上次全部答對的關時，在這裡補算
    if (run.daily) return renderDailyResult(run.settled.res, run.settled.lvBefore);
    lastResult = { run, res: run.settled.res };
    renderResult(book);
  }

  /* ---------- 過關結算 ---------- */
  function renderResult(book) {
    setMode('play');
    const { run: r, res } = lastResult;
    const sum = Engine.levelSummary(state, book.id, r.level);
    const bstate = state.books[book.id];
    const zi = Engine.zoneInfo(book, r.level.z), t = terrainOf(zi);
    const miss = Engine.missed(r);
    const again = r.review && res.star && !res.newlyStar;     // 複習已經精熟的關：這次的成績和以前的紀錄分開寫
    app.innerHTML = `
      <div class="play" style="${accVars(t.color)}">
        <section class="win result">
          ${again ? `<div class="ribbon">${ICON.redo} 複習完成！</div>` : res.star ? `<div class="ribbon gold">${ICON.trophy} 精熟過關！</div>` : '<div class="ribbon">過關了，還沒精熟</div>'}
          <div class="hero-wrap">${res.star ? '<div class="rays" aria-hidden="true"></div>' : ''}<img class="hero-img" src="${heroImg()}" alt=""></div>
          <h2>${esc(r.level.name)}</h2>
          ${r.review ? `<p class="gem-cap">第一次闖關的紀錄${res.star ? `<b>${ICON.trophy} 已精熟</b>` : ''}</p>` : ''}
          ${gemsHTML(book, r.level)}${gemLegend}
          ${r.review ? '<p class="gem-cap">這次複習的成績</p>' : ''}
          <div class="stats">
            <div class="hot"><small>這次獲得</small><b>+${r.expGained}</b><span>EXP</span></div>
            <div><small>${r.review ? '一選就對' : '第一次就答對'}</small><b>${res.firstNow}／${sum.total}</b><span>題</span></div>
            <div><small>提示使用</small><b>${r.hintsUsed}</b><span>次</span></div>
            <div><small>這本書累計</small><b>${bstate.exp}</b><span>EXP</span></div>
          </div>
          ${res.star ? (res.newlyStar ? `<p class="banner">${ICON.trophy}<span>第一次就答對 ${res.firstNow} 題，這一關精熟了！</span></p>` : '')
            : `<p class="banner">${ICON.bulb}<span>這次第一次就答對 ${res.firstNow} 題。再練一次，第一次就答對 <b>${res.need} 題以上</b>就是精熟；這一區每一關都精熟，才拿得到徽章。</span></p>`}
          <div class="lvrow">${levelHTML(totalExp(), 'big')}</div>
          ${RPG ? RPG.resultHTML(r, state, book) : ''}
          ${Engine.levelOf(totalExp()).lv > (res.lvBefore || 0) && res.lvBefore ? `<p class="banner lvup">${ICON.star}<span>升級了！${esc(heroName())}升到 <b>Lv.${Engine.levelOf(totalExp()).lv}</b>！</span></p>` : ''}
          ${energyLine(res.energy)}
          ${r.review ? `<p class="banner">${ICON.jewel}<span>複習模式：EXP 以第一次闖關為準${again ? '；這次答錯也不會取消精熟' : ''}。</span></p>` : ''}
          ${res.badge !== null ? `<div class="badge-get">${medalHTML(book, Engine.zoneInfo(book, res.badge), 'big')}
            <p>恭喜！你拿到了<b>「${esc(zoneName(book, res.badge))}」的徽章</b>回到地圖，看看旗子升起來！</p></div>` : ''}
          ${miss.length ? `<p class="banner redo">${ICON.redo}<span>這次答錯過 ${miss.length} 題。${r.review ? '' : '明天會出現在「錯題複習」。'}</span><button class="btn" id="redoNow" type="button">只練剛才錯的</button></p>` : ''}
          <div class="row">
            <a class="btn${res.star ? ' gold big' : ''}" href="#/b/${book.id}/z/${r.level.z}">${ICON.back} 回到${esc(zi.name)}</a>
            <a class="btn${res.star ? '' : ' gold big'}" id="again" href="#/p/${book.id}/${encodeURIComponent(r.level.id)}">${res.star ? '再練一次' : `${ICON.sword} 再練一次拿精熟`}</a>
          </div>
        </section>
      </div>`;
    $('#again').onclick = (e) => { e.preventDefault(); renderIntro(book, r.level); };
    if ($('#redoNow')) $('#redoNow').onclick = () => startFix(book, miss, true);
    run = null;
    window.scrollTo(0, 0);
    if (res.star) confetti(res.badge !== null ? 140 : 80);      // 彩帶留給精熟
  }

  /* ---------- 題目回報「這題怪怪的」（2026-12-11 做好，2026-12-12 打開給大家） ----------
     5 個原因按鈕，不能打字；送到雲端的 reports（Save.report），老師在 reports.html 看。不送學生的名字和帳號。 */
  const REASONS = [['answer', '答案好像不對'], ['two', '有兩個答案都對'], ['unclear', '題目看不懂'], ['display', '圖或字顯示不正常'], ['scope', '課本沒教過']];
  const reported = new Set();     // 這次打開網站後回報過的題目（同一題不重複送）
  function openReport(x) {
    document.querySelectorAll('body > .modal').forEach((m) => m.remove());
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win report" role="dialog" aria-label="回報這一題"><div class="ribbon">${ICON.flag} 這題怪怪的？</div>
      <p class="report-lead">哪裡怪怪的？選一個，老師會看到。</p>
      <div class="reasons">${REASONS.map(([k, t]) => `<button class="btn" type="button" data-r="${k}">${t}</button>`).join('')}</div>
      <button class="btn wide" type="button" id="rpClose">取消</button></section>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', async (e) => {
      if (e.target === modal || e.target.closest('#rpClose')) { modal.remove(); return; }
      const b = e.target.closest('[data-r]');
      if (!b || b.disabled) return;
      modal.querySelectorAll('button').forEach((k) => { k.disabled = true; });
      b.textContent = '送出中…';
      try {
        await Save.report({ book: x.book.id, title: String(x.book.subj + x.book.sem), level: x.level.id, q: x.qi,
          stem: plain(x.q.stem).slice(0, 300), answer: plain(x.q.answer).slice(0, 150), reason: b.dataset.r, mode: x.mode });
        reported.add(x.key);
        modal.remove();
        toast(`${ICON.check} 謝謝你！老師會看到這一題`);
        const f = $('#flagBtn');
        if (f) { f.disabled = true; f.innerHTML = `${ICON.check} 已回報，謝謝你`; }
      } catch (err) {
        console.warn('回報沒送出去', err);
        modal.remove();
        toast(`${ICON.close} 沒有送出去${err && err.code === 'no-user' ? '：要先登入學校帳號' : '，等一下再試一次'}`);
      }
    });
    $('[data-r]', modal).focus();
  }

  /* ---------- 每日修練場（2026-12-11 做好，2026-12-12 打開給大家；規則在 engine.js「每日修練場」） ---------- */
  let dailyNow = null;            // 修練場頁面排好的題目：按「開始」就用這一份，和畫面上寫的題數一樣
  async function renderDaily(shelf, seq) {
    const books = await Promise.all(shelfBooks(shelf.id).map((b) => Loader.loadBook(b.id)));
    if (seq !== undefined && seq !== routeSeq) return;
    setMode('title');
    updateTop(null);
    const plan = dailyNow = { shelf, books, ...Engine.dailyPlan(state, books) };
    const done = Engine.dailyDone(state, shelf.id), n = plan.items.length;
    const bySubj = new Map(plan.subjects.map((x) => [x.book.id, x]));
    const anyUpto = books.some((b) => Engine.dailyUpto(state, b.id));
    const rows = books.map((b) => {
      const x = bySubj.get(b.id), acc = Engine.accuracy(state, b.id), up = Engine.dailyUpto(state, b.id);
      return `<li><span class="dsub"><b>${esc(b.subj)}</b><small>${acc.n ? `第一次答對 ${Math.round(acc.ok / acc.n * 100)}%` : '還沒作答'}</small></span>
        <label class="dupto"><span>教到</span><select data-book="${esc(b.id)}" aria-label="${esc(b.subj)}：學校教到哪裡">
          <option value="0">全部單元</option>${Engine.regularZones(b).map((zi) => `<option value="${zi.no}"${up === zi.no ? ' selected' : ''}>${unitLabel(zi)}</option>`).join('')}</select></label>
        <b class="dn${x && x.n ? '' : ' none'}">${x && x.n ? x.n + ' 題' : x ? '0 題' : '還沒過關'}</b></li>`;
    }).join('');
    app.innerHTML = `
      <div class="modal"><section class="win brief fixbook daily">
        <div class="ribbon">${ICON.sword} 今日修練場</div>
        <h2>${esc(shelf.title)}</h2>
        <div class="stats three">
          <div class="hot"><small>今天的題目</small><b>${n}</b><span>題</span></div>
          <div><small>今天</small><b>${done ? ICON.check : '—'}</b><span>${done ? '做完了' : '還沒做'}</span></div>
          <div><small>修練場累計</small><b>${Engine.dailyExp(state, shelf.id)}</b><span>EXP</span></div>
        </div>
        <ul class="fixlist dlist">${rows}</ul>
        ${!n ? `<p class="banner">${ICON.lock}<span>還沒有過關的關${anyUpto ? '（或是「教到」選得太前面）' : ''}。先去闖關，過了關的題目才會出現在修練場。</span></p>`
          : done ? `<p class="banner">${ICON.check}<span>今天的修練做完了！再練一場題目會換，但不另外加 EXP。</span></p>`
          : !anyUpto ? `<p class="banner">${ICON.bulb}<span>還沒選「學校教到哪裡」，先從全部過關的關出題。可以在每一科右邊選。</span></p>` : ''}
        <ul class="rules">
          <li><span class="ico shield">${ICON.sword}</span>第一次答對比例比較低的科目，出比較多題（6、5、4、3、2 題）。</li>
          <li><span class="ico jade">${ICON.redo}</span>只出已經過關的題目，避開最近 ${Engine.DAILY_AVOID} 天練過的。</li>
          <li><span class="ico gold">${ICON.jewel}</span>一天做完第一場 +${Engine.DAILY_EXP} EXP；中途離開不算。不影響精熟、徽章和錯題複習。</li>
        </ul>
        <div class="row"><a class="btn" href="#/s/${shelf.id}">${ICON.back} 回到${esc(shelf.title)}</a>
          ${n ? `<button class="btn gold big" id="startDaily" type="button">${ICON.sword} ${done ? '再練一場' : '開始修練'} ${n} 題</button>` : ''}</div>
      </section></div>`;
    titleWorld(books[0].id);
    app.querySelectorAll('.dupto select').forEach((sel) => {
      sel.onchange = () => { Engine.setDailyUpto(state, sel.dataset.book, +sel.value); persist(); renderDaily(shelf); };
    });
    const sb = $('#startDaily');
    if (sb) sb.onclick = () => {
      run = Engine.startDaily(shelf.id, plan.items);
      Engine.enterQuestion(run);
      renderQuestion(plan.books[0]);
      window.scrollTo(0, 0);
    };
  }
  function settleDaily() {
    const lvBefore = Engine.levelOf(totalExp()).lv, energy = OurClass.mine(state);
    const res = Engine.finishDaily(state, run);
    res.energy = OurClass.mine(state) - energy;
    Save.save(state, { now: true });
    shareNews();
    updateTop(null);
    run.settled = { res, lvBefore };
  }
  function renderDailyResult(res, lvBefore) {
    setMode('play');
    const r = run, right = r.tries.filter((x) => x === true).length, total = r.ok.length;
    const shelf = window.SHELVES.find((x) => x.id === r.daily);
    const books = new Map(r.fix.map((it) => [it.book.id, it.book]));
    const lv = Engine.levelOf(totalExp()).lv;
    app.innerHTML = `
      <div class="play"><section class="win result">
        <div class="ribbon${res.first ? ' gold' : ''}">${ICON.sword} ${res.first ? '今日修練完成！' : '再練一場完成！'}</div>
        <div class="hero-wrap">${res.first ? '<div class="rays" aria-hidden="true"></div>' : ''}<img class="hero-img" src="${heroImg()}" alt=""></div>
        <h2><span class="nw">每日修練場</span> · <span class="nw">${esc(shelf ? shelf.title : '')}</span></h2>
        <div class="stats three">
          <div class="hot"><small>這次獲得</small><b>+${res.gained}</b><span>EXP</span></div>
          <div><small>一選就對</small><b>${right}／${total}</b><span>題</span></div>
          <div><small>提示使用</small><b>${r.hintsUsed}</b><span>次</span></div>
        </div>
        <ul class="fixlist">${Object.entries(res.bySubject).map(([id, [n, ok]]) => `<li><span>${esc(books.get(id).subj)}</span><b>一選就對 ${ok}／${n} 題</b></li>`).join('')}</ul>
        <p class="banner">${ICON.bulb}<span>${res.first ? `今天的修練完成了！明天再來，題目會換，比較弱的科目會多練一點。` : '今天已經做過了，這一場不另外加 EXP。'}</span></p>
        <div class="lvrow">${levelHTML(totalExp(), 'big')}</div>
        ${energyLine(res.energy)}
        ${lv > lvBefore ? `<p class="banner lvup">${ICON.star}<span>升級了！${esc(heroName())}升到 <b>Lv.${lv}</b>！</span></p>` : ''}
        <div class="row"><a class="btn${res.first ? ' gold big' : ''}" href="#/s/${r.daily}">${ICON.back} 回到${esc(shelf ? shelf.title : '教材')}</a>
          ${shelf ? `<button class="btn${res.first ? '' : ' gold big'}" id="againDaily" type="button">${ICON.sword} 再練一場</button>` : ''}</div>
      </section></div>`;
    run = null;
    const ag = $('#againDaily');
    if (ag) ag.onclick = () => renderDaily(shelf);     // 網址還是 #/d/…，用連結的話不會換頁
    window.scrollTo(0, 0);
    if (res.first) confetti(80);
  }

  /* ---------- 我們班（2026-12-19；怎麼算見 js/our-class.js） ----------
     老師在老師頁打開「我們班」，名單裡的學生登入後首頁才有入口。讀不到（沒網路、老師關掉了）就當作沒有，不影響練習。
     網址加 ?demo=class：用假資料看樣子（js/class-demo.js），不連雲端。 */
  const CLASS_DEMO = /[?&]demo=class(&|$)/.test(location.search);
  let classes = [], classesP = null;       // 我在的班級；classesP＝正在讀
  const sent = {}, newsCache = {};         // 每個班上次存的好消息、讀到的好消息（3 分鐘內不重讀，省讀取次數）
  const classApi = () => (CLASS_DEMO ? window.ClassDemo : Save);
  const bookTitle = (id) => (window.BOOKS.find((b) => b.id === id) || { title: '' }).title;

  function loadClasses() {
    classesP = (async () => {
      try {
        if (CLASS_DEMO && !window.ClassDemo) {
          await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/class-demo.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
        }
        classes = await classApi().myClasses();
      } catch (e) { console.warn('讀不到班級', e); classes = []; }
      const slot = $('#classSlot');
      if (slot) slot.innerHTML = classCard();
      shareNews();
    })();
    return classesP;
  }
  // 把自己的好消息存給同班同學看：內容有變才存；失敗了下次過關或下次開站再存
  async function shareNews() {
    const news = OurClass.pack(state), text = JSON.stringify(news);
    await Promise.all(classes.map(async (c) => {
      if (sent[c.id] === text || (!sent[c.id] && !Object.keys(news.days).length && !news.w)) return;
      const old = sent[c.id];
      sent[c.id] = text;
      try { await classApi().saveNews(c.id, text); delete newsCache[c.id]; } catch (e) { console.warn('好消息沒存上', e); if (sent[c.id] === text) sent[c.id] = old; }
    }));
  }
  function classCard() {
    if (!classes.length) return '';
    return `<a class="daily-card class-card" href="#/c"><span class="ico jade">${ICON.flag}</span>
      <span><b>我們班</b><small>${esc(classes.map((c) => c.name).join('、'))} · 看全班一起累積的能量</small></span>${ICON.go}</a>`;
  }
  const energyLine = (n) => (n > 0 && classes.length ? `<p class="banner energy">${ICON.flag}<span>你幫全班加了 <b>${n} 點班級能量</b>！</span><a class="btn" href="#/c">看我們班</a></p>` : '');

  const WEEKDAY = '日一二三四五六';
  function dayLabel(x) {
    const d = new Date(x.day * 86400000);     // 台灣時間的那一天，用 UTC 讀出來才不會差一天
    return x.ago === 0 ? '今天' : x.ago === 1 ? '昨天' : `${d.getUTCMonth() + 1}/${d.getUTCDate()}（${WEEKDAY[d.getUTCDay()]}）`;
  }
  function newsText(x) {
    const a = x.b.map(([id, done, star, badge]) => `${esc(bookTitle(id))}${[done && `過了 ${done} 關`, star && `精熟 ${star} 關`, badge && `拿到 ${badge} 枚徽章`].filter(Boolean).join('、')}`);
    if (x.d) a.push('做完每日修練場');
    return a.join('；');
  }
  // 這週的佈景：第 1 面旗子揭開神祕地點、第 2 面放煙火、第 3 面全班拿到紀念徽章
  const SPARKS = [[104, 54, 34, '#ffcb3d'], [298, 48, 36, '#ff8a94'], [92, 122, 22, '#7fe3b8'], [306, 120, 22, '#a9b8ff'], [160, 28, 20, '#ffffff']];
  function classScene(v) {
    const t = Terrain.get(v.place), name = v.got ? `這週的地點：${t.label}` : '這週的神祕地點還沒揭曉';
    const fire = v.got > 1 ? `<svg class="sparks" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SPARKS.map(([x, y, r, c], k) =>
      `<g style="--d:${k * 0.45}s" stroke="${c}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5, p = (n) => `${(x + Math.cos(a) * r * n).toFixed(1)}" y="${(y + Math.sin(a) * r * n).toFixed(1)}`;
        return `<line x1="${p(0.4).replace('y=', 'y1=')}" x2="${p(1).replace('y=', 'y2=')}"/>`;
      }).join('')}</g>`).join('')}</svg>` : '';
    return `<div class="scene got${v.got}">${fire}<img src="${t.img}" alt="">${v.got ? '' : '<span class="q" aria-hidden="true">?</span>'}<p>${name}</p></div>`;
  }
  const weekLabel = (mon) => { const d = new Date(mon * 86400000); return `${d.getUTCMonth() + 1}/${d.getUTCDate()} 那週`; };
  const flagRow = (n) => `<span class="flag3" role="img" aria-label="${n} 面旗子">${[1, 2, 3].map((i) => `<i${i <= n ? ' class="on"' : ''}>${ICON.flag}</i>`).join('')}</span>`;
  function weekMedal(x, cls = '') {
    const t = Terrain.get(x.place);
    return `<div class="medal ${x.got > 2 ? '' : 'part'} ${cls}" style="${accVars(t.color)}"><span class="disc"><img src="${t.img}" alt=""></span><b>${t.label}</b>${flagRow(x.got)}<small>${weekLabel(x.mon)}</small></div>`;
  }
  function classGifts(v) {
    const place = Terrain.get(v.place).label;
    const list = [['揭開這週的神祕地點', `揭開了：${place}`], ['夜空放煙火', '煙火放起來了'], ['全班拿到這週的紀念徽章', '全班拿到紀念徽章']];
    return `<ol class="gifts">${list.map(([no, yes], i) => `<li class="${i < v.got ? 'got' : ''}"><span class="ico">${i < v.got ? ICON.check : ICON.lock}</span>
      <b>${v.goals[i]} 點</b><span>${i < v.got ? yes : no}</span></li>`).join('')}</ol>`;
  }
  async function renderClass(id, seq) {
    setMode('title');
    updateTop(null);
    const back = `<a class="btn" href="#/">${ICON.back} 回到首頁</a>`;
    const frame = (inner) => { app.innerHTML = `<div class="modal"><section class="win brief classbook"><div class="ribbon">${ICON.flag} 我們班</div>${inner}</section></div>`; };
    const last = lastShelf();
    titleWorld((last ? shelfBooks(last.id)[0] : window.BOOKS[0]).id);
    frame('<p class="login-tip" role="status">讀取中…</p>');
    await (classesP || loadClasses());
    if (seq !== routeSeq) return;
    const c = classes.find((x) => x.id === id) || classes[0];
    if (!c) {
      frame(`<p class="login-tip">${Save.user ? '這裡還沒有你的班級。老師打開「我們班」以後，重新整理就看得到。' : '登入學校帳號，才看得到自己的班級。'}</p>
        <div class="row">${back}${Save.user ? '' : `<button class="btn gold big" id="classLogin" type="button">登入學校帳號</button>`}</div>`);
      if ($('#classLogin')) $('#classLogin').onclick = () => openLogin();
      return;
    }
    let docs;
    try {
      const old = newsCache[c.id];
      if (!old || Date.now() - old.at > 180000) newsCache[c.id] = { at: Date.now(), docs: await classApi().newsOf(c.id) };
      docs = newsCache[c.id].docs;
    } catch (e) {
      console.warn(e);
      delete newsCache[c.id];
      if (seq !== routeSeq) return;
      frame(`<p class="login-tip">${e && e.code === 'permission-denied' ? '老師把「我們班」關掉了。' : '現在讀不到班上的消息，等一下再試一次。'}</p><div class="row">${back}</div>`);
      return;
    }
    if (seq !== routeSeq) return;
    const me = CLASS_DEMO ? window.ClassDemo.me : Save.user.email;
    const shown = window.recordShelves().map((s) => s.id);     // 還沒開放的教材不出現在好消息裡；換掉的舊書照算，旗子才不會掉下來
    const v = OurClass.board(c.members, docs, me, window.BOOKS.filter((b) => shown.includes(b.shelf)).map((b) => b.id));
    const top = v.goals[2], pct = (n) => Math.min(100, (n / top) * 100);
    const name = (x) => (x.me ? `<b class="me">${esc(x.name)}（你）</b>` : `<b>${esc(x.name)}</b>`);
    frame(`
      ${CLASS_DEMO ? `<p class="class-demo">示範畫面：班級和同學都是假的<span>看升起 ${[0, 1, 2, 3].map((n) => `<a href="?demo=class&flags=${n}#/c"${n === v.got ? ' aria-current="true"' : ''}>${n}</a>`).join('')} 面旗子</span></p>` : ''}
      <h2>${esc(c.name)}</h2>
      ${classes.length > 1 ? `<div class="row class-tabs">${classes.map((x) => `<a class="btn${x === c ? ' gold' : ''}" href="#/c/${encodeURIComponent(x.id)}"${x === c ? ' aria-current="page"' : ''}>${esc(x.name)}</a>`).join('')}</div>` : ''}
      <div class="energy-box">
        ${classScene(v)}
        <p class="energy-num"><span>這週的班級能量</span><b>${v.week}</b></p>
        <div class="energy-bar" role="img" aria-label="這週 ${v.week} 點，三面旗子在 ${v.goals.join('、')} 點，升起 ${v.got} 面">
          <div class="track"><i style="width:${pct(v.week)}%"></i></div>
          ${v.goals.map((g, i) => `<span class="goal${i < v.got ? ' got' : ''}" style="left:${pct(g)}%">${ICON.flag}<small>${g}</small></span>`).join('')}
        </div>
        <p class="energy-next">${v.next ? `再 <b>${v.next - v.week}</b> 點，升起第 ${v.got + 1} 面旗子` : '三面旗子都升起來了，全班好厲害！'}${v.last ? `<small>上週全班 ${v.last} 點</small>` : ''}</p>
        ${classGifts(v)}
        <p class="energy-mine">${v.mine ? `你這週加了 <b>${v.mine}</b> 點` : '你這週還沒加到能量，過一關就有！'}</p>
      </div>
      <ul class="rules class-rule">
        <li><span class="ico jade">${ICON.flag}</span>過一關 +1、精熟一關 +1、做完一天的每日修練場 +1。星期一重新開始。</li>
      </ul>
      <h3>旗子牆</h3>
      <p class="wall-sum">${v.flags ? `這學期全班一共升起 <b>${v.flags}</b> 面旗子` : '升起第一面旗子，這週的地點就會留在這裡'}</p>
      ${v.got || v.wall.length ? `<div class="medals wall">${v.got ? weekMedal({ mon: OurClass.monday(OurClass.dayOf(Date.now())), got: v.got, place: v.place }, 'now') : ''}${v.wall.map((x) => weekMedal(x)).join('')}</div>` : ''}
      ${v.helpers.length ? `<h3>這週一起出力的同學（${v.helpers.length} 位）</h3><p class="class-people">${v.helpers.map(name).join('')}</p>` : ''}
      <h3>班上的好消息</h3>
      ${v.news.length ? [...new Set(v.news.map((x) => x.day))].map((day) => {
        const list = v.news.filter((x) => x.day === day);
        return `<h4>${dayLabel(list[0])}</h4><ul class="class-news">${list.map((x) => `<li>${name(x)} ${newsText(x)}</li>`).join('')}</ul>`;
      }).join('') : '<p class="login-tip">還沒有好消息，去過一關，當第一個！</p>'}
      <p class="guest-note">同學只看得到過關的好消息，看不到誰答錯了什麼。</p>
      <div class="row">${back}</div>`);
  }

  /* ---------- 徽章冊 ---------- */
  async function openBadges() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    const parts = [];
    const open = window.openShelves().map((s) => s.id);
    for (const entry of window.BOOKS.filter((b) => open.includes(b.shelf) || state.books[b.id])) {     // 還藏著的教材：玩過的人才看得到
      try {
        const book = await Loader.loadBook(entry.id);
        const { have, need } = badgeCount(book);
        parts.push(`<h3>${esc(book.subj + book.sem)}（${esc(book.pub)}版）</h3><p class="sum">已經拿到 ${have}／${need} 枚</p>
          <div class="medals">${Engine.regularZones(book).map((zi) => medalHTML(book, zi)).join('')}</div>`);
      } catch (e) { parts.push(`<p class="note">${esc(entry.title)} 讀不到</p>`); }
    }
    modal.innerHTML = `<section class="win badgebook"><div class="ribbon">${ICON.shield} 徽章冊</div>${parts.join('')}
      <button class="btn gold wide" type="button" id="bbClose">關閉</button></section>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('#bbClose')) close(); });
    $('#bbClose', modal).focus();
  }

  /* ---------- 製作資訊（首頁右下角、選單） ---------- */
  const CREDITS = [
    ['設計者', 'Upsky（阿喵老師）'],
    ['發想來源', 'JDPS-SS（陳煥文）'],
    ['設計工具', 'Claude Code、Codex'],
    ['校對工具', 'Muse、Hark Pro、Antigravity'],
    ['聯絡資訊', '<a href="mailto:upsky@skps.tp.edu.tw">upsky@skps.tp.edu.tw</a>'],
  ];
  function openCredits() {
    document.querySelectorAll('body > .modal').forEach((m) => m.remove());
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win credits" role="dialog" aria-label="製作資訊"><div class="ribbon gold">${ICON.star} CREDITS</div>
      <p class="credits-title">溪口練功王國<small>製作資訊</small></p>
      <dl>${CREDITS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <button class="btn gold wide" type="button" id="crClose">關閉</button></section>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('#crClose')) modal.remove(); });
    $('#crClose', modal).focus();
  }

  /* ---------- 公告版（2026-12-25）：每次登入後跳出來，已經登入的人是打開網站時跳出來 ----------
     內容寫在 js/notices.js。勾「看過了」，這個帳號在這台裝置就不再跳，等有新的公告再出現。
     選單的「公告」隨時看得到，過期的也在裡面。 */
  const NOTICE_KEY = 'xk-notice-';     // xk-notice-{uid} → 看過的公告 id
  let noticeDue = false;               // 這次登入的公告還沒看：別的視窗開著，或畫面重畫把它關掉了，就等下次回首頁再出現
  const notices = () => { const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); return (window.NOTICES || []).filter((n) => n.date <= today).map((n) => ({ ...n, on: !n.until || n.until >= today })); };
  const noticeSeen = () => { try { return JSON.parse(localStorage.getItem(NOTICE_KEY + Save.user.uid)) || []; } catch { return []; } };
  function showNotice() {
    if (!noticeDue || !Save.user || run || document.querySelector('.modal')) return;
    const list = notices().filter((n) => n.on), seen = noticeSeen();
    if (list.some((n) => !seen.includes(n.id))) openNotice(list, true);
    else noticeDue = false;
  }
  function openNotice(list, auto) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win notice" role="dialog" aria-label="公告"><div class="ribbon gold">${ICON.bell} 公告</div>
      ${list.map((n) => `<article><h3>${esc(n.title)}</h3><time datetime="${esc(n.date)}">${n.date.split('-').map(Number).slice(1).join(' 月 ')} 日</time>${n.text.map((t) => `<p>${esc(t)}</p>`).join('')}</article>`).join('') || '<p class="login-tip">現在沒有公告。</p>'}
      ${auto ? '<label class="notice-seen"><input type="checkbox" id="ntSeen">看過了，有新的公告再出現</label>' : ''}
      <button class="btn gold wide" type="button" id="ntClose" data-esc>${auto ? '知道了' : '關閉'}</button></section>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target !== modal && !e.target.closest('#ntClose')) return;
      if (auto) {
        noticeDue = false;
        if ($('#ntSeen', modal).checked) { try { localStorage.setItem(NOTICE_KEY + Save.user.uid, JSON.stringify(list.map((n) => n.id))); } catch { /* 私密模式：下次再跳一次 */ } }
      }
      modal.remove();
    });
    $('#ntClose', modal).focus();
  }

  /* ---------- 路由 ---------- */
  async function route() {
    const seq = ++routeSeq;
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    document.querySelectorAll('body > .modal').forEach((m) => m.remove());
    $('#menu').hidden = true;
    try {
      if (!parts.length) return renderHome();
      if (parts[0] === 's') {
        const sh = window.SHELVES.find((x) => x.id === parts[1]);
        if (sh) return renderShelf(sh);
      }
      if (parts[0] === 'd' && parts[1]) {
        const sh = window.SHELVES.find((x) => x.id === parts[1]);
        if (sh) return renderDaily(sh, seq);
      }
      if (parts[0] === 'c') return await renderClass(parts[1], seq);
      if (parts[0] === 'r' && parts[1]) {
        const book = await Loader.loadBook(parts[1]);
        if (seq !== routeSeq) return;
        return renderReview(book);
      }
      if (parts[0] === 'b' && parts[1]) {
        const book = await Loader.loadBook(parts[1]);
        if (seq !== routeSeq) return;
        return renderMap(book, parts[2] === 'z' && parts[3] !== undefined ? +parts[3] : null);
      }
      if (parts[0] === 'p' && parts[1] && parts[2]) {
        const book = await Loader.loadBook(parts[1]);
        if (seq !== routeSeq) return;
        const level = book.levels.find((l) => l.id === parts[2]);
        if (!level || !Engine.playable(level)) { location.hash = '#/b/' + book.id; return; }
        return renderIntro(book, level);
      }
      if (parts[0] === 'x' && parts[1] && parts[2]) {
        const book = await Loader.loadBook(parts[1]);
        if (seq !== routeSeq) return;
        const level = book.levels.find((l) => l.id === parts[2]);
        if (!level || !SHAPES || !SHAPES.of(level)) { location.hash = '#/b/' + book.id; return; }
        updateTop(book);
        setMode('play');
        if (world) { world.setBook(worldVM(book)); world.play(level.z); }
        return SHAPES.open(app, { esc, rich, ICON, confetti, back: '#/p/' + book.id + '/' + level.id });
      }
      location.hash = '#/';
    } catch (err) {
      console.error(err);
      showError(err);
    }
  }

  /* ---------- 選角色：貓劍士或兔探險家（記在這台裝置上；3D 地圖、結算畫面都用它） ---------- */
  const HERO_KEY = 'xk-hero';
  const HEROES = [
    { id: 'cat', name: '貓劍士', desc: '灰白虎斑貓，圍藍領巾、背小木劍' },
    { id: 'rabbit', name: '兔探險家', desc: '米白兔子，圍橘圍巾、背綠背包' },
  ];
  function heroId() { try { return localStorage.getItem(HERO_KEY) === 'rabbit' ? 'rabbit' : 'cat'; } catch { return 'cat'; } }
  const heroImg = () => `img/hero-${heroId()}.webp`;
  const heroName = () => HEROES.find((h) => h.id === heroId()).name;
  /* after：視窗關掉（選好角色、按「先用…」或點旁邊）之後要做的事 */
  function openHeroPick(welcome, after) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    const now = heroId();
    modal.innerHTML = `<section class="win heropick"><div class="ribbon">${ICON.hero} 選角色</div>
      <p class="sum">${welcome ? '歡迎！先' : ''}選一位夥伴陪你闖關<small>選好的角色只記在這台裝置上</small></p>
      <div class="heroes">${HEROES.map((h) => `<button class="hcard${h.id === now ? ' on' : ''}" type="button" data-hero="${h.id}" aria-pressed="${h.id === now}">
        <img src="img/hero-${h.id}.webp" alt=""><b>${esc(h.name)}</b><small>${esc(h.desc)}</small>${h.id === now ? `<span class="now">${ICON.check} 目前</span>` : ''}</button>`).join('')}</div>
      <button class="btn wide" type="button" id="hpClose" data-esc>${welcome ? '先用' + esc(heroName()) : '關閉'}</button></section>`;
    document.body.appendChild(modal);
    const close = () => { modal.remove(); if (after) after(); };
    modal.addEventListener('click', (e) => {
      const c = e.target.closest('[data-hero]');
      if (c) {
        try { localStorage.setItem(HERO_KEY, c.dataset.hero); } catch { /* 私密模式：這次有效就好 */ }
        if (world && world.setHero) world.setHero(c.dataset.hero);
        document.querySelectorAll('.hero-img, #heroChip img').forEach((img) => { img.src = heroImg(); });
        const chipName = $('#heroChip b');
        if (chipName) chipName.textContent = heroName();
        close();
        return;
      }
      if (e.target === modal || e.target.closest('#hpClose')) close();
    });
    $('.hcard.on', modal).focus();
  }

  /* ---------- 選單 ---------- */
  const THREE_OFF = 'xk-3d-off';
  function threeOff() { try { return localStorage.getItem(THREE_OFF) === '1'; } catch { return false; } }
  function setupMenu() {
    const menu = $('#menu'), btn = $('#menuBtn');
    btn.innerHTML = ICON.menu;
    const open = (v) => { menu.hidden = !v; btn.setAttribute('aria-expanded', String(v)); };
    btn.onclick = (e) => { e.stopPropagation(); open(menu.hidden); };
    document.addEventListener('click', (e) => { if (!e.target.closest('.menu-wrap')) open(false); });
    setupAcct();
    const hp = $('#heroPickBtn');
    hp.innerHTML = `${ICON.hero} 換角色（貓劍士／兔探險家）`;
    hp.onclick = () => { open(false); openHeroPick(); };
    const nb = $('#noticeBtn');
    nb.innerHTML = `${ICON.bell} 公告`;
    nb.onclick = () => { open(false); openNotice(notices()); };
    const cb = $('#creditsMenuBtn');
    cb.innerHTML = `${ICON.star} 製作資訊（CREDITS）`;
    cb.onclick = () => { open(false); openCredits(); };
    const tb = $('#threeBtn');
    tb.innerHTML = `${ICON.gem} 3D 地圖：${threeOff() ? '關（點一下打開）' : '開（點一下改成平面，比較省電）'}`;
    tb.onclick = () => {
      try { if (threeOff()) localStorage.removeItem(THREE_OFF); else localStorage.setItem(THREE_OFF, '1'); localStorage.removeItem('xk-3d-quality'); } catch { /* 略過 */ }
      location.reload();
    };
    $('#clearBtn').onclick = async () => {
      open(false);
      if (!confirm(Save.user
        ? `要清除 ${Save.user.email} 的所有闖關進度嗎？\n雲端和其他裝置上的也會一起清掉，EXP 和徽章都會歸零，不能復原。`
        : '要清除這台裝置上的所有闖關進度嗎？EXP 和徽章都會歸零，不能復原。')) return;
      await Save.clear();
      state = await Save.load();
      run = null;
      Object.keys(lastZone).forEach((k) => delete lastZone[k]);
      bookSeen = {};
      location.hash = '#/';
      route();
    };
    $('#badgeBtn').innerHTML = `<i class="ico shield" aria-hidden="true">${ICON.shield}</i><b id="badgeNum">0</b><small>徽章</small>`;
    $('#badgeBtn').onclick = openBadges;
    $('.pill.exp .ico').innerHTML = ICON.jewel;
  }

  // 鍵盤：A～D 或 1～4 選答案、H 看提示、Enter 下一題、Esc 關面板
  function setupKeys() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'checkbox')) return;
      const k = e.key.toLowerCase();
      if (document.body.classList.contains('mode-play')) {
        const go = $('#fillGo');       // 自己填答案的題目：數字鍵、小數點、Backspace、Enter
        if (go) {
          const key = /^[\d.]$/.test(k) ? k : k === 'backspace' ? 'back' : '';
          const b = key ? app.querySelector(`.padkey[data-key="${key}"]`) : k === 'enter' && (document.activeElement === document.body || document.activeElement.closest('.pad')) ? go : null;
          if (b) { e.preventDefault(); if (!b.disabled && !(b === go && e.repeat)) b.click(); return; }
        }
        const idx = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : '1234'.indexOf(k);
        if (idx >= 0) { const b = app.querySelectorAll('.opt')[idx]; if (b && !b.disabled) { b.click(); e.preventDefault(); } }
        else if (k === 'h') { const b = $('#hint'); if (b) b.click(); }
        else if (k === 'enter' && !e.repeat && document.activeElement === document.body) { const b = $('#next'); if (b) b.click(); }
      } else if (k === 'escape') {
        const m = document.querySelector('body > .modal');
        if (m) { const b = m.querySelector('[data-esc]'); if (b) b.click(); else m.remove(); }     // data-esc：關掉以後還有下一步的視窗，按 Esc 等於按那個按鈕
        else { const c = $('#zClose'); if (c) c.click(); }
      }
    });
  }

  // 3D 地圖準備好了沒（最多等 9 秒；不能用就是 null）
  function waitWorld() {
    return new Promise((resolve) => {
      if (window.__noModule) return resolve(null);
      if (window.World !== undefined) return resolve(window.World);
      addEventListener('world-ready', () => resolve(window.World), { once: true });
      addEventListener('world-fail', () => resolve(null), { once: true });
      setTimeout(() => resolve(window.World || null), 9000);
    });
  }

  /* ---------- 登入：學校 Google 帳號（進度存雲端）或先不登入（只存這台裝置） ---------- */
  const G_ICON = '<svg class="i g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.4 5.7c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
  const LOGIN_ERR = {
    domain: '這不是學校帳號。學生請用 <b>@st.skps.tp.edu.tw</b> 的帳號登入。',
    'auth/unauthorized-domain': '這個網址還沒加進 Firebase 的「授權網域」，請告訴老師。',
    'auth/network-request-failed': '網路不通，請確認連上網路再試一次。',
    'auth/too-many-requests': '試太多次了，請等一下再試。',
    'auth/popup-closed-by-user': '登入的分頁關掉了，還沒有登入。再按一次上面的按鈕就可以。',
    'auth/popup-blocked': '瀏覽器擋住了登入的分頁。請再按一次，跳出詢問時選「允許」；還是不行，就改用 Chrome 或 Safari 打開這個網站。',
  };
  const LOGIN_STUCK = '還沒有登入完成。如果另一個分頁停在<b>一串白底的文字</b>，不用等，按上面的按鈕重新登入就好。';
  /* 登入視窗：開站先到首頁，選好角色後跳出來；首頁和選單的「登入學校帳號」也會打開它。
     welcome＝剛選好角色。按「先不登入」就關掉，照樣在首頁玩（進度只存在這台裝置）。 */
  let loginOpen = false;
  function openLogin(welcome) {
    if (loginOpen || Save.user) return;
    loginOpen = true;
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win login"><div class="ribbon">${ICON.hero} 登入學校帳號</div>
      <p class="login-lead">${welcome ? `${esc(heroName())}準備好了！<br>` : ''}登入以後，進度會存到雲端</p>
      <button class="btn gold big wide" id="loginBtn" type="button" disabled>${G_ICON}<span>準備中…</span></button>
      <p class="login-tip">學生請用 <b>@st.skps.tp.edu.tw</b> 的帳號<br>換一台平板登入，進度也會跟著你</p>
      <p class="login-err" id="loginErr" hidden></p>
      <button class="login-guest" id="guestBtn" type="button" data-esc>先不登入（進度只存在這台裝置）</button></section>`;
    document.body.appendChild(modal);
    const close = () => { modal.remove(); loginOpen = false; document.removeEventListener('visibilitychange', back); removeEventListener('focus', back); };
    const btn = $('#loginBtn', modal), err = $('#loginErr', modal);
    const label = (t) => { btn.querySelector('span').innerHTML = t.replace(/帳號登入$/, '<span class="nw">帳號登入</span>'); };
    const say = (html) => { err.innerHTML = html; err.hidden = !html; };
    Save.prepare().then(() => { btn.disabled = false; label('用學校 Google 帳號登入'); })
      .catch(() => { label('連不上登入服務'); say('連不上登入服務。請確認網路後重新整理，或先不登入。'); });
    /* 登入的分頁有時會卡在 Firebase 的錯誤頁（2026-12-18 上課時有學生遇到「由於缺少初始狀態」），它不會通知這一頁，
       按鈕就一直停在「登入中…」。所以學生回到這一頁、4 秒後還沒登入好，就把按鈕打開讓他重來（舊的分頁 Firebase 會關掉）。 */
    let tries = 0, waiting = false, backTimer = 0;
    function back() {
      clearTimeout(backTimer);
      if (!waiting || document.visibilityState !== 'visible') return;
      backTimer = setTimeout(() => {
        if (!waiting || document.visibilityState !== 'visible') return;
        btn.disabled = false; label('重新登入'); say(LOGIN_STUCK);
      }, 4000);
    }
    document.addEventListener('visibilitychange', back);
    addEventListener('focus', back);
    btn.onclick = async () => {
      const n = ++tries;
      clearTimeout(backTimer);
      waiting = true;
      btn.disabled = true; label('登入中…'); say('');
      try {
        const u = await Save.signIn();
        waiting = false;
        if (u) { close(); await afterLogin(); return; }
      } catch (e) {
        if (n !== tries) return;      // 已經重按了，這是被取消的上一次
        waiting = false;
        console.warn(e);
        if (e.code !== 'auth/cancelled-popup-request') {
          say(LOGIN_ERR[e.code] || `登入沒有成功（${esc(e.code || e.message)}）。可以再試一次，或先不登入。`);
        }
      }
      btn.disabled = false; label('用學校 Google 帳號登入');
    };
    $('#guestBtn', modal).onclick = () => { Save.useGuest(); close(); };
    btn.focus();
  }

  // 登入成功：換成這個帳號的進度，選單改成「登出」，畫面重畫
  async function afterLogin() {
    state = await Save.load();
    run = null;
    setupAcct();
    toast(`${ICON.hero} 已登入：${esc(Save.user.name)}，進度會存到雲端`);
    await checkGuest();
    loadClasses();
    noticeDue = true;
    await route();
    showNotice();      // 不是在首頁登入的（例如「我們班」）也看得到
  }

  // 選單裡的「登入／登出」（登入之後要重設一次）
  function setupAcct() {
    const ab = $('#acctBtn');
    const closeMenu = () => { $('#menu').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); };
    $('#clearBtn').hidden = !!Save.user;
    if (Save.user) {
      ab.innerHTML = `${ICON.hero} 登出（${esc(Save.user.name)}）`;
      ab.onclick = async () => {
        closeMenu();
        if (!confirm(`要登出 ${Save.user.email} 嗎？\n進度已經存在雲端，下次登入就會回來。`)) return;
        let r = await Save.signOut();
        if (r === 'unsaved') {
          if (!confirm((Save.problem === 'denied' ? '雲端存檔失敗（被資料庫擋下來），進度還沒存到雲端。' : '網路好像不通，進度還沒存到雲端。')
            + '\n建議先不要登出，告訴老師。\n\n仍要登出的話，進度會留在這台裝置，下次在這台用同一個帳號登入，就會補存到雲端。')) return;
          r = await Save.signOut(true);
        }
        location.hash = '#/';
        location.reload();
      };
    } else {
      ab.innerHTML = `${ICON.hero} 登入學校帳號（進度存到雲端）`;
      ab.onclick = () => { closeMenu(); openLogin(); };
    }
  }

  function showProblem(p) {
    let el = $('#saveWarn');
    if (p !== 'denied') { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'saveWarn'; el.setAttribute('role', 'alert'); document.body.appendChild(el); }
    el.innerHTML = `${ICON.lock}<span><b>雲端存檔失敗</b>進度先存在這台裝置。請先不要登出，並告訴老師。</span>`;
  }

  /* 登入後，這台裝置上還留著沒登入時玩的進度：先問是不是本人玩的，不自動併進帳號
     （電腦教室、家裡共用的電腦，那份可能是前一個人玩的）。 */
  async function checkGuest() {
    const g = Save.guestLeft;
    if (!g) return;
    const s = await new Promise((done) => {
      const modal = document.createElement('div');
      modal.className = 'modal';
      modal.innerHTML = `<section class="win login guestask"><div class="ribbon">${ICON.bulb} 這台裝置上有一份進度</div>
        <p class="login-tip">有人在這台裝置<b>沒登入</b>就玩過：</p>
        <p class="guest-sum"><span>答對 <b>${g.ok}</b> 題</span><span>過關 <b>${g.done}</b> 關</span><span><b>${g.exp}</b> EXP</span></p>
        <p class="login-tip"><b>${esc(Save.user.name)}</b>，這是你玩的嗎？</p>
        <button class="btn gold big wide" id="guestYes" type="button">是我玩的，存進帳號</button>
        <button class="btn wide" id="guestNo" type="button">不是我玩的</button>
        <p class="guest-note">選「不是我玩的」，那份進度會留在這台裝置，不會進到你的帳號。</p></section>`;
      document.body.appendChild(modal);
      const pick = async (mine) => {
        modal.querySelectorAll('.btn').forEach((b) => { b.disabled = true; });
        const r = await Save.takeGuest(mine);
        modal.remove();
        done(r);
      };
      $('#guestYes', modal).onclick = () => pick(true);
      $('#guestNo', modal).onclick = () => pick(false);
    });
    if (s) state = s;
  }

  async function start() {
    const worldP = waitWorld();
    await Save.init();
    state = await Save.load();
    await checkGuest();      // 上次登入後還沒回答就關掉的人，會在這裡遇到
    // 同一個帳號在別台裝置玩過：存檔層已經把那邊的進度併進來，這裡換上新的進度。
    // 正在闖關或看結算就不打斷（下次換畫面就會看到）；在首頁或地圖就重畫。
    // 雲端存檔被資料庫規則擋下來：一直顯示提醒，直到存成功
    Save.onProblem = showProblem;
    showProblem(Save.problem);
    Save.onChange = (s) => {
      state = s;
      shareNews();
      if (run || /^#\/[pr]\//.test(location.hash)) return;
      toast('已經把你在其他裝置的進度合併進來了');
      route();
    };
    setupMenu();
    setupKeys();
    world = await worldP;
    if (world) {
      world.onSelect(async (z) => {
        const parts = location.hash.replace(/^#\/?/, '').split('/');
        const id = parts[0] === 'b' ? parts[1] : null;
        if (!id) return;
        if (z !== null && !(await zoneEnterable(id, z))) { toast(`${ICON.lock} 這一區尚未開放`); return; }
        location.hash = z === null ? '#/b/' + id : '#/b/' + id + '/z/' + z;
      });
      let t = 0;
      addEventListener('resize', () => {
        clearTimeout(t);
        t = setTimeout(() => { if (document.body.classList.contains('mode-map')) world.setInsets(panelInsets()); }, 120);
      });
    }
    window.addEventListener('hashchange', route);
    loadClasses();
    noticeDue = !!Save.user;
    await route();
    showNotice();
  }

  window.UI = { start };
})();
