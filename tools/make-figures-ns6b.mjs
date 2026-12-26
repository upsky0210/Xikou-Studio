// 產生六下自然（ns6b）題目用的圖（SVG）：node tools/make-figures-ns6b.mjs
// 輸出到 data/fig/，檔名 ns6b-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/ns6b/figs.html（這支程式會一起更新）。
// 都是自己畫的示意圖，沒有用課本的照片。箭頭方向會影響答案，改圖以後要一張一張看過。
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', BLUE = '#1f5fc0', RED = '#d6452f', GREEN = '#2f8f4e', WOOD = '#e8c48a', STEEL = '#c9d3de', SKY = '#d8ebfb', YEL = '#fbe3a1';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100, rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}" font-size="18" font-weight="700">\n<rect width="${w}" height="${h}" fill="#fff"/>\n${b}\n</svg>\n`;
const T = (x, y, s, size = 18, a = 'middle', c = INK) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" dominant-baseline="central" font-size="${size}" fill="${c}">${s}</text>`;
const L = (x1, y1, x2, y2, c = INK, w = 2.5, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const P = (pts, fill, c = INK, w = 2.5) => `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const C = (x, y, r, fill = '#fff', c = INK, w = 2.5) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const R = (x, y, w, h, fill, c = INK, sw = 2.5) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
// 直箭頭：從 (x1,y1) 指到 (x2,y2)
function arrow(x1, y1, x2, y2, c = GREEN, w = 5) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.8, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), s = w * 1.7;
  return L(x1, y1, bx, by, c, w) + `<polygon points="${f(x2)},${f(y2)} ${f(bx - s * Math.sin(a))},${f(by + s * Math.cos(a))} ${f(bx + s * Math.sin(a))},${f(by - s * Math.cos(a))}" fill="${c}"/>`;
}
// 弧形箭頭：畫面上角度變大＝順時針
function turn(cx, cy, r, a0, a1, c = RED, w = 5) {
  const p = (a, q = r) => [cx + q * Math.cos(rad(a)), cy + q * Math.sin(rad(a))], cw = a1 > a0, back = a1 - (cw ? 1 : -1) * (14 / r) * 57.3;
  const [x0, y0] = p(a0), [xb, yb] = p(back), [xt, yt] = p(a1), i = p(back, r - 9), o = p(back, r + 9);
  return `<path d="M${f(x0)},${f(y0)} A${r},${r} 0 ${Math.abs(back - a0) > 180 ? 1 : 0} ${cw ? 1 : 0} ${f(xb)},${f(yb)}" fill="none" stroke="${c}" stroke-width="${w}"/><polygon points="${f(xt)},${f(yt)} ${f(i[0])},${f(i[1])} ${f(o[0])},${f(o[1])}" fill="${c}"/>`;
}
const pivot = (x, y, s = 16, fill = RED) => P([[x, y], [x - s, y + s * 1.6], [x + s, y + s * 1.6]], fill);
const badge = (x, y, s, r = 14) => C(x, y, r, '#fff', INK, 2) + T(x, y + 0.5, s, 17);
const weight = (cx, y, s = 34, name = '重物') => R(cx - s / 2 - 5, y, s + 10, s, YEL) + T(cx, y + s / 2, name, 16);
const figs = {};

/* ===== 第 1 關 認識槓桿 ===== */
// 木棍搬石頭：支點在中間偏右。甲＝石頭、乙＝支點、丙＝手施力
figs['01-a'] = (() => { const y = 110; let b = R(30, y, 310, 10, WOOD);
  b += `<path d="M36,${y} q4,-44 36,-44 q34,2 38,44 z" fill="#b9b4ac" stroke="${INK}" stroke-width="2.5"/>` + T(73, y - 18, '石頭', 16) + pivot(140, y + 10, 18, '#8b95a1');
  b += arrow(322, 34, 322, y - 2) + T(312, 44, '手往下壓', 17, 'end', GREEN);
  b += badge(73, y + 32, '甲') + badge(140, y + 60, '乙') + badge(322, y + 32, '丙'); return svg(360, 196, b); })();
// 三支槓桿比兩臂長短（1 格一樣長）
figs['01-b'] = (() => { const one = (i, n, a, bb) => { const y = 54 + i * 92, k = 34, x0 = 66, p = x0 + a * k; let b = T(22, y, n, 20) + L(x0, y, x0 + (a + bb) * k, y, INK, 6);
    for (let j = 0; j <= a + bb; j++) b += L(x0 + j * k, y - 7, x0 + j * k, y + 7, INK, 2);
    return b + pivot(p, y + 3, 13) + arrow(x0, y + 4, x0, y + 40, BLUE, 4) + arrow(x0 + (a + bb) * k, y + 4, x0 + (a + bb) * k, y + 40, GREEN, 4) + T(x0, y - 21, '抗力點', 16, 'middle', BLUE) + T(x0 + (a + bb) * k, y - 21, '施力點', 16, 'middle', GREEN); };
  return svg(340, 314, one(0, '甲', 2, 5) + one(1, '乙', 5, 2) + one(2, '丙', 3, 3) + T(332, 300, '紅色三角形是支點', 15, 'end', RED)); })();

/* ===== 第 2 關 槓桿的平衡：折線圖。抗力臂 2 點、抗力 60 公克重 → 施力臂 1～6 點 */
figs['02-a'] = (() => { const X = (v) => 62 + v * 45, Y = (v) => 246 - v * 1.6, d = [1, 2, 3, 4, 5, 6].map((a) => [a, 120 / a]); let b = T(180, 16, '施力臂長度和施力大小', 17) + T(8, 40, '砝碼重量（公克重）', 14, 'start');
  for (let v = 0; v <= 120; v += 20) b += L(62, Y(v), 346, Y(v), v ? '#d5d5d5' : INK, v ? 1 : 2) + T(54, Y(v), v, 14, 'end');
  d.forEach(([a, v], i) => { b += T(X(a), 262, a, 15); if (i) b += L(X(d[i - 1][0]), Y(d[i - 1][1]), X(a), Y(v), BLUE, 3); });
  d.forEach(([a, v], i) => { b += C(X(a), Y(v), 5, BLUE, BLUE, 1) + (i ? T(X(a) + 8, Y(v) - 14, f(v), 14) : T(X(a) + 12, Y(v) + 6, f(v), 14, 'start')); });
  return svg(360, 300, b + T(346, 286, '施力臂長度（點）', 14, 'end')); })();
// 晒衣架：左邊第 2 格掛 2 隻襪子，右邊還沒有掛
figs['02-b'] = (() => { const k = 32, cx = 180, y = 60; let b = L(cx, 14, cx, y, INK, 4) + L(cx - 5 * k, y, cx + 5 * k, y, '#8b95a1', 9);
  for (let j = -5; j <= 5; j++) if (j) b += L(cx + j * k, y - 7, cx + j * k, y + 7, INK, 2) + T(cx + j * k, y - 20, Math.abs(j), 15);
  const sock = (x, yy) => `<path d="M${x - 8},${yy} h16 v30 h12 q6,14 -8,14 h-20 z" fill="#9cc7ee" stroke="${INK}" stroke-width="2"/>`;
  b += L(cx - 2 * k, y + 6, cx - 2 * k, y + 16) + sock(cx - 2 * k, y + 16) + sock(cx - 2 * k, y + 64) + L(cx, y + 5, cx, y + 5);
  return svg(360, 180, b + C(cx, y, 7, RED) + T(36, 150, '左邊', 17) + T(290, 150, '右邊', 17) + T(cx, 104, '支點', 16, 'middle', RED)); })();

/* ===== 第 3 關 三類工具的示意圖 ===== */
figs['03-a'] = (() => { const one = (i, n, F, V, K) => { const y = 66 + i * 124, X = (v) => 70 + v * 252; let b = T(24, y, n, 21) + L(X(0), y, X(1), y, INK, 6);
    const mid = [F, V, K].sort((a, c) => a - c)[1];
    b += pivot(X(K), y + 3, 13) + T(X(K), y + 42, '支點', 16, 'middle', RED);
    b += C(X(V), y, 7, BLUE, INK, 2) + T(X(V), y - 22, '抗力點', 16, 'middle', BLUE) + C(X(F), y, 7, GREEN, INK, 2) + T(X(F), y - 22, '施力點', 16, 'middle', GREEN); return b; };
  return svg(360, 372, one(0, '甲', 1, 0.3, 0) + one(1, '乙', 0.36, 1, 0) + one(2, '丙', 1, 0, 0.5)); })();
// 剪刀：支點在中間，刀口上三個位置（到支點的距離 1、2、3 份）
figs['03-b'] = (() => { const cx = 206, cy = 96; let b = '';
  b += `<g transform="rotate(12 ${cx} ${cy})">${P([[cx + 60, cy + 7], [cx + 60, cy - 7], [cx - 20, cy - 11], [cx - 190, cy], [cx - 20, cy + 5]], STEEL)}${`<ellipse cx="${cx + 92}" cy="${cy}" rx="36" ry="20" fill="none" stroke="#e07a3a" stroke-width="10"/>`}</g>`;
  b += `<g transform="rotate(-12 ${cx} ${cy})">${P([[cx + 60, cy + 7], [cx + 60, cy - 7], [cx - 20, cy - 5], [cx - 190, cy], [cx - 20, cy + 11]], STEEL)}${`<ellipse cx="${cx + 92}" cy="${cy}" rx="36" ry="20" fill="none" stroke="#e07a3a" stroke-width="10"/>`}</g>`;
  b += C(cx, cy, 8, RED) + T(cx, cy + 34, '支點', 16, 'middle', RED);
  [['丙', 45], ['乙', 100], ['甲', 155]].forEach(([n, d]) => { b += L(cx - d, cy + 6, cx - d, cy + 62, BLUE, 2, 'stroke-dasharray="4 4"') + badge(cx - d, cy + 78, n); });
  return svg(360, 196, b + T(300, 184, '手握這裡', 16, 'middle', GREEN) + arrow(300, 172, 300, 146, GREEN, 3)); })();

/* ===== 第 4 關 輪軸（正面看）：拉右邊的線，左邊的重物上升 ===== */
const wheel = (cx, cy, R1, r1, loadOnAxle) => { let b = C(cx, cy, R1, '#f4a79c') + C(cx, cy, r1, '#fff') + C(cx, cy, 4, INK), lx = cx - (loadOnAxle ? r1 : R1), fx = cx + (loadOnAxle ? R1 : r1);
  b += L(lx, cy, lx, cy + 104, BLUE, 3) + weight(lx, cy + 104, 32) + L(fx, cy, fx, cy + 92, GREEN, 3) + arrow(fx, cy + 84, fx, cy + 128, GREEN, 4) + T(fx, cy + 144, '手拉', 16, 'middle', GREEN); return b; };
figs['04-a'] = (() => { const cy = 88; return svg(360, 246, T(88, 16, '甲', 20) + wheel(88, cy, 52, 22, true) + T(272, 16, '乙', 20) + wheel(272, cy, 52, 22, false) + L(180, 20, 180, 226, '#bbb', 1.5) + T(88, cy - 34, '輪', 17) + T(272, cy - 34, '輪', 17) + T(88, cy + 13, '軸', 14) + T(272, cy + 13, '軸', 14)); })();

/* ===== 第 5 關 滑輪 ===== */
const wall = (x1, x2, y) => R(x1, y - 9, x2 - x1, 9, '#b9b4ac');
const fixed = (cx, top, lab) => { const cy = top + 62, r = 30; return wall(cx - 66, cx + 66, top) + L(cx, top, cx, cy, INK, 4) + L(cx - r, cy, cx - r, cy + 74, BLUE, 3) + L(cx + r, cy, cx + r, cy + 60, BLUE, 3) + `<path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}" fill="none" stroke="${BLUE}" stroke-width="3"/>` + C(cx, cy, r - 3, '#f4c08a') + C(cx, cy, 4, INK) + weight(cx - r, cy + 74, 32) + (lab ? arrow(cx + r, cy + 54, cx + r, cy + 104) + T(cx + r + 4, cy + 120, '手施力', 16, 'middle', GREEN) : ''); };
const moving = (cx, top, lab) => { const cy = top + 104, r = 30; return wall(cx - 66, cx + 66, top) + L(cx - r, top, cx - r, cy, BLUE, 3) + L(cx + r, cy, cx + r, top + 56, BLUE, 3) + `<path d="M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy}" fill="none" stroke="${BLUE}" stroke-width="3"/>` + C(cx, cy, r - 3, '#f4c08a') + C(cx, cy, 4, INK) + L(cx, cy, cx, cy + 46, INK, 4) + weight(cx, cy + 46, 32) + (lab ? arrow(cx + r, top + 74, cx + r, top + 24) + T(cx + r + 11, top + 46, '手施力', 16, 'start', GREEN) : ''); };
figs['05-a'] = svg(360, 254, T(82, 14, '甲', 20) + fixed(82, 38, true) + T(262, 14, '乙', 20) + moving(256, 38, true) + L(172, 20, 172, 236, '#bbb', 1.5));
figs['05-b'] = (() => { const cx = 160, top = 24, cy = top + 104; return svg(330, 236, moving(cx, top, true) + badge(cx - 30, cy, '1', 13) + badge(cx, cy, '2', 13) + badge(cx + 30, cy, '3', 13)); })();

/* ===== 第 6 關 齒輪 ===== 齒數和半徑成正比，齒才咬得起來 */
const M = 6.4;
function gear(cx, cy, z, phase, fill) { const r = (M * z) / 2, pts = [], st = 360 / z; for (let i = 0; i < z; i++) { const a = phase + i * st; for (const [d, q] of [[-0.27, r - 5.5], [-0.15, r + 5], [0.15, r + 5], [0.27, r - 5.5]]) pts.push([cx + q * Math.cos(rad(a + d * st)), cy + q * Math.sin(rad(a + d * st))]); } return P(pts, fill, INK, 2) + C(cx, cy, 5, INK); }
const gr = (z) => (M * z) / 2;
figs['06-a'] = (() => { const z1 = 24, z2 = 12, x1 = 104, y = 112, x2 = x1 + gr(z1) + gr(z2); return svg(300, 224, gear(x1, y, z1, 0, '#a9d3f5') + gear(x2, y, z2, 180 + 180 / z2, YEL) + turn(x1, y, 46, 200, 340) + T(x1, y + 28, '大齒輪', 17) + T(x2, y + 62, '小齒輪', 17) + T(x2, y - 19, '？', 22, 'middle', RED)); })();
figs['06-b'] = (() => { const z1 = 20, z2 = 10, x1 = 90, x2 = 262, y = 92, r1 = gr(z1) + 6, r2 = gr(z2) + 6, a = Math.acos((r1 - r2) / (x2 - x1)), p = (x, r, s) => [x + r * Math.cos(a), y + s * r * Math.sin(a)];
  const [ax, ay] = p(x1, r1, -1), [bx, by] = p(x2, r2, -1), [cx, cy] = p(x2, r2, 1), [dx, dy] = p(x1, r1, 1);
  const ch = `<path d="M${f(ax)},${f(ay)} L${f(bx)},${f(by)} A${f(r2)},${f(r2)} 0 0 1 ${f(cx)},${f(cy)} L${f(dx)},${f(dy)} A${f(r1)},${f(r1)} 0 1 1 ${f(ax)},${f(ay)} Z" fill="none" stroke="#6b7280" stroke-width="6" stroke-dasharray="9 3"/>`;
  return svg(330, 206, gear(x1, y, z1, 0, '#a9d3f5') + gear(x2, y, z2, 0, YEL) + ch + turn(x1, y, 40, 200, 340) + T(x1, y + 26, '大齒輪', 16) + T(x2, y + 58, '小齒輪', 17) + T(x2, y - 19, '？', 22, 'middle', RED) + T(176, 186, '鏈條', 17, 'middle', '#6b7280')); })();
figs['06-c'] = (() => { const z = [16, 12, 16], y = 96, x1 = 72, x2 = x1 + gr(28), x3 = x2 + gr(28); return svg(330, 190, gear(x1, y, 16, 0, '#a9d3f5') + gear(x2, y, 12, 180 + 180 / 12, YEL) + gear(x3, y, 16, 180, '#bfe3b4') + turn(x1, y, 32, 200, 340) + T(x1, y + 20, '甲', 19) + T(x2, y + 20, '乙', 19) + T(x3, y + 20, '丙', 19) + T(x2, y - 19, '？', 20, 'middle', RED) + T(x3, y - 19, '？', 20, 'middle', RED)); })();

/* ===== 第 10 關 海洋分區（課本 p.57 的內容，重畫） ===== */
figs['10-a'] = (() => { let b = R(0, 40, 360, 220, SKY, SKY, 0) + `<rect x="0" y="120" width="360" height="140" fill="#7fa9d6"/>`;
  b += P([[0, 28], [52, 40], [150, 106], [196, 122], [250, 250], [360, 256], [360, 262], [0, 262]], '#d9bd8c') + L(52, 40, 360, 40, BLUE, 3) + L(196, 120, 360, 120, BLUE, 2, 'stroke-dasharray="6 5"');
  b += T(300, 80, '甲', 24) + T(306, 190, '乙', 24) + T(300, 22, '海面', 16) + T(190, 138, '200 公尺', 15, 'end') + T(66, 200, '陸地和海底', 16);
  return svg(360, 262, b); })();

/* ===== 第 12 關 石虎路殺（課本 p.74：依道路種類的表加總） ===== */
function bars(title, unit, max, step, data, note, fill) { const W = 360, H = 280, l = 46, top = 62, base = 224; let b = T(W / 2, 18, title, 16) + T(8, 42, unit, 14, 'start'); for (let v = 0; v <= max; v += step) { const y = base - (v / max) * (base - top); b += L(l, y, W - 10, y, v ? '#d5d5d5' : INK, v ? 1 : 2) + T(l - 7, y, v, 14, 'end'); }
  const g = (W - l - 10) / data.length; data.forEach(([n, v], i) => { const x = l + g * (i + 0.5), y = base - (v / max) * (base - top); b += R(x - g * 0.3, y, g * 0.6, base - y, fill, INK, 1.5) + T(x, y - 11, v, 15) + T(x, base + 15, n, 14); }); return svg(W, H, b + T(W - 8, H - 14, note, 13, 'end')); }
figs['12-a'] = bars('臺灣石虎路殺的紀錄', '數量（起）', 40, 10, [['2017', 13], ['2018', 13], ['2019', 31], ['2020', 16], ['2021', 25], ['2022', 31]], '西元（年）；資料取自課本', '#f4c08a');

/* ===== 第 13 關 溫室效應示意圖 ===== */
figs['13-a'] = (() => { let b = R(0, 0, 360, 260, '#eef6fd', '#eef6fd', 0) + `<path d="M0,96 Q180,58 360,96 L360,130 Q180,92 0,130 Z" fill="#c4def5"/>` + `<path d="M0,222 Q180,184 360,222 L360,260 L0,260 Z" fill="#a5d19a"/>` + C(42, 34, 24, '#fdd45c');
  b += T(42, 34, '太陽', 14) + T(180, 98, '大氣（有溫室氣體）', 16) + T(180, 234, '地球表面', 17) + arrow(78, 52, 112, 196, '#e8962e', 5) + T(74, 160, '甲', 20) + arrow(196, 196, 196, 122, RED, 5) + T(178, 160, '乙', 20) + arrow(262, 122, 288, 196, RED, 5) + T(300, 158, '丙', 20) + arrow(232, 80, 250, 22, RED, 3); return svg(360, 260, b); })();

/* ===== 第 14 關 淨零排放翹翹板 ===== */
figs['14-a'] = (() => { let b = P([[180, 128], [152, 176], [208, 176]], '#6fae75') + L(40, 122, 320, 122, INK, 8); b += R(52, 62, 104, 54, '#f3b6ab') + T(104, 80, '人為活動', 15) + T(104, 101, '排放', 16) + R(204, 62, 104, 54, '#bfe3b4') + T(256, 89, '？', 26, 'middle', RED); return svg(360, 210, b + T(180, 24, '達到「淨零」時，兩邊平衡', 17) + T(180, 194, '淨零排放示意圖', 16)); })();

/* ===== 第 15 關 發電比率（課本 p.85，2022 年和 2030 年目標） ===== */
figs['15-a'] = (() => { const c = { 再生能源: '#7ccbc8', 核能: '#f5b35c', 天然氣: '#bfe3b4', 煤: '#c9b6e4', 石油: '#8b95a1' }, l = 14, W = 332; const row = (y, t, it) => { let x = l, b = T(l, y - 16, t, 16, 'start'); if (it.reduce((s, q) => s + q[1], 0) !== 100) throw new Error('合計不是 100');
      it.forEach(([n, v]) => { const w = (W * v) / 100; b += R(x, y, w, 58, c[n], INK, 1.5); b += v > 15 ? T(x + w / 2, y + 19, n, 15) + T(x + w / 2, y + 40, v + '%', 15) : v > 5 ? T(x + w / 2, y + 29, v + '%', 13) : ''; x += w; }); return b; };
  let b = T(180, 16, '臺灣的發電比率', 17) + row(62, '2022 年', [['再生能源', 9], ['核能', 8], ['天然氣', 39], ['煤', 42], ['石油', 2]]) + row(168, '2030 年目標', [['再生能源', 30], ['天然氣', 50], ['煤', 20]]);
  [['再生能源', 14], ['核能', 124], ['石油 2%', 204]].forEach(([n, x]) => { b += R(x, 246, 16, 16, c[n.split(' ')[0]], INK, 1.5) + T(x + 22, 254, n, 14, 'start'); }); return svg(360, 296, b + T(352, 284, '資料取自課本', 13, 'end')); })();

for (const [n, s] of Object.entries(figs)) writeFileSync(new URL(`ns6b-${n}.svg`, OUT), s);
writeFileSync(new URL('../drafts/ns6b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>六下自然的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:8px;margin:8px;align-items:flex-start}figure{margin:0;border:1px solid #ccc;padding:4px}img{display:block;max-width:330px;height:auto}</style>\n${Object.keys(figs).map((n) => `<figure><figcaption>${n}</figcaption><img src="../../data/fig/ns6b-${n}.svg"></figure>`).join('\n')}\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
