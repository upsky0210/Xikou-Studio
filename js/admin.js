/* 全校總覽（admin.html，2026-12-26）：不用先建立班級，看全校誰在用練功王國。
   - 只有 Firestore staff 名單裡的管理員帳號看得到（Save.role 的 staff）。名單只能在 Firebase 控制台改，帳號不要寫進程式（repo 是公開的）。
   - 只讀、不改任何資料。每打開或按一次「重新讀取」，一位學生算一次 Firestore 讀取，所以不會自動更新。
   - 統計在 js/class-stats.js 的 school()。網址加 ?demo=1：用假資料看樣子（js/teacher-demo.js）。 */
(function () {
  const C = window.ClassStats, E = window.Engine, app = document.getElementById('app'), who = document.getElementById('who');
  const DEMO = new URLSearchParams(location.search).get('demo') === '1', PAGE = 100;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const md = (ms) => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
  const when = (ms) => { const d = new Date(ms); return ms ? `${d.getFullYear() === new Date().getFullYear() ? '' : d.getFullYear() + '/'}${md(ms)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : ''; };
  const weekName = (mon) => { const d = new Date(mon * 86400000); return `${d.getUTCMonth() + 1}/${d.getUTCDate()} 那週`; };
  const note = (html, err) => { app.innerHTML = `<div class="note${err ? ' err' : ''}">${html}</div>`; };
  let v = null, books = [], readAt = 0, turn = 0;
  const f = { find: '', cls: '*', sort: 'at', max: PAGE, mask: false }, open = new Set();      // cls：'*' 全校、'-' 還沒分班、其他是 '=' 加班名

  function why(e) {
    const code = (e && e.code) || '', m = String((e && e.message) || e);
    if (code === 'permission-denied') return '資料庫不讓這個帳號讀取。';
    if (code === 'domain') return '這不是學校帳號。';
    if (code === 'auth/popup-blocked') return '瀏覽器擋住了登入視窗，請允許彈出式視窗，再按一次。';
    if (code === 'auth/popup-closed-by-user') return '登入視窗關掉了，還沒有完成。';
    return /timeout|Failed to fetch|network|unavailable/i.test(m + code) ? '連不上網路，等一下再試一次。' : esc(code || m);
  }
  function loginView(msg) {
    who.textContent = '';
    note(`${msg ? `<p><b>${msg}</b></p>` : ''}<p>這個頁面只給管理員看全校的使用情形。</p><button class="main" id="login" type="button">用管理員帳號登入</button>`, !!msg);
    $('login').onclick = async () => {
      try { if (await Save.signIn()) await show(); } catch (e) { console.warn(e); if (e.code !== 'auth/cancelled-popup-request') loginView(why(e)); }
    };
  }

  async function show() {
    const u = Save.user, t = ++turn;
    v = null;
    if (!u) return loginView();
    who.innerHTML = `${esc(u.name)}（${esc(u.email)}） <button id="out" type="button">登出</button>`;
    $('out').onclick = async () => { turn++; v = null; open.clear(); await Save.signOut(true); loginView(); };
    note('讀取全校進度中…');
    try {
      const role = await Save.role();
      if (t !== turn) return;
      if (role.staff === null) throw new Error('network');
      if (!role.staff) return note('這個帳號不在管理員名單裡，看不到全校總覽。請按右上角登出，改用管理員帳號；要看自己的班級請到<a href="teacher.html">全班進度</a>。', true);
      const [docs, classes] = await Promise.all([Save.progressAll(), Save.classes()]);
      // 只下載有人做過的課本
      const used = new Set(docs.flatMap((d) => Object.keys((d.s && d.s.books) || {})));
      const got = await Promise.all(window.BOOKS.filter((b) => used.has(b.id)).map((b) => Loader.loadBook(b.id)));
      if (t !== turn) return;
      books = got; readAt = Date.now();
      v = C.school(docs, classes, books, { me: u.email });
      if (f.cls[0] === '=' && !v.classes.some((c) => '=' + c.name === f.cls)) f.cls = '*';
      draw();
    } catch (e) {
      console.warn(e);
      if (t !== turn) return;
      note(`讀不到全校進度：${why(e)}<br><br><button id="again" type="button">再試一次</button>`, true);
      $('again').onclick = show;
    }
  }

  const title = (id) => window.BOOKS.find((b) => b.id === id).title;
  const nameOf = (p) => esc(f.mask ? C.maskName(p.name) : p.name);

  function draw() {
    const w = v.weeks[0], last = v.weeks[1], all = v.all;
    const sums = v.books.filter((b) => b.who);
    const row = (key, name, c) => `<tr><td class="name"><button type="button" data-cls="${esc(key)}">${name}</button></td><td>${c.total}</td><td>${c.played}</td><td>${c.active}</td><td>${c.week}</td><td>${c.done}</td><td>${c.star}</td>
      <td class="l">${c.courses.map((x) => esc(x.by.split('@')[0] + (x.section ? `（${x.section}）` : '')) + (x.open ? '・我們班打開' : '')).join('、')}</td></tr>`;
    app.innerHTML = `${DEMO ? '<p class="note demo"><b>示範畫面：</b>這裡的班級、學生和進度都是假的。</p>' : ''}
      <div class="bar"><span class="sub">${when(readAt)} 讀取。只算用學校帳號登入的學生；訪客的進度看不到${v.others ? `，另有 ${v.others} 個老師或管理員帳號沒有算進來` : ''}。</span>
        <label class="push"><input type="checkbox" id="mask"${f.mask ? ' checked' : ''}> 遮住姓名（投影用）</label><button id="reload" type="button">重新讀取</button></div>
      <div class="cards">
        <div><small>用學校帳號玩過的學生</small><b>${all.played} 人</b><small>已知的學生 ${all.total} 人</small></div>
        <div><small>這週有過關的學生</small><b>${w.who} 人</b><small>上週 ${last.who} 人</small></div>
        <div><small>這週全校過了</small><b>${w.levels} 關</b><small>上週 ${last.levels} 關</small></div>
        <div><small>全部累積過了</small><b>${all.done} 關</b><small>其中精熟 ${all.star} 關</small></div>
      </div>
      <section class="box"><h2>各班</h2><p class="sub">同名的班級併成一班，學生不會重複算。點班名，下面就只列那一班。</p>
        <div class="wrap"><table><thead><tr><th class="name">班級</th><th>學生</th><th>玩過</th><th>這週有過關</th><th>這週過幾關</th><th>累積過關</th><th>精熟</th><th class="l">誰建立的</th></tr></thead>
        <tbody>${v.classes.map((c) => row('=' + c.name, esc(c.name), c)).join('')}${v.loose.total ? row('-', '還沒分班', v.loose) : ''}</tbody></table></div></section>
      <div class="cols">
        <section class="box"><h2>各本課本</h2>${sums.length ? `<div class="wrap"><table><thead><tr><th class="name">課本</th><th>幾人做過</th><th>這週過幾關</th><th>累積過關</th><th>精熟</th></tr></thead>
          <tbody>${sums.map((b) => `<tr><td class="name">${esc(title(b.id))}</td><td>${b.who}</td><td>${b.week}</td><td>${b.done}</td><td>${b.star}</td></tr>`).join('')}</tbody></table></div>` : '<p class="sub">還沒有人做過。</p>'}</section>
        <section class="box"><h2>最近 8 週</h2><div class="wrap"><table><thead><tr><th class="name">星期一</th><th>幾人有過關</th><th>過了幾關</th></tr></thead>
          <tbody>${v.weeks.map((x, i) => `<tr><td class="name">${i ? weekName(x.mon) : '這週'}</td><td>${x.who}</td><td>${x.levels}</td></tr>`).join('')}</tbody></table></div></section>
      </div>
      <section class="box" id="list"><h2>學生</h2>
        <div class="bar"><label>找學生 <input id="find" type="search" placeholder="姓名或帳號" value="${esc(f.find)}"></label>
          <label>班級 <select id="cls"><option value="*">全校</option>${v.classes.map((c) => `<option value="${esc('=' + c.name)}">${esc(c.name)}</option>`).join('')}<option value="-">還沒分班</option></select></label>
          <label>排序 <select id="sort"><option value="at">最近存檔的在前</option><option value="id">照帳號</option><option value="done">過關多的在前</option></select></label></div>
        <div id="people"></div></section>`;
    $('cls').value = f.cls; $('sort').value = f.sort;
    $('mask').onchange = (e) => { f.mask = e.target.checked; people(); };
    $('reload').onclick = show;
    $('find').oninput = (e) => { f.find = e.target.value; f.max = PAGE; people(); };
    $('cls').onchange = (e) => { f.cls = e.target.value; f.max = PAGE; people(); };
    $('sort').onchange = (e) => { f.sort = e.target.value; people(); };
    app.querySelectorAll('[data-cls]').forEach((b) => { b.onclick = () => { f.cls = $('cls').value = b.dataset.cls; f.find = $('find').value = ''; f.max = PAGE; people(); $('list').scrollIntoView(); }; });
    people();
  }

  // 一位學生哪一天過了哪些關
  const detail = (p) => books.filter((b) => p.books[b.id]).map((b) => {
    const got = C.levelsOf(b).map((l) => ({ l, c: C.cell(p.s, b.id, l) })).filter((x) => x.c.done || x.c.ok);
    return `<b>${esc(title(b.id))}</b><ul class="days">${got.map(({ l, c }) => `<li>第 ${b.levels.indexOf(l) + 1} 關 ${esc(l.name)}：${c.done ? `${c.doneAt ? md(c.doneAt) : ''} 過關${c.star ? '、<b>精熟</b>' : ''}` : `做到 ${c.ok}／${c.total} 題`}</li>`).join('') || '<li>答過題目，還沒有答對的</li>'}</ul>`;
  }).join('');

  function people() {
    const k = f.find.trim().toLowerCase();
    const sorts = { at: (a, b) => b.at - a.at, id: () => 0, done: (a, b) => b.done - a.done };
    const list = v.people.filter((p) => (f.cls === '*' || (f.cls === '-' ? !p.classes.length : p.classes.includes(f.cls.slice(1))))
      && (!k || p.name.toLowerCase().includes(k) || p.email.split('@')[0].includes(k)))
      .sort((a, b) => sorts[f.sort](a, b) || (a.email < b.email ? -1 : 1));
    const focus = document.activeElement && document.activeElement.dataset.st;
    $('people').innerHTML = `<p class="sub" role="status">${list.length} 位學生。點姓名看哪一天過了哪些關。</p>
      <div class="wrap"><table><thead><tr><th class="name">姓名</th><th class="l">班級</th><th>這週過幾關</th><th>累積過關</th><th>精熟</th><th>等級</th><th class="l">做過的課本（過關數）</th><th>最後存檔</th></tr></thead><tbody>
      ${list.slice(0, f.max).map((p) => {
        const id = f.mask ? '' : `<small>${esc(p.email.split('@')[0])}</small>`, cls = `<td class="l cls">${p.classes.map(esc).join('、') || '還沒分班'}</td>`;
        if (!p.played) return `<tr class="none"><td class="name">${nameOf(p)}${id}</td>${cls}<td colspan="5">${p.s ? '登入過，還沒作答' : '還沒用學校帳號玩過'}</td><td>${when(p.at)}</td></tr>`;
        const on = open.has(p.email);
        return `<tr><td class="name"><button type="button" data-st="${esc(p.email)}" aria-expanded="${on}">${nameOf(p)}</button>${id}</td>${cls}<td>${p.week || ''}</td><td><b>${p.done}</b></td><td>${p.star}</td><td>Lv.${E.levelOf(E.totalExp(p.s)).lv}</td>
          <td class="l cls">${books.filter((b) => p.books[b.id]).map((b) => `${esc(title(b.id))} ${p.books[b.id].done}`).join('、')}</td><td>${when(p.at)}</td></tr>
          ${on ? `<tr class="detail"><td class="name"></td><td colspan="7">${detail(p)}</td></tr>` : ''}`;
      }).join('')}</tbody></table></div>
      ${list.length > f.max ? `<p><button id="more" type="button">再列 ${Math.min(PAGE, list.length - f.max)} 位（還有 ${list.length - f.max} 位）</button></p>` : ''}`;
    app.querySelectorAll('[data-st]').forEach((b) => { b.onclick = () => { if (!open.delete(b.dataset.st)) open.add(b.dataset.st); const w = $('people').querySelector('.wrap'), top = w.scrollTop; people(); $('people').querySelector('.wrap').scrollTop = top; }; });
    if ($('more')) $('more').onclick = () => { f.max += PAGE; people(); };
    const back = focus && app.querySelector(`[data-st="${CSS.escape(focus)}"]`);
    if (back) back.focus({ preventScroll: true });
  }

  (async () => {
    if (DEMO) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/teacher-demo.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    try { await Save.init(); } catch (e) { console.warn(e); }
    if (Save.user && Save.user.offline) return note('現在連不上網路，等一下再重新整理。', true);
    show();
  })();
})();
