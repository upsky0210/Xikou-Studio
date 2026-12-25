// 產生四上自然（南一，ns4a）題目用的圖（SVG）：node tools/make-figures-ns4a.mjs
// 輸出到 data/fig/，檔名 ns4a-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/ns4a/figs.html（這支程式會一起更新）。
// 都是自己畫的示意圖，沒有用課本的照片。月亮的位置、方位盤和影子的方向都用數字算；燈泡一律畫成「沒亮」。改圖以後要一張一張看過。
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', BLUE = '#1f5fc0', RED = '#d6452f', GREEN = '#2f8f4e', WATER = '#8fcbf2', DEEP = '#3f93d1', GLASS = '#5f8fb0', WOOD = '#d9ab72', CLAY = '#ef8a4a', GREY = '#d9dee4';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100, rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, b, bg = '#fff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}" font-size="18" font-weight="700">\n<rect width="${w}" height="${h}" fill="${bg}"/>\n${b}\n</svg>\n`;
const T = (x, y, s, size = 18, a = 'middle', c = INK) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" dominant-baseline="central" font-size="${size}" fill="${c}">${s}</text>`;
const L = (x1, y1, x2, y2, c = INK, w = 2.5, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const P = (pts, fill, c = INK, w = 2.5, e = '') => `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${e}/>`;
const C = (x, y, r, fill = '#fff', c = INK, w = 2.5) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const E = (x, y, rx, ry, fill = '#fff', c = INK, w = 2.5, a = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${c}" stroke-width="${w}"${a ? ` transform="rotate(${a} ${f(x)} ${f(y)})"` : ''}/>`;
const R = (x, y, w, h, fill, c = INK, sw = 2.5, rx = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
const B = (x, y, w, h, fill) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"/>`;
const D = (d, fill = 'none', c = INK, w = 2.5, e = '') => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
function arrow(x1, y1, x2, y2, c = GREEN, w = 5) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.8, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), s = w * 1.7;
  return L(x1, y1, bx, by, c, w) + `<polygon points="${f(x2)},${f(y2)} ${f(bx - s * Math.sin(a))},${f(by + s * Math.cos(a))} ${f(bx + s * Math.sin(a))},${f(by - s * Math.cos(a))}" fill="${c}"/>`;
}
const badge = (x, y, s, r = 14) => C(x, y, r, '#fff', INK, 2) + T(x, y + 0.5, s, 17);
const DASH = 'stroke-dasharray="6 5"', BUTT = 'style="stroke-linecap:butt"';

/* ===== 電路的零件（和舊的 ns4 同一套畫法） ===== */
const WIRE = '#d6452f', WIRE2 = '#2f6fd0', BULB = '#eef5fb', METAL = '#b8b8b8', BAT = '#f2c14e', BAT2 = '#5b5b5b';
const text = (x, y, s, size = 16, fill = INK) => T(x, y, s, size, 'middle', fill);
const wire = (pts, color = WIRE) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = ([x, y], color = WIRE) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${color}"/>`;
const at = (x, y, b) => `<g transform="translate(${x},${y})">${b}</g>`;
const box = (w, h, label, b) => R(1, 1, w - 2, h - 2, 'none', '#d0d0d0', 2, 10) + badge(20, 20, label) + b;
/* 電池（橫放）：左上角 (x, y)，寬 90、高 34；dir=1 時正極在右，dir=-1 時正極在左。
   回傳 { svg, pos, neg }：pos／neg 是兩極的接點座標。 */
function battery(x, y, dir = 1) {
  const w = 90, h = 34, nubW = 7, nubH = 14;
  const posX = dir === 1 ? x + w + nubW : x - nubW, negX = dir === 1 ? x : x + w;
  const nubX = dir === 1 ? x + w : x - nubW;
  const capX = dir === 1 ? x + w - 18 : x;
  const s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${BAT}" stroke="${INK}" stroke-width="2"/>
<rect x="${capX}" y="${y}" width="18" height="${h}" fill="${BAT2}" stroke="${INK}" stroke-width="2"/>
<rect x="${nubX}" y="${y + (h - nubH) / 2}" width="${nubW}" height="${nubH}" fill="${METAL}" stroke="${INK}" stroke-width="2"/>
${text(dir === 1 ? x + w - 9 : x + 9, y + h / 2 + 1, '+', 18, '#fff')}${text(dir === 1 ? x + 14 : x + w - 14, y + h / 2 + 1, '－', 16)}`;
  return { svg: s, pos: [posX, y + h / 2], neg: [negX, y + h / 2] };
}

/* 沒有燈座的燈泡：玻璃罩中心 (cx, cy)。回傳 { svg, sideL, sideR, bottom }：螺紋金屬體左右兩側和底部接點的位置。 */
function bulb(cx, cy) {
  const r = 22, top = cy + 14, bot = cy + 38;
  let stripes = '';
  for (let yy = top + 5; yy < bot; yy += 6) stripes += `<line x1="${cx - 12}" y1="${yy}" x2="${cx + 12}" y2="${yy}" stroke="#888" stroke-width="1.5"/>`;
  const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${BULB}" stroke="${INK}" stroke-width="2"/>
<path d="M ${cx - 6} ${top} L ${cx - 6} ${cy + 2} L ${cx - 3} ${cy - 6} L ${cx} ${cy + 2} L ${cx + 3} ${cy - 6} L ${cx + 6} ${cy + 2} L ${cx + 6} ${top}" fill="none" stroke="#777" stroke-width="1.5"/>
<rect x="${cx - 12}" y="${top}" width="24" height="${bot - top}" fill="${METAL}" stroke="${INK}" stroke-width="2"/>${stripes}
<rect x="${cx - 5}" y="${bot}" width="10" height="7" rx="2" fill="#555" stroke="${INK}" stroke-width="1.5"/>`;
  return { svg: s, sideL: [cx - 12, top + 12], sideR: [cx + 12, top + 12], bottom: [cx, bot + 7] };
}

/* 裝在燈座上的燈泡：燈座中心 (cx, cy)。燈座兩側各有一個接線點。回傳 { svg, L, R }。 */
function holderBulb(cx, cy) {
  const s = `<circle cx="${cx}" cy="${cy - 30}" r="20" fill="${BULB}" stroke="${INK}" stroke-width="2"/>
<path d="M ${cx - 6} ${cy - 12} L ${cx - 6} ${cy - 28} L ${cx - 3} ${cy - 36} L ${cx} ${cy - 28} L ${cx + 3} ${cy - 36} L ${cx + 6} ${cy - 28} L ${cx + 6} ${cy - 12}" fill="none" stroke="#777" stroke-width="1.5"/>
<rect x="${cx - 11}" y="${cy - 13}" width="22" height="9" fill="${METAL}" stroke="${INK}" stroke-width="2"/>
<rect x="${cx - 30}" y="${cy - 4}" width="60" height="16" rx="4" fill="#7a8fa6" stroke="${INK}" stroke-width="2"/>
<circle cx="${cx - 24}" cy="${cy + 4}" r="4" fill="${METAL}" stroke="${INK}" stroke-width="1.5"/><circle cx="${cx + 24}" cy="${cy + 4}" r="4" fill="${METAL}" stroke="${INK}" stroke-width="1.5"/>`;
  return { svg: s, L: [cx - 24, cy + 4], R: [cx + 24, cy + 4] };
}


const figs = {};

/* ===== 第 1 關 手電筒照樹形紙板：影子和物體的形狀相同 ===== */
const tree = (x, y, k, fill, flip = 1) => P([[x - 24 * k, y + 12 * k * flip], [x + 24 * k, y + 12 * k * flip], [x, y - 34 * k * flip]], fill, INK, 1.5) + R(x - 6 * k, flip > 0 ? y + 12 * k : y - 34 * k, 12 * k, 22 * k, fill, INK, 1.5);
const torch = (x, y) => R(x, y - 11, 46, 22, '#5b6b7b', INK, 2, 4) + P([[x + 46, y - 11], [x + 62, y - 18], [x + 62, y + 18], [x + 46, y + 11]], '#8ea0b2', INK, 2);
figs['01-a'] = (() => { let b = P([[70, 62], [150, 24], [150, 118], [70, 80]], '#fff3b8', 'none', 0) + torch(8, 71) + tree(168, 72, 1, '#7dbb62') + T(168, 122, '紙板', 16) + T(36, 104, '手電筒', 16) + arrow(206, 71, 252, 71, '#e0a800', 4) + R(262, 18, 14, 106, '#e8dcc6', INK, 2) + T(308, 71, '牆壁', 16);
  const D1 = '#4a4f57', x = [46, 134, 222, 310], y = 196; b += L(8, 146, 348, 146, '#ccc', 2) + C(x[0], y, 24, D1) + tree(x[1], y + 2, 0.95, D1) + R(x[2] - 22, y - 22, 44, 44, D1) + tree(x[3], y, 0.95, D1, -1);
  return svg(356, 268, b + ['甲', '乙', '丙', '丁'].map((n, i) => badge(x[i], 248, n)).join('')); })();

/* ===== 第 2 關 旗竿影子指向西北方 ===== */
const compass = (x, y, r = 30) => arrow(x, y + r, x, y - r, INK, 3) + L(x - r, y, x + r, y, INK, 3) + T(x, y - r - 11, '北', 17) + T(x, y + r + 12, '南', 17) + T(x - r - 13, y, '西', 17) + T(x + r + 13, y, '東', 17);
figs['02-a'] = (() => { const c = [186, 148], a = rad(225), n = 128; let b = R(4, 4, 332, 232, '#f3ead6', '#c9b58c', 2, 10) + `<line x1="${c[0]}" y1="${c[1]}" x2="${f(c[0] + n * Math.cos(a))}" y2="${f(c[1] + n * Math.sin(a))}" stroke="#4a4f57" stroke-width="11" stroke-linecap="round"/>`;
  return svg(340, 240, b + C(...c, 9, RED, INK, 2) + T(c[0] + 24, c[1] + 20, '旗竿', 17, 'start') + T(96, 122, '影子', 17) + compass(282, 72, 28) + T(16, 218, '從上面往下看的圖', 15, 'start')); })();

/* ===== 第 3 關 指北針：中指對準的刻度是西南，指針紅色箭頭對準「北」 ===== */
figs['03-a'] = (() => { const cx = 170, cy = 190, r = 96, names = ['北', '東北', '東', '東南', '南', '西南', '西', '西北']; // 方位角：北 0、順時針；西南 225 轉到正上方
  let b = R(cx - 13, 8, 26, 60, '#ffd9b8', INK, 2, 13) + D(`M${cx - 6},22 h12`, 'none', '#c98f63', 1.5) + T(cx + 26, 32, '中指', 17, 'start') + C(cx, cy, r + 20, '#e6eef5', INK, 2.5) + C(cx, cy, r - 24, '#fff', '#9fb2c4', 1.5);
  names.forEach((n, i) => { const a = rad(i * 45 - 225 - 90), x = cx + (r - 2) * Math.cos(a), y = cy + (r - 2) * Math.sin(a); b += T(x, y, n, n.length > 1 ? 17 : 20, 'middle', n === '北' ? RED : INK); });
  const a = rad(-225 - 90), q = (d, w) => [cx + d * Math.cos(a) - w * Math.sin(a), cy + d * Math.sin(a) + w * Math.cos(a)];
  b += P([q(68, 0), q(0, 9), q(0, -9)], RED, INK, 1.5) + P([q(-68, 0), q(0, 9), q(0, -9)], '#fff', INK, 1.5) + C(cx, cy, 5, INK) + L(cx, 70, cx, 80, INK, 3);
  return svg(340, 312, b); })();
figs['03-b'] = (() => { const o = [150, 206], m = [286, 92], ma = Math.atan2(m[1] - o[1], m[0] - o[0]); let b = L(10, 206, 336, 206, '#8a6236', 4) + L(...o, 150, 26, INK, 2.5, DASH) + L(...o, ...m, BLUE, 3) + L(...m, m[0], 206, INK, 2, DASH);
  const arc = (c, r, a1, a2, col) => D(`M${f(c[0] + r * Math.cos(a1))},${f(c[1] + r * Math.sin(a1))} A${r},${r} 0 0 1 ${f(c[0] + r * Math.cos(a2))},${f(c[1] + r * Math.sin(a2))}`, 'none', col, 3);
  b += arc(o, 50, ma, 0, RED) + badge(o[0] + 74 * Math.cos(ma / 2), o[1] + 74 * Math.sin(ma / 2), '甲') + arc(o, 40, rad(-90), ma, GREEN) + badge(o[0] + 64 * Math.cos((ma - rad(90)) / 2), o[1] + 64 * Math.sin((ma - rad(90)) / 2), '乙') + arc(o, 32, rad(-180), rad(-90), '#a05cc0') + badge(o[0] - 42, o[1] - 42, '丙');
  b += arc(m, 34, rad(90), ma + Math.PI, '#c98200') + badge(m[0] - 20, m[1] + 56, '丁') + C(...m, 19, '#ffe27a', INK, 2) + T(m[0], m[1] - 32, '月亮', 17) + T(150, 14, '頭頂正上方', 16) + C(...o, 7, INK) + T(150, 228, '觀測的人', 17) + T(306, 224, '地平面', 16);
  return svg(344, 244, b); })();

/* ===== 月亮：lit=右邊亮的比例（0～1），side='R' 右亮、'L' 左亮 ===== */
function moon(x, y, r, lit, side = 'R', dark = '#5a6170') {
  if (lit >= 1) return C(x, y, r, '#ffe27a', INK, 2);
  const s = side === 'R' ? 1 : 0, rx = f(Math.abs(1 - 2 * lit) * r), inner = lit < 0.5 ? 1 - s : s;
  return C(x, y, r, dark, INK, 2) + `<path d="M${x},${y - r} A${r},${r} 0 0 ${s} ${x},${y + r} A${rx},${r} 0 0 ${inner} ${x},${y - r} Z" fill="#ffe27a" stroke="${INK}" stroke-width="1.5"/>`;
}
/* ===== 第 4 關 觀測紀錄表：橫的是方位（90 東～270 西），直的是高度角 =====
   位置用臺灣的緯度（北緯 24 度）算的，不是隨手點的：十五赤緯 -17、時角 -73 起；初八赤緯 -28.5（像 2025 年農曆八月初八）、時角 22 起，每小時加 14.5 度。 */
const chart = (pts, lit) => { const X0 = 52, X1 = 340, Y0 = 232, Y1 = 34, px = (d) => X0 + 12 + ((d - 90) / 180) * (X1 - X0 - 24), py = (h) => Y0 - (h / 90) * (Y0 - Y1); let b = B(X0, Y1, X1 - X0, Y0 - Y1, '#eef3fb');
  for (let h = 0; h <= 90; h += 10) b += L(X0, py(h), X1, py(h), h % 30 ? '#cfd9e8' : '#8fa3bf', h % 30 ? 1 : 1.8) + (h % 30 ? '' : T(X0 - 8, py(h), String(h), 16, 'end'));
  [['東', 90], ['東南', 135], ['南', 180], ['西南', 225], ['西', 270]].forEach(([n, d]) => { b += L(px(d), Y1, px(d), Y0, '#8fa3bf', 1.5) + T(px(d), Y0 + 17, n, 17); });
  pts.forEach(([d, h, t, dx, dy]) => { b += moon(px(d), py(h), 12, lit) + T(px(d) + dx, py(h) + dy, t, 16, dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle', BLUE); });
  return svg(352, 262, b + T(8, 16, '高度角（度）', 15, 'start') + T(X1, 16, '橫的是方位', 15, 'end')); };
figs['04-a'] = chart([[113, 8, '晚上 7 點', 17, 0], [120, 20, '8 點', 17, 0], [129, 31, '9 點', 17, 0]], 1);
figs['04-b'] = chart([[203, 33, '晚上 7 點', 17, -7], [216, 27, '8 點', 17, -1], [226, 18, '9 點', 17, 5]], 0.5);

/* ===== 第 5 關 月相 ===== */
const phases = (a) => svg(352, 128, B(0, 0, 352, 92, '#22304a') + a.map(([l, s], i) => moon(48 + i * 85.5, 46, 32, l, s, '#3d4a63')).join('') + a.map((_, i) => badge(48 + i * 85.5, 110, '甲乙丙丁'[i])).join(''));
figs['05-a'] = phases([[0.5, 'L'], [0.5, 'R'], [1, 'R'], [0.14, 'L']]);
figs['05-b'] = phases([[0.5, 'R'], [1, 'R'], [0.14, 'R'], [0.78, 'R']]);

/* ===== 第 8 關 四類水生植物：甲沉水、乙浮葉、丙漂浮、丁挺水 ===== */
figs['08-a'] = (() => { const w = 92, bed = 198, GR = '#4f9a4c', LG = '#7dbb62', ST = '#5d8a3f'; let b = B(0, 0, 352, w, '#f2f8fd') + B(0, w, 352, bed - w, '#b9def5') + B(0, bed, 352, 40, '#a97c50') + L(0, w, 352, w, DEEP, 2.5);
  const roots = (x, y, c = '#fff3d6') => [-10, -4, 4, 10].map((d) => L(x, y, x + d, y + 20, c, 2)).join('');
  for (const [dx, h] of [[-12, 58], [0, 76], [13, 64]]) { b += D(`M${44 + dx * 0.4},${bed} Q${44 + dx * 1.6},${bed - h / 2} ${44 + dx},${bed - h}`, 'none', ST, 3); for (let i = 1; i < 7; i++) { const t = i / 6.4, x = 44 + dx * (0.4 + t * 0.9), y = bed - h * t; b += E(x - 7, y, 7, 2.4, GR, GR, 0, 20) + E(x + 7, y, 7, 2.4, GR, GR, 0, -20); } } b += roots(44, bed);
  for (const [dx, k] of [[-30, 1], [28, 1]]) b += D(`M132,${bed} Q${132 + dx * 0.2},${(bed + w) / 2} ${132 + dx},${w}`, 'none', ST, 3) + E(132 + dx, w, 21, 5, LG, INK, 1.8); b += D(`M132,${bed} Q138,${(bed + w) / 2} 131,${w - 16}`, 'none', ST, 3) + [-34, -12, 12, 34].map((a) => E(131 + a * 0.25, w - 25, 4.5, 12, '#f7a8c4', INK, 1.2, a)).join('') + roots(132, bed);
  for (const [a, h] of [[-38, 40], [0, 46], [38, 40]]) b += E(222 + a * 0.45, w - 16, 10, 20, LG, INK, 1.8, a); b += E(214, w - 2, 7, 6, '#a6cf7e', INK, 1.5) + E(230, w - 2, 7, 6, '#a6cf7e', INK, 1.5) + [-14, -7, 0, 7, 14].map((d) => D(`M222,${w + 4} q${d * 0.4},16 ${d},34`, 'none', '#4a5b46', 2)).join('');
  b += D(`M308,${bed} L300,${w - 38}`, 'none', ST, 4) + D(`M308,${bed} L332,${w - 24}`, 'none', ST, 4) + D(`M308,${bed} L312,${w - 60}`, 'none', ST, 3) + E(294, w - 40, 22, 9, LG, INK, 1.8, -8) + E(334, w - 26, 17, 7, LG, INK, 1.8, 10) + [-30, 0, 30].map((a) => E(312 + a * 0.22, w - 70, 5, 12, '#f7a8c4', INK, 1.2, a)).join('') + roots(308, bed);
  return svg(352, 274, b + ['甲', '乙', '丙', '丁'].map((n, i) => badge([44, 132, 222, 308][i], 256, n)).join('') + T(6, w + 13, '水面', 15, 'start', BLUE) + T(6, bed + 28, '泥土', 15, 'start', '#fff')); })();

/* ===== 第 11 關 四根管子，只有丙是直的 ===== */
figs['11-a'] = (() => { const tubeK = (d) => D(d, 'none', INK, 24).replace('stroke-linecap="round"', 'stroke-linecap="butt"') + D(d, 'none', '#c3ccd6', 18).replace('stroke-linecap="round"', 'stroke-linecap="butt"'); const y = [44, 118, 184, 250]; const ds = [`M104,${y[0] + 14} Q206,${y[0] - 54} 308,${y[0] + 14}`, `M104,${y[1]} L170,${y[1]} L206,${y[1] + 24} L242,${y[1]} L308,${y[1]}`, `M104,${y[2]} L308,${y[2]}`, `M104,${y[3]} q25,-40 51,0 t51,0 t51,0 t51,0`];
  return svg(352, 288, ds.map((d, i) => { const yy = i ? y[i] : y[0] + 14; return tubeK(d) + torch(34, yy) + badge(16, yy, '甲乙丙丁'[i]); }).join('') + T(330, 14, '右邊', 15) + T(66, 14, '手電筒', 15)); })();

/* ===== 第 12 關 雷射光射向鏡子：入射、反射與鏡面夾角相同 ===== */
figs['12-a'] = (() => { const o = [172, 168], a = rad(38), n = 134; let b = R(40, 168, 264, 14, '#cfe3f3', INK, 2) + B(20, 182, 312, 10, WOOD) + T(66, 206, '鏡子', 17); const s = [o[0] - n * Math.cos(a), o[1] - n * Math.sin(a)];
  b += L(...s, ...o, RED, 4) + arrow(...s, (s[0] + o[0]) / 2 + 8, (s[1] + o[1]) / 2 + 8 * Math.tan(a), RED, 4) + `<g transform="rotate(38 ${f(s[0])} ${f(s[1])})">${R(s[0] - 44, s[1] - 10, 46, 20, '#5b6b7b', INK, 2, 4)}</g>` + T(112, 40, '雷射光', 17);
  const e = [o[0] + n * Math.cos(a), o[1] - n * Math.sin(a)], G = '#5a6170', DA = 'stroke-dasharray="8 6"'; b += L(...o, ...e, G, 3.5, DA) + badge(e[0] + 14, e[1] - 10, '甲') + L(...o, o[0] + 86, o[1] + 67, G, 3.5, DA) + badge(o[0] + 100, o[1] + 72, '乙') + D(`M${o[0]},${o[1]} q-4,-24 14,-30 t14,-30 t14,-30 t14,-30`, 'none', G, 3.5, DA) + badge(o[0] + 58, o[1] - 136, '丙') + L(o[0], o[1] - 5, 316, o[1] - 5, G, 3.5, DA) + badge(332, o[1] - 6, '丁') + C(...o, 5, RED);
  return svg(352, 258, b); })();

/* ===== 第 16 關 四種接法，只有甲形成通路 ===== */
figs['16-a'] = (() => { const W = 174, H = 186; const one = (label, kind) => { const b = battery(42, 134), l = bulb(87, 46), x1 = 20, x2 = 156; let w = '';
    if (kind === 'ok') w = wire([b.neg, [x1, b.neg[1]], [x1, 114], [l.bottom[0], 114], l.bottom], WIRE2) + wire([b.pos, [x2, b.pos[1]], [x2, l.sideR[1]], l.sideR]);
    if (kind === 'side') w = wire([b.neg, [x1, b.neg[1]], [x1, l.sideL[1]], l.sideL], WIRE2) + wire([b.pos, [x2, b.pos[1]], [x2, l.sideR[1]], l.sideR]);
    if (kind === 'same') w = wire([b.pos, [x2, b.pos[1]], [x2, l.sideR[1]], l.sideR]) + wire([[x2, 114], [l.bottom[0], 114], l.bottom]) + dot([x2, 114]);
    if (kind === 'one') w = wire([b.pos, [x2, b.pos[1]], [x2, 114], [l.bottom[0], 114], l.bottom]);
    return box(W, H, label, b.svg + l.svg + w); };
  return svg(2 * W + 6, 2 * H + 6, [['甲', 'ok'], ['乙', 'side'], ['丙', 'same'], ['丁', 'one']].map(([n, k], i) => at((i % 2) * (W + 6), Math.floor(i / 2) * (H + 6), one(n, k))).join('')); })();

/* ===== 第 18 關 電池的串聯、並聯；18-b 各有一個電池沒接好 ===== */
const cross = (x, y) => L(x - 9, y - 9, x + 9, y + 9, INK, 4) + L(x - 9, y + 9, x + 9, y - 9, INK, 4);
const batSeries = (cut) => { const b1 = battery(56, 126), b2 = battery(153, 126), l = holderBulb(152, 62); return b1.svg + b2.svg + l.svg + wire([b1.neg, [30, b1.neg[1]], [30, l.L[1]], l.L], WIRE2) + (cut ? wire([[282, 128], [282, l.R[1]], l.R]) + cross(268, 143) : wire([b2.pos, [274, b2.pos[1]], [274, l.R[1]], l.R])); };
const batParallel = (cut) => { const c1 = battery(107, 106), c2 = battery(107, 158), l = holderBulb(152, 60), xl = 56, xr = 250; return c1.svg + c2.svg + l.svg + wire([c2.neg, [xl, c2.neg[1]], [xl, l.L[1]], l.L], WIRE2) + wire([c1.neg, [xl, c1.neg[1]]], WIRE2) + dot([xl, c1.neg[1]], WIRE2) + wire([c1.pos, [xr, c1.pos[1]], [xr, l.R[1]], l.R]) + (cut ? wire([[xr, c1.pos[1]], [xr, 162]]) + cross(228, 175) : wire([c2.pos, [xr, c2.pos[1]], [xr, c1.pos[1]]])) + dot([xr, c1.pos[1]]); };
const pair = (a, ha, b, hb) => svg(304, ha + hb + 6, box(304, ha, '甲', a) + at(0, ha + 6, box(304, hb, '乙', b)));
figs['18-a'] = pair(batSeries(false), 178, batParallel(false), 206);
figs['18-b'] = pair(batSeries(true), 178, batParallel(true), 206);

/* ===== 第 19 關 燈泡的串聯、並聯 ===== */
figs['19-a'] = (() => { const bA = battery(107, 126), p1 = holderBulb(100, 62), p2 = holderBulb(204, 62); const a = bA.svg + p1.svg + p2.svg + wire([bA.neg, [40, bA.neg[1]], [40, p1.L[1]], p1.L], WIRE2) + wire([p1.R, p2.L]) + wire([bA.pos, [264, bA.pos[1]], [264, p2.R[1]], p2.R]);
  const bB = battery(107, 198), q1 = holderBulb(152, 60), q2 = holderBulb(152, 142), xl = 48, xr = 256; const b = bB.svg + q1.svg + q2.svg + wire([bB.neg, [xl, bB.neg[1]], [xl, q1.L[1]], q1.L], WIRE2) + wire([[xl, q2.L[1]], q2.L], WIRE2) + dot([xl, q2.L[1]], WIRE2) + wire([bB.pos, [xr, bB.pos[1]], [xr, q1.R[1]], q1.R]) + wire([[xr, q2.R[1]], q2.R]) + dot([xr, q2.R[1]]);
  return pair(a, 178, b, 248); })();

for (const [n, s] of Object.entries(figs)) writeFileSync(new URL(`ns4a-${n}.svg`, OUT), s);
writeFileSync(new URL('../drafts/ns4a/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>四上自然（南一）的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:8px;margin:8px;align-items:flex-start}figure{margin:0;border:1px solid #ccc;padding:6px;width:300px}img{width:300px;height:auto}</style>${Object.keys(figs).map((n) => `<figure><figcaption>${n}</figcaption><img src="../../data/fig/ns4a-${n}.svg"></figure>`).join('')}`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
