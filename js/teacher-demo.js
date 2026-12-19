/* 老師頁的示範資料（teacher.html?demo=1）：假的班級、假的學生、假的進度。把 window.Save 整個換掉，不登入也不連雲端。 */
(function () {
  let seed = 20261219;
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const DAY = 86400000, now = Date.now(), me = 'demo@skps.tp.edu.tw';
  const nick = ['小樹', '小雨', '小石', '小麥', '小星', '小河', '小葉', '小米', '小竹', '小海', '小雲', '小橘', '小楓', '小溪', '小光', '小鹿', '小荷', '小木', '小晴', '小山', '小雪', '小梅', '小風', '小禾'];
  const members = nick.map((n, i) => ({ email: `demo${String(i + 1).padStart(2, '0')}@st.skps.tp.edu.tw`, name: '示範' + n }));
  let list = [
    { id: 'demo1', name: '示範五年一班', section: '', by: me, members, at: now - 3 * DAY },
    { id: 'demo2', name: '示範五年三班', section: '別的老師建立的', by: 'other@skps.tp.edu.tw', members: members.slice(0, 5), at: now - 9 * DAY },
  ];
  const progress = new Map();
  async function make() {
    const books = await Promise.all(window.BOOKS.filter((b) => b.shelf === '5a').map((b) => window.Loader.loadBook(b.id)));
    members.forEach((m, k) => {
      if (k % 9 === 4) return;                                     // 有幾位還沒玩過
      const s = { v: 1, books: {} }, skill = 0.45 + rnd() * 0.5;
      for (const book of books) {
        const levels = {}, far = Math.floor(rnd() * Math.min(12, book.levels.length));   // 做到第幾關，最後一關做到一半
        book.levels.slice(0, far + 1).forEach((l, i) => {
          const last = i === far, at = now - (far - i) * 2 * DAY - Math.floor(rnd() * DAY);
          const q = l.q.map((_, j) => {
            if (last && j > 3) return { first: null, ok: false, hints: 0 };
            return rnd() < (j === 4 ? skill - 0.3 : skill) ? { first: true, ok: true, hints: 0 } : { first: false, ok: true, hints: 1, fix: { n: 0, at } };
          });
          levels[l.id] = { done: !last, doneAt: last ? 0 : at, q };
        });
        s.books[book.id] = { exp: 0, badges: {}, levels };
        window.Engine.recalcExp(s, book.id);
      }
      progress.set(m.email, { s, at: now - Math.floor(rnd() * 6 * DAY) });
    });
  }
  const copy = (x) => JSON.parse(JSON.stringify(x));
  window.TeacherDemo = {
    classroom: async (path) => (path.startsWith('courses?')
      ? [{ id: 'demo1', name: '示範五年一班' }, { id: 'demo3', name: '示範五年二班', section: '數學' }]
      : (path.includes('demo1') ? members.slice(1).concat({ email: 'demo99@st.skps.tp.edu.tw', name: '示範轉學生' }) : members.slice(10))
        .map((m) => ({ profile: { emailAddress: m.email.toUpperCase(), name: { fullName: m.name + m.name } } }))),
  };
  const user = { uid: 'demo', email: me, name: '示範老師' };
  window.Save = {
    user, googleToken: '',
    async init() { await make(); },
    async signIn(scopes) { window.Save.user = user; if (scopes) window.Save.googleToken = 'demo'; return user; },
    async signOut() { window.Save.user = null; return 'ok'; },
    async classes() { return copy(list); },
    async saveClass(c) { list = list.filter((x) => x.id !== c.id).concat({ ...copy(c), by: me, at: Date.now() }); },
    async dropClass(id) { list = list.filter((x) => x.id !== id); },
    async progressOf(emails) { return new Map(emails.filter((e) => progress.has(e)).map((e) => [e, progress.get(e)])); },
  };
})();
