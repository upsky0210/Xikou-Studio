/* 老師頁的統計（2026-12-19）：只算、不碰畫面和雲端，測試在 tools/teacher-test.mjs。
   學生＝{ name, email, s: 進度（沒登入玩過就是 null）, at: 最後存檔 }。「過關」「精熟」「錯題」的意思和遊戲裡一樣，都問 js/engine.js。 */
(function () {
  const E = window.Engine;
  const levelsOf = (book) => book.levels.filter(E.playable);
  const saved = (s, bookId, levelId) => { const b = s && s.books && s.books[bookId]; return (b && b.levels && b.levels[levelId]) || null; };

  /* 一位學生的一關：{ done, star, ok 答對過幾題, first 第一次就答對幾題, total, doneAt, starAt }。
     starAt：舊進度過關時就達到精熟的，沒有另外記時間，用過關時間。 */
  function cell(s, bookId, level) {
    const l = saved(s, bookId, level.id), total = level.q.length;
    if (!l) return { done: false, star: false, ok: 0, first: 0, total, doneAt: 0, starAt: 0 };
    const x = E.levelSummary(s, bookId, level);
    return { done: !!x.done, star: x.star, ok: x.okCount, first: x.firstCount, total, doneAt: x.done ? l.doneAt || 0 : 0, starAt: x.star ? l.starAt || l.doneAt || 0 : 0 };
  }

  // 一位學生的一本書：{ levels 全部幾關, done 過關, star 精熟, wrong 還沒學會的錯題, last 最近一次過關的時間 }
  function bookSum(s, book) {
    const ls = levelsOf(book), out = { levels: ls.length, done: 0, star: 0, wrong: 0, last: 0 };
    if (!s) return out;
    for (const l of ls) {
      const c = cell(s, book.id, l);
      if (c.done) out.done++;
      if (c.star) out.star++;
      out.last = Math.max(out.last, c.doneAt);
    }
    const r = E.reviewList(s, book);
    out.wrong = r.due.length + r.later.length;
    return out;
  }

  /* 檢查作業：zones＝選了哪幾區（區域索引）、until＝到什麼時候為止（毫秒，0＝不限）、kind＝'done' 過關或 'star' 精熟。
     每位學生回傳 { st, got 完成幾關, need 共幾關, ok 全部完成, late 過了期限才完成的關數 } */
  function homework(students, book, zones, until, kind) {
    const ls = levelsOf(book).filter((l) => zones.includes(l.z));
    return students.map((st) => {
      let got = 0, late = 0;
      for (const l of ls) {
        const c = cell(st.s, book.id, l);
        if (!(kind === 'star' ? c.star : c.done)) continue;
        if (until && (kind === 'star' ? c.starAt : c.doneAt) > until) late++; else got++;
      }
      return { st, got, late, need: ls.length, ok: ls.length > 0 && got === ls.length };
    });
  }

  /* 全班最多人第一次就答錯的題目：至少 min 個人答錯才列，答錯的人多的在前、一樣多就看比例。
     回傳 [{ level, no 第幾關, i 第幾題（0 起算）, wrong 幾人答錯, n 幾人答過 }] */
  function missed(students, book, max = 10, min = 2) {
    const out = [];
    book.levels.forEach((level, k) => {
      if (!E.playable(level)) return;
      level.q.forEach((_, i) => {
        let wrong = 0, n = 0;
        for (const st of students) {
          const l = saved(st.s, book.id, level.id), q = l && l.q && l.q[i];
          if (!q || (q.first !== true && q.first !== false)) continue;
          n++;
          if (q.first === false) wrong++;
        }
        if (wrong >= min) out.push({ level, no: k + 1, i, wrong, n });
      });
    });
    return out.sort((a, b) => b.wrong - a.wrong || b.wrong / b.n - a.wrong / a.n).slice(0, max);
  }

  // 這個班主要在用哪一款教材：過關數最多的那一款；都還沒過關就回傳第一款
  function mainShelf(students, shelves, books) {
    const n = {};
    for (const st of students) {
      for (const b of books) {
        const x = st.s && st.s.books && st.s.books[b.id];
        for (const l of Object.values((x && x.levels) || {})) if (l.done) n[b.shelf] = (n[b.shelf] || 0) + 1;
      }
    }
    return shelves.slice().sort((a, b) => (n[b.id] || 0) - (n[a.id] || 0))[0].id;
  }

  // 學生網域的姓和名都填了全名，Classroom 的 fullName 會變成「王小明王小明」：重複的只留一次（和 3D 校園的老師頁一樣）
  function cleanName(n) {
    const f = String((n && n.fullName) || '').trim(), h = f.length / 2;
    if (f.length >= 4 && Number.isInteger(h) && f.slice(0, h) === f.slice(h)) return f.slice(0, h);
    if (n && n.givenName && n.givenName === n.familyName) return n.givenName;
    return f;
  }
  const maskName = (n) => { const a = [...n]; return a.length < 2 ? n : a.length === 2 ? a[0] + '○' : a[0] + '○'.repeat(a.length - 2) + a[a.length - 1]; };

  // 新名單和舊名單比：{ add: [多了誰], gone: [少了誰] }
  function diff(old, now) {
    const a = new Set(old.map((m) => m.email)), b = new Set(now.map((m) => m.email));
    return { add: now.filter((m) => !a.has(m.email)), gone: old.filter((m) => !b.has(m.email)) };
  }

  /* ---------- 全校總覽（admin.html，2026-12-26） ---------- */
  const isStudent = (email) => /@st\.skps\.tp\.edu\.tw$/.test(email);
  // 那一刻在哪一週：台灣時間那一週星期一是第幾天（和 js/our-class.js 一樣）
  const weekOf = (ms) => { const d = Math.floor((ms + 8 * 3600000) / 86400000); return d - ((d + 3) % 7); };

  /* docs＝全部的進度 [{ email, name, s, at }]、classes＝老師們建立的班級、books＝載入好的課本。
     - 進度跟著學生帳號，一人一份：同一班被好幾位老師各建一次，學生也只算一次。
     - 同名的班級併成一班（courses＝併了哪幾門課）；一位學生可以在好幾個不同名的班。
     - 教師網域的帳號、me（正在看的管理員）不算學生。
     回傳 { people, classes, weeks, books, others 幾個不是學生的帳號 }
       people：[{ email, name, s, at, classes: [班名], played, done, star, week 這週過幾關, books: { 書: { done, star, week, wrong } } }] */
  function school(docs, classes, books, { now = Date.now(), me = '', weeks = 8 } = {}) {
    const ppl = new Map(), rooms = new Map(), thisWeek = weekOf(now);
    const add = (email, name) => { let p = ppl.get(email); if (!p) ppl.set(email, p = { email, name, s: null, at: 0, classes: [] }); return p; };
    for (const c of classes) {
      const name = String(c.name || '').trim();
      if (!rooms.has(name)) rooms.set(name, { name, courses: [], emails: new Set() });
      const r = rooms.get(name);
      r.courses.push({ section: c.section || '', by: c.by || '', open: !!c.open });
      for (const m of c.members) {
        if (!isStudent(m.email) || m.email === me) continue;
        r.emails.add(m.email);
        const p = add(m.email, m.name);
        if (!p.classes.includes(name)) p.classes.push(name);
      }
    }
    let others = 0;
    for (const d of docs) {
      if (!isStudent(d.email) || d.email === me) { others++; continue; }
      const p = add(d.email, cleanName({ fullName: d.name }) || d.email.split('@')[0]);
      p.s = d.s; p.at = d.at;
    }
    const wk = Array.from({ length: weeks }, (_, i) => ({ mon: thisWeek - 7 * i, who: 0, levels: 0 }));
    const sums = new Map(books.map((b) => [b.id, { id: b.id, who: 0, done: 0, star: 0, week: 0 }]));
    for (const p of ppl.values()) {
      Object.assign(p, { played: false, done: 0, star: 0, week: 0, books: {} });
      if (!p.s) continue;
      const per = new Map();       // 哪一週過了幾關
      for (const b of books) {
        const x = { done: 0, star: 0, week: 0 };
        let tried = false;
        for (const l of levelsOf(b)) {
          const kept = saved(p.s, b.id, l.id);
          if (!kept) continue;
          const c = cell(p.s, b.id, l);
          if (c.done || (kept.q || []).some((q) => q.ok || q.first === true || q.first === false)) tried = true;
          if (c.star) x.star++;
          if (!c.done) continue;
          x.done++;
          if (!c.doneAt) continue;
          const w = weekOf(c.doneAt);
          per.set(w, (per.get(w) || 0) + 1);
          if (w === thisWeek) x.week++;
        }
        if (!tried) continue;
        const t = sums.get(b.id);
        p.books[b.id] = x; p.played = true; t.who++;
        for (const k of ['done', 'star', 'week']) { p[k] += x[k]; t[k] += x[k]; }
      }
      for (const w of wk) if (per.has(w.mon)) { w.who++; w.levels += per.get(w.mon); }
    }
    const people = [...ppl.values()], tally = (name, list, courses) => ({ name, courses, total: list.length, played: list.filter((p) => p.played).length,
      active: list.filter((p) => p.week).length, week: list.reduce((a, p) => a + p.week, 0), done: list.reduce((a, p) => a + p.done, 0), star: list.reduce((a, p) => a + p.star, 0) });
    const byName = (a, b) => a.name.localeCompare(b.name, 'zh-Hant', { numeric: true });
    return { people, others, weeks: wk, books: [...sums.values()],
      classes: [...rooms.values()].map((r) => tally(r.name, [...r.emails].map((e) => ppl.get(e)), r.courses)).sort(byName),
      loose: tally('', people.filter((p) => !p.classes.length), []), all: tally('', people, []) };
  }

  window.ClassStats = { school, weekOf, isStudent, levelsOf, cell, bookSum, homework, missed, mainShelf, cleanName, maskName, diff };
})();
