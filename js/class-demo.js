/* 「我們班」的示範資料（index.html?demo=class#/c）：假的班級、假的同學，不登入、不連雲端，也不動這台裝置的進度。 */
(function () {
  let seed = 20261219;
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const C = window.OurClass, today = C.dayOf(Date.now()), from = C.monday(today) - 7;
  const nick = ['小樹', '小雨', '小石', '小麥', '小星', '小河', '小葉', '小米', '小竹', '小海', '小雲', '小橘', '小楓', '小溪', '小光', '小鹿', '小荷', '小木', '小晴', '小山', '小雪', '小梅', '小風', '小禾'];
  const members = nick.map((n, i) => ({ email: `demo${i + 1}@st.skps.tp.edu.tw`, name: '示範' + n }));
  const books = window.BOOKS.filter((b) => b.shelf === '5a').map((b) => b.id);
  const docs = [];
  members.forEach((m, k) => {
    if (k % 6 === 4) return;                               // 有幾位還沒玩過
    const days = {};
    for (let day = from; day <= today; day++) {
      if (rnd() > (k ? 0.22 : 0.5)) continue;
      const done = 1 + Math.floor(rnd() * 2), star = Math.floor(rnd() * (done + 1));
      days[day] = { d: rnd() < 0.3 ? 1 : 0, b: { [books[Math.floor(rnd() * books.length)]]: [done, star, star && rnd() < 0.2 ? 1 : 0] } };
    }
    docs.push({ email: m.email, json: JSON.stringify({ v: 1, days }) });
  });
  window.ClassDemo = {
    me: members[0].email,
    async myClasses() { return [{ id: 'demo', name: '示範五年一班', members }]; },
    async newsOf() { return docs; },
    async saveNews() { /* 示範不存 */ },
  };
})();
