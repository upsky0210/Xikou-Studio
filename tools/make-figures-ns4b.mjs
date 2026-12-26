// 產生四下自然（ns4b）題目用的圖（SVG）：node tools/make-figures-ns4b.mjs
// 輸出到 data/fig/，檔名 ns4b-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/ns4b/figs.html（這支程式會一起更新）。
// 都是自己畫的示意圖，沒有用課本的照片。水面的高低、力的線段長短會影響答案，都用同一個數字算出來，改圖以後要一張一張看過。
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
const figs = {};
// 開口容器（只畫左、下、右三邊），裡面的水畫到 level（y 座標）
const cup = (x, y, w, h, level, c = GLASS) => (level == null ? '' : B(x, level, w, y + h - level, WATER) + L(x, level, x + w, level, DEEP, 2)) + D(`M${f(x)},${f(y)} L${f(x)},${f(y + h)} L${f(x + w)},${f(y + h)} L${f(x + w)},${f(y)}`, 'none', c, 3);
// 粗管子：先畫外框色、再畫裡面的顏色
const tube = (d, inside = WATER, w = 12) => D(d, 'none', GLASS, w + 4) + D(d, 'none', inside, w);

/* ===== 第 2 關 用方向和距離表示位置 ===== */
const compass = (x, y, r = 30) => arrow(x, y + r, x, y - r, INK, 3) + L(x - r, y, x + r, y, INK, 3) + T(x, y - r - 11, '北', 16) + T(x, y + r + 12, '南', 16) + T(x - r - 12, y, '西', 16) + T(x + r + 12, y, '東', 16);
const kid = (x, y, c) => D(`M${x - 15},${y + 34} Q${x - 15},${y + 12} ${x},${y + 12} Q${x + 15},${y + 12} ${x + 15},${y + 34} Z`, c, INK, 2) + C(x, y, 12, '#ffd9b8', INK, 2);
figs['02-a'] = (() => { let b = R(4, 4, 342, 232, '#e3f3dc', '#9cc48c', 2, 10) + compass(66, 66, 26); const x0 = 60, y = 170, u = 70; b += L(x0, y, x0 + 3 * u, y, BLUE, 3); for (let i = 0; i <= 3; i++) b += L(x0 + i * u, y - 9, x0 + i * u, y + 9, BLUE, 3); for (let i = 0; i < 3; i++) b += T(x0 + (i + 0.5) * u, y + 18, '10 公尺', 14, 'middle', BLUE);
  return svg(350, 240, b + C(x0, y, 11, '#ffd9b8', INK, 2) + T(x0, y + 44, '打擊者', 17) + C(x0 + 3 * u, y, 10, '#ffe9a8', RED, 2.5) + T(x0 + 3 * u, y - 26, '球', 18) + T(230, 30, '從上面往下看的圖', 15)); })();
figs['02-b'] = (() => { let b = R(4, 4, 352, 212, '#eef6e8', '#9cc48c', 2, 10) + compass(300, 62, 24); const X = [44, 150, 309], y = 150; b += L(X[0], y, X[2], y, BLUE, 3); for (const x of X) b += L(x, y - 9, x, y + 9, BLUE, 3);
  b += T((X[0] + X[1]) / 2, y - 18, '20 公尺', 16, 'middle', BLUE) + T((X[1] + X[2]) / 2, y - 18, '30 公尺', 16, 'middle', BLUE) + C(X[0], y, 11, '#ffd9b8', INK, 2) + C(X[2], y, 11, '#ffd9b8', INK, 2) + R(X[1] - 14, y - 10, 28, 20, '#f59bb5', INK, 2, 6);
  return svg(360, 220, b + T(X[0], y + 32, '小晴', 18) + T(X[1], y + 32, '花圃', 18) + T(X[2], y + 32, '小庭', 18) + T(100, 28, '從上面往下看的圖', 15)); })();

/* ===== 第 3 關 力圖：圓點是作用點、線段長短是大小、箭頭是方向 ===== */
const force = (x, y, len, c = RED) => arrow(x, y, x + len, y, c, 5) + C(x, y, 7, c, '#fff', 1.5);
figs['03-a'] = (() => { const y = 104; let b = R(26, 66, 92, 76, '#e7c79b', INK, 2.5, 4) + T(66, 104, '箱子', 18) + force(118, y, 172);
  return svg(340, 190, b + L(118, 92, 118, 46, INK, 1.5) + badge(118, 32, '甲') + L(196, 98, 196, 46, INK, 1.5) + badge(196, 32, '乙') + L(283, 92, 283, 46, INK, 1.5) + badge(283, 32, '丙') + T(170, 172, '向右拉箱子的力', 17)); })();
figs['03-b'] = (() => { const u = 62, row = (y, n, k) => { let g = badge(20, y, n) + R(42, y - 24, 62, 48, '#e7c79b', INK, 2.5, 4) + T(73, y, '箱子', 16) + force(104, y, u * k); for (let i = 1; i < k; i++) g += L(104 + u * i, y - 11, 104 + u * i, y + 11, INK, 2); return g; };
  return svg(344, 214, L(104, 26, 104 + u, 26, INK, 4) + L(104, 18, 104, 34, INK, 2.5) + L(104 + u, 18, 104 + u, 34, INK, 2.5) + T(178, 26, '＝ 5 顆彈珠重', 17, 'start') + row(90, '甲', 2) + row(166, '乙', 3)); })();
figs['03-c'] = (() => { const u = 38, one = (cx, cy, k) => R(cx - 24, cy - 21, 48, 42, '#e7c79b', INK, 2.5, 4) + force(cx + (k > 0 ? 24 : -24), cy, u * k);
  let b = T(66, 34, '原來的力', 17) + one(150, 34, 1.1) + L(8, 72, 344, 72, GREY, 2) + L(188, 80, 188, 218, GREY, 1.5) + L(8, 148, 344, 148, GREY, 1.5);
  b += badge(22, 94, '甲') + one(80, 114, 1.1) + badge(210, 94, '乙') + one(322, 118, -2.1) + badge(22, 170, '丙') + one(72, 194, 2.1) + badge(210, 170, '丁') + one(264, 194, 0.65); return svg(352, 224, b); })();

// 網袋裡的油土：油土不規則，外面是交叉的網線
let netN = 0;
const net = (x, y) => { netN += 1; const blob = `M${x - 25},${y - 6} Q${x - 22},${y - 20} ${x - 6},${y - 18} Q${x + 12},${y - 22} ${x + 24},${y - 10} Q${x + 30},${y + 8} ${x + 16},${y + 18} Q${x - 4},${y + 24} ${x - 20},${y + 15} Q${x - 30},${y + 6} ${x - 25},${y - 6} Z`; let g = ''; for (let i = -60; i <= 60; i += 9) g += L(x + i - 24, y - 24, x + i + 24, y + 24, '#f7ede2', 1.4) + L(x + i + 24, y - 24, x + i - 24, y + 24, '#f7ede2', 1.4);
  return `<clipPath id="n${netN}"><path d="${blob}"/></clipPath>` + D(blob, CLAY, INK, 2) + `<g clip-path="url(#n${netN})">${g}</g>` + D(blob, 'none', '#6b7280', 2) + T(x, y, '油土', 15); };
/* ===== 第 4 關 油土在空氣中、在水中，橡皮筋的長度 ===== */
figs['04-a'] = (() => { const one = (ox, len, water, s) => { const x = ox + 82, y0 = 34, y1 = y0 + len; let g = L(ox + 26, y0, ox + 138, y0, INK, 6) + L(ox + 26, y0, ox + 26, 262, '#8a8f96', 5); g += R(x - 5, y0 + 2, 10, len, 'none', '#b5651d', 4, 5);
    g += D(`M${ox + 40},172 L${ox + 40},262 L${ox + 134},262 L${ox + 134},172`, 'none', GLASS, 3); if (water) g += B(ox + 41.5, 182, 91, 79, 'rgba(143,203,242,.55)') + L(ox + 41, 182, ox + 133, 182, DEEP, 2.5);
    g += D(`M${x},${y1} L${x - 20},${y1 + 22} M${x},${y1} L${x + 20},${y1 + 22} M${x},${y1} L${x - 7},${y1 + 19} M${x},${y1} L${x + 7},${y1 + 18}`, 'none', '#6b7280', 2) + net(x, y1 + 36);
    const m = ox + 104; g += L(m, y0 + 4, m, y1, RED, 2) + L(m - 5, y0 + 4, m + 5, y0 + 4, RED, 2) + L(m - 5, y1, m + 5, y1, RED, 2) + T(m + 8, (y0 + y1) / 2 + 2, water ? '短' : '長', 18, 'start', RED); return g + T(ox + 86, 284, s, 17); };
  return svg(344, 302, one(0, 168, false, '沒有加水') + one(172, 128, true, '加水以後') + L(172, 14, 172, 292, GREY, 1.5) + T(86, 14, '橡皮筋', 15) + T(258, 14, '橡皮筋', 15)); })();

/* ===== 第 5 關 四種油土、馬桶水箱 ===== */
figs['05-a'] = (() => { let b = badge(24, 28, '甲') + C(92, 66, 25, CLAY, INK, 2.5) + T(92, 112, '實心的圓球', 16); b += badge(196, 28, '乙') + D('M222,46 Q224,92 262,92 Q300,92 302,46 Q262,62 222,46 Z', CLAY, INK, 2.5) + E(262, 47, 40, 11, '#c9662b', INK, 2.5) + T(262, 112, '中間凹的碗', 16);
  b += badge(24, 158, '丙') + R(46, 186, 96, 22, CLAY, INK, 2.5, 11) + T(92, 236, '實心的長條', 16) + badge(196, 158, '丁') + P([[236, 184], [286, 184], [286, 220], [236, 220]], CLAY) + P([[236, 184], [250, 170], [300, 170], [286, 184]], '#f6a873') + P([[286, 184], [300, 170], [300, 206], [286, 220]], '#d6702f') + T(264, 238, '實心的方塊', 16);
  return svg(344, 254, b + L(172, 8, 172, 246, GREY, 1.5) + L(8, 128, 336, 128, GREY, 1.5)); })();
figs['05-b'] = (() => { const lv = 176; let b = B(56, lv, 248, 46, WATER) + L(56, lv, 304, lv, DEEP, 2.5) + D('M54,40 L54,224 L306,224 L306,40', 'none', '#7c8894', 5); b += R(4, 74, 84, 16, '#b9c4cf', INK, 2) + D('M88,82 l14,0 l0,14', 'none', '#b9c4cf', 13) + D('M102,100 L102,172', 'none', DEEP, 5, DASH) + arrow(10, 58, 46, 58, DEEP, 4) + T(120, 58, '進水口（打開）', 17, 'start');
  b += L(112, 92, 226, 160, '#6b7280', 6) + C(112, 92, 6, '#fff', INK, 2) + C(242, lv - 6, 24, '#ffd166', INK, 2.5) + T(242, lv - 6, '浮球', 15); return svg(340, 236, b + T(120, 204, '水位低', 17)); })();
/* ===== 第 6 關 昆蟲的身體（腹面、簡圖）：六隻腳都接在胸部 ===== */
const leg = (x, y, dx, dy, dx2, dy2, c = INK, w = 4) => D(`M${f(x)},${f(y)} L${f(x + dx)},${f(y + dy)} L${f(x + dx2)},${f(y + dy2)}`, 'none', c, w);
figs['06-a'] = (() => { const y = 112, BR = '#b0693a'; let b = ''; for (const s of [-1, 1]) { b += leg(134, y + s * 10, -14, s * 36, -30, s * 62) + leg(148, y + s * 12, 2, s * 38, -2, s * 70) + leg(162, y + s * 10, 18, s * 36, 34, s * 62) + D(`M66,${y + s * 12} L44,${y + s * 34} L22,${y + s * 30}`, 'none', INK, 3); }
  b += E(78, y, 28, 24, BR) + E(148, y, 32, 18, '#c98250') + C(190, y, 7, BR) + E(248, y, 52, 31, BR) + L(228, y - 28, 228, y + 28, '#8a4d26', 2) + L(252, y - 31, 252, y + 31, '#8a4d26', 2) + L(276, y - 26, 276, y + 26, '#8a4d26', 2) + E(60, y - 10, 4, 6, INK, INK, 1) + E(60, y + 10, 4, 6, INK, INK, 1);
  return svg(330, 224, b + L(86, y - 12, 98, 34, INK, 1.3) + C(86, y - 12, 3, INK) + badge(98, 20, '甲') + L(156, y - 5, 171, 34, INK, 1.3) + C(156, y - 5, 3, INK) + badge(171, 20, '乙') + L(240, y - 14, 246, 34, INK, 1.3) + C(240, y - 14, 3, INK) + badge(246, 20, '丙') + T(20, 206, '螞蟻的簡圖', 15, 'start')); })();
figs['06-b'] = (() => { const BR = '#7a4526', LT = '#a4683d', horn = (x) => D(`M${x},50 L${x},30 M${x},32 L${x - 14},18 M${x},32 L${x + 14},18`, 'none', INK, 6); const legs = (x, ys, k) => ys.map(([y0, dy, dy2]) => [-1, 1].map((s) => leg(x + s * k, y0, s * 24, dy, s * 38, dy2, INK, 5)).join('')).join('');
  let b = legs(86, [[86, -16, 4], [118, 2, 24], [146, 14, 40]], 32) + horn(86) + E(86, 58, 17, 13, BR) + D('M50,102 Q50,68 86,68 Q122,68 122,102 Z', LT) + D('M50,102 Q40,196 86,206 Q132,196 122,102 Z', BR) + L(86, 104, 86, 204, INK, 2.5) + T(86, 234, '從正面看', 17);
  b += legs(258, [[84, -16, 4], [106, 2, 24], [128, 14, 40]], 28) + horn(258) + E(258, 58, 17, 13, BR) + D('M222,140 Q220,68 258,68 Q296,68 294,140 Z', LT) + D('M222,140 Q220,198 258,206 Q296,198 294,140 Z', '#c58a5c') + D('M223,156 Q258,166 293,156 M226,172 Q258,182 290,172 M234,188 Q258,196 282,188', 'none', INK, 2);
  for (const [y] of [[84], [106], [128]]) b += C(246, y, 5, BR, INK, 1.5) + C(270, y, 5, BR, INK, 1.5) + L(246, y, 230, y - 1, INK, 5) + L(270, y, 286, y - 1, INK, 5);
  return svg(344, 252, b + T(258, 234, '從腹面看', 17) + L(172, 12, 172, 240, GREY, 1.5)); })();

/* ===== 第 10 關 兩種昆蟲的一生 ===== */
figs['10-a'] = (() => { const eggs = (x, y, soil) => D(`M${x - 24},${y + 12} Q${x},${y + 24} ${x + 24},${y + 8} Q${x + 6},${y - 6} ${x - 24},${y + 12} Z`, soil ? '#c99a6b' : '#a7d08c', soil ? '#8a5a34' : GREEN, 2) + E(x - 6, y + 4, 5, 7, '#fff7d6', INK, 1.5) + E(x + 6, y + 3, 5, 7, '#fff7d6', INK, 1.5);
  const cater = (x, y) => { let g = ''; for (let i = 0; i < 6; i++) g += L(x - 24 + i * 9, y + 6, x - 24 + i * 9, y + 14, INK, 2); for (let i = 5; i >= 0; i--) g += C(x - 24 + i * 9, y - (i % 2 ? 3 : 0), 8, i ? '#9ccc5a' : '#6fa83a', INK, 1.8); return g; };
  const pupa = (x, y) => L(x - 22, y - 24, x + 22, y - 24, WOOD, 6) + D(`M${x},${y - 22} Q${x + 14},${y - 8} ${x + 8},${y + 8} L${x},${y + 24} L${x - 8},${y + 8} Q${x - 14},${y - 8} ${x},${y - 22} Z`, '#c9b06a', INK, 2) + D(`M${x - 9},${y - 2} Q${x},${y + 3} ${x + 9},${y - 2} M${x - 8},${y + 7} Q${x},${y + 12} ${x + 8},${y + 7}`, 'none', INK, 1.4);
  const fly = (x, y) => E(x - 15, y - 9, 16, 11, '#ffb84d', INK, 2, 28) + E(x + 15, y - 9, 16, 11, '#ffb84d', INK, 2, -28) + E(x - 11, y + 11, 11, 9, '#ffd48a', INK, 2, -28) + E(x + 11, y + 11, 11, 9, '#ffd48a', INK, 2, 28) + E(x, y, 3.5, 17, INK, INK, 1) + D(`M${x},${y - 16} l-7,-10 M${x},${y - 16} l7,-10`, 'none', INK, 2);
  const cricket = (x, y, k, wing) => { const h = '#8a5a34'; let g = D(`M${x + 2 * k},${y + 4 * k} L${x + 12 * k},${y - 14 * k} L${x + 20 * k},${y + 12 * k}`, 'none', INK, 3.4 * k) + leg(x - 8 * k, y + 5 * k, -5 * k, 5 * k, -8 * k, 11 * k, INK, 2) + leg(x - 3 * k, y + 5 * k, -1 * k, 5 * k, -2 * k, 11 * k, INK, 2) + E(x + 4 * k, y, 17 * k, 7 * k, h, INK, 2) + E(x - 14 * k, y - 1 * k, 6.5 * k, 6.5 * k, '#6e4526', INK, 2) + D(`M${x - 18 * k},${y - 6 * k} q${-6 * k},${-10 * k} ${-12 * k},${-10 * k}`, 'none', INK, 1.8);
    return g + (wing ? D(`M${x - 6 * k},${y - 6 * k} L${x + 20 * k},${y - 4 * k} L${x + 14 * k},${y + 2 * k} L${x - 6 * k},${y} Z`, '#d6a86a', INK, 1.8) : ''); };
  let b = badge(20, 24, '甲') + badge(20, 148, '乙') + L(8, 128, 372, 128, GREY, 1.5); const A = [[64, eggs, '卵'], [156, cater, ''], [246, pupa, ''], [334, fly, '成蟲']]; A.forEach(([x, g, s], i) => { b += g(x, 62) + (s ? T(x, 108, s, 17) : ''); if (i) b += arrow(A[i - 1][0] + 34, 62, x - (i === 1 ? 38 : 32), 62, GREEN, 3.5); });
  b += eggs(64, 190, true) + cricket(196, 192, 0.8, false) + cricket(326, 192, 1.35, true) + arrow(96, 190, 160, 190, GREEN, 3.5) + arrow(226, 190, 284, 190, GREEN, 3.5) + T(64, 236, '卵', 17) + T(326, 236, '成蟲', 17); return svg(380, 252, b); })();

/* ===== 第 12 關 三種材料吸水 ===== */
figs['12-a'] = (() => { const y0 = 190, k = 22; let b = B(14, y0, 324, 44, WATER) + L(14, y0, 338, y0, DEEP, 2) + D('M14,168 L14,234 L338,234 L338,168', 'none', GLASS, 3) + L(14, 34, 338, 34, INK, 5);
  for (const [x, n, cm, c] of [[56, '甲', 5, '#fbf3e4'], [156, '乙', 0, '#eef0f2'], [256, '丙', 2, '#f6ead6']]) { b += B(x - 17, 34, 34, y0 - 34 - cm * k, c) + B(x - 17, y0 - cm * k, 34, cm * k, '#4fa3dd') + R(x - 17, 34, 34, y0 + 18 - 34, 'none', INK, 2) + R(x - 10, 24, 20, 14, '#444', INK, 1) + T(x, 12, n, 19) + (cm ? L(x + 22, y0, x + 22, y0 - cm * k, RED, 2) + L(x + 18, y0 - cm * k, x + 26, y0 - cm * k, RED, 2) : '') + T(x + 26, cm ? y0 - (cm * k) / 2 : y0 - 14, `${cm} 公分`, 15, 'start', RED); }
  return svg(352, 244, b); })();

/* ===== 第 13 關 玻璃片夾迴紋針、棉線澆花 ===== */
figs['13-a'] = (() => { const clip = (x, y) => D(`M${x},${y} l0,26 q0,7 7,7 q7,0 7,-7 l0,-34 q0,-10 -10,-10 q-10,0 -10,10 l0,30`, 'none', '#7b5cc9', 3);
  let b = B(14, 176, 180, 44, WATER) + L(14, 176, 194, 176, DEEP, 2) + D('M14,150 L14,220 L194,220 L194,150', 'none', GLASS, 3);
  b += R(50, 40, 108, 166, 'rgba(205,228,240,.55)', GLASS, 3) + R(56, 32, 11, 182, 'none', '#b5651d', 5, 5) + clip(136, 92) + T(104, 14, '從前面看', 16) + T(62, 236, '橡皮筋', 15) + T(148, 236, '迴紋針', 15) + L(143, 140, 146, 226, INK, 1.2) + T(104, 100, '？', 34, 'middle', RED);
  b += T(276, 14, '從上面看', 16) + P([[222, 92], [330, 70], [330, 76], [222, 98]], '#cfe6f2', GLASS, 2) + P([[222, 100], [330, 122], [330, 128], [222, 106]], '#cfe6f2', GLASS, 2) + D('M230,88 L230,110', 'none', '#b5651d', 5) + C(318, 99, 13, '#e6dcfa', '#7b5cc9', 3) + T(232, 134, '橡皮筋', 15) + T(312, 148, '迴紋針', 15);
  return svg(348, 250, b); })();
figs['13-b'] = (() => { let b = ''; const one = (ox, oy, n, th) => { let g = badge(ox + 18, oy + 20, n) + L(ox + 6, oy + 124, ox + 166, oy + 124, WOOD, 5);
    g += D(`M${ox + 52},${oy + 72} q-4,-22 -16,-28 M${ox + 52},${oy + 72} q2,-26 16,-34 M${ox + 52},${oy + 72} L${ox + 52},${oy + 34}`, 'none', GREEN, 4);
    g += P([[ox + 26, oy + 70], [ox + 80, oy + 70], [ox + 72, oy + 122], [ox + 34, oy + 122]], '#c97b4a') + P([[ox + 29, oy + 76], [ox + 77, oy + 76], [ox + 74, oy + 96], [ox + 32, oy + 96]], '#7a5233', '#7a5233', 1);
    g += cup(ox + 108, oy + 66, 46, 56, oy + 82); return g + D(th(ox, oy), 'none', '#e0218a', 4); };
  b += one(0, 0, '甲', (x, y) => `M${x + 66},${y + 90} L${x + 66},${y + 58} Q${x + 78},${y + 44} ${x + 88},${y + 64} L${x + 90},${y + 104}`);
  b += one(176, 0, '乙', (x, y) => `M${x + 126},${y + 110} L${x + 126},${y + 58} Q${x + 112},${y + 40} ${x + 98},${y + 60} L${x + 92},${y + 118}`);
  b += one(0, 138, '丙', (x, y) => `M${x + 66},${y + 90} L${x + 66},${y + 58} Q${x + 96},${y + 26} ${x + 128},${y + 58} L${x + 130},${y + 110}`);
  b += one(176, 138, '丁', (x, y) => `M${x + 120},${y + 108} L${x + 120},${y + 56} Q${x + 131},${y + 34} ${x + 142},${y + 56} L${x + 142},${y + 108}`);
  return svg(350, 268, b); })();

/* ===== 第 14 關 傾斜的瓶子、連通管 ===== */
figs['14-a'] = (() => { let b = '', id = 0; const one = (ox, oy, n, tilt) => { id += 1; const cx = ox + 96, cy = oy + 66; const shape = `M-27,46 L-27,-22 Q-27,-34 -11,-38 L-11,-52 L11,-52 L11,-38 Q27,-34 27,-22 L27,46 Z`, tr = `translate(${cx} ${cy}) rotate(28)`;
    const w = (a) => { const s = Math.sin(rad(a)), c = Math.cos(rad(a)), g = 100; return [[-g * c, -g * s + 6], [g * c, g * s + 6], [g * c - 200 * s, g * s + 200 * c], [-g * c - 200 * s, -g * s + 200 * c]].map(([x, y]) => [cx + x, cy + y]); };
    return `<clipPath id="k${id}"><path d="${shape}" transform="${tr}"/></clipPath><g clip-path="url(#k${id})"><polygon points="${w(tilt).map((p) => p.map(f).join(',')).join(' ')}" fill="${WATER}" stroke="${DEEP}" stroke-width="3"/></g><path d="${shape}" transform="${tr}" fill="none" stroke="${GLASS}" stroke-width="3.5" stroke-linejoin="round"/>` + badge(ox + 22, oy + 26, n); };
  b += one(0, 0, '甲', 28) + one(170, 0, '乙', 0) + one(0, 136, '丙', -28) + one(170, 136, '丁', 56) + L(170, 6, 170, 266, GREY, 1.5) + L(8, 136, 332, 136, GREY, 1.5);
  return svg(340, 272, b); })();
const pour = (x, y) => arrow(x, y, x, y + 34, DEEP, 6);
figs['14-b'] = (() => { const y = 190; let b = D(`M34,54 L34,${y} L34,${y + 20} L316,${y + 20} M34,54 L34,${y + 20} M56,54 L56,${y} L112,${y} M112,${y} L112,54 M202,54 L202,${y} L258,${y} L230,54 M316,${y + 20} L284,54`, 'none', GLASS, 3.5) + pour(45, 6) + T(66, 22, '倒水', 17, 'start', DEEP) + T(45, 232, '左', 17) + T(157, 232, '中', 17) + T(292, 232, '右', 17);
  return svg(340, 244, b); })();
figs['14-c'] = (() => { const u = (ox, yl, yr, lev) => { const xl = ox + 40, xr = ox + 124, yb = 170, d = (a, c) => `M${xl},${a} L${xl},${yb - 30} Q${xl},${yb} ${xl + 30},${yb} L${xr - 30},${yb} Q${xr},${yb} ${xr},${yb - 30} L${xr},${c}`; return D(d(yl, yr), 'none', GLASS, 20, BUTT) + D(d(yl - 1, yr - 1), 'none', '#fff', 15, BUTT) + `<clipPath id="u${ox}"><rect x="${ox}" y="${lev}" width="170" height="200"/></clipPath><g clip-path="url(#u${ox})">${D(d(yl, yr), 'none', WATER, 15)}</g>`; };
  const card = (x) => R(x - 20, 74, 40, 70, '#fff3c9', '#c79a2a', 2, 6) + T(x, 109, '？', 26, 'middle', RED);
  let b = u(0, 66, 66, 104) + L(24, 104, 140, 104, RED, 2, DASH) + T(40, 50, '甲', 19) + T(124, 50, '乙', 19) + T(82, 200, '原來', 17) + L(170, 20, 170, 204, GREY, 1.5);
  b += u(172, 66, 34, 130) + card(212) + card(296) + T(212, 50, '甲', 19) + T(296, 18, '乙', 19) + arrow(326, 72, 326, 32, GREEN, 5) + T(254, 200, '把乙端抬高', 17);
  return svg(344, 216, b); })();
figs['14-d'] = (() => { const y = 150, xs = [14, 62, 110]; const g1 = xs.map((x, i) => `M${x},58 L${x},${i ? y : y + 16} M${x + 34},58 L${x + 34},${i < 2 ? y : y + 16}`).join(' ') + ` M14,${y + 16} L144,${y + 16} M48,${y} L62,${y} M96,${y} L110,${y}`;
  let b = D(g1, 'none', GLASS, 3.5) + pour(31, 12) + T(52, 26, '倒水', 16, 'start', DEEP) + T(79, 194, '甲組', 16) + L(170, 10, 170, 206, GREY, 1.5);
  b += xs.map((x) => cup(x + 180, 58, 34, y + 16 - 58, null)).join('').replace(/stroke-width="3"/g, 'stroke-width="3.5"') + pour(211, 12) + T(232, 26, '倒水', 16, 'start', DEEP) + T(259, 194, '乙組', 16);
  return svg(344, 212, b); })();
figs['14-e'] = (() => { let b = ''; for (const [x, lv, n] of [[80, 76, 1], [170, 112, 2], [260, 76, 3]]) b += cup(x - 17, 40, 34, 130, lv) + T(x, 20, `${n} 號`, 18); return svg(340, 226, b + R(30, 146, 280, 66, '#c9b08a', INK, 2.5, 6) + T(170, 180, '盒子遮住底部', 18)); })();

/* ===== 第 15 關 掛海報、茶壺、儲水桶、洗手臺 ===== */
figs['15-a'] = (() => { const lv = 150, x1 = 74, x2 = 276, dy = 26, h = 104, a = Math.atan2(dy, x2 - x1), nx = Math.sin(a) * h, ny = Math.cos(a) * h;
  let b = P([[x1, lv], [x2, lv + dy], [x2 + nx, lv + dy - ny], [x1 + nx, lv - ny]], '#fde9b8', '#a8642a', 6) + T(178, 112, '海報', 26, 'middle', '#a8642a');
  const d = `M${x1 - 12},106 L${x1 - 12},194 Q${x1 - 12},238 ${x1 + 40},238 L${x2 - 36},238 Q${x2 + 16},238 ${x2 + 16},194 L${x2 + 16},106`; b += D(d, 'none', GLASS, 17, BUTT) + D(d.replace(/,106/g, ',105'), 'none', '#fff', 12, BUTT) + `<clipPath id="p"><rect x="0" y="${lv}" width="350" height="120"/></clipPath><g clip-path="url(#p)">${D(d, 'none', WATER, 12)}</g>`;
  b += L(22, lv, 330, lv, RED, 2, DASH) + T(38, lv - 14, '水面', 16, 'middle', RED) + T(314, lv - 14, '水面', 16, 'middle', RED) + T(x1 + 8, 262, '左', 18) + T(x2 - 4, 262, '右', 18); return svg(350, 274, b); })();
figs['15-b'] = (() => { const sp = 92; let b = D('M84,86 Q30,80 34,130 Q38,172 86,166', 'none', '#7d5a3c', 9) + P([[196, 124], [256, sp], [276, sp], [198, 172]], '#f3e3cf', '#7d5a3c', 3) + D(`M92,54 L188,54 Q214,112 200,196 L80,196 Q66,112 92,54 Z`, '#fbf3e6', '#7d5a3c', 4) + B(194, 130, 9, 36, '#f6ead9') + R(88, 42, 104, 13, '#e4cba6', '#7d5a3c', 3, 5) + C(140, 34, 8, '#e4cba6', '#7d5a3c', 3) + L(30, 199, 320, 199, WOOD, 6);
  for (const [y, n] of [[62, '甲'], [sp, '乙'], [128, '丙'], [164, '丁']]) b += L(78, y, 300, y, y === sp ? BLUE : BLUE, 2, DASH) + badge(314, y, n, 13); return svg(340, 216, b + T(276, 22, '壺嘴', 16) + L(272, 34, 267, sp - 6, INK, 1.3)); })();
figs['15-c'] = (() => { const one = (ox, oy, n, tk, tb) => { const x = ox + 44, y = oy + 18, h = 92, w = 66, base = y + h; let b = cup(x, y, w, h, base - tk, '#6d5a49') + D(`M${x + w},${base - 12} L${x + w + 24},${base - 12} L${x + w + 24},${y}`, 'none', GLASS, 14, BUTT) + D(`M${x + w - 3},${base - 12} L${x + w + 24},${base - 12} L${x + w + 24},${y - 1}`, 'none', '#fff', 9, BUTT);
    b += D(`M${x + w - 4},${base - 12} L${x + w + 24},${base - 12}${tb > 12 ? ` L${x + w + 24},${base - tb}` : ''}`, 'none', WATER, 9, BUTT); return b + badge(ox + 20, oy + 28, n); };
  return svg(344, 252, one(0, 0, '甲', 56, 82) + one(172, 0, '乙', 56, 30) + one(0, 124, '丙', 56, 56) + one(172, 124, '丁', 56, 12) + L(172, 8, 172, 244, GREY, 1.5) + L(8, 126, 336, 126, GREY, 1.5)); })();
figs['15-d'] = (() => { const d = 'M120,82 L120,166 Q120,204 152,204 Q184,204 184,166 L184,150 Q184,132 206,132 L316,132'; let b = D('M50,40 L190,40 Q184,82 120,82 Q56,82 50,40 Z', '#eef6fb', GLASS, 4) + R(168, 14, 12, 28, '#b9c4cf', INK, 2) + D('M174,16 L142,16 L142,26', 'none', '#b9c4cf', 9) + R(312, 60, 24, 170, GREY, INK, 2);
  b += D(d, 'none', GLASS, 24, BUTT) + D(d.replace('M120,82', 'M120,78'), 'none', '#fff', 18, BUTT) + `<clipPath id="s"><rect x="100" y="150" width="105" height="80"/></clipPath><g clip-path="url(#s)">${D(d, 'none', WATER, 18)}</g>` + T(58, 186, '留下的水', 17) + L(92, 190, 116, 190, INK, 1.5) + T(250, 110, '往下水道', 16) + arrow(222, 132, 276, 132, GREEN, 4) + T(96, 24, '洗手臺', 17);
  return svg(344, 240, b); })();

/* ===== 第 16 關 虹吸 ===== */
figs['16-a'] = (() => { const lv = 116; let b = B(20, lv, 128, 92, WATER) + L(20, lv, 148, lv, DEEP, 2) + D('M20,84 L20,208 L148,208 L148,84', 'none', GLASS, 4) + L(6, 212, 168, 212, WOOD, 7) + tube('M92,176 L92,72 Q92,36 134,36 L176,36 Q206,36 214,60', WATER, 11);
  b += L(148, lv, 336, lv, RED, 2, DASH) + T(196, lv - 13, '水面', 16, 'middle', RED) + T(60, 194, '入水口', 16); for (const [y, n] of [[42, '甲'], [79, '乙'], [lv, '丙'], [180, '丁']]) b += D(`M214,60 Q232,${(60 + y) / 2 + 14} 262,${y}`, 'none', '#9fb4c4', 3, DASH) + C(264, y, 6, RED, '#fff', 1.5) + badge(294, y, n); return svg(344, 226, b); })();
figs['16-b'] = (() => { const b = cup(22, 66, 116, 130, 92) + cup(206, 66, 116, 130, 160) + L(8, 200, 336, 200, WOOD, 7) + tube('M92,182 L92,62 Q92,28 130,28 L214,28 Q252,28 252,62 L252,186', WATER, 11) + T(48, 180, '甲', 22) + T(296, 180, '乙', 22) + T(172, 49, '裝滿水的水管', 15); return svg(344, 214, b); })();

/* ===== 第 17 關 山地、丘陵、平原的高低 ===== */
figs['17-a'] = (() => { const g = 206; let b = D(`M0,${g} L0,96 L30,60 L52,84 L82,34 L112,78 L130,62 L158,${g - 58} Q172,${g - 76} 188,${g - 54} Q200,${g - 40} 212,${g - 52} Q228,${g - 68} 244,${g - 40} Q254,${g - 22} 270,${g - 20} L372,${g - 18} L372,${g} Z`, '#a9cf8e', '#4f7d3c', 2.5);
  for (const [x, y] of [[20, 128], [48, 122], [78, 100], [104, 124], [62, 160], [128, 140], [26, 170], [98, 168]]) b += P([[x, y - 14], [x + 9, y + 6], [x - 9, y + 6]], '#5f9a4c', '#3f7033', 1.2); for (const x of [180, 226]) b += P([[x, g - 46], [x + 7, g - 32], [x - 7, g - 32]], '#5f9a4c', '#3f7033', 1.2);
  for (let i = 0; i < 4; i++) b += R(276 + i * 23, g - 15, 20, 10, '#f3dc84', '#b59a3a', 1.2); b += L(0, 116, 372, 116, RED, 2, DASH) + T(366, 102, '1000 公尺', 15, 'end', RED);
  return svg(372, 246, b + L(0, g, 372, g, '#4f7d3c', 3) + badge(72, 228, '甲') + badge(206, 228, '乙') + badge(320, 228, '丙')); })();

/* ===== 第 18 關 兩個相同的土堆，澆水以後 ===== */
figs['18-a'] = (() => { const one = (ox, n, dep, far) => { const y = 150, c = ox + 70; let g = badge(ox + 20, 24, n) + D(`M${c - 56},${y} L${c - 14},${y - 84} L${c + 14},${y - 84} L${c + 56},${y}`, 'none', '#8f8f8f', 2, DASH);
    g += D(`M${c - 56},${y} L${c - 16},${y - 80} Q${c - 8},${y - 82} ${c - 4},${y - 82 + dep} Q${c + 6},${y - 74 + dep} ${c + 20},${y - 66 + dep * 0.6} L${c + 56},${y} Z`, '#b98752', '#6d4a26', 2.5); g += D(`M${c + 50},${y} Q${c + 58 + far * 0.4},${y - 16} ${c + 56 + far},${y} Z`, '#cfa06c', '#6d4a26', 2);
    for (let i = 0; i < 4 + far / 9; i++) g += C(c + 58 + (i * (far - 6)) / (3 + far / 9), y - 3 - (i % 2) * 4, 2.6, '#8a6236', '#6d4a26', 0.8); g += L(c + 56, y + 14, c + 56 + far, y + 14, RED, 2) + L(c + 56, y + 9, c + 56, y + 19, RED, 2) + L(c + 56 + far, y + 9, c + 56 + far, y + 19, RED, 2); return g; };
  return svg(372, 206, L(4, 151.5, 368, 151.5, WOOD, 4) + one(0, '甲', 12, 24) + one(172, '乙', 40, 68) + T(280, 24, '虛線：澆水以前', 15) + T(186, 190, '紅線：土石被沖出去的距離', 15, 'middle', RED)); })();

/* ===== 第 19 關 震源和震央、用方位找震央 ===== */
figs['19-a'] = (() => { const s = 74, x = 176; let b = B(0, 0, 344, s, '#e4f2fb') + B(0, s, 344, 176, '#e0c49c') + L(0, s, 344, s, '#6d4a26', 3); for (const r of [26, 39, 52]) b += `<circle cx="${x}" cy="196" r="${r}" fill="none" stroke="${RED}" stroke-width="1.6" opacity="${0.9 - r / 100}"/>`;
  const house = (hx) => R(hx - 13, s - 22, 26, 22, '#fff3d6', INK, 2) + P([[hx - 18, s - 22], [hx + 18, s - 22], [hx, s - 38]], '#d6452f', INK, 2); b += house(52) + house(296) + L(x, s, x, 196, INK, 2.5, DASH);
  let st = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = rad(i * 36 - 90); st.push([x + r * Math.cos(a), 196 + r * Math.sin(a)]); } b += P(st, '#ffd23f', RED, 2) + C(x, s, 6, RED, '#fff', 2);
  b += badge(x + 34, 208, '甲') + L(x + 15, 201, x + 21, 203, INK, 1.5) + L(x + 5, s - 6, x + 20, s - 22, INK, 1.5) + badge(x + 30, s - 32, '乙') + D(`M${x - 12},${s + 4} q-10,0 -10,12 L${x - 22},${(s + 196) / 2 - 10} q0,8 -8,9 q8,1 8,9 L${x - 22},180 q0,12 10,12`, 'none', INK, 2) + badge(x - 48, (s + 196) / 2, '丙') + T(48, 100, '地面', 16) + T(300, 230, '地底下', 16);
  return svg(344, 250, b); })();
figs['19-b'] = (() => { const c = [170, 152], k = 6; let b = R(3, 3, 338, 298, '#eef6e8', '#9cc48c', 2, 10); for (const r of [10, 20]) b += `<circle cx="${c[0]}" cy="${c[1]}" r="${r * k}" fill="none" stroke="#7d9bb5" stroke-width="1.8" stroke-dasharray="6 5"/>`; b += L(c[0] - 132, c[1], c[0] + 132, c[1], '#b9c9d6', 1.5) + L(c[0], c[1] - 132, c[0], c[1] + 132, '#b9c9d6', 1.5);
  b += C(...c, 7, BLUE, '#fff', 2) + T(c[0] - 24, c[1] + 18, '學校', 16, 'middle', BLUE) + compass(297, 262, 18).replace(/font-size="16"/g, 'font-size="14"'); const tag = (x, y, s) => `<rect x="${x - 34}" y="${y - 10}" width="68" height="20" fill="#eef6e8"/>` + T(x, y, s, 14, 'middle', '#47657f'); b += tag(c[0] + 44, c[1] + 44, '10 公里') + tag(c[0] + 88, c[1] + 88, '20 公里');
  for (const [dx, dy, n, bx, by] of [[10, 0, '甲', 0, -22], [20, 0, '乙', 0, -22], [-20, 0, '丙', 0, -22], [0, -20, '丁', 24, 0]]) { const x = c[0] + dx * k, y = c[1] + dy * k; b += C(x, y, 6, RED, '#fff', 1.5) + badge(x + bx, y + by, n); } return svg(344, 304, b); })();

for (const [n, s] of Object.entries(figs)) writeFileSync(new URL(`ns4b-${n}.svg`, OUT), s);
writeFileSync(new URL('../drafts/ns4b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>四下自然的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:8px;margin:8px;align-items:flex-start}figure{margin:0;border:1px solid #ccc;padding:4px}img{display:block;max-width:330px;height:auto}</style>\n${Object.keys(figs).map((n) => `<figure><figcaption>${n}</figcaption><img src="../../data/fig/ns4b-${n}.svg"></figure>`).join('\n')}\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
