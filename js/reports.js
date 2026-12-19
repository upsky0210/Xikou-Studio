/* 老師回報頁（reports.html，2026-12-11）：學生在詳解下面按「這題怪怪的」送來的回報。
   - 用教師帳號（@skps.tp.edu.tw）登入才讀得到；學生帳號會被資料庫規則擋下（firestore.rules 的 reports）。
   - 同一題的回報合在一起，列出原因和次數、回報時的題目和答案；現在資料檔裡的題目和回報時不一樣，會標「已經改過」。
   - 改好題目以後按「已處理」，把這一題的回報刪掉。
   登入、讀寫都透過 js/save.js（Save.init、Save.signIn、Save.reports、Save.dropReports）。 */
(function () {
  const app = document.getElementById('app'), who = document.getElementById('who');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const FRAC = /\{\{\s*(?:(\d+)\s+)?([^{}\/\s]+)\s*\/\s*([^{}\/\s]+)\s*\}\}/g;
  const plain = (s) => String(s).replace(FRAC, (_, w, n, d) => (w ? w + ' ' : '') + n + '/' + d);
  const REASON = { answer: '答案好像不對', two: '有兩個答案都對', unclear: '題目看不懂', display: '圖或字顯示不正常', scope: '課本沒教過' };
  const MODE = { play: '闖關', review: '複習', fix: '錯題複習', daily: '每日修練場' };
  const day = (ms) => (ms ? new Date(ms).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
  let filter = '';

  function note(html, err) { app.innerHTML = `<p class="note${err ? ' err' : ''}">${html}</p>`; }

  function loginView() {
    who.textContent = '';
    note('這個頁面給老師看學生回報的題目。請用<b>教師帳號（@skps.tp.edu.tw）</b>登入。<br><br><button class="main" id="login" type="button">用教師帳號登入</button>');
    document.getElementById('login').onclick = async () => {
      try { if (await Save.signIn()) show(); } catch (e) { note('登入失敗：' + esc(e.code === 'domain' ? '不是學校帳號' : e.message || e), true); }
    };
  }

  async function show() {
    const u = Save.user;
    if (!u) return loginView();
    who.innerHTML = `${esc(u.name)}（${esc(u.email)}） <button id="out" type="button">登出</button>`;
    document.getElementById('out').onclick = async () => { await Save.signOut(true); loginView(); };
    note('讀取回報中…');
    try {
      const r = await Save.role();
      if (Save.user !== u) return;
      if (!r.teacher) return note('這個帳號是學生帳號，看不到回報。請登出，改用教師帳號登入。', true);
    } catch (e) { console.warn(e); return note('連不上網路，等一下再重新整理。', true); }
    let list;
    try { list = await Save.reports(); } catch (e) {
      console.warn(e);
      return note(e && e.code === 'permission-denied'
        ? '讀不到回報：資料庫規則不讓這個帳號讀。請確認 Firebase 控制台的 Firestore 規則已經發布最新的 firestore.rules。'
        : '讀不到回報（可能沒有網路）。' + esc(e && e.message || ''), true);
    }
    render(list);
  }

  async function render(list) {
    // 同一題（書／關／第幾題）的回報合在一起，最近有人回報的排前面
    const groups = new Map();
    for (const r of list) {
      const k = r.book + '/' + r.level + '/' + r.q;
      if (!groups.has(k)) groups.set(k, { key: k, book: r.book, title: r.title, level: r.level, q: r.q, items: [] });
      groups.get(k).items.push(r);
    }
    const all = [...groups.values()];
    const books = [...new Set(all.map((g) => g.book))];
    const shown = all.filter((g) => !filter || g.book === filter);
    const cards = await Promise.all(shown.map(card));
    app.innerHTML = `
      <div class="filters"><b>共 ${list.length} 筆回報、${all.length} 題</b>
        <select id="f" aria-label="只看哪一本書"><option value="">全部的書</option>${books.map((b) => `<option value="${esc(b)}"${b === filter ? ' selected' : ''}>${esc(title(b))}</option>`).join('')}</select>
        <button id="reload" type="button">重新整理</button></div>
      ${shown.length ? cards.join('') : '<p class="note">目前沒有回報。</p>'}`;
    document.getElementById('f').onchange = (e) => { filter = e.target.value; render(list); };
    document.getElementById('reload').onclick = show;
    app.querySelectorAll('[data-done]').forEach((b) => {
      b.onclick = async () => {
        const g = groups.get(b.dataset.done);
        if (!confirm(`這一題的 ${g.items.length} 筆回報都處理好了嗎？按「確定」會刪掉這些回報（刪掉就沒有了）。`)) return;
        b.disabled = true;
        try { await Save.dropReports(g.items.map((x) => x.id)); show(); } catch (e) { b.disabled = false; alert('刪不掉：' + (e.message || e)); }
      };
    });
  }

  const title = (id) => { const e = window.BOOKS.find((b) => b.id === id); return e ? e.title : id; };

  async function card(g) {
    const last = g.items[0];
    const count = {};
    for (const r of g.items) count[r.reason] = (count[r.reason] || 0) + 1;
    let where = `${esc(g.level)} 第 ${g.q + 1} 題`, changed = '', link = '';
    try {
      const book = await Loader.loadBook(g.book);
      const n = book.levels.findIndex((l) => l.id === g.level), level = book.levels[n];
      if (level) {
        where = `第 ${n + 1} 關「${esc(level.name)}」第 ${g.q + 1} 題`;
        link = `<a href="index.html#/p/${encodeURIComponent(g.book)}/${encodeURIComponent(g.level)}" target="_blank" rel="noopener">打開這一關</a>`;
        const now = level.q[g.q];
        if (!now) changed = '<p class="changed">這一關現在沒有這一題了。</p>';
        else if (plain(now[0]).slice(0, 300) !== last.stem || plain(now[1]).slice(0, 150) !== last.answer) changed = '<p class="changed">題目或答案已經改過了（和回報時不一樣）。改好的話可以按「已處理」。</p>';
      }
    } catch (e) { changed = '<p class="changed">讀不到這本書的資料檔。</p>'; }
    return `<section class="card">
      <h2>${esc(title(g.book))}　${where}<small>${g.items.length} 筆 · 最近 ${day(last.at)}</small></h2>
      <div class="reasons">${Object.entries(count).map(([k, n]) => `<span>${esc(REASON[k] || k)} × ${n}</span>`).join('')}</div>
      <div class="q"><b>題目：</b>${esc(last.stem)}\n<b>答案：</b>${esc(last.answer)}</div>
      ${changed}
      <p class="meta">在哪裡回報：${[...new Set(g.items.map((r) => MODE[r.mode] || r.mode))].join('、')}</p>
      <div class="row">${link}<button data-done="${esc(g.key)}" type="button">已處理，刪掉這 ${g.items.length} 筆</button></div>
    </section>`;
  }

  (async () => {
    try { await Save.init(); } catch (e) { console.warn(e); }
    if (Save.user && Save.user.offline) return note('現在連不上網路，等一下再重新整理。', true);
    show();
  })();
})();
