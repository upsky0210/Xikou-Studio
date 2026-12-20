/* 我們班（2026-12-19）：同班同學一起累積「班級能量」、看得到彼此的好消息。這裡只算、不碰畫面和雲端，測試在 tools/class-test.mjs。
   - 同學之間看不到進度檔（progress，裡面有答錯哪幾題）。每個人另外存一小份「好消息」到 classes/{班}/news/{uid}，
     只有：哪一天、哪一本書過了幾關、精熟幾關、拿到幾枚徽章、做完幾場每日修練場。不放答錯的題目、正確率、EXP、等級。
   - 不排名、不寫誰加了幾點；沒有玩的同學不會被列出來。
   - 班級能量：過一關 +1、精熟一關 +1、做完一天的每日修練場 +1。一週算一次，星期一重新開始。
   - 好消息由學生自己的瀏覽器寫，內容不能全信：read() 只認得固定的格式和書目裡的書，數字超過上限就砍掉。
   - 旗子牆（2026-12-20）：升過旗的每一週都留著，一學期算一次。每個人的好消息多放一欄 w（這學期每一週加了幾點），從過關的日期算，
     所以以前的週次也補得回來；畫面只寫全班合計，不寫誰加了幾點。每一週配一個地點（PLACES），第 1 面旗子才揭曉。
   好消息的格式：{ v: 1, days: { "20441": { d: 1, b: { mn5: [過關, 精熟, 徽章] } } }, w: { "20436": 4 } }，
     日期是台灣時間第幾天（和 engine.js 的 dayOf 一樣），w 的日期是那一週的星期一。 */
(function () {
  const GOALS = [1, 2, 4];      // 三面旗子的門檻：平均每人幾點（乘上班級人數，進位到 5 的倍數）
  const MAX = 30;               // 一個人一天在一本書裡，一種好消息最多算幾個
  const NEWS = 30;              // 好消息最多列幾則
  const WEEK = 200;             // 一個人一週最多算幾點（旗子牆）
  // 每週的神祕地點，照順序一週一個，一學期（最多 27 週）不會重複；代號是 js/terrain.js 的地形
  const PLACES = ['mill', 'isle', 'nightmarket', 'clocktower', 'forest', 'gallery', 'fort', 'oasis', 'weather', 'arena', 'garden', 'mine', 'temple', 'school',
    'mountain', 'citygate', 'maze', 'fest', 'palace', 'magnet', 'eco', 'lane', 'forge', 'volcano', 'street', 'civic', 'industry', 'clinic'];
  const dayOf = (ms) => Math.floor((ms + 8 * 3600000) / 86400000);
  const monday = (day) => day - ((day + 3) % 7);      // 那一週的星期一（第 0 天是星期四）
  // 這一週所在學期的第一個星期一（上學期 8/1 起、下學期 2/1 起；一週算在星期一那天的學期）
  function termStart(mon) {
    const d = new Date(mon * 86400000), y = d.getUTCFullYear(), m = d.getUTCMonth() + 1;
    const first = (m >= 8 ? Date.UTC(y, 7, 1) : m >= 2 ? Date.UTC(y, 1, 1) : Date.UTC(y - 1, 7, 1)) / 86400000;
    return monday(first + 6);
  }
  const placeOf = (mon) => PLACES[((mon - termStart(mon)) / 7) % PLACES.length];

  // 從自己的進度整理出上週一到今天的好消息，和這學期每一週加了幾點
  function pack(state, now = Date.now()) {
    const to = dayOf(now), from = monday(to) - 7, days = {}, w = {}, term = termStart(monday(to));
    const plus = (day) => { if (day >= term && day <= to) w[monday(day)] = (w[monday(day)] || 0) + 1; };
    const on = (day) => (day >= from && day <= to ? days[day] || (days[day] = { d: 0, b: {} }) : null);
    const add = (ms, book, k) => {
      const x = ms ? on(dayOf(ms)) : null;
      if (x) (x.b[book] || (x.b[book] = [0, 0, 0]))[k]++;
      if (ms && k < 2) plus(dayOf(ms));
    };
    for (const [id, b] of Object.entries((state && state.books) || {})) {
      for (const l of Object.values(b.levels || {})) {
        if (l.done) add(l.doneAt, id, 0);
        if (l.star) add(l.starAt, id, 1);
      }
      for (const at of Object.values(b.badges || {})) add(at, id, 2);
    }
    for (const k of Object.keys((state && state.daily && state.daily.runs) || {})) {
      const day = +k.split(':')[1], x = on(day);
      if (x) x.d++;
      plus(day);
    }
    return Object.keys(w).length ? { v: 1, days, w } : { v: 1, days };
  }

  // 讀一份好消息；格式不對的部分直接丟掉。books＝認得的書（代號）
  function read(json, books, now = Date.now()) {
    let o = null;
    try { o = JSON.parse(json); } catch { /* 壞掉的就當沒有 */ }
    const to = dayOf(now), from = monday(to) - 7, out = {};
    const num = (n, max) => (Number.isInteger(n) && n > 0 ? Math.min(n, max) : 0);
    for (const [k, x] of Object.entries((o && o.v === 1 && o.days) || {})) {
      const day = +k;
      if (!Number.isInteger(day) || day < from || day > to || !x) continue;
      const b = {};
      for (const id of books) {
        const a = x.b && Object.hasOwn(x.b, id) && x.b[id];
        if (!Array.isArray(a)) continue;
        const v = [0, 1, 2].map((i) => num(a[i], MAX));
        if (v.some(Boolean)) b[id] = v;
      }
      const d = num(x.d, 3);      // 三款教材，一天最多三場
      if (d || Object.keys(b).length) out[day] = { d, b };
    }
    return out;
  }

  // 上上週以前，這學期每一週加了幾點（這週和上週看 days）
  function readWeeks(json, now = Date.now()) {
    let o = null;
    try { o = JSON.parse(json); } catch { /* 壞掉的就當沒有 */ }
    const mon = monday(dayOf(now)), term = termStart(mon), out = {};
    for (const [k, n] of Object.entries((o && o.v === 1 && o.w) || {})) {
      const day = +k;
      if (Number.isInteger(day) && day === monday(day) && day >= term && day < mon - 7 && Number.isInteger(n) && n > 0) out[day] = Math.min(n, WEEK);
    }
    return out;
  }

  const energyOf = (x) => x.d + Object.values(x.b).reduce((a, v) => a + v[0] + v[1], 0);
  const sum = (days, from, to) => Object.entries(days).reduce((a, [k, x]) => (+k >= from && +k <= to ? a + energyOf(x) : a), 0);
  // 自己這一週加了幾點（結算畫面比較前後差幾點）
  function mine(state, now = Date.now()) {
    const to = dayOf(now);
    return sum(pack(state, now).days, monday(to), to);
  }

  const goals = (n) => GOALS.map((g) => Math.max(5, Math.ceil((n * g) / 5) * 5));

  /* 一個班的看板。members＝[{ email, name }]（老師從 Classroom 建立的名單）、docs＝[{ email, json }]、me＝自己的帳號。
     回傳 { week 這週能量, last 上週能量, goals 三個門檻, got 到了幾個, next 下一個門檻, mine, helpers: [這週出過力的 { name, me }],
            place 這週的地點, wall: [{ mon 那週的星期一, got 幾面旗子, place }]（這學期升過旗的週次，不含這週，新的在前）, flags 這學期一共升了幾面（含這週）,
            news: [{ name, me, day, ago 幾天前, d, b: [[書, 過關, 精熟, 徽章]] }]（新的在前，同一天照名單順序） } */
  function board(members, docs, me, books, now = Date.now()) {
    const to = dayOf(now), mon = monday(to), term = termStart(mon), got = new Map(), weeks = {};
    const older = (x) => Object.values(x).reduce((a, n) => a + n, 0);
    for (const x of docs) {                              // 同一個帳號有兩份（帳號重建過）：取多的那一份
      const days = read(x.json, books, now), w = readWeeks(x.json, now), old = got.get(x.email);
      if (!old || sum(days, mon - 7, to) + older(w) > sum(old.days, mon - 7, to) + older(old.w)) got.set(x.email, { days, w });
    }
    const out = { week: 0, last: 0, goals: goals(members.length), mine: 0, helpers: [], news: [], place: placeOf(mon), wall: [], flags: 0 };
    for (const m of members) {                           // 照名單走：已經轉走的人不算
      if (!got.has(m.email)) continue;
      const { days, w: past } = got.get(m.email);
      for (const [k, n] of Object.entries(past)) weeks[k] = (weeks[k] || 0) + n;
      const w = sum(days, mon, to), self = m.email === me;
      out.week += w;
      out.last += sum(days, mon - 7, mon - 1);
      if (self) out.mine = w;
      if (w) out.helpers.push({ name: m.name, me: self });
      for (const [k, x] of Object.entries(days)) {
        out.news.push({ name: m.name, me: self, day: +k, ago: to - k, d: x.d, b: Object.entries(x.b).map(([id, v]) => [id, ...v]) });
      }
    }
    out.news = out.news.sort((a, b) => b.day - a.day).slice(0, NEWS);
    const flagsAt = (n) => out.goals.filter((g) => n >= g).length;
    out.got = flagsAt(out.week);
    if (mon - 7 >= term) weeks[mon - 7] = out.last;
    out.wall = Object.keys(weeks).map(Number).sort((a, b) => b - a).map((k) => ({ mon: k, got: flagsAt(weeks[k]), place: placeOf(k) })).filter((x) => x.got);
    out.flags = out.wall.reduce((a, x) => a + x.got, out.got);
    out.next = out.goals[out.got] || 0;
    return out;
  }

  window.OurClass = { GOALS, PLACES, dayOf, monday, termStart, placeOf, pack, read, mine, goals, board };
})();
