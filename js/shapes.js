/* 花窗工坊：六上數學第 12 關「複合圖形的面積」的挑戰關（試玩版，2026-12-26）。網址加 ?fill=1 才有，頁面是 #/x/mn6/mn6-12。
   玩法：看著花窗的圖，決定哪幾塊「加上」、哪幾塊「挖掉」，按「做做看」真的疊給你看；做對了再算面積（用 js/fill.js 的數字鍵盤）。
   - 圖形照課本 p.88～91 有的種類，數字自編，每次隨機。一次 3 回合，由淺到深（EASY、MID、HARD 各抽一個）。
   - 對圖形的方法：每一點「加上」算 +1、「挖掉」算 -1，全部加起來要和花窗一樣。所以葉形用「兩個 1/4 圓－正方形」或
     「兩個 1/4 圓－兩個三角形」都對。形狀不同但面積一定相等的做法（把凸出去的半圓補進缺口）也算對。
   - 每回合 3 顆工匠星：完成、圖形第一次就做對、面積第一次就算對。不倒數、不加 EXP、不記進進度。
   改了要跑 node tools/shapes-test.mjs，最後印「花窗測試全部通過」。 */
(function () {
  const PI = 3.14, fix = (x) => Number(x.toFixed(4));

  /* ---------- 小塊 ---------- 座標單位是公分，y 往下。has＝這一點在不在裡面；r、p＝面積寫成 r＋p×圓周率 */
  const rect = (x, y, w, h) => ({
    kind: 'rect', r: w * h, p: 0, has: (a, b) => a > x && a < x + w && b > y && b < y + h,
    path: `M${x} ${y}h${w}v${h}h${-w}Z`,
    name: w === h ? '正方形' : '長方形', size: w === h ? `邊長 ${w} 公分` : `長 ${Math.max(w, h)}、寬 ${Math.min(w, h)} 公分`, calc: `${Math.max(w, h)}×${Math.min(w, h)}`,
  });
  // 1/4 圓：圓心 (cx, cy)，往 sx（1 右、-1 左）、sy（1 下、-1 上）張開
  const quarter = (cx, cy, r, sx, sy) => ({
    kind: 'quarter', r: 0, p: r * r / 4, has: (a, b) => (a - cx) * sx > 0 && (b - cy) * sy > 0 && (a - cx) ** 2 + (b - cy) ** 2 < r * r,
    path: `M${cx} ${cy}L${cx + sx * r} ${cy}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${cx} ${cy + sy * r}Z`,
    name: '{{1/4}} 圓', size: `半徑 ${r} 公分`, calc: `${r}×${r}×3.14×{{1/4}}`,
  });
  // 半圓：圓心在直徑中間，dir 是鼓起來的方向
  const semi = (cx, cy, r, dir) => {
    const v = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[dir], flat = v[0] === 0;
    const [x1, y1, x2, y2] = flat ? [cx - r, cy, cx + r, cy] : [cx, cy - r, cx, cy + r];
    return {
      kind: 'semi', r: 0, p: r * r / 2, has: (a, b) => (a - cx) * v[0] + (b - cy) * v[1] > 0 && (a - cx) ** 2 + (b - cy) ** 2 < r * r,
      path: `M${x1} ${y1}A${r} ${r} 0 0 ${dir === 'u' || dir === 'r' ? 1 : 0} ${x2} ${y2}Z`,
      name: '半圓', size: `直徑 ${2 * r} 公分`, calc: `${r}×${r}×3.14×{{1/2}}`,
    };
  };
  const tri = (pts, base, high, right) => {
    const side = (i, a, b) => { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % 3]; return (x2 - x1) * (b - y1) - (y2 - y1) * (a - x1); };
    return {
      kind: 'tri', r: base * high / 2, p: 0, has: (a, b) => { const s = [0, 1, 2].map((i) => side(i, a, b)); return s.every((v) => v > 0) || s.every((v) => v < 0); },
      path: 'M' + pts.map((q) => q.join(' ')).join('L') + 'Z',
      name: right ? '直角三角形' : '三角形', size: base === high ? `底和高都是 ${base} 公分` : `底 ${base}、高 ${high} 公分`, calc: `${base}×${high}÷2`,
    };
  };

  /* ---------- 花窗 ---------- plus 加上、minus 挖掉（拼得出花窗的一種做法）；decoy 是用不到的；
     dims：標長度 [起點 x, y, 終點 x, y, 數字, 往哪邊移 x, y] */
  const FIGS = {
    corner: { nums: [[8], [12], [20]], make: (s) => ({ box: [0, 0, s, s],
      plus: [rect(0, 0, s, s)], minus: [quarter(0, s, s, 1, -1)], decoy: [tri([[0, 0], [s, s], [0, s]], s, s, true), semi(s / 2, s, s / 2, 'u')],
      dims: [[0, s, s, s, s, 0, 1], [0, 0, 0, s, s, -1, 0]] }) },
    ring: { nums: [[10, 4], [12, 8], [20, 8]], make: (R, r) => ({ box: [0, 0, R, R],
      plus: [quarter(0, R, R, 1, -1)], minus: [quarter(0, R, r, 1, -1)], decoy: [quarter(0, R, R - r, 1, -1), tri([[0, 0], [R, R], [0, R]], R, R, true)],
      dims: [[0, 0, 0, R, R, -1, 0], [0, R, r, R, r, 0, 1]] }) },
    slice: { nums: [[6], [12], [20]], make: (r) => ({ box: [0, 0, r, r],
      plus: [quarter(0, r, r, 1, -1)], minus: [tri([[0, 0], [r, r], [0, r]], r, r, true)], decoy: [rect(0, 0, r, r), quarter(0, r, r / 2, 1, -1)],
      dims: [[0, 0, 0, r, r, -1, 0], [0, r, r, r, r, 0, 1]] }) },
    waist: { nums: [[16, 8], [20, 12], [12, 4]], make: (w, h) => ({ box: [0, 0, w, h],
      plus: [rect(0, 0, w, h)], minus: [semi(0, h / 2, h / 2, 'r'), semi(w, h / 2, h / 2, 'l')], decoy: [quarter(0, h, h / 2, 1, -1), tri([[0, 0], [0, h], [h, h]], h, h, true)],
      dims: [[0, h, w, h, w, 0, 1], [0, 0, 0, h, h, -1, 0]] }) },
    track: { nums: [[10, 8], [12, 6], [20, 10]], make: (w, h) => ({ box: [-h / 2, 0, w + h, h],
      plus: [rect(0, 0, w, h), semi(0, h / 2, h / 2, 'l'), semi(w, h / 2, h / 2, 'r')], minus: [], decoy: [rect(-h / 2, 0, w + h, h), semi(0, h / 2, h / 2, 'r')],
      dims: [[0, h, w, h, w, 0, 1], [-h / 2, 0, -h / 2, h, h, -1, 0]] }) },
    tent: { nums: [[6], [8], [10]], make: (r) => ({ box: [0, 0, 2 * r, r],
      plus: [semi(r, r, r, 'u')], minus: [tri([[0, r], [2 * r, r], [r, 0]], 2 * r, r, false)], decoy: [rect(0, 0, 2 * r, r), quarter(r, r, r, 1, -1)],
      dims: [[0, r, 2 * r, r, 2 * r, 0, 1]] }) },
    twin: { nums: [[12, 4], [20, 6], [10, 2]], make: (s, r) => ({ box: [0, 0, s, s],
      plus: [rect(0, 0, s, s)], minus: [quarter(0, 0, r, 1, 1), quarter(s, s, r, -1, -1)], decoy: [rect(0, 0, r, r), tri([[0, 0], [r, 0], [0, r]], r, r, true)],
      dims: [[0, s, s, s, s, 0, 1], [0, 0, r, 0, r, 0, -1]] }) },
    leaf: { nums: [[6], [8], [20]], make: (s) => ({ box: [0, 0, s, s],
      plus: [quarter(0, s, s, 1, -1), quarter(s, 0, s, -1, 1)], minus: [rect(0, 0, s, s)], decoy: [tri([[0, 0], [s, s], [0, s]], s, s, true), tri([[0, 0], [s, s], [s, 0]], s, s, true)],
      dims: [[0, s, s, s, s, 0, 1], [0, 0, 0, s, s, -1, 0]] }) },
    move: { nums: [[8, 12], [6, 10], [10, 16]], make: (w, h) => ({ box: [0, 0, w, h + w / 2],
      plus: [rect(0, 0, w, h), semi(w / 2, h, w / 2, 'd')], minus: [semi(w / 2, 0, w / 2, 'd')], decoy: [rect(0, h - w, w, w), quarter(0, h, w, 1, -1)],
      dims: [[0, 0, w, 0, w, 0, -1], [0, 0, 0, h, h, -1, 0]] }) },
  };
  const ROUNDS = [['corner', 'ring', 'slice'], ['waist', 'track', 'tent', 'twin'], ['leaf', 'move']];      // EASY、MID、HARD

  /* ---------- 規則（沒有畫面，測試用得到） ---------- */
  const build = (id, nums) => {
    const f = FIGS[id].make(...nums);
    return { id, nums, box: f.box, dims: f.dims, plus: f.plus, minus: f.minus, cards: [...f.plus, ...f.minus, ...f.decoy],
      goal: [...f.plus.map((p) => ({ p, s: 1 })), ...f.minus.map((p) => ({ p, s: -1 }))] };
  };
  // picks：[{ p 小塊, s 1 加上／-1 挖掉 }]。這一點疊了幾層
  const layers = (picks, x, y) => picks.reduce((n, k) => n + (k.p.has(x, y) ? k.s : 0), 0);
  const exact = (picks) => picks.reduce((t, k) => [t[0] + k.s * k.p.r, t[1] + k.s * k.p.p], [0, 0]);
  const area = (picks) => { const [r, p] = exact(picks); return fix(r + p * PI); };

  /* 做出來的和花窗一不一樣：{ ok, moved, why }。moved＝形狀不同但面積相等（移補）；
     why＝哪裡不一樣：miss 少一塊、extra 多一塊、both 又多又少、hole 挖到沒有東西的地方、twice 疊了兩層 */
  function check(fig, picks) {
    const [bx, by, bw, bh] = fig.box, N = 120, n = { miss: 0, extra: 0, hole: 0, twice: 0 };
    let odd = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x = bx + bw * (i + 0.437) / N, y = by + bh * (j + 0.571) / N;
      const v = layers(picks, x, y), want = layers(fig.goal, x, y);
      if (v < 0 || v > 1) odd++;
      if (v === want) continue;
      n[v < 0 ? 'hole' : v > 1 ? 'twice' : v < want ? 'miss' : 'extra']++;
    }
    const bad = Object.values(n).reduce((a, b) => a + b, 0);
    if (!bad) return { ok: true, moved: false, why: '' };
    const a = exact(picks), b = exact(fig.goal);
    if (!odd && Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9) return { ok: true, moved: true, why: '' };
    return { ok: false, moved: false, why: n.hole ? 'hole' : n.twice ? 'twice' : n.extra && n.miss ? 'both' : n.extra ? 'extra' : 'miss' };      // 紅色、深色最看得出來，先說
  }
  const WHY = {
    miss: '少了一塊。虛線裡面，還有塗色的地方沒做出來。',
    extra: '多了一塊。花窗上空白的地方，現在還有顏色。',
    both: '有的地方多了，有的地方少了。先找找看，花窗是從哪一塊大的圖形變來的？',
    hole: '紅色的地方本來就沒有東西，不能再挖。',
    twice: '深色的地方疊了兩層，會多算一次。要再挖掉一層。',
  };

  // 算面積時常見的錯：數 → 要說的話（不說出正解）
  function misses(picks) {
    const want = area(picks), out = {};
    const add = (v, say) => { v = fix(v); if (v > 0 && v !== want && !(v in out)) out[v] = say; };
    const sum = (f) => picks.reduce((t, k) => t + k.s * f(k.p, k), 0), val = (p) => p.r + p.p * PI;
    const has = (kind) => picks.some((k) => k.p.kind === kind), minus = picks.filter((k) => k.s < 0);
    if (minus.length) {
      add(sum((p, k) => (k.s > 0 ? val(p) : 0)), '這只有加上的部分，還沒減掉挖掉的。');
      add(sum((p, k) => k.s * val(p)), '全部都加起來了。挖掉的要用減的。');
      if (minus.length > 1) add(sum((p, k) => (k === minus[1] ? 0 : val(p))), '只減掉一塊。一共挖掉幾塊？');
    }
    if (has('tri')) add(sum((p) => (p.kind === 'tri' ? 2 : 1) * val(p)), '三角形的面積是底×高，再除以多少？');
    if (has('quarter')) add(sum((p) => p.r + p.p * PI * (p.kind === 'quarter' ? 4 : 1)), '你算成整個圓了。這一塊是幾分之幾圓？');
    if (has('semi')) {
      add(sum((p) => p.r + p.p * PI * (p.kind === 'semi' ? 2 : 1)), '你算成整個圓了。半圓要再乘以幾分之幾？');
      add(sum((p) => p.r + p.p * PI * (p.kind === 'semi' ? 4 : 1)), '半圓標的是直徑。半徑是多少？');
    }
    for (const k of picks) if (picks.length > 1) add(val(k.p), '這只是其中一塊的面積，還沒算完。');
    return out;
  }
  const pickOne = (a, rnd) => a[Math.floor(rnd() * a.length)];
  // 出 3 回合；last＝上一次出過的花窗，盡量不重複
  const deal = (last, rnd = Math.random) => ROUNDS.map((ids) => {
    const fresh = ids.filter((x) => !(last || []).includes(x)), id = pickOne(fresh.length ? fresh : ids, rnd);
    return build(id, pickOne(FIGS[id].nums, rnd));
  });

  /* ---------- 畫圖 ---------- */
  const viewOf = (fig) => { const [x, y, w, h] = fig.box, s = Math.max(w, h) * 1.6; return [x + w / 2 - s / 2, y + h / 2 - s / 2, s]; };
  const outline = (fig) => fig.goal.map((k) => k.p.path).join('');
  // 花窗的虛線和長度
  function guide(fig, dims) {
    const [vx, vy, s] = viewOf(fig), fs = s * 0.088, gap = s * 0.055, t = s * 0.018;
    const marks = !dims ? '' : fig.dims.map(([x1, y1, x2, y2, n, ox, oy]) => {
      const a = [x1 + ox * gap, y1 + oy * gap], b = [x2 + ox * gap, y2 + oy * gap], tx = (a[0] + b[0]) / 2 + ox * fs * 0.8, ty = (a[1] + b[1]) / 2 + oy * fs * 0.75;
      return `<path class="dim" d="M${a}L${b}M${a[0] - ox * t} ${a[1] - oy * t}L${a[0] + ox * t} ${a[1] + oy * t}M${b[0] - ox * t} ${b[1] - oy * t}L${b[0] + ox * t} ${b[1] + oy * t}"/><text x="${tx}" y="${ty}" font-size="${fs}">${n}</text>`;
    }).join('');
    return `<svg viewBox="${vx} ${vy} ${s} ${s}" aria-hidden="true"><path class="dash" d="${outline(fig)}"/>${marks}</svg>`;
  }
  const mini = (fig, p) => {
    const [x, y, w, h] = fig.box, s = Math.max(w, h) * 1.1;
    return `<svg class="mini" viewBox="${x + w / 2 - s / 2} ${y + h / 2 - s / 2} ${s} ${s}" aria-hidden="true"><path class="dash" d="${outline(fig)}"/><path class="solid" d="${p.path}"/></svg>`;
  };
  // 照層數上色：1 層金色、2 層以上深橘、挖過頭紅色；每個像素取 4 點，邊緣才平滑
  const INK = (v) => (v < 0 ? [226, 58, 77] : v > 1 ? [176, 84, 0] : [255, 190, 60]);
  function paint(cv, fig, picks) {
    const N = cv.width, g = cv.getContext('2d'), im = g.createImageData(N, N), [vx, vy, s] = viewOf(fig);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      let n = 0, c = [0, 0, 0];
      for (const [dx, dy] of [[0.27, 0.23], [0.77, 0.27], [0.23, 0.73], [0.73, 0.77]]) {
        const v = layers(picks, vx + s * (i + dx) / N, vy + s * (j + dy) / N);
        if (v) { const k = INK(v); n++; c = [c[0] + k[0], c[1] + k[1], c[2] + k[2]]; }
      }
      if (n) im.data.set([c[0] / n, c[1] / n, c[2] / n, 255 * n / 4], (j * N + i) * 4);
    }
    g.putImageData(im, 0, 0);
  }

  /* ---------- 畫面 ---------- t：{ esc, rich, ICON, back 回哪裡, confetti }，由 js/ui.js 傳進來 */
  function open(root, t) {
    const { esc, rich, ICON } = t, Fill = window.Fill, $ = (s) => root.querySelector(s), wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let rounds, at, stars, st, last = [];
    const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const start = () => { rounds = deal(last); last = rounds.map((f) => f.id); at = 0; stars = [0, 0, 0]; enter(); };
    const enter = () => { const f = rounds[at]; st = { fig: f, cards: mix(f.cards), sign: new Map(), builds: [], tried: [], text: '', step: 'build', help: 0 }; draw(); window.scrollTo(0, 0); };
    const picks = () => st.cards.filter((p) => st.sign.get(p)).map((p) => ({ p, s: st.sign.get(p) })).sort((a, b) => b.s - a.s);     // 先加上、再挖掉
    const eq = (ps, val) => ps.map((k, i) => `${k.s < 0 ? '－' : i ? '＋' : ''}${rich(k.p.name)}${val ? ` <b>${fix(k.p.r + k.p.p * PI)}</b>` : ''}`).join(' ');
    const starRow = (n) => `<span class="sh-stars" role="img" aria-label="${n} 顆工匠星，共 3 顆">${[0, 1, 2].map((k) => `<i class="${k < n ? 'on' : ''}">★</i>`).join('')}</span>`;

    function shell(inner) {
      root.innerHTML = `<div class="play shapes"><div class="qbar"><button class="btn" id="shQuit" type="button">${ICON.back} 離開</button>
        <div class="qtitle"><span><small>第 12 關 · 挑戰關（試玩版）</small><b>花窗工坊</b></span></div>
        <span class="sh-dots" role="img" aria-label="第 ${Math.min(at + 1, 3)} 回合，共 3 回合">${[0, 1, 2].map((k) => `<i class="${k < at ? 'done' : k === at ? 'now' : ''}"></i>`).join('')}</span></div>
        <section class="win qcard">${inner}</section></div>`;
      $('#shQuit').onclick = () => { location.hash = t.back; };
    }
    const stage = () => `<div class="sh-stage">
        <figure><figcaption>要做的花窗</figcaption><div class="sh-pic"><canvas id="shGoal" width="360" height="360"></canvas>${guide(st.fig, true)}</div></figure>
        <figure><figcaption id="shCap">你做的</figcaption><div class="sh-pic mine"><canvas id="shMine" width="360" height="360"></canvas>${guide(st.fig, false)}</div></figure></div>
      <p class="sh-unit">單位：公分。塗色的部分就是花窗。</p>`;

    function draw() {
      const f = st.fig, ps = picks();
      if (st.step === 'build') {
        shell(`<div class="ribbon">第 ${at + 1} 回合</div>${stage()}
          <div class="sh-say" id="shSay" aria-live="polite"></div>
          <p class="stem">哪幾塊要<b class="sh-add">加上</b>？哪幾塊要<b class="sh-cut">挖掉</b>？</p>
          <ul class="sh-cards">${st.cards.map((p, k) => `<li>${mini(f, p)}<span class="nm"><b>${rich(p.name)}</b><small>${esc(p.size)}</small></span>
            <button class="sh-sign add" data-k="${k}" data-s="1" type="button" aria-pressed="false">＋<small>加上</small></button>
            <button class="sh-sign cut" data-k="${k}" data-s="-1" type="button" aria-pressed="false">－<small>挖掉</small></button></li>`).join('')}</ul>
          <p class="sh-note">有些用不到，不要選。</p>
          <button class="btn gold big wide" id="shGo" type="button">${ICON.sword} 做做看</button>`);
        const signs = [...root.querySelectorAll('.sh-sign')];
        const show = () => signs.forEach((b) => { const on = st.sign.get(st.cards[+b.dataset.k]) === +b.dataset.s; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        signs.forEach((b) => { b.onclick = () => {
          const p = st.cards[+b.dataset.k], s = +b.dataset.s;
          st.sign.set(p, st.sign.get(p) === s ? 0 : s);
          show(); paint($('#shMine'), f, []); $('#shCap').textContent = '你做的'; $('#shSay').className = 'sh-say'; $('#shSay').textContent = '';     // 改了就要重新做，先在腦中想
        }; });
        show();
        $('#shGo').onclick = tryBuild;
      } else {
        const done = st.step === 'done', ans = area(ps);
        const spec = { pre: exact(ps)[1] ? '約' : '', unit: '平方公分', miss: misses(ps) }, q = { stem: '', answer: String(ans) };
        const lines = st.help ? `<ul class="sh-calc">${ps.map((k) => `<li><i class="${k.s > 0 ? 'add' : 'cut'}">${k.s > 0 ? '＋' : '－'}</i>${rich(k.p.name)}：${rich(k.p.calc)}${st.help > 1 || done ? `＝<b>${fix(k.p.r + k.p.p * PI)}</b>` : ''}</li>`).join('')}</ul>` : '';
        shell(`<div class="ribbon${done ? ' gold' : ''}">第 ${at + 1} 回合</div>${stage()}
          ${st.moved && !done ? '<div class="fb ok"><b>好眼力！</b><span class="sub">把凸出去的半圓移進缺口，就變成長方形，面積一樣大。</span></div>' : ''}
          <p class="stem">${done ? '花窗完成了！' : '做對了！'}塗色部分＝${eq(ps, done)}${done ? `＝<b>${ans}</b> 平方公分` : `，面積${spec.pre ? '大約' : ''}是多少？${ps.some((k) => k.p.p) ? '（圓周率用 3.14）' : ''}`}</p>
          ${done ? '' : Fill.html({ spec, q, text: st.text, solved: false, tried: st.tried, hold: false, must: false, just: st.just || '' }, esc)}
          ${done ? `<div class="sh-done">${starRow(stars[at])}<small>${stars[at] === 3 ? '圖形和面積都是第一次就對！' : '完成、圖形第一次就對、面積第一次就對，各一顆星。'}</small></div>` : ''}
          ${done ? '' : `<div class="sh-help">${lines}${st.tried.length && st.help < 2 ? `<button class="btn hintbtn" id="shHelp" type="button">${ICON.bulb} ${st.help ? '看每一塊的面積' : '看每一塊怎麼算'}</button>` : ''}</div>`}
          ${done ? `<div class="nextrow"><button class="btn gold big" id="shNext" type="button">${at < 2 ? '下一個花窗' : '看成果'} ${ICON.go}</button></div>` : ''}`);
        paint($('#shMine'), f, ps);
        if (done) $('#shNext').onclick = () => { at++; if (at < 3) enter(); else finish(); };
        else {
          const box = $('#fillBox'), tip = $('#fillTip'), help = $('#shHelp');
          root.querySelectorAll('.padkey').forEach((b) => { b.onclick = () => { st.text = box.textContent = Fill.press(box.textContent, b.dataset.key); }; });
          if (help) help.onclick = () => { st.help++; st.just = ''; draw(); };
          $('#fillGo').onclick = () => {
            const j = Fill.judge(q, box.textContent, st.tried);
            if (j.kind === 'ok') { stars[at] = 1 + (st.builds.length === 1) + (st.tried.length === 0); st.step = 'done'; draw(); window.scrollTo(0, 0); t.confetti(30); }
            else if (j.kind === 'no') { st.tried.push(String(Number(box.textContent))); st.text = ''; st.just = 'shake'; draw(); }
            else { tip.textContent = Fill.TIP[j.kind]; tip.classList.add('warn'); }
          };
        }
      }
      paint($('#shGoal'), f, f.goal);
    }

    async function tryBuild() {
      const me = st, cv = $('#shMine'), f = st.fig, ps = picks(), say = $('#shSay'), key = st.cards.map((p) => st.sign.get(p) || 0).join();
      const tell = (cls, html) => { say.className = 'sh-say ' + cls; say.innerHTML = html; };
      if (!ps.length) return tell('no', '先選一塊來加上。');
      if (st.builds.includes(key)) return tell('no', '這樣剛才做過了，換一塊試試看。');
      st.builds.push(key);
      root.querySelectorAll('.sh-sign, #shGo').forEach((b) => { b.disabled = true; });
      $('.sh-stage').scrollIntoView({ block: 'center', behavior: 'smooth' });
      tell('', '');
      paint($('#shMine'), f, []);
      for (let i = 1; i <= ps.length; i++) {             // 一塊一塊疊給他看
        await wait(i === 1 ? 350 : 700);
        if (st !== me || !cv.isConnected) return;
        paint($('#shMine'), f, ps.slice(0, i));
        $('#shCap').innerHTML = `${ps[i - 1].s > 0 ? '加上' : '挖掉'} ${rich(ps[i - 1].p.name)}`;
      }
      await wait(700);
      if (st !== me || !cv.isConnected) return;
      const r = check(f, ps);
      if (r.ok) { st.step = 'area'; st.moved = r.moved; st.just = ''; draw(); return; }
      $('#shCap').textContent = '還不一樣';
      root.querySelectorAll('.sh-sign, #shGo').forEach((b) => { b.disabled = false; });
      tell('no', `<b>還不一樣。</b>${WHY[r.why]}`);
    }

    function finish() {
      const n = stars.reduce((a, b) => a + b, 0);
      shell(`<div class="ribbon gold">${ICON.trophy} 花窗完成！</div><h2 class="sh-total">${n}／9 顆工匠星</h2>
        <ul class="sh-list">${rounds.map((f, k) => `<li><span class="sh-pic small"><canvas width="160" height="160"></canvas>${guide(f, false)}</span>${starRow(stars[k])}</li>`).join('')}</ul>
        <p class="banner">${ICON.bulb}<span>${n === 9 ? '每一個都是第一次就對，太厲害了！' : '再玩一次，會換新的花窗和數字。'}挑戰關不加 EXP。</span></p>
        <div class="row sh-end"><a class="btn" href="${t.back}">${ICON.back} 回到第 12 關</a><button class="btn gold big" id="shAgain" type="button">${ICON.redo} 再玩一次</button></div>`);
      root.querySelectorAll('.sh-list canvas').forEach((c, k) => paint(c, rounds[k], rounds[k].goal));
      $('#shAgain').onclick = start;
      window.scrollTo(0, 0);
      t.confetti(90);
    }
    start();
  }

  const levels = ['mn6-12'];
  window.Shapes = { of: (level) => !!(window.Fill && window.Fill.ON && levels.includes(level.id)), open, FIGS, ROUNDS, build, check, area, exact, misses, layers, deal };
})();
