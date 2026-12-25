/* 老師頁（teacher.html，2026-12-19）：看一個班在練功王國的進度。
   - 用教師帳號（@skps.tp.edu.tw）或 staff 名單裡的管理員帳號登入（Save.role）；管理員（all）可以選整個網域的課程。班級從 Google Classroom 建立一次（「建立班級」），名單存在 Firestore 的 classes，
     之後打開就直接看，不用每次都授權 Classroom；有轉學生再按「更新名單」。
   - 進度讀 Firestore 的 progress（老師帳號只能讀、不能改）。統計都在 js/class-stats.js，規則問 js/engine.js。
   - 網址加 ?demo=1：用假資料看樣子，不登入、不連雲端（js/teacher-demo.js）。 */
(function () {
  const C = window.ClassStats, E = window.Engine;
  const app = document.getElementById('app'), who = document.getElementById('who');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const FRAC = /\{\{\s*(?:(\d+)\s+)?([^{}\/\s]+)\s*\/\s*([^{}\/\s]+)\s*\}\}/g;
  const plain = (s) => String(s).replace(FRAC, (_, w, n, d) => (w ? w + ' ' : '') + n + '/' + d);
  const SCOPES = ['classroom.courses.readonly', 'classroom.rosters.readonly', 'classroom.profile.emails'].map((s) => 'https://www.googleapis.com/auth/' + s);
  const API = 'https://classroom.googleapis.com/v1/';
  const DEMO = new URLSearchParams(location.search).get('demo') === '1';
  const PREF = DEMO ? 'xk-teacher-demo' : 'xk-teacher';      // 記住上次看的班級和要不要遮姓名（只存這台電腦）
  let pref = {};
  try { pref = JSON.parse(localStorage.getItem(PREF)) || {}; } catch { /* 沒記就算了 */ }
  const remember = (x) => { Object.assign(pref, x); try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch { /* 略過 */ } };

  let role = { teacher: false, all: false };
  let classes = [], cur = null, students = [], shelf = '', bookId = '';
  const open = new Set();            // 展開明細的學生（帳號）
  const hw = { zones: [], until: '', kind: 'done' };
  let turn = 0;                      // 換班級時加一；比較慢回來的舊結果就不要畫了

  const $ = (id) => document.getElementById(id);
  const two = (n) => String(n).padStart(2, '0');
  const md = (ms) => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
  function when(ms) {
    if (!ms) return '';
    const d = new Date(ms), now = new Date(), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const ago = Math.round((day(now) - day(d)) / 864e5), hm = two(d.getHours()) + ':' + two(d.getMinutes());
    return (ago === 0 ? '今天 ' : ago === 1 ? '昨天 ' : (d.getFullYear() !== now.getFullYear() ? d.getFullYear() + '/' : '') + md(ms) + ' ') + hm;
  }
  const nameOf = (st) => esc(pref.mask ? C.maskName(st.name) : st.name);
  const idOf = (st) => (pref.mask ? '' : `<small>${esc(st.email.split('@')[0])}</small>`);
  const short = (title) => esc(title.replace(/^.上/, ''));       // 五上數學 → 數學
  const demoBar = () => (DEMO ? '<p class="note demo"><b>示範畫面：</b>這裡的班級、學生和進度都是假的，怎麼按都不會動到真的資料。</p>' : '');
  const note = (html, err) => { app.innerHTML = demoBar() + `<div class="note${err ? ' err' : ''}">${html}</div>`; };

  function why(e) {
    const m = String((e && e.message) || e), code = (e && e.code) || '';
    if (code === 'permission-denied') return '資料庫規則不讓這個帳號讀寫。請確認 Firebase 控制台的 Firestore 規則已經發布最新的 firestore.rules。';
    if (code === 'domain') return '這不是學校帳號。請用教師帳號（@skps.tp.edu.tw）登入。';
    if (code === 'auth/popup-blocked') return '瀏覽器擋住了登入視窗，請允許這個網站開啟彈出式視窗，再按一次。';
    if (code === 'auth/popup-closed-by-user') return '登入視窗關掉了，還沒有完成。如果視窗裡寫「存取遭到封鎖」，代表管理控制台還沒把這個應用程式設為「信任」。';
    if (/timeout|Failed to fetch|network/i.test(m + code)) return '連不上網路，等一下再試一次。';
    return esc(code || m);
  }

  /* ---------- 登入 ---------- */
  function loginView(msg) {
    who.textContent = '';
    note(`${msg ? `<p><b>${msg}</b></p>` : ''}<p>這個頁面給老師看全班在練功王國的進度。請用<b>教師帳號（@skps.tp.edu.tw）</b>登入。</p>
      <button class="main" id="login" type="button">用教師帳號登入</button>`, !!msg);
    $('login').onclick = async () => {
      try { if (await Save.signIn()) await show(); } catch (e) { console.warn(e); if (e.code !== 'auth/cancelled-popup-request') loginView(why(e)); }
    };
  }

  const mine = (c) => c.by === Save.user.email;
  const showAll = () => (pref.all === undefined ? role.all : !!pref.all);    // 管理員一開始就全部列
  const visible = (c) => showAll() || mine(c) || !classes.some(mine);      // 平常只列自己建立的；自己沒有建立過就全部列
  async function loadClasses() {
    classes = (await Save.classes()).sort((a, b) => mine(b) - mine(a) || a.name.localeCompare(b.name, 'zh-Hant'));
  }

  async function show() {
    const u = Save.user;
    turn++;
    if (!u) return loginView();
    who.innerHTML = `${esc(u.name)}（${esc(u.email)}） <button id="out" type="button">登出</button>`;
    $('out').onclick = async () => { turn++; await Save.signOut(true); classes = []; cur = null; students = []; loginView(); };
    const t = turn;
    note('讀取班級中…');
    try {
      const r = await Save.role();
      if (t !== turn) return;
      role = r;
    } catch (e) { console.warn(e); return note('讀不到帳號的身分：' + why(e), true); }
    if (!role.teacher) return note('這個帳號不是教師帳號，看不到全班進度。請按右上角登出，改用教師帳號登入。', true);
    try { await loadClasses(); } catch (e) { console.warn(e); return note('讀不到班級：' + why(e), true); }
    if (classes.length) return openClass(classes.find((c) => c.id === pref.cls && visible(c)) || classes.find(visible));
    note(`<p>還沒有班級。按下面的按鈕，從 Google Classroom 選一門課來建立。</p>
      <p class="sub">第一次會跳出 Google 視窗，請把讀取課程、名單、電子郵件的項目都<b>勾選</b>起來，再按「繼續」。</p>${addButton(true)}<div id="import"></div>`);
    $('add').onclick = importCourses;
  }

  /* ---------- 一個班級 ---------- */
  // keep＝重新讀取同一班，留在原本的教材和課本
  async function openClass(c, keep) {
    const t = ++turn;
    cur = c;
    remember({ cls: c.id });
    note('讀取進度中…');
    let got;
    try { got = await Save.progressOf(c.members.map((m) => m.email)); } catch (e) {
      console.warn(e);
      if (t !== turn) return;
      note(`讀不到進度：${why(e)}<br><br><button id="again" type="button">再試一次</button>`, true);
      $('again').onclick = show;
      return;
    }
    if (t !== turn) return;
    students = c.members.map((m) => { const x = got.get(m.email); return { ...m, s: x ? x.s : null, at: x ? x.at : 0 }; })
      .sort((a, b) => (a.email < b.email ? -1 : 1));
    if (!keep) { open.clear(); hw.zones = []; bookId = ''; shelf = C.mainShelf(students, window.openShelves(), window.BOOKS); }
    await draw();
  }

  const addButton = (main) => `<button id="add" type="button"${main ? ' class="main"' : ''}>從 Classroom 建立班級／更新名單</button>`;

  async function draw() {
    const t = turn, s = shelf, entries = window.BOOKS.filter((b) => b.shelf === s);
    let books;
    try { books = await Promise.all(entries.map((b) => Loader.loadBook(b.id))); } catch (e) { console.warn(e); return note('課本資料載入失敗，請重新整理。', true); }
    if (t !== turn || s !== shelf) return;
    const list = classes.filter((c) => visible(c) || c === cur), used = students.filter((x) => x.s).length;
    const others = classes.some(mine) && !classes.every(mine);
    const book = books.find((b) => b.id === bookId);
    const old = app.querySelector('.wrap'), left = old ? old.scrollLeft : 0, top = old ? old.scrollTop : 0;
    const focus = document.activeElement && app.contains(document.activeElement) ? focusKey(document.activeElement) : '';
    app.innerHTML = `${demoBar()}
      <div class="bar">
        <label>班級 <select id="cls">${list.map((c) => `<option value="${esc(c.id)}"${c === cur ? ' selected' : ''}>${esc(c.name)}${c.section ? '（' + esc(c.section) + '）' : ''}</option>`).join('')}</select></label>
        ${others ? `<label><input type="checkbox" id="all"${showAll() ? ' checked' : ''}> 也列出其他老師建立的班級</label>` : ''}
        <label><input type="checkbox" id="mask"${pref.mask ? ' checked' : ''}> 遮住姓名（投影用）</label>
        <button id="reload" type="button">重新讀取</button>
        <span class="push">${addButton()}</span>
      </div>
      <div id="import"></div>
      <div class="note ourclass"><span><b>學生看的「我們班」：${cur.open ? '打開了' : '沒有打開'}</b><br>
        <small>${cur.open ? '這個班的學生登入後，首頁會有「我們班」。' : '打開後，同班同學會看到彼此的姓名，還有這兩週每天過了幾關、精熟幾關、拿到幾枚徽章，以及這學期全班每週升起幾面旗子。'}看不到答錯的題目、正確率和等級，也不排名。　<a href="index.html?demo=class#/c" target="_blank" rel="noopener">看示範畫面</a></small></span>
        <button id="open" type="button"${cur.open ? '' : ' class="main"'}>${cur.open ? '關掉' : '打開給學生看'}</button><small id="openMsg" role="status"></small></div>
      <p class="sub">${students.length} 位學生，${used} 位用學校帳號玩過。名單是 ${when(cur.at) || '剛剛'} 從 Classroom 讀的（${esc(cur.by)}）。</p>
      <div class="bar" role="group" aria-label="選教材和課本">
        <select id="shelf" aria-label="教材">${window.recordShelves().map((x) => `<option value="${x.id}"${x.id === shelf ? ' selected' : ''}>${esc(x.title)}</option>`).join('')}</select>
        <button type="button" data-book="" aria-pressed="${!book}">五本一起看</button>
        ${entries.map((b) => `<button type="button" data-book="${b.id}" aria-pressed="${b.id === bookId}">${short(b.title)}</button>`).join('')}
      </div>
      ${book ? bookView(book) : overview(books, entries)}`;
    const w = app.querySelector('.wrap');
    w.scrollLeft = left; w.scrollTop = top;
    wire(book);
    const back = focus && app.querySelector(focus);
    if (back) back.focus({ preventScroll: true });
  }
  // 重畫以後把鍵盤焦點放回原本的按鈕
  const focusKey = (el) => (el.id ? '#' + el.id : ['book', 'st', 'zone'].filter((k) => k in el.dataset).map((k) => `[data-${k}="${CSS.escape(el.dataset[k])}"]`)[0] || '');

  const person = (st) => `<button type="button" data-st="${esc(st.email)}" aria-expanded="${open.has(st.email)}">${nameOf(st)}</button>${idOf(st)}`;

  // 五本一起看：每位學生每本書過了幾關、精熟幾關
  function overview(books, entries) {
    const span = books.length + 3;
    const rows = students.map((st) => {
      if (!st.s) return `<tr class="none"><td class="name">${nameOf(st)}${idOf(st)}</td><td colspan="${span}">還沒用學校帳號玩過</td></tr>`;
      const sums = books.map((b) => C.bookSum(st.s, b));
      const cells = sums.map((x) => (x.done ? `<td><b>${x.done}</b>／${x.levels} <span class="key star">★${x.star}</span></td>` : `<td class="half">0／${x.levels}</td>`)).join('');
      return `<tr><td class="name">${person(st)}</td>${cells}<td>${sums.reduce((a, x) => a + x.wrong, 0) || ''}</td><td>Lv.${E.levelOf(E.totalExp(st.s)).lv}</td><td>${when(st.at)}</td></tr>
        ${open.has(st.email) ? `<tr class="detail"><td class="name"></td><td colspan="${span}">${books.map((b, i) => days(st, b, entries[i].title)).join('') || '這款教材還沒有紀錄。'}</td></tr>` : ''}`;
    }).join('');
    return `<section class="box"><h2>每個人過了幾關</h2>
      <p class="sub">數字是「過關數／全部關數」，<span class="key star">★</span> 是精熟的關數。點姓名可以看每一關哪一天過的；點上面的課本可以檢查作業、看每一關。</p>
      <div class="wrap"><table><thead><tr><th class="name">姓名</th>${entries.map((b) => `<th>${short(b.title)}</th>`).join('')}<th>還沒學會的錯題</th><th>等級</th><th>最後存檔</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }

  // 一位學生在一本書裡過了哪些關、哪一天過的
  function days(st, book, title) {
    const got = book.levels.map((l, i) => ({ l, i, c: E.playable(l) ? C.cell(st.s, book.id, l) : null })).filter((x) => x.c && (x.c.done || x.c.ok));
    if (!got.length) return '';
    return `<b>${esc(title)}</b><ul class="days">${got.map(({ l, i, c }) => `<li>第 ${i + 1} 關 ${esc(l.name)}：${c.done ? `${c.doneAt ? md(c.doneAt) : ''} 過關${c.star ? '、<b>精熟</b>' : ''}（第一次就對 ${c.first} 題）` : `做到 ${c.ok}／${c.total} 題`}</li>`).join('')}</ul>`;
  }

  // 一本書：檢查作業、每位學生 × 每一關、最多人錯的題目
  function bookView(book) {
    const ls = C.levelsOf(book);
    const zs = [...new Set(ls.map((l) => l.z))].sort((a, b) => a - b).map((z) => ({ z, levels: ls.filter((l) => l.z === z), info: E.zoneInfo(book, z) }));
    const zName = (x) => esc(x.info.unit || x.info.name);
    const no = new Map(book.levels.map((l, i) => [l, i + 1])), sorted = zs.flatMap((x) => x.levels), span = sorted.length + 1;
    const rows = students.map((st) => {
      if (!st.s) return `<tr class="none"><td class="name">${nameOf(st)}${idOf(st)}</td><td colspan="${span}">還沒用學校帳號玩過</td></tr>`;
      const cs = sorted.map((l) => ({ l, c: C.cell(st.s, book.id, l) }));
      const tds = cs.map(({ l, c }) => {
        const tip = esc(`第 ${no.get(l)} 關 ${l.name}` + (c.doneAt ? `，${md(c.doneAt)} 過關` : ''));
        return c.star ? `<td class="star" title="${tip}">★</td>` : c.done ? `<td class="done" title="${tip}">✓</td>` : c.ok ? `<td class="half" title="${tip}">${c.ok}/${c.total}</td>` : '<td></td>';
      }).join('');
      return `<tr><td class="name">${person(st)}</td><td><b>${cs.filter((x) => x.c.done).length}</b></td>${tds}</tr>
        ${open.has(st.email) ? `<tr class="detail"><td class="name"></td><td colspan="${span}">${days(st, book, book.sem + book.subj) || '這本書還沒有紀錄。'}</td></tr>` : ''}`;
    }).join('');
    return `${homeworkView(book, zs, zName)}
      <section class="box"><h2>每一關的狀況</h2>
        <p class="sub"><span class="key star">★</span> 精熟　<span class="key done">✓</span> 過關　<span class="half">3/7</span> 做到一半（答對幾題）　空白：還沒開始。點姓名可以看哪一天過的。</p>
        <div class="wrap"><table><thead>
          <tr><th class="name" rowspan="2">姓名</th><th rowspan="2">過關</th>${zs.map((x) => `<th class="z" colspan="${x.levels.length}" title="${zName(x)}">${zName(x)}</th>`).join('')}</tr>
          <tr>${sorted.map((l) => `<th title="${esc(l.name)}">${no.get(l)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></section>
      ${missView(book)}`;
  }

  // 「做到哪一天為止」：那一天的最後一刻（這台電腦的時間）；沒選就是 0＝不限
  function untilMs() {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(hw.until);
    return m ? new Date(+m[1], m[2] - 1, +m[3], 23, 59, 59, 999).getTime() : 0;
  }
  function homeworkView(book, zs, zName) {
    let result = '<p class="sub">先點選派了哪幾個單元（可以選好幾個）。</p>';
    if (hw.zones.length) {
      const list = C.homework(students, book, hw.zones, untilMs(), hw.kind), ok = list.filter((r) => r.ok), no = list.filter((r) => !r.ok);
      result = `<div class="cols"><div><b>還沒完成 ${no.length} 人</b><ul class="people">${no.map((r) => `<li>${nameOf(r.st)} <small>${r.st.s ? `${r.got}／${r.need} 關${r.late ? `，另外 ${r.late} 關過了期限才完成` : ''}` : '沒玩過'}</small></li>`).join('')}</ul></div>
        <div><b>完成 ${ok.length} 人</b><ul class="people ok">${ok.map((r) => `<li>${nameOf(r.st)}</li>`).join('')}</ul></div></div>`;
    }
    return `<section class="box"><h2>檢查作業</h2>
      <div class="bar" role="group" aria-label="派了哪幾個單元">${zs.map((x) => `<button type="button" data-zone="${x.z}" aria-pressed="${hw.zones.includes(x.z)}">${zName(x)}</button>`).join('')}</div>
      <div class="bar"><label>做到哪一天為止 <input type="date" id="until" value="${esc(hw.until)}"></label>
        <label>怎樣算完成 <select id="kind"><option value="done">過關（每題都答對過）</option><option value="star"${hw.kind === 'star' ? ' selected' : ''}>精熟（第一次就對 5 題以上）</option></select></label></div>
      ${result}</section>`;
  }

  function missView(book) {
    const list = C.missed(students, book);
    return `<section class="box"><h2>最多人第一次就答錯的題目</h2>${list.length ? `<ol class="miss">${list.map((x) => `<li><span class="q">${esc(plain(x.level.q[x.i][0]))}</span>
      <small><b>${x.wrong} 人答錯</b>（${x.n} 人答過）　答案：${esc(plain(x.level.q[x.i][1]))}　<a href="index.html#/p/${encodeURIComponent(book.id)}/${encodeURIComponent(x.level.id)}" target="_blank" rel="noopener">第 ${x.no} 關第 ${x.i + 1} 題</a></small></li>`).join('')}</ol>` : '<p class="sub">還沒有兩個人以上答錯的題目。</p>'}</section>`;
  }

  function wire(book) {
    const each = (sel, f) => app.querySelectorAll(sel).forEach((b) => { b.onclick = () => { f(b.dataset); draw(); }; });
    $('cls').onchange = (e) => openClass(classes.find((c) => c.id === e.target.value));
    if ($('all')) $('all').onchange = (e) => { remember({ all: e.target.checked }); if (visible(cur)) draw(); else openClass(classes.find(visible)); };
    $('mask').onchange = (e) => { remember({ mask: e.target.checked }); draw(); };
    $('reload').onclick = () => openClass(cur, true);
    $('open').onclick = async (e) => {
      const c = cur, on = !c.open;
      if (on && !confirm(`要讓「${c.name}」的 ${c.members.length} 位學生看到「我們班」嗎？\n\n同班同學會看到彼此的姓名，還有這兩週過了幾關、精熟幾關、拿到幾枚徽章。\n看不到答錯的題目和正確率。隨時可以關掉。`)) return;
      e.target.disabled = true;
      try { await Save.openClass(c, on); c.open = on; if (c === cur) draw(); } catch (x) { console.warn(x); if (c === cur) { e.target.disabled = false; $('openMsg').textContent = '沒有成功：' + why(x); } }
    };
    $('shelf').onchange = (e) => { shelf = e.target.value; bookId = ''; hw.zones = []; draw(); };
    each('[data-book]', (d) => { if (bookId !== d.book) hw.zones = []; bookId = d.book; });
    each('[data-st]', (d) => { if (!open.delete(d.st)) open.add(d.st); });
    each('[data-zone]', (d) => { const z = +d.zone; hw.zones = hw.zones.includes(z) ? hw.zones.filter((x) => x !== z) : [...hw.zones, z]; });
    if (book) {
      $('until').onchange = (e) => { hw.until = e.target.value; draw(); };
      $('kind').onchange = (e) => { hw.kind = e.target.value; draw(); };
    }
    $('add').onclick = importCourses;
  }

  /* ---------- 從 Classroom 建立班級 ---------- */
  // 這裡丟出去的錯誤都帶 say：已經是給老師看的話
  const oops = (say) => Object.assign(new Error(say), { say });
  async function classroom(path, key) {
    if (DEMO) return window.TeacherDemo.classroom(path);
    const out = [];
    let page = '';
    do {
      const r = await fetch(API + path + (path.includes('?') ? '&' : '?') + 'pageSize=100' + (page ? '&pageToken=' + encodeURIComponent(page) : ''), { headers: { Authorization: 'Bearer ' + Save.googleToken } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        const m = (j.error && j.error.message) || '';
        throw oops(r.status === 401 ? '授權過期了，請再按一次「從 Classroom 建立班級」。'
          : /has not been used|is disabled/i.test(m) ? 'Google Cloud 專案還沒有啟用 Classroom API（docs/老師頁設定步驟 第 1 項）。'
          : /insufficient/i.test(m) ? '剛才的 Google 視窗有項目沒有勾選。請再按一次，把每一項都勾起來。'
          : `Classroom 回覆錯誤：${r.status} ${m}`);
      }
      out.push(...(j[key] || []));
      page = j.nextPageToken || '';
    } while (page);
    return out;
  }
  const tell = (e) => (e.say ? esc(e.say) : why(e));

  let asking = 0;
  async function importCourses() {
    const n = ++asking;
    const box = (html, err) => { const el = $('import'); if (el && n === asking) el.innerHTML = `<div class="note${err ? ' err' : ''}">${html}</div>`; };
    box('請在跳出的 Google 視窗選教師帳號，並把每一項都勾選…');
    try {
      const before = Save.user.email;
      await Save.signIn(SCOPES);
      if (n !== asking) return;
      if (Save.user.email !== before) return show();      // 選了另一個帳號：整頁換成那個人的
      if (!Save.googleToken) throw oops('登入成功，但沒有拿到讀取 Classroom 的授權。請再按一次，每一項都要勾選。');
      box('讀取 Classroom 課程…');
      // 不寫 teacherId：網域管理員會拿到整個網域的課程
      const [own, all] = await Promise.all([classroom('courses?teacherId=me&courseStates=ACTIVE', 'courses'),
        role.all ? classroom('courses?courseStates=ACTIVE', 'courses') : []]);
      if (n !== asking) return;
      const rest = all.filter((c) => !own.some((x) => x.id === c.id)).sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh-Hant', { numeric: true }));
      if (!own.length && !rest.length) {
        throw oops(role.all ? '這個帳號的網域在 Classroom 沒有進行中的課程。' : '這個帳號在 Classroom 沒有「進行中、而且你是老師」的課程。');
      }
      courseList(own.concat(rest), own.length, box, n);
    } catch (e) {
      console.warn(e);
      if (e.code === 'auth/cancelled-popup-request') return;
      if (!Save.user) return loginView(tell(e));          // 選到不是學校的帳號：已經被登出了
      box(tell(e), true);
    }
  }

  // 前 ownN 門是自己教的；後面是管理員才看得到的、其他老師的課
  function courseList(list, ownN, box, n) {
    const made = (c) => { const d = new Date(c.creationTime || NaN); return isNaN(d) ? '' : `${d.getFullYear()} 年 ${d.getMonth() + 1} 月建立`; };
    box(`<h2>選一門課</h2><p class="sub">建立後，學生的姓名和帳號會存進練功王國的資料庫，只有教師帳號讀得到（之後打開「我們班」，同班同學才看得到姓名）。</p>${list.length > 12 ? `<p><label>找課程 <input id="find" type="search" placeholder="輸入課程名稱"></label> <small id="found" role="status">共 ${list.length} 門</small></p>` : ''}<ul class="courses">${list.map((c, i) => {
      const old = classes.find((x) => x.id === c.id);
      const info = [i >= ownN ? '其他老師的課' : '', i >= ownN ? made(c) : '', old ? `已經建立，${old.members.length} 人` : ''].filter(Boolean).join('・');
      return `<li><span><b>${esc(c.name)}</b>${c.section ? '（' + esc(c.section) + '）' : ''}${info ? `<br><small>${info}</small>` : ''}</span>
        <button type="button" data-course="${i}">${old ? '更新名單' : '建立班級'}</button>${old ? `<button type="button" class="danger" data-drop="${i}">移除班級</button>` : ''}</li>`;
    }).join('')}</ul><p id="courseMsg" role="status"></p>`);
    const say = (t) => { if (n === asking && $('courseMsg')) $('courseMsg').innerHTML = t; };
    if ($('find')) {
      $('find').oninput = (e) => {
        const k = e.target.value.trim().toLowerCase();
        let hit = 0;
        app.querySelectorAll('.courses li').forEach((li, i) => {
          li.hidden = !(`${list[i].name} ${list[i].section || ''}`.toLowerCase().includes(k));
          if (!li.hidden) hit++;
        });
        $('found').textContent = k ? `找到 ${hit} 門` : `共 ${list.length} 門`;
      };
    }
    const buttons = () => app.querySelectorAll('[data-course],[data-drop]');
    const act = (sel, f) => app.querySelectorAll(sel).forEach((b) => {
      b.onclick = async () => {
        buttons().forEach((x) => { x.disabled = true; });
        try { await f(list[+(b.dataset.course || b.dataset.drop)]); } catch (e) { console.warn(e); say('沒有成功：' + tell(e)); }
        buttons().forEach((x) => { x.disabled = false; });
      };
    });
    act('[data-course]', async (c) => {
      const old = classes.find((x) => x.id === c.id);
      say('讀取名單…');
      const all = await classroom(`courses/${encodeURIComponent(c.id)}/students`, 'students'), members = [], seen = new Set();
      for (const s of all) {
        const p = s.profile || {}, email = String(p.emailAddress || '').toLowerCase();
        if (email && !seen.has(email)) { seen.add(email); members.push({ email, name: C.cleanName(p.name) || email.split('@')[0] }); }
      }
      if (!all.length) throw oops('這門課還沒有學生。');
      if (!members.length) throw oops('讀到學生了，但看不到他們的電子郵件。請再按一次「從 Classroom 建立班級」，每一項都要勾選。' + (list.indexOf(c) >= ownN ? '如果都勾了還是這樣，請把自己加成這門課的共同老師再試。' : ''));
      if (members.length > 300) throw oops('這門課超過 300 人，請改選一個班的課程。');
      if (old) {
        const d = C.diff(old.members, members), names = (a) => a.map((m) => m.name).join('、');
        if (!d.add.length && !d.gone.length) return say('名單沒有變，不用更新。');
        if (!confirm(`要更新「${c.name}」的名單嗎？${d.add.length ? `\n\n新增 ${d.add.length} 人：${names(d.add)}` : ''}${d.gone.length ? `\n\n移出 ${d.gone.length} 人：${names(d.gone)}（進度還在，只是不列在這個班）` : ''}`)) return say('');
      }
      say('存檔中…');
      await Save.saveClass({ id: c.id, name: c.name, section: c.section || '', members, by: old && old.by, open: old && old.open });
      await loadClasses();
      if (n === asking) await openClass(classes.find((x) => x.id === c.id));
    });
    act('[data-drop]', async (c) => {
      if (!confirm(`要移除「${c.name}」這個班級嗎？\n只會刪掉名單，學生的進度不受影響；之後可以再從 Classroom 建立。`)) return;
      await Save.dropClass(c.id);
      await show();
    });
  }

  (async () => {
    if (DEMO) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/teacher-demo.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    try { await Save.init(); } catch (e) { console.warn(e); }
    if (Save.user && Save.user.offline) return note('現在連不上網路，等一下再重新整理。', true);
    show();
  })();
})();
