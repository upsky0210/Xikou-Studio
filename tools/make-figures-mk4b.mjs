// 產生四下數學（mk4b）題目用的圖（SVG）：node tools/make-figures-mk4b.mjs
// 圖上的每個數都從下面的資料算出來，不手繪；改了題目的數字，這裡也要跟著改，再跑一次。
// 輸出到 data/fig/，檔名 mk4b-<關卡>-<代號>.svg。圖用 <img> 顯示，吃不到網頁字型，所以用系統字型。
// 看圖：瀏覽器開 drafts/mk4b/figs.html（這支程式會一起更新）。
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const INK = '#2b2b2b', GRID = '#cfcfcf', BLUE = '#2f6fd0', RED = '#d6452f', FILL = '#fbe9b8', FILL2 = '#d8ebfb', FILL3 = '#dff2d8', PATH = '#e6e0d6';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100;
const rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" font-family="${FONT}" font-size="18" font-weight="700">
<rect width="${f(w)}" height="${f(h)}" fill="#fff"/>
${body}
</svg>
`;
const text = (x, y, s, anchor = 'middle', size = 18, fill = INK) =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${size}" fill="${fill}">${s}</text>`;
const line = (x1, y1, x2, y2, stroke = INK, w = 2, extra = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const polygon = (pts, fill = FILL, w = 2.5, extra = '') => `<polygon points="${pts.map((q) => `${f(q[0])},${f(q[1])}`).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const circle = (x, y, r, fill = INK, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" ${extra}/>`;
const rect = (x, y, w, h, fill = FILL, sw = 2, stroke = INK) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const figs = {}, alts = {};

/* 標長度的平面圖：座標用題目的長度單位（左上角是 0,0，y 往下），k＝一單位幾像素。
   shapes：[點, 填色, 其他屬性]；dims：[x1, y1, x2, y2, 文字, 往哪邊放（上下左右）]，文字放在線段中點的外側。 */
function plan({ W, H, k, shapes, dims, unit, m = [46, 40, 46, 58] }) {
  const [T, R, B, L] = m, X = (x) => L + x * k, Y = (y) => T + y * k;
  let b = '';
  for (const [pts, fill, extra] of shapes) b += polygon(pts.map(([x, y]) => [X(x), Y(y)]), fill, 2.5, extra || '');
  for (const [x1, y1, x2, y2, s, side] of dims) {
    const mx = (X(x1) + X(x2)) / 2, my = (Y(y1) + Y(y2)) / 2, col = s === '？' ? RED : BLUE;
    if (side === '上') b += text(mx, my - 15, s, 'middle', 19, col);
    if (side === '下') b += text(mx, my + 17, s, 'middle', 19, col);
    if (side === '左') b += text(mx - 10, my, s, 'end', 19, col);
    if (side === '右') b += text(mx + 10, my, s, 'start', 19, col);
  }
  if (unit) b += text(L + W * k + R - 6, T + H * k + B - 12, `（單位：${unit}）`, 'end', 15);
  return svg(L + W * k + R, T + H * k + B, b);
}
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/* 方格紙：cols × rows 格，每格 c 像素；items：[格子座標的點, 填色, 名字, 名字的位置] */
function gridFig({ cols, rows, c, items, note, extra = '' }) {
  const L = 14, T = 14, W = cols * c, H = rows * c;
  let b = '';
  for (let i = 0; i <= cols; i++) b += line(L + i * c, T, L + i * c, T + H, GRID, 1);
  for (let j = 0; j <= rows; j++) b += line(L, T + j * c, L + W, T + j * c, GRID, 1);
  for (const [pts, fill, name, at] of items) {
    b += polygon(pts.map(([x, y]) => [L + x * c, T + y * c]), fill, 3, 'fill-opacity="0.85"');
    if (name) b += text(L + at[0] * c, T + at[1] * c, name, 'middle', 22);
  }
  if (note) b += text(L + W, T + H + 20, note, 'end', 15);
  return svg(W + 28, H + (note ? 50 : 28), b + extra);
}

/* ===== 單元六 周長與面積 ===== */
/* L11-Q6：甲 4×4、乙 6×2、丙 5×3 缺一角（缺 2×1），周長都是 16 公分 */
figs['mk4b-11-a'] = gridFig({ cols: 19, rows: 6, c: 28, note: '（每一小格的邊長是 1 公分）', items: [
  [box(1, 1, 4, 4), FILL, '甲', [3, 3]],
  [box(6, 2, 6, 2), FILL2, '乙', [9, 3]],
  [[[13, 1], [16, 1], [16, 2], [18, 2], [18, 4], [13, 4]], FILL3, '丙', [15, 2.7]],
] });
/* L11-Q7：靠牆的菜園，長 12 公尺、寬 7 公尺，長的那一邊靠牆 */
figs['mk4b-11-b'] = (() => {
  const k = 26, L = 90, T = 62, W = 12 * k, H = 7 * k;
  let b = `<rect x="${L - 40}" y="${T - 24}" width="${W + 80}" height="24" fill="#c98f6b" stroke="${INK}" stroke-width="2"/>`;
  for (let x = L - 40 + 28; x < L + W + 40; x += 28) b += line(x, T - 24, x, T, '#8d5a3a', 1.5);
  b += text(L + W / 2, T - 42, '牆', 'middle', 19);
  b += `<rect x="${L}" y="${T}" width="${W}" height="${H}" fill="${FILL3}"/>`;
  b += line(L, T, L, T + H, INK, 4, 'stroke-dasharray="10 5"') + line(L + W, T, L + W, T + H, INK, 4, 'stroke-dasharray="10 5"') + line(L, T + H, L + W, T + H, INK, 4, 'stroke-dasharray="10 5"');
  b += text(L + W / 2, T + H / 2, '菜園', 'middle', 20) + text(L + W / 2, T + H + 22, '12 公尺', 'middle', 19, BLUE) + text(L - 10, T + H / 2, '7 公尺', 'end', 19, BLUE);
  return svg(L + W + 90, T + H + 44, b);
})();
/* L13-Q1：L 形，12×9 的長方形右上角缺 5×4 */
figs['mk4b-13-a'] = plan({ W: 12, H: 9, k: 26, unit: '公分', shapes: [[[[0, 0], [7, 0], [7, 4], [12, 4], [12, 9], [0, 9]], FILL]], dims: [[0, 0, 0, 9, '9', '左'], [0, 9, 12, 9, '12', '下'], [7, 4, 12, 4, '5', '上'], [7, 0, 7, 4, '4', '右']] });
/* L13-Q2：凹字形，14×10 的長方形上面中間缺 6×4 */
figs['mk4b-13-b'] = plan({ W: 14, H: 10, k: 24, unit: '公分', shapes: [[[[0, 0], [4, 0], [4, 4], [10, 4], [10, 0], [14, 0], [14, 10], [0, 10]], FILL2]], dims: [[0, 0, 0, 10, '10', '左'], [0, 10, 14, 10, '14', '下'], [4, 4, 10, 4, '6', '上'], [10, 0, 10, 4, '4', '左']] });
/* L13-Q3：邊長 20 的正方形，中間挖掉 12×9 的長方形 */
figs['mk4b-13-c'] = plan({ W: 20, H: 20, k: 15, unit: '公分', shapes: [[box(0, 0, 20, 20), FILL], [box(4, 5.5, 12, 9), '#fff']], dims: [[0, 0, 0, 20, '20', '左'], [0, 20, 20, 20, '20', '下'], [4, 5.5, 16, 5.5, '12', '下'], [16, 5.5, 16, 14.5, '9', '左']] });
/* L13-Q4：長 18、寬 11 的菜園，中間有一條寬 2 的直的小路 */
figs['mk4b-13-d'] = plan({ W: 18, H: 11, k: 20, unit: '公尺', shapes: [[box(0, 0, 18, 11), FILL3], [box(9, 0, 2, 11), PATH]], dims: [[0, 0, 0, 11, '11', '左'], [0, 11, 18, 11, '18', '下'], [9, 0, 11, 0, '2', '上'], [9, 5.5, 11, 5.5, '', '上']] })
  .replace('</svg>', text(58 + 10 * 20, 46 + 4.6 * 20, '小', 'middle', 18) + text(58 + 10 * 20, 46 + 5.9 * 20, '路', 'middle', 18) + '\n</svg>');
/* L13-Q5：左邊 6×10、右下 9×4 */
figs['mk4b-13-e'] = plan({ W: 15, H: 10, k: 23, unit: '公分', shapes: [[[[0, 0], [6, 0], [6, 6], [15, 6], [15, 10], [0, 10]], FILL2]], dims: [[0, 0, 0, 10, '10', '左'], [0, 0, 6, 0, '6', '上'], [6, 6, 15, 6, '9', '上'], [15, 6, 15, 10, '4', '右']] });
/* L13-Q6：下面全長 16、上面一段 7，問缺的那一段；左邊全高 10、右邊 4 */
figs['mk4b-13-f'] = plan({ W: 16, H: 10, k: 22, unit: '公分', shapes: [[[[0, 0], [7, 0], [7, 6], [16, 6], [16, 10], [0, 10]], FILL]], dims: [[0, 0, 0, 10, '10', '左'], [0, 10, 16, 10, '16', '下'], [0, 0, 7, 0, '7', '上'], [7, 6, 16, 6, '？', '上'], [16, 6, 16, 10, '4', '右']] });
/* L13-Q7：10×8 的花圃中間有邊長 3 的正方形水池 */
figs['mk4b-13-g'] = plan({ W: 10, H: 8, k: 32, unit: '公尺', shapes: [[box(0, 0, 10, 8), FILL3], [box(3.5, 2.5, 3, 3), FILL2]], dims: [[0, 0, 0, 8, '8', '左'], [0, 8, 10, 8, '10', '下'], [3.5, 2.5, 6.5, 2.5, '3', '上'], [3.5, 2.5, 3.5, 5.5, '3', '左']] })
  .replace('</svg>', text(58 + 5 * 32, 46 + 4 * 32, '水池', 'middle', 18) + '\n</svg>');

/* ===== 單元二 四邊形 ===== */
const right = (x, y, a, b, s = 13) => {   // 直角記號：頂點 (x,y)，兩邊方向（度，從右邊算起逆時針）a、b
  const u = [Math.cos(rad(a)), -Math.sin(rad(a))], v = [Math.cos(rad(b)), -Math.sin(rad(b))];
  return `<polyline points="${f(x + u[0] * s)},${f(y + u[1] * s)} ${f(x + (u[0] + v[0]) * s)},${f(y + (u[1] + v[1]) * s)} ${f(x + v[0] * s)},${f(y + v[1] * s)}" fill="none" stroke="${RED}" stroke-width="2.5"/>`;
};
const through = (cx, cy, deg, r, stroke = INK, w = 3) => line(cx - r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg)), cx + r * Math.cos(rad(deg)), cy - r * Math.sin(rad(deg)), stroke, w);
/* L03-Q1：① 0 度和 70 度、② 35 度和 -15 度（夾角 50）、③ 25 度和 115 度（垂直）、④ 兩條平行 */
figs['mk4b-03-a'] = (() => {
  const S = 170, W = S * 4, H = 190; let b = '';
  const cell = (i, body) => `<g transform="translate(${i * S},0)">${rect(5, 5, S - 10, H - 10, '#fff', 1.5, GRID)}${text(24, 26, '①②③④'[i], 'middle', 22)}${body}</g>`;
  const c = S / 2, y = 104;
  b += cell(0, through(c, y, 0, 62) + through(c, y, 70, 62)) + cell(1, through(c, y, 35, 62) + through(c, y, -15, 62)) + cell(2, through(c, y, 25, 62) + through(c, y, 115, 62));
  b += cell(3, line(c - 60, y - 26, c + 60, y - 26, INK, 3) + line(c - 60, y + 26, c + 60, y + 26, INK, 3));
  return svg(W, H, b);
})();
/* L03-Q4：兩條平行線相距 4 公分（1 公分＝34 像素）；甲長 5（橫移 3）、丙長 6（橫移 √20）、乙和丁垂直 */
figs['mk4b-03-b'] = (() => {
  const k = 34, T = 44, B = T + 4 * k, W = 640; let b = line(20, T, W - 20, T, BLUE, 4) + line(20, B, W - 20, B, BLUE, 4);
  const seg = (x1, x2, name, s, lx) => line(x1, T, x2, B, INK, 3) + text(lx, (T + B) / 2 - 12, name, 'start', 20) + text(lx, (T + B) / 2 + 13, s, 'start', 16, s === '？' ? RED : INK);
  b += seg(60, 60 + 3 * k, '甲', '5 公分', 138) + seg(240, 240, '乙', '4 公分', 250) + seg(340, 340 + Math.sqrt(20) * k, '丙', '6 公分', 450) + seg(560, 560, '丁', '？', 570);
  for (const x of [240, 560]) b += right(x, T, 0, 270) + right(x, B, 0, 90);
  return svg(W, B + 44, b);
})();
/* L03-Q5：直角梯形 ABCD：A(0,0) B(0,5) C(8,5) D(5,0) */
figs['mk4b-03-c'] = (() => {
  const k = 38, X = (x) => 50 + x * k, Y = (y) => 44 + y * k, P = [[0, 0], [0, 5], [8, 5], [5, 0]].map(([x, y]) => [X(x), Y(y)]);
  let b = polygon(P, FILL, 3) + right(P[0][0], P[0][1], 0, 270, 16) + right(P[1][0], P[1][1], 0, 90, 16);
  b += text(P[0][0] - 16, P[0][1] - 14, 'A', 'middle', 22) + text(P[1][0] - 16, P[1][1] + 16, 'B', 'middle', 22) + text(P[2][0] + 14, P[2][1] + 16, 'C', 'middle', 22) + text(P[3][0] + 14, P[3][1] - 14, 'D', 'middle', 22);
  return svg(X(8) + 40, Y(5) + 40, b);
})();
/* L03-Q7：街道圖 */
figs['mk4b-03-d'] = (() => {
  const W = 620, T = 60, B = 230, road = (x1, y1, x2, y2, w = 26) => line(x1, y1, x2, y2, '#8a8f98', w + 4) + line(x1, y1, x2, y2, '#eceff3', w);
  let b = rect(0, 0, W, 290, '#eef6e6', 0) + road(120, T, 230, B, 20) + road(320, T, 320, B, 20) + road(560, T, 420, B, 20) + road(0, T, W, T) + road(0, B, W, B);
  b += text(56, T, '光明路', 'middle', 19) + text(56, B, '仁愛路', 'middle', 19);
  b += text(150, 148, '成功街', 'end', 18) + text(340, 146, '和平街', 'start', 18) + text(516, 148, '民生街', 'start', 18);
  b += right(332, T + 15, 0, 270, 18) + right(332, B - 15, 0, 90, 18);
  return svg(W, 290, b);
})();
/* L04-Q1：一般四邊形 ABCD */
figs['mk4b-04-a'] = (() => {
  const P = [[90, 50], [44, 220], [330, 240], [270, 86]];
  let b = polygon(P, FILL2, 3) + text(80, 32, 'A', 'middle', 22) + text(26, 232, 'B', 'middle', 22) + text(348, 254, 'C', 'middle', 22) + text(288, 74, 'D', 'middle', 22);
  return svg(376, 276, b);
})();
/* L04-Q4：甲 平行四邊形、乙 梯形（左右兩邊平行）、丙 菱形、丁 沒有平行的對邊。頂點都在格子點上 */
figs['mk4b-04-b'] = gridFig({ cols: 21, rows: 7, c: 30, items: [
  [[[2, 1], [5, 1], [4, 5], [1, 5]], FILL, '甲', [3, 3]],
  [[[7, 2], [10, 1], [10, 6], [7, 4]], FILL2, '乙', [8.7, 3.2]],
  [[[13, 1], [15, 3.5], [13, 6], [11, 3.5]], FILL3, '丙', [13, 3.5]],
  [[[16, 2], [20, 1], [19, 4], [17, 6]], '#f6dfe6', '丁', [18.1, 3.2]],
] });
/* L04-Q6：A(4,1) B(2,5) C(7,5)；甲乙丙丁在 A 右邊 3、4、5、6 格 */
figs['mk4b-04-c'] = gridFig({ cols: 12, rows: 6, c: 38, items: [] , extra: (() => {
  const c = 38, X = (x) => 14 + x * c, Y = (y) => 14 + y * c, dot = (x, y, s, col, dx, dy) => circle(X(x), Y(y), 5.5, col) + text(X(x) + dx, Y(y) + dy, s, 'middle', 20, col);
  return line(X(4), Y(1), X(2), Y(5), INK, 3.5) + line(X(2), Y(5), X(7), Y(5), INK, 3.5) + dot(4, 1, 'A', INK, -2, -17 + 34 * 0) + dot(2, 5, 'B', INK, -14, 16) + dot(7, 5, 'C', INK, 14, 16)
    + ['甲', '乙', '丙', '丁'].map((s, i) => dot(7 + i, 1, s, RED, 0, -18)).join('');
})() });

/* ===== 單元四 數量規律 ===== */
/* L07-Q1：對角線分兩半的磁磚，藍色的角 0 左上、1 右上、2 右下、3 左下；第 r 排第 c 塊是 (r＋c) 除以 4 的餘數。問號在第 3 排第 5 塊（r＝2、c＝4）→ 2 右下 */
const tile = (x, y, s, o) => {
  const P = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], t = [[P[3], P[0], P[1]], [P[0], P[1], P[2]], [P[1], P[2], P[3]], [P[2], P[3], P[0]]][o];
  return rect(x, y, s, s, '#fff', 2) + polygon(t, '#7fb2e8', 2);
};
figs['mk4b-07-a'] = (() => {
  const s = 58, L = 40, T = 16; let b = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) b += r === 2 && c === 4 ? rect(L + c * s, T + r * s, s, s, '#fff4c2', 3, RED) + text(L + c * s + s / 2, T + r * s + s / 2, '？', 'middle', 28, RED) : tile(L + c * s, T + r * s, s, (r + c) % 4);
  const y = T + 3 * s + 40;
  for (let o = 0; o < 4; o++) b += text(L + 4 + o * 92, y + 24, '①②③④'[o], 'middle', 22) + tile(L + 20 + o * 92, y, 48, o);
  return svg(L * 2 + 6 * s, y + 64, b);
})();
/* L07-Q2：L 形，第 n 個圖直的 n＋1 塊、橫的再多 n 塊，共 2n＋1 塊 */
figs['mk4b-07-b'] = (() => {
  const s = 24, base = 160; let x = 20, b = '';
  for (let n = 1; n <= 4; n++) {
    for (let i = 0; i <= n; i++) b += rect(x, base - (i + 1) * s, s, s, FILL, 2);
    for (let i = 1; i <= n; i++) b += rect(x + i * s, base - s, s, s, FILL, 2);
    b += text(x + ((n + 1) * s) / 2, base + 22, `第 ${n} 個圖`, 'middle', 17);
    x += (n + 1) * s + (n < 3 ? 56 : 44);
  }
  return svg(x - 10, base + 42, b);
})();
/* 座位圖：每排的號碼（null＝走道） */
const seats = (rows, wTotal) => {
  const s = 58, L = 46, T = 44, n = rows[0].length; let b = '';
  const W = L * 2 + n * s, H = T + rows.length * s + 16;
  b += rect(L - 14, T - 8, n * s + 28, rows.length * s + 16, '#f4f6f9', 2);
  rows.forEach((row, r) => row.forEach((v, c) => { if (v !== null) b += `<rect x="${L + c * s + 4}" y="${T + r * s + 4}" width="${s - 8}" height="${s - 8}" rx="9" fill="${FILL2}" stroke="${INK}" stroke-width="2"/>` + text(L + c * s + s / 2, T + r * s + s / 2 + 1, v, 'middle', 20); }));
  const a = rows[0].indexOf(null);
  b += text(L + a * s + s / 2, T + (rows.length * s) / 2 - 12, '走', 'middle', 18, '#667') + text(L + a * s + s / 2, T + (rows.length * s) / 2 + 12, '道', 'middle', 18, '#667');
  b += [14, W - 14].map((x) => text(x, T + (rows.length * s) / 2 - 12, '窗', 'middle', 18, BLUE) + text(x, T + (rows.length * s) / 2 + 12, '戶', 'middle', 18, BLUE)).join('');
  b += text(W / 2, 18, '車廂前面', 'middle', 16);
  return svg(W, H, b);
};
figs['mk4b-07-c'] = seats([0, 1, 2].map((r) => [r * 4 + 1, r * 4 + 3, null, r * 4 + 4, r * 4 + 2].map((v) => (v === null ? null : String(v)))));
figs['mk4b-07-d'] = seats([1, 2, 3, 4].map((r) => ['A', 'B', 'C', null, 'D', 'E'].map((v) => (v === null ? null : r + v))));

/* ===== 數線 ===== */
/* from～to 整數，每 1 平分成 div 小格；ticks：額外要標的字 [值, 字]；arrows：[值, 字, 顏色] */
function numberLine({ from, to, div, arrows = [], labels = [], W = 620, every = 1 }) {
  const L = 34, R = 40, y = 84, X = (v) => L + ((v - from) / (to - from)) * (W - L - R);
  let b = line(L - 14, y, W - 14, y, INK, 3) + `<polygon points="${W - 8},${y} ${W - 22},${y - 7} ${W - 22},${y + 7}" fill="${INK}"/>`;
  for (let i = 0; i <= (to - from) * div; i++) { const whole = i % div === 0; b += line(X(from + i / div), y - (whole ? 14 : 8), X(from + i / div), y + (whole ? 14 : 8), INK, whole ? 3 : 1.8); if (whole && (i / div) % every === 0) b += text(X(from + i / div), y + 32, String(from + i / div), 'middle', 21); }
  for (const [v, s, col] of arrows) b += line(X(v), y - 52, X(v), y - 22, col || RED, 4) + `<polygon points="${f(X(v))},${y - 13} ${f(X(v) - 8)},${y - 27} ${f(X(v) + 8)},${y - 27}" fill="${col || RED}"/>` + (s ? text(X(v), y - 64, s, 'middle', 20, col || RED) : '');
  for (const [v, s] of labels) b += text(X(v), y + 32, s, 'middle', 18, BLUE);
  return svg(W, y + 52, b);
}
/* L10-Q4：3 到 5，箭頭在 4.3 */
figs['mk4b-10-a'] = numberLine({ from: 3, to: 5, div: 10, arrows: [[4.3, '', RED]] });

/* ===== 單元七 等值分數 ===== */
/* L14-Q4：上條平分 8 份塗 6 份、下條平分 4 份沒塗 */
figs['mk4b-14-a'] = (() => {
  const L = 24, W = 520, h = 54; let b = '';
  for (let i = 0; i < 8; i++) b += rect(L + (i * W) / 8, 22, W / 8, h, i < 6 ? '#f6b94c' : '#fff', 2.5);
  for (let i = 0; i < 4; i++) b += rect(L + (i * W) / 4, 106, W / 4, h, '#fff', 2.5);
  return svg(W + 48, 182, b);
})();
/* L16-Q5：0 到 3，每 1 平分 5 格，箭頭在 1 又 3/5 */
figs['mk4b-16-a'] = numberLine({ from: 0, to: 3, div: 5, arrows: [[1.6, '', RED]] });

/* ===== 單元十 立方公分：積木圖 =====
   H[y][x]＝那一直排疊幾個；y＝0 是最後面那一排、x＝0 是最左邊。從右前方往下看，看得到上面、前面（左下）和右面。 */
const CUBE = 34;
function cubes(H, { s = CUBE } = {}) {
  const cx = s * 0.866, cy = s * 0.5, P = (x, y, z) => [(x - y) * cx, (x + y) * cy - z * s];
  let b = ''; const all = [];
  const face = (pts, fill) => { all.push(...pts); b += polygon(pts, fill, 1.8); };
  for (let y = 0; y < H.length; y++) for (let x = 0; x < H[0].length; x++) for (let z = 0; z < H[y][x]; z++) {
    face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#fdf3d3');
    face([P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)], '#f3cf7a');
    face([P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)], '#d9a441');
  }
  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  return { b, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}
// 看得到的積木：上面沒有積木，或前面、右面沒有一樣高的積木
const total = (H) => H.flat().reduce((a, b) => a + b, 0);
const seen = (H) => { let n = 0; H.forEach((row, y) => row.forEach((h, x) => { for (let z = 0; z < h; z++) if (z === h - 1 || !(H[y + 1] && H[y + 1][x] > z) || !(row[x + 1] > z)) n++; })); return n; };
function cubeFig(items, cols = items.length) {   // items：[名字, H]；cols：一排放幾堆（手機上四堆要排成兩排才看得清楚）
  const gap = 44, cs = items.map(([name, H]) => ({ name, ...cubes(H) })), named = !!items[0][0];
  const cw = Math.max(...cs.map((c) => c.x1 - c.x0)); let y = 20, b = '', W = 0;
  for (let r = 0; r < cs.length; r += cols) {
    const row = cs.slice(r, r + cols), h = Math.max(...row.map((c) => c.y1 - c.y0)); let x = 26;
    for (const c of row) { const w = cols < cs.length ? cw : c.x1 - c.x0, dx = (w - (c.x1 - c.x0)) / 2; b += `<g transform="translate(${f(x + dx - c.x0)},${f(y + h - c.y1)})">${c.b}</g>`; if (c.name) b += text(x + w / 2, y + h + 24, c.name, 'middle', 20); x += w + gap; }
    W = Math.max(W, x - gap + 26); y += h + (named ? 62 : 20);
  }
  return svg(W, y - (named ? 16 : 0), b);
}
const BLOCKS = {
  '22-a': [['甲堆', [[2, 2], [2, 2]]], ['乙堆', [[1, 1, 1, 1], [1, 1, 1, 1]]], ['丙堆', [[2, 1, 1], [1, 1, 1]]], ['丁堆', [[1, 1, 1], [1, 1, 1], [1, 1, 1]]]],
  '22-b': [['甲堆', [[2, 2, 2, 1], [1, 1, 1, 1]]], ['乙堆', [[3, 3], [3, 3]]]],
  '22-c': [['', [[3, 2, 1], [2, 1, 0]]]],
  '23-a': [['', [[3, 1, 1], [1, 0, 0], [1, 0, 0]]]],
  '23-b': [['', [[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 2, 2]]]],
  '23-c': [['', [[3, 2, 1], [2, 2, 1], [1, 1, 1]]]],
  '23-d': [['', [[3, 3, 2], [1, 1, 1]]]],
  '25-a': [['', [[2, 2, 1], [2, 1, 1], [1, 1, 0]]]],
};
for (const [k, items] of Object.entries(BLOCKS)) figs['mk4b-' + k] = cubeFig(items, items.length === 4 ? 2 : items.length);
console.log('積木：' + Object.entries(BLOCKS).map(([k, items]) => k + ' ' + items.map(([n, H]) => `${n}${total(H)} 個（看得到 ${seen(H)}）`).join('、')).join('；'));

/*NEXT*/
for (const [name, content] of Object.entries(figs)) writeFileSync(new URL(name + '.svg', OUT), content);
writeFileSync(new URL('../drafts/mk4b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>四下數學的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:12px;margin:12px}figure{margin:0;border:1px solid #ccc;padding:6px}img{max-width:330px;max-height:300px}</style>
<script>const only=(location.search.slice(1)||'').split(',').filter(Boolean);for(const n of ${JSON.stringify(Object.keys(figs))})if(!only.length||only.some((x)=>n.startsWith('mk4b-'+x)))document.write('<figure><figcaption>'+n+'</figcaption><img src="../../data/fig/'+n+'.svg"></figure>')</script>\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
