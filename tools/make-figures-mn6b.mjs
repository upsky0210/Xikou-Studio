// 產生六下數學（mn6b）題目用的圖（SVG）：node tools/make-figures-mn6b.mjs
// 圖上的長度和角度都從下面的資料算出來，不手繪；改了題目的數字，這裡也要跟著改，再跑一次。
// 輸出到 data/fig/，檔名 mn6b-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/mn6b/figs.html（這支程式會一起更新）。
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', GRID = '#cfcfcf', BLUE = '#1f5fc0', RED = '#d6452f', FILL = '#fbe3a1', SIDE = '#d8ebfb', SIDE2 = '#bcd9f2', GREEN = '#dff2d8';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100, rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" font-family="${FONT}" font-size="20" font-weight="700">\n<rect width="${f(w)}" height="${f(h)}" fill="#fff"/>\n${body}\n</svg>\n`;
const text = (x, y, s, anchor = 'middle', size = 20, fill = INK) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${size}" fill="${fill}">${s}</text>`;
const line = (x1, y1, x2, y2, stroke = INK, w = 2, extra = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const poly = (pts, fill = FILL, w = 2.5, extra = '') => `<polygon points="${pts.map((q) => `${f(q[0])},${f(q[1])}`).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const dash = (x1, y1, x2, y2, c = BLUE) => line(x1, y1, x2, y2, c, 2, 'stroke-dasharray="6 4"');
const rightMark = (x, y, dx, dy, s = 11) => `<polyline points="${f(x + dx * s)},${f(y)} ${f(x + dx * s)},${f(y + dy * s)} ${f(x)},${f(y + dy * s)}" fill="none" stroke="${RED}" stroke-width="2"/>`;
const figs = {};

/* 平放的柱體：pts 是前面的底面（公分，y 往上），k 一公分幾像素，往右上方斜 depth 像素；dims：[x, y, 文字, 靠哪邊]（公分座標） */
function prism({ pts, k, d = [92, -58], W, H, more = '', T = 0, h, unit = '公分' }) {
  const L = 62, base = 34 - d[1] + T + H * k, P = ([x, y]) => [L + x * k, base - y * k], D = ([x, y]) => [x + d[0], y + d[1]];
  const F = pts.map(P); let b = '';
  // 逆時針的點（y 往上）；邊的外側朝向斜的方向才看得到
  for (let i = 0; i < F.length; i++) { const p = F[i], q = F[(i + 1) % F.length], nx = -(q[1] - p[1]), ny = q[0] - p[0]; if (nx * d[0] + ny * d[1] > 0.01) b += poly([p, q, D(q), D(p)], Math.abs(p[0] - q[0]) < 1 ? SIDE2 : SIDE); }
  b += poly(F, FILL) + more_(more, P, k);
  const r = P(pts.filter((q) => q[1] === 0).reduce((a, q) => (q[0] > a[0] ? q : a)));  // 柱高標在前面底邊最右邊的點往後的那條邊旁
  b += text(r[0] + d[0] / 2 + 12, r[1] + d[1] / 2 + 14, String(h), 'start', 21, BLUE);
  const w = L + W * k + d[0] + 58, hh = base + 66;
  return svg(w, hh, b + text(w - 8, hh - 14, `（單位：${unit}）`, 'end', 16));
}
const more_ = (fn, P, k) => (typeof fn === 'function' ? fn(P, k) : fn);
const lab = (P, x, y, s, dx = 0, dy = 0, anchor = 'middle', c = BLUE) => { const [a, b] = P([x, y]); return text(a + dx, b + dy, s, anchor, 21, c); };
const seg = (P, a, b, c = BLUE) => dash(...P(a), ...P(b), c);

/* ===== 單元二 柱體 ===== */
const o7 = Math.sqrt(49 - 36);  // 斜邊 7、高 6，頂點往右移多少
figs['04-a'] = prism({ pts: [[0, 0], [10, 0], [10 + o7, 6], [o7, 6]], k: 20, W: 14, H: 6, h: 15, more: (P) => seg(P, [o7, 6], [o7, 0]) + rightMark(...P([o7, 0]), 1, -1) + lab(P, o7, 3, '6', 14) + lab(P, 5, 0, '10', 0, 18) + lab(P, o7 / 2, 3, '7', -12, -6, 'end') });
figs['04-b'] = prism({ pts: [[0, 0], [8, 0], [0, 6]], k: 26, W: 8, H: 6, h: 12, more: (P) => rightMark(...P([0, 0]), 1, -1) + lab(P, 4, 0, '8', 0, 18) + lab(P, 0, 3, '6', -12, 0, 'end') + lab(P, 3.4, 2.7, '10', -8, 6) });
figs['04-c'] = prism({ pts: [[0, 0], [9, 0], [7, 4], [2, 4]], k: 26, W: 9, H: 4, h: 10, more: (P) => seg(P, [2, 4], [2, 0]) + rightMark(...P([2, 0]), 1, -1) + lab(P, 2, 2, '4', 14) + lab(P, 4.5, 0, '9', 0, 18) + lab(P, 4.7, 4, '5', 0, 16) });
figs['05-a'] = prism({ pts: [[0, 0], [8, 0], [8, 5], [4, 8], [0, 5]], k: 24, W: 8, H: 8, h: 10, more: (P) => seg(P, [0, 5], [8, 5]) + seg(P, [4, 8], [4, 5]) + rightMark(...P([4, 5]), 1, -1) + lab(P, 4, 6.3, '3', 13) + lab(P, 0, 2.5, '5', -12, 0, 'end') + lab(P, 4, 0, '8', 0, 18) });
figs['05-c'] = prism({ pts: [[0, 0], [10, 0], [10, 3], [4, 3], [4, 8], [0, 8]], k: 22, W: 10, H: 8, h: 7, d: [84, -54], more: (P) => { const [x1, y1] = P([4, 8]), [x2, y2] = P([10, 8]), [x3, y3] = P([10, 3]); return dash(x1, y1, x2, y2) + dash(x2, y2, x3, y3) + lab(P, 8.4, 8, '6', 0, -14) + lab(P, 10, 6.5, '5', 14) + lab(P, 0, 4, '8', -12, 0, 'end') + lab(P, 5, 0, '10', 0, 18); } });
figs['06-b'] = prism({ pts: [[0, 0], [9, 0], [12, 4], [3, 4]], k: 23, W: 12, H: 4, h: 10, more: (P) => seg(P, [3, 4], [3, 0]) + rightMark(...P([3, 0]), 1, -1) + lab(P, 3, 2, '4', 14) + lab(P, 4.5, 0, '9', 0, 18) + lab(P, 1.5, 2, '5', -10, -6, 'end') });

/* 直立的圓柱：中心 cx、頂面 y、半徑 r、高 h（像素） */
const cyl = (cx, y, r, h, fill = SIDE, top = FILL) => { const e = r * 0.3; return `<path d="M${f(cx - r)},${f(y)} V${f(y + h)} A${f(r)},${f(e)} 0 0 0 ${f(cx + r)},${f(y + h)} V${f(y)} Z" fill="${fill}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="${f(cx)}" cy="${f(y)}" rx="${f(r)}" ry="${f(e)}" fill="${top}" stroke="${INK}" stroke-width="2.5"/>`; };
const dot = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.5" fill="${INK}"/>`;
figs['05-b'] = (() => { const k = 26, cx = 190, y1 = 46, y2 = y1 + 3 * k; let b = cyl(cx, y2, 5 * k, 4 * k) + cyl(cx, y1, 2 * k, 3 * k);
  b += dot(cx, y1) + line(cx, y1, cx + 2 * k, y1, BLUE, 2.5) + text(cx + k, y1 - 26, '2', 'middle', 21, BLUE) + text(cx + 2 * k + 12, y1 + 1.4 * k, '3', 'start', 21, BLUE);
  const by = y2 + 4 * k; b += dash(cx, by, cx + 5 * k, by) + dot(cx, by) + text(cx + 2.5 * k, by - 15, '5', 'middle', 21, BLUE) + text(cx + 5 * k + 12, y2 + 2 * k, '4', 'start', 21, BLUE);
  return svg(390, by + 84, b + text(382, by + 68, '（單位：公分）', 'end', 16)); })();
figs['05-d'] = (() => { const k = 27, cx = 180, y = 66, R = 5 * k, r = 3 * k, h = 8 * k; let b = cyl(cx, y, R, h) + `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${f(r * 0.3)}" fill="#8b95a1" stroke="${INK}" stroke-width="2.5"/>`;
  b += dash(cx, y + h, cx + R, y + h) + dot(cx, y + h) + text(cx + R / 2, y + h - 16, '5', 'middle', 21, BLUE);
  b += line(cx + r, y, cx + R, y, RED, 3.5) + text(cx + r + k, y - 48, '2', 'middle', 21, RED) + line(cx + r + k, y - 36, cx + r + k, y - 5, RED, 1.5) + text(cx + R + 14, y + h / 2, '10', 'start', 21, BLUE);
  return svg(382, y + h + 84, b + text(374, y + h + 68, '（單位：公分）', 'end', 16)); })();
figs['05-e'] = (() => { const k = 14, L = 50, T = 40, d = [0.55 * k, -0.45 * k], P = (x, y, z) => [L + x * k + y * d[0], T + 12 * 0.45 * k + (10 - z) * k + y * d[1]];
  let b = poly([P(0, 0, 10), P(20, 0, 10), P(20, 12, 10), P(0, 12, 10)], FILL) + poly([P(0, 0, 0), P(20, 0, 0), P(20, 0, 10), P(0, 0, 10)], SIDE) + poly([P(20, 0, 0), P(20, 12, 0), P(20, 12, 10), P(20, 0, 10)], SIDE2);
  b += poly([P(2, 2, 10), P(18, 2, 10), P(18, 10, 10), P(2, 10, 10)], '#8b95a1');
  const t = (p, s, dx, dy, a = 'middle', c = BLUE) => text(p[0] + dx, p[1] + dy, s, a, 21, c);
  b += t(P(10, 0, 0), '20', 0, 20) + t(P(20, 6, 0), '12', 14, 12, 'start') + t(P(0, 0, 5), '10', -10, 0, 'end');
  const w = L + 20 * k + 12 * d[0] + 60, h = P(0, 0, 0)[1] + 62; return svg(w, h, b + text(w - 8, h - 12, '（單位：公分，厚度都是 2）', 'end', 16)); })();
/* 起司：上面是半徑 12、圓心角 45° 的扇形（壓扁），厚 5 */
figs['04-d'] = (() => { const k = 20, cx = 60, cy = 96, R = 12 * k, sq = 0.62, a0 = -4, th = 5 * k * 0.95, p = (a) => [cx + R * Math.cos(rad(a)), cy + R * Math.sin(rad(a)) * sq], N = 24, arc = [...Array(N + 1).keys()].map((i) => p(a0 + (45 * i) / N));
  const down = ([x, y]) => [x, y + th]; let b = poly([...arc, ...[...arc].reverse().map(down)], SIDE2) + poly([[cx, cy], arc[N], down(arc[N]), [cx, cy + th]], SIDE) + poly([[cx, cy], ...arc], FILL);
  b += text(cx + 52, cy + 13, '45°', 'start', 20, RED) + text(cx + R / 2, cy - 24, '12', 'middle', 21, BLUE) + text(cx - 12, cy + th / 2, '5', 'end', 21, BLUE);
  return svg(370, 330, b + text(362, 314, '（單位：公分）', 'end', 16)); })();
/* 三角柱展開圖：側面 6、8、10，柱高 9；中間 8 的上下接直角三角形，另一條直角邊 6（接在左邊，和 6 的側面相連） */
figs['06-a'] = (() => { const k = 15, L = 46, T = 6 * k + 26, X = [0, 6, 14, 24].map((x) => L + x * k), H = 9 * k; let b = '';
  b += poly([[X[1], T], [X[2], T], [X[1], T - 6 * k]]) + poly([[X[1], T + H], [X[2], T + H], [X[1], T + H + 6 * k]]);
  [6, 8, 10].forEach((w, i) => { b += poly([[X[i], T], [X[i + 1], T], [X[i + 1], T + H], [X[i], T + H]], SIDE) + text((X[i] + X[i + 1]) / 2, T + H - 18, String(w), 'middle', 21, BLUE); });
  b += rightMark(X[1], T, 1, -1) + rightMark(X[1], T + H, 1, 1) + text(X[1] - 10, T - 3 * k, '6', 'end', 21, BLUE) + text(X[0] - 10, T + H / 2, '9', 'end', 21, BLUE);
  const w = X[3] + 26, h = T + H + 6 * k + 26; return svg(w, h, b + text(w - 8, h - 14, '（單位：公分）', 'end', 16)); })();
/* 圓柱展開圖：半徑 3、柱高 8，長 18.84 */
figs['06-c'] = (() => { const k = 17, L = 30, r = 3 * k, T = 2 * r + 20, W = 18.84 * k, H = 8 * k, cx = L + W / 2; let b = '';
  const c = (y) => `<circle cx="${f(cx)}" cy="${f(y)}" r="${r}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>` + dot(cx, y) + line(cx, y, cx + r, y, BLUE, 2.5) + text(cx + r / 2, y - 14, '3', 'middle', 21, BLUE);
  b += c(T - r) + c(T + H + r) + poly([[L, T], [L + W, T], [L + W, T + H], [L, T + H]], SIDE) + line(L + 8, T + H / 2, cx - 20, T + H / 2, RED, 2) + line(cx + 20, T + H / 2, L + W - 8, T + H / 2, RED, 2) + `<path d="M${L + 3},${T + H / 2} l11,-6 v12 z M${f(L + W - 3)},${T + H / 2} l-11,-6 v12 z" fill="${RED}"/>` + text(cx, T + H / 2, '？', 'middle', 26, RED) + text(L + W + 12, T + H / 2, '8', 'start', 21, BLUE);
  const w = L + W + 44, h = T + H + 2 * r + 34; return svg(w, h, b + text(w - 8, h - 14, '（單位：公分）', 'end', 16)); })();

/* ===== 單元四 放大圖、縮圖和比例尺 ===== */
/* 方格紙：cols × rows 格，每格 c 像素；items：[點（格子座標）, 填色, 名字, 名字位置, 頂點名字 [[字, x, y]]] */
function grid({ cols, rows, c, items, extra = '' }) {
  const L = 14, T = 14, W = cols * c, H = rows * c; let b = '';
  for (let i = 0; i <= cols; i++) b += line(L + i * c, T, L + i * c, T + H, GRID, 1);
  for (let j = 0; j <= rows; j++) b += line(L, T + j * c, L + W, T + j * c, GRID, 1);
  for (const [pts, fill, name, at, vs = []] of items) {
    b += poly(pts.map(([x, y]) => [L + x * c, T + y * c]), fill, 2.5, 'fill-opacity="0.85"');
    if (name) b += text(L + at[0] * c, T + at[1] * c, name, 'middle', 21);
    for (const [s, x, y] of vs) b += text(L + x * c, T + y * c, s, 'middle', 21, BLUE);
  }
  return svg(W + 28, H + 28, b + extra);
}
const tri = (x, y, w, h) => [[x, y], [x, y + h], [x + w, y + h]];
figs['10-a'] = grid({ cols: 17, rows: 13, c: 25, items: [
  [tri(1, 2, 3, 2), FILL, '原圖', [2.4, 5]], [tri(6, 2, 6, 2), SIDE, '甲', [8, 5]], [tri(14, 1, 2, 3), SIDE, '乙', [15, 5]],
  [tri(1, 7, 6, 4), SIDE, '丙', [4, 12]], [tri(10, 7, 3, 4), SIDE, '丁', [11.5, 12]]] });
figs['10-b'] = grid({ cols: 14, rows: 6, c: 32, items: [
  [[[1, 2], [1, 4], [4, 4], [3, 2]], FILL, '', null, [['A', 0.6, 1.6], ['B', 0.6, 4.4], ['C', 4.4, 4.4], ['D', 3.3, 1.6]]],
  [[[8, 1], [12, 1], [12, 5], [6, 5]], SIDE, '', null, [['E', 7.6, 0.55], ['F', 12.45, 0.6], ['G', 12.45, 5.4], ['H', 5.6, 5.4]]]] });
figs['10-c'] = grid({ cols: 15, rows: 7, c: 30, items: [[[[2, 1], [5, 3], [2, 4]], FILL, '', null, [['A', 1.6, 0.7], ['B', 5.5, 3], ['C', 1.6, 4.3]]]], extra: `<circle cx="${14 + 8 * 30}" cy="${14 + 30}" r="6" fill="${RED}"/>` + text(14 + 8.6 * 30, 14 + 21, '甲', 'middle', 21, RED) });
/* 線段比例尺：labels 每 1 公分一個刻度 */
function scaleBar(labels, unit) { const k = 100, L = 40, y = 66, n = labels.length - 1; let b = line(L, y, L + n * k, y, INK, 4); labels.forEach((s, i) => { b += line(L + i * k, y - 12, L + i * k, y + 2, INK, 3) + text(L + i * k, y - 28, String(s), 'middle', 21); });
  b += text(L + n * k + (String(labels[n]).length > 3 ? 34 : 24), y - 28, unit, 'start', 19) + line(L, y + 22, L + k, y + 22, BLUE, 2) + line(L, y + 14, L, y + 30, BLUE, 2) + line(L + k, y + 14, L + k, y + 30, BLUE, 2) + text(L + k / 2, y + 46, '1 公分', 'middle', 20, BLUE); return svg(L + n * k + 80, 134, b); }
figs['11-a'] = scaleBar([0, 500, 1000], '公尺');
figs['11-b'] = scaleBar([0, 2, 4], '公里');
figs['11-c'] = (() => { const k = 46, L = 60, T = 44, rm = (x, y, w, h, s, fill) => poly([[L + x * k, T + y * k], [L + (x + w) * k, T + y * k], [L + (x + w) * k, T + (y + h) * k], [L + x * k, T + (y + h) * k]], fill, 3) + text(L + (x + w / 2) * k, T + (y + h / 2) * k, s, 'middle', 21);
  let b = rm(0, 0, 5, 4, '客廳', FILL) + rm(5, 0, 3, 4, '房間', SIDE) + rm(0, 4, 5, 2, '廚房', GREEN) + rm(5, 4, 3, 2, '浴室', SIDE2);
  b += text(L + 2.5 * k, T - 18, '5 公分', 'middle', 20, BLUE) + text(L + 6.5 * k, T - 18, '3 公分', 'middle', 20, BLUE) + `<g transform="rotate(-90 ${L - 20} ${T + 2 * k})">${text(L - 20, T + 2 * k, '4 公分', 'middle', 20, BLUE)}</g><g transform="rotate(-90 ${L - 20} ${T + 5 * k})">${text(L - 20, T + 5 * k, '2 公分', 'middle', 20, BLUE)}</g>`;
  return svg(L + 8 * k + 24, T + 6 * k + 50, b + text(L + 8 * k + 10, T + 6 * k + 30, '比例尺 1：100', 'end', 20)); })();

/* ===== 單元六 圓形圖 ===== items：[名字, 百分率, 標的第二行]；從 12 點鐘方向順時針畫 */
const PIE = ['#fbd38d', '#a9d3f5', '#bfe3b4', '#f6b8b0', '#d6c5ee'];
function pieAt(cx, cy, r, items, size = 20, colors = PIE, from = -90) { let a = from, b = ''; const sum = items.reduce((s, x) => s + x[1], 0); if (Math.abs(sum - 100) > 1e-9) throw new Error('圓形圖合計不是 100：' + sum);
  const p = (d, q = r) => [cx + q * Math.cos(rad(d)), cy + q * Math.sin(rad(d))]; let lab_ = '';
  items.forEach(([name, v, s2], i) => { const e = a + v * 3.6, [x1, y1] = p(a), [x2, y2] = p(e), m = (a + e) / 2;
    b += `<path d="M${f(cx)},${f(cy)} L${f(x1)},${f(y1)} A${r},${r} 0 ${v > 50 ? 1 : 0} 1 ${f(x2)},${f(y2)} Z" fill="${colors[i]}" stroke="${INK}" stroke-width="2.5"/>`;
    const out = v < 8, [tx, ty] = p(m, out ? r + 16 : r * (v < 12 ? 0.78 : v < 22 ? 0.7 : 0.6)), an = !out ? 'middle' : Math.cos(rad(m)) < -0.2 ? 'end' : Math.cos(rad(m)) > 0.2 ? 'start' : 'middle', up = out ? -14 : 0;
    lab_ += text(tx, ty + up - (s2 ? size * 0.6 : 0), name, an, size) + (s2 ? text(tx, ty + up + size * 0.6, s2, an, size) : ''); a = e; });
  return b + lab_; }
const HUE = ['#f59a8f', '#fbe27a', '#93c5f5', '#a5dba0'];  // 紅、黃、藍、綠
const pie = (title, items, note = '') => svg(400, note ? 400 : 370, text(200, 24, title, 'middle', 21) + pieAt(200, 210, 138, items) + (note ? text(392, 384, note, 'end', 16) : ''));
const pct = (o) => Object.entries(o).map(([k, v]) => [k, v, v + '％']);
figs['17-a'] = pie('六年級最喜歡的運動人數圓形圖', [['籃球', 40, '72 人'], ['羽球', 30, '54 人'], ['桌球', 20, '36 人'], ['跑步', 10, '18 人']]);
figs['17-b'] = pie('小安一個月零用錢的分配圓形圖', pct({ 點心: 35, 存錢: 30, 文具: 25, 其他: 10 }));
figs['17-c'] = pie('圖書館這個月借出的書圓形圖', pct({ 故事書: 45, 科學書: 25, 漫畫: 20, 其他: 10 }));
figs['17-d'] = pie('小平家上個月用電圓形圖', pct({ 冷氣: 40, 冰箱: 20, 照明: 15, 電視: 10, 其他: 15 }), '（示意資料）');
figs['18-a'] = (() => { const S = 230, one = (i, n, v) => `<g transform="translate(${(i % 2) * S},${Math.floor(i / 2) * (S + 22)})">${text(24, 24, n, 'middle', 22)}${pieAt(S / 2, 126, 92, ['紅', '黃', '藍', '綠'].map((k, j) => [k, v[j]]), 21, HUE)}</g>`;
  return svg(2 * S, 2 * S + 34, one(0, '甲', [40, 35, 15, 10]) + one(1, '乙', [50, 25, 15, 10]) + one(2, '丙', [50, 15, 25, 10]) + one(3, '丁', [25, 25, 25, 25])); })();
figs['19-a'] = (() => { const S = 330, one = (i, t, o) => `<g transform="translate(0,${i * S})">${text(180, 24, t, 'middle', 21)}${pieAt(180, 172, 122, pct(o))}</g>`;
  return svg(360, 2 * S - 10, one(0, '甲校上學方式圓形圖（共 200 人）', { 走路: 40, 接送: 35, 公車: 25 }) + one(1, '乙校上學方式圓形圖（共 400 人）', { 走路: 30, 接送: 50, 公車: 20 })); })();
figs['19-b'] = (() => svg(360, 340, pieAt(180, 186, 138, [['藍', 50], ['紅', 25], ['黃', 15], ['綠', 10]], 24, [HUE[2], HUE[0], HUE[1], HUE[3]], -40) + `<circle cx="180" cy="186" r="9" fill="${INK}"/><path d="M180,60 L168,30 L192,30 Z" fill="${RED}" stroke="${INK}" stroke-width="2"/>`))();
figs['21-a'] = pie('小晴星期一的時間分配圓形圖', [['睡覺', 37.5, '135°'], ['上學', 100 / 3, '120°'], ['運動', 12.5, '45°'], ['其他', 100 - 37.5 - 100 / 3 - 12.5, '60°']]);

/*NEXT*/
for (const [name, content] of Object.entries(figs)) writeFileSync(new URL('mn6b-' + name + '.svg', OUT), content);
writeFileSync(new URL('../drafts/mn6b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>六下數學的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:10px;margin:10px}figure{margin:0;border:1px solid #ccc;padding:4px}img{max-width:300px;max-height:300px}</style>
<script>const only=(location.search.slice(1)||'').split(',').filter(Boolean);for(const n of ${JSON.stringify(Object.keys(figs))})if(!only.length||only.some((x)=>n.startsWith(x)))document.write('<figure><figcaption>'+n+'</figcaption><img src="../../data/fig/mn6b-'+n+'.svg"></figure>')</script>\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
