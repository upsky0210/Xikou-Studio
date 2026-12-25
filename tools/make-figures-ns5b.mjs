// 產生五下自然（ns5b）題目用的圖（SVG）：node tools/make-figures-ns5b.mjs
// 輸出到 data/fig/，檔名 ns5b-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/ns5b/figs.html（這支程式會一起更新）。
// 都是自己畫的示意圖，沒有用課本的照片和星座插圖。星空圖用真實的赤經、赤緯算位置；東西方向會影響答案，改圖以後要一張一張看過。
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', BLUE = '#1f5fc0', RED = '#d6452f', GREEN = '#2f8f4e', STEEL = '#c9d3de', SKY = '#d8ebfb', YEL = '#fbe3a1', NIGHT = '#18233f', STAR = '#ffe27a', PALE = '#dfe7f5';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100, rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, b, bg = '#fff') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}" font-size="18" font-weight="700">\n<rect width="${w}" height="${h}" fill="${bg}"/>\n${b}\n</svg>\n`;
const T = (x, y, s, size = 18, a = 'middle', c = INK) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" dominant-baseline="central" font-size="${size}" fill="${c}">${s}</text>`;
const L = (x1, y1, x2, y2, c = INK, w = 2.5, e = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" ${e}/>`;
const P = (pts, fill, c = INK, w = 2.5) => `<polygon points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const C = (x, y, r, fill = '#fff', c = INK, w = 2.5) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
const R = (x, y, w, h, fill, c = INK, sw = 2.5, rx = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
const D = (d, fill = 'none', c = INK, w = 2.5, e = '') => `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
function arrow(x1, y1, x2, y2, c = GREEN, w = 5) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.8, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), s = w * 1.7;
  return L(x1, y1, bx, by, c, w) + `<polygon points="${f(x2)},${f(y2)} ${f(bx - s * Math.sin(a))},${f(by + s * Math.cos(a))} ${f(bx + s * Math.sin(a))},${f(by - s * Math.cos(a))}" fill="${c}"/>`;
}
const badge = (x, y, s, r = 14) => C(x, y, r, '#fff', INK, 2) + T(x, y + 0.5, s, 17);
const DASH = 'stroke-dasharray="6 5"';
const figs = {};

/* ===== 星星的座標（J2000，赤經小時、赤緯度） ===== */
const S = {
  天樞: [11.062, 61.75], 天璇: [11.031, 56.38], 天璣: [11.897, 53.69], 天權: [12.257, 57.03], 玉衡: [12.9, 55.96], 開陽: [13.399, 54.93], 搖光: [13.792, 49.31], 北極星: [2.53, 89.26],
  // 大熊座其他的星（頭、前腳、後腳）
  o: [8.504, 60.72], h: [9.525, 63.06], u: [9.85, 59.04], th: [9.548, 51.68], io: [8.987, 48.04], chi: [11.767, 47.78], psi: [11.161, 44.5], mu: [10.372, 41.5], la: [10.285, 42.91], nu: [11.308, 33.09],
  c1: [1.907, 63.67], c2: [1.43, 60.24], c3: [0.945, 60.72], c4: [0.675, 56.54], c5: [0.153, 59.15],   // 仙后座，照課本的編號 1～5
  參四: [5.919, 7.41], 參五: [5.419, 6.35], 參一: [5.679, -1.94], 參二: [5.604, -1.2], 參三: [5.533, -0.3], 參六: [5.796, -9.67], 參七: [5.242, -8.2],
};
const star = (x, y, r = 5) => C(x, y, r, STAR, '#fff6cf', 1);
// 面向北方，以北天極為中心：東在右、西在左；lst 是當時的恆星時（小時）
const polar = (n, lst, k, cx, cy) => { const [ra, dec] = S[n], ha = rad((lst - ra) * 15), r = (90 - dec) * k; return [cx - r * Math.sin(ha), cy - r * Math.cos(ha)]; };

/* ===== 第 1 關 同一群星，兩種圖案 ===== */
figs['01-a'] = (() => { const B = ['天樞', '天璇', '天璣', '天權', '玉衡', '開陽', '搖光'], spoon = [B, ['天權', '天樞']];   // 轉到北極星的下方，勺子和大熊才是正的
  const one = (x0, name, lines) => { const q = (n) => { const [x, y] = polar(n, 23.2, 3.5, 0, 0); return [x0 + 96 + x, y - 58]; }; let b = '';
    for (const c of lines) for (let i = 1; i < c.length; i++) b += L(...q(c[i - 1]), ...q(c[i]), '#8fb4ff', 2);
    for (const n of [...B, 'o', 'h', 'u', 'th', 'io', 'chi', 'psi', 'mu', 'la', 'nu']) b += star(...q(n), B.includes(n) ? 5 : 3);
    return b + T(x0 + 20, 20, name, 20, 'middle', '#fff'); };
  return svg(380, 200, one(0, '甲', spoon) + L(190, 10, 190, 190, '#5b6a92', 1.5) + one(190, '乙', [...spoon, ['天樞', 'h', 'o', 'u', '天璇'], ['u', 'th', 'io'], ['天璣', 'chi', 'psi', 'mu'], ['chi', 'nu']]), NIGHT); })();

/* ===== 第 3 關 星座盤的邊緣：日期往後 15 天，同一個星空就早 1 小時 ===== */
figs['03-a'] = (() => { const X = (d) => 180 + (d - 20) * 15.2, H = (h) => 180 + (8 - h) * 15 * 15.2; let b = R(0, 44, 360, 50, '#f7d6df') + R(0, 94, 360, 56, '#dcefe0') + T(180, 24, '十月（日期）', 17) + T(180, 168, '晚上（時刻）', 17);
  for (let d = 9; d <= 31; d++) { const x = X(d); if (x < 6 || x > 354) continue; b += L(x, 94, x, d % 5 ? 84 : 76, INK, d % 5 ? 1.5 : 2.5); if (d % 5 === 0) b += T(x, 62, d, 17); }
  for (let m = -4; m <= 4; m++) { const h = 8 + m / 4, x = H(h); if (x < 4 || x > 356) continue; b += L(x, 94, x, m % 4 ? 102 : 110, INK, m % 4 ? 1.5 : 2.5); }
  b += T(180, 128, '八時', 17) + T(24, 128, '← 九時', 15, 'start') + T(336, 128, '七時 →', 15, 'end');
  return svg(360, 184, b + L(180, 72, 180, 114, RED, 4)); })();
// 視窗簡圖：北在下、南在上、西在左、東在右（和星座盤相同）
figs['03-b'] = (() => { const cx = 170, cy = 168, k = 1.42; let b = C(cx, cy, 90 * k, '#24386b', PALE, 3) + C(cx, cy, 60 * k, 'none', PALE, 1.5) + C(cx, cy, 30 * k, 'none', PALE, 1.5) + L(cx, cy - 90 * k, cx, cy + 90 * k, '#7f92c4', 1) + L(cx - 90 * k, cy, cx + 90 * k, cy, '#7f92c4', 1) + C(cx, cy, 3, '#fff', '#fff', 1);
  b += T(cx, 20, '南', 20) + T(cx, 318, '北', 20) + T(20, cy, '西', 20) + T(320, cy, '東', 20);
  b += T(cx - 8, cy + 60 * k - 12, '30°', 15, 'end', '#fff') + T(cx - 8, cy + 30 * k - 12, '60°', 15, 'end', '#fff') + T(cx - 8, cy - 12, '天頂 90°', 15, 'end', '#fff') + T(cx - 8, cy + 90 * k - 12, '0°', 15, 'end', '#fff');
  const a = rad(45), r = 60 * k, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a); return svg(340, 336, b + star(x, y, 8) + T(x + 20, y - 4, '甲', 19, 'middle', '#fff')); })();

/* ===== 第 4 關 獵戶座在三個時刻（面向南方，北緯 23.5 度） ===== */
figs['04-a'] = (() => { const lat = rad(23.5), W = 360, H = 270, c0 = rad(48);   // 投影中心：正南方、高度角 48 度
  const pos = (n, lst) => { const [ra, dec] = S[n], ha = rad((lst - ra) * 15), d = rad(dec); const X = -Math.cos(d) * Math.sin(ha), Y = -(Math.sin(d) * Math.cos(lat) - Math.cos(d) * Math.cos(ha) * Math.sin(lat)), Z = Math.sin(d) * Math.sin(lat) + Math.cos(d) * Math.cos(ha) * Math.cos(lat);   // X 東、Y 南、Z 上
    const F = Y * Math.cos(c0) + Z * Math.sin(c0), U = -Y * Math.sin(c0) + Z * Math.cos(c0), k = 250 / (1 + F); return [W / 2 - X * k, 118 - U * k]; };
  const one = (name, lst, dx, dy) => { const q = (n) => pos(n, lst); let b = ''; for (const c of [['參四', '參五', '參三', '參七', '參六', '參一', '參四'], ['參一', '參二', '參三']]) for (let i = 1; i < c.length; i++) b += L(...q(c[i - 1]), ...q(c[i]), '#8fb4ff', 1.5); for (const n of ['參四', '參七']) b += star(...q(n), 5); for (const n of ['參五', '參六', '參一', '參二', '參三']) b += star(...q(n), 3.4); const m = q('參二'); return b + T(m[0] + dx, m[1] + dy, name, 21, 'middle', '#fff'); };
  let b = one('丙', 2.2, 6, 48) + one('甲', 5.6, 0, 52) + one('乙', 9.0, -6, 48) + `<path d="M0,232 Q90,218 180,230 T360,226 L360,270 L0,270 Z" fill="#3c5a45"/>` + T(26, 250, '東', 20, 'middle', '#fff') + T(180, 250, '南', 20, 'middle', '#fff') + T(334, 250, '西', 20, 'middle', '#fff'); return svg(W, H, b, NIGHT); })();

/* ===== 第 5 關 找北極星 ===== */
const inter = (a, b, c, d) => { const x = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / x; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
figs['05-a'] = (() => { const q = (n) => polar(n, 11.05, 6.2, 104, 262), N = ['天樞', '天璇', '天璣', '天權', '玉衡', '開陽', '搖光']; let b = ''; for (let i = 1; i < 7; i++) b += L(...q(N[i - 1]), ...q(N[i]), '#8fb4ff', 2.5); b += L(...q('天權'), ...q('天樞'), '#8fb4ff', 2.5); for (const n of N) b += star(...q(n), 6);
  const a = q('天樞'), c = q('天璇'), g = Math.hypot(a[0] - c[0], a[1] - c[1]), u = [(a[0] - c[0]) / g, (a[1] - c[1]) / g]; b += T(a[0] - 18, a[1], '1', 19, 'middle', '#fff') + T(c[0] - 18, c[1], '2', 19, 'middle', '#fff');
  const pt = (x, y, n) => star(x, y, 5) + T(x + 19, y, n, 19, 'middle', '#fff'), t = q('搖光'), w = q('開陽'); b += pt(t[0] + (t[0] - w[0]) * 0.75, t[1] + (t[1] - w[1]) * 0.75 + 2, '甲') + pt(...q('北極星'), '乙') + pt(c[0] - u[0] * 32, c[1] - u[1] * 32, '丙') + pt(a[0] + u[0] * g * 1.2, a[1] + u[1] * g * 1.2, '丁');
  if (Math.hypot(a[0] + u[0] * g * 5 - q('北極星')[0], a[1] + u[1] * g * 5 - q('北極星')[1]) > 26) throw new Error('五倍的位置和北極星差太多'); return svg(360, 290, b + T(300, 262, '面向北方', 15, 'middle', PALE), NIGHT); })();
figs['05-b'] = (() => { const k = 11, q = (n) => { const [x, y] = polar(n, 1.0, k, 0, 0); return [170 + x, 430 + y]; }, N = ['c1', 'c2', 'c3', 'c4', 'c5'], p = N.map(q); const A = inter(p[0], p[1], p[4], p[3]); const ext = (a, c, m) => [a[0] + (c[0] - a[0]) * m, a[1] + (c[1] - a[1]) * m];
  const far = Math.hypot(A[0] - p[2][0], A[1] - p[2][1]), pole = [p[2][0] + ((p[2][0] - A[0]) / far) * far * 5, p[2][1] + ((p[2][1] - A[1]) / far) * far * 5]; console.log('仙后座推算的北極星和真正的位置差', f(Math.hypot(pole[0] - q('北極星')[0], pole[1] - q('北極星')[1]) / k), '度；A 到 3 是', f(far / k), '度');
  let b = ''; const e = (a, c) => { const g = Math.hypot(A[0] - c[0], A[1] - c[1]) + 22, h = Math.hypot(c[0] - a[0], c[1] - a[1]); return L(...c, c[0] + ((c[0] - a[0]) / h) * g, c[1] + ((c[1] - a[1]) / h) * g, '#fff', 1.8, DASH); }; b += e(p[0], p[1]) + e(p[4], p[3]);
  for (let i = 1; i < 5; i++) b += L(...p[i - 1], ...p[i], '#8fb4ff', 2.5); p.forEach((s, i) => { b += star(...s, 6) + T(s[0] + [18, 17, 0, -18, -18][i], s[1] + [0, 6, 20, 4, 0][i], i + 1, 19, 'middle', '#fff'); }); return svg(340, 250, b + C(...A, 4, '#ff9d8a', '#ff9d8a', 1) + T(A[0], A[1] - 18, 'A', 20, 'middle', '#ff9d8a') + T(280, 230, '面向北方', 15, 'middle', PALE), NIGHT); })();
figs['05-c'] = (() => { const x = 210, y = 200, a = rad(25), r = 176, sx = x - r * Math.cos(a), sy = y - 34 - r * Math.sin(a) ; let b = R(0, 0, 340, 236, NIGHT, NIGHT, 0) + `<rect x="0" y="${y}" width="340" height="36" fill="#7da87f"/>` + T(20, y + 18, '北', 19) + T(320, y + 18, '南', 19);
  b += C(x, y - 42, 9, '#ffd9b8', INK, 1.5) + L(x, y - 32, x, y - 14, '#f4a79c', 9) + L(x, y - 14, x - 6, y, '#9cc7ee', 5) + L(x, y - 14, x + 6, y, '#9cc7ee', 5); const ex = x - 8, ey = y - 42;
  b += L(ex, ey, 14, ey, PALE, 1.8, DASH) + L(ex, ey, ex - r * Math.cos(a), ey - r * Math.sin(a), STAR, 2, DASH) + star(ex - r * Math.cos(a), ey - r * Math.sin(a), 7) + T(ex - r * Math.cos(a) + 6, ey - r * Math.sin(a) - 22, '北極星', 17, 'middle', '#fff') + D(`M${f(ex - 62)},${ey} A62,62 0 0 1 ${f(ex - 62 * Math.cos(a))},${f(ey - 62 * Math.sin(a))}`, 'none', '#ff9d8a', 3) + T(ex - 80, ey - 15, '？', 20, 'middle', '#ff9d8a');
  return svg(340, 236, b + T(330, 22, '北緯 25 度', 17, 'end', '#fff')); })();

/* ===== 第 6 關 空氣的組成、兩根蠟燭 ===== */
figs['06-a'] = (() => { const cx = 130, cy = 120, r = 100; const at = (p) => [cx + r * Math.sin(rad(p * 3.6)), cy - r * Math.cos(rad(p * 3.6))]; const sl = (a, z, c) => { const [x1, y1] = at(a), [x2, y2] = at(z); return D(`M${cx},${cy} L${f(x1)},${f(y1)} A${r},${r} 0 ${z - a > 50 ? 1 : 0} 1 ${f(x2)},${f(y2)} Z`, c, INK, 2); };
  let b = sl(0, 78, '#bcd9f5') + sl(78, 99, '#fbd08a') + sl(99, 100, '#f28b82'); b += T(cx + 28, cy + 32, '甲', 24) + T(cx + 28, cy + 58, '約 78%', 17) + T(cx - 46, cy - 48, '乙', 22) + T(cx - 48, cy - 24, '約 21%', 15);
  return svg(340, 236, b + L(cx - 3, cy - r + 6, 214, 16, INK, 1.5) + T(274, 16, '其他約 1%', 18)); })();
const flame = (x, y, k = 1) => D(`M${x},${f(y - 30 * k)} C${f(x + 16 * k)},${f(y - 12 * k)} ${f(x + 10 * k)},${y} ${x},${y} C${f(x - 10 * k)},${y} ${f(x - 16 * k)},${f(y - 12 * k)} ${x},${f(y - 30 * k)} Z`, '#ffb02e', RED, 2);
const jar = (x, y, w, h, lid = false) => D(`M${x + 12},${y} L${x + 12},${y + 14} Q${x},${y + 20} ${x},${y + 36} L${x},${y + h} L${x + w},${y + h} L${x + w},${y + 36} Q${x + w},${y + 20} ${x + w - 12},${y + 14} L${x + w - 12},${y}`, 'rgba(190,225,245,.35)', '#4a7fa5', 3) + (lid ? R(x - 2, y - 8, w + 4, 8, '#e8eef2', '#4a7fa5', 2) : '');
figs['06-b'] = (() => { const c = (x) => R(x - 11, 120, 22, 62, '#fff3e0', INK, 2) + L(x, 120, x, 112, INK, 2) + flame(x, 112); let b = L(10, 182, 330, 182, INK, 3) + c(90) + c(250);
  b += D('M50,182 L50,168 Q38,162 38,146 L38,48 Q38,34 52,34 L128,34 Q142,34 142,48 L142,146 Q142,162 130,168 L130,182', 'rgba(190,225,245,.35)', '#4a7fa5', 3); return svg(340, 226, b + badge(90, 206, '甲') + badge(250, 206, '乙') + T(170, 16, '兩根都點燃了', 16)); })();

/* ===== 第 8 關 旅館三樓平面圖 ===== */
figs['08-a'] = (() => { const box = (x, y, w, h, c, s, ty = y + h / 2) => R(x, y, w, h, c, INK, 2) + T(x + w / 2, ty, s, 17); let b = R(8, 8, 344, 254, '#fff', INK, 4) + R(8, 100, 344, 64, '#f1f1ea', INK, 1);
  const stair = (x, bx, n) => { let t = ''; for (let i = 0; i < 5; i++) t += L(x + i * 10, 102, x + i * 10, 162, '#8a8a8a', 2); return t + badge(bx, 120, n) + T(bx, 147, '樓梯', 15); };
  b += box(8, 8, 128, 92, '#eef3fb', '餐廳') + box(136, 8, 80, 92, '#e6e6e6', '電梯', 72) + box(216, 8, 136, 92, '#fde3dc', '廚房', 26) + flame(284, 92, 1.5) + flame(256, 92, 1) + flame(312, 92, 1);
  b += box(8, 164, 104, 98, '#eef3fb', '儲藏室') + R(112, 164, 146, 98, '#fff7dd', INK, 2) + R(196, 204, 62, 58, '#dff1f5', INK, 2) + T(154, 184, '客房', 17) + T(227, 248, '浴室', 15) + box(258, 164, 94, 98, '#eef3fb', '空房');
  b += stair(16, 80, '乙') + stair(304, 280, '甲') + badge(176, 38, '丙') + badge(227, 222, '丁', 12) + T(180, 132, '走廊', 16) + R(136, 160, 30, 8, '#fff7dd', '#fff7dd', 0) + `<circle cx="150" cy="218" r="7" fill="${BLUE}"/>` + L(150, 225, 150, 244, BLUE, 6); return svg(360, 270, b); })();

/* ===== 第 9 關 生鏽的鋼棉會用掉氧氣嗎 ===== */
figs['09-a'] = (() => { const inc = (x) => L(x, 34, x, 92, '#8a5a2b', 4) + C(x, 94, 5, '#ff7a3d', RED, 1.5) + D(`M${x + 8},92 q8,-10 0,-20 q-8,-10 0,-20`, 'none', '#9aa3ad', 2); let b = jar(76, 78, 90, 122, true) + jar(246, 78, 90, 122, true);
  let w = ''; for (let i = 0; i < 9; i++) w += D(`M${86 + i * 5.6},${184 - (i % 3) * 9} q10,-20 20,0 q-5,16 -16,7`, 'none', i % 2 ? '#a5572a' : '#8b8f94', 3); b += w + inc(40) + inc(210);
  return svg(350, 246, b + badge(121, 224, '甲') + badge(291, 224, '乙') + T(121, 50, '滴過醋的鋼棉', 15) + T(291, 50, '空瓶', 15) + T(175, 14, '靜置 15 分鐘以後', 16)); })();

/* ===== 第 11 關 手臂彎曲 ===== */
figs['11-a'] = (() => { const sh = [92, 44], el = [118, 196], ha = [262, 116]; let b = `<g stroke="#ffdcbf" stroke-width="70" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${sh} L${el}"/><path d="M${el} L${ha}" stroke-width="48"/></g>` + C(282, 104, 26, '#ffdcbf', '#ffdcbf', 1);
  const mus = (cx, cy, rx, ry, a, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" fill="${c}" stroke="${RED}" stroke-width="2"/>`;
  b += mus(127, 104, 17, 50, -9, '#f08a7c') + mus(80, 128, 8, 62, -9, '#f6b8ae'); b += `<g stroke="#fff" stroke-width="13" stroke-linecap="round"><line x1="${sh[0] + 4}" y1="${sh[1]}" x2="${el[0] - 2}" y2="${el[1] - 12}"/><line x1="${el[0] + 10}" y1="${el[1] - 6}" x2="${ha[0]}" y2="${ha[1]}"/></g><g stroke="#8b8f94" stroke-width="1.5" fill="none"></g>` + C(...el, 9, '#fff', '#8b8f94', 2);
  b += L(142, 96, 196, 58, INK, 1.5) + badge(210, 50, '甲') + T(228, 50, '內側肌肉', 16, 'start') + L(74, 128, 40, 128, INK, 1.5) + badge(26, 128, '乙') + T(4, 158, '外側肌肉', 16, 'start') + T(134, 226, '關節', 15) + L(122, 206, 130, 216, INK, 1.2); return svg(330, 244, b); })();

/* ===== 第 13 關 牙齒、體溫圖 ===== */
figs['13-a'] = (() => { const G = '#f2a7a0', W = '#fffdf5'; const tooth = (x, y, w, h, up, kind) => { const d = up ? 1 : -1; const p = kind === 'sharp' ? [[x, y], [x + w, y], [x + w / 2, y + d * h]] : kind === 'flat' ? [[x, y], [x + w, y], [x + w, y + d * h], [x + w * 0.75, y + d * (h - 4)], [x + w * 0.5, y + d * h], [x + w * 0.25, y + d * (h - 4)], [x, y + d * h]] : [[x, y], [x + w, y], [x + w - 1, y + d * h], [x + 1, y + d * h]]; return P(p, W, INK, 1.8); };
  const jaw = (oy, name, up, lo) => { let b = R(50, oy, 270, 20, G, INK, 2, 8) + R(50, oy + 96, 270, 20, G, INK, 2, 8); for (const [x, w, h, k] of up) b += tooth(x, oy + 20, w, h, true, k); for (const [x, w, h, k] of lo) b += tooth(x, oy + 96, w, h, false, k); return b + badge(24, oy + 58, name); };
  const A = [[62, 11, 14, 'p'], [75, 11, 14, 'p'], [92, 22, 50, 'sharp'], [140, 24, 24, 'sharp'], [168, 28, 28, 'sharp'], [200, 32, 30, 'sharp'], [236, 28, 24, 'sharp']], A2 = [[62, 10, 12, 'p'], [74, 10, 12, 'p'], [118, 20, 46, 'sharp'], [152, 24, 22, 'sharp'], [182, 28, 26, 'sharp'], [218, 30, 26, 'sharp']];
  const B = [[62, 14, 20, 'p'], [77, 14, 20, 'p'], [92, 14, 20, 'p'], [160, 28, 32, 'flat'], [190, 28, 32, 'flat'], [220, 28, 32, 'flat'], [250, 28, 32, 'flat'], [280, 28, 32, 'flat']], B2 = B.map(([x, w, h, k]) => [x + 2, w, h, k]);
  return svg(340, 272, jaw(12, '甲', A, A2) + jaw(146, '乙', B, B2)); })();
figs['13-b'] = (() => { const X = (t) => 64 + (t - 5) * 9.2, Y = (t) => 214 - t * 4.4; let b = ''; for (const t of [0, 10, 20, 30, 40]) b += L(64, Y(t), 300, Y(t), t ? '#d5d9de' : INK, t ? 1.2 : 2.5) + T(54, Y(t), t, 16, 'end'); b += L(64, 24, 64, 214, INK, 2.5); for (const t of [10, 20, 30]) b += L(X(t), 214, X(t), 220, INK, 2) + T(X(t), 234, t, 16);
  const ln = (pts, c, n) => pts.slice(1).map((p, i) => L(X(pts[i][0]), Y(pts[i][1]), X(p[0]), Y(p[1]), c, 4)).join('') + pts.map((p) => C(X(p[0]), Y(p[1]), 5, c, '#fff', 1.5)).join('') + T(X(30) + 24, Y(pts[2][1]), n, 20, 'middle', c);
  return svg(340, 268, b + ln([[10, 38], [20, 38], [30, 38]], RED, '甲') + ln([[10, 11], [20, 21], [30, 31]], BLUE, '乙') + T(8, 12, '體溫（℃）', 16, 'start') + T(182, 256, '氣溫（℃）', 16)); })();

/* ===== 第 14 關 蛋的構造：氣室在鈍端、胚盤在卵黃上方 ===== */
figs['14-a'] = (() => { const egg = 'M52,130 C52,70 104,38 168,42 C240,46 290,96 290,130 C290,164 240,214 168,218 C104,222 52,190 52,130 Z'; let b = `<clipPath id="e"><path d="${egg}"/></clipPath>` + D(egg, '#eef7fb', '#a8744a', 6) + `<g clip-path="url(#e)"><path d="M30,30 L88,30 Q112,130 88,230 L30,230 Z" fill="#fff" stroke="#9aa3ad" stroke-width="2"/></g>` + D(egg, 'none', '#a8744a', 6);
  b += C(178, 134, 48, '#ffc93c', '#e09a1a', 2.5) + `<ellipse cx="178" cy="92" rx="11" ry="5" fill="#fff" stroke="#c98a1a" stroke-width="1.5"/>`; const lead = (x1, y1, x2, y2, n) => L(x1, y1, x2, y2, INK, 1.5) + badge(x2, y2, n); b += lead(180, 90, 206, 20, '甲') + lead(252, 124, 322, 92, '乙') + lead(78, 120, 24, 60, '丙') + lead(196, 150, 300, 214, '丁'); return svg(346, 236, b); })();

/* ===== 第 15 關 二分法的分類圖 ===== */
figs['15-a'] = (() => { const box = (cx, y, w, s, c = '#eef3fb') => R(cx - w / 2, y, w, 32, c, INK, 2, 8) + T(cx, y + 16.5, s, 17); const fork = (x, y, xl, xr, y2, l, r) => L(x, y, x, y + 12) + L(xl, y + 12, xr, y + 12) + L(xl, y + 12, xl, y2) + L(xr, y + 12, xr, y2) + T(xl + 6, y + 23, l, 15, 'start', GREEN) + T(xr - 6, y + 23, r, 15, 'end', RED);
  const k = (x, y, s, q = false) => T(x, y, s, q ? 24 : 16, 'middle', q ? RED : INK); let b = box(180, 8, 200, '麻雀、貓、龜、蛇') + k(180, 54, '會不會哺乳') + fork(180, 64, 70, 240, 104, '會', '不會') + box(70, 104, 60, '貓', YEL) + box(240, 104, 150, '麻雀、龜、蛇');
  b += k(240, 150, '有沒有翅膀') + fork(240, 160, 130, 280, 200, '有', '沒有') + box(130, 200, 74, '麻雀', YEL) + box(280, 200, 100, '龜、蛇') + k(280, 248, '？', true) + fork(280, 262, 220, 330, 300, '有', '沒有') + box(220, 300, 60, '龜', YEL) + box(330, 300, 50, '蛇', YEL); return svg(360, 340, b); })();

/* ===== 第 16 關 鐵片琴：長度照比例 ===== */
figs['16-a'] = (() => { let b = ''; const k = 8.6; [[20, '20 公分'], [18, '18 公分'], [16, '？'], [14, '14 公分']].forEach(([len, s], i) => { const x = 44 + i * 78, h = len * k, y = 126 - h / 2, q = s === '？'; b += (q ? `<rect x="${x - 24}" y="${f(y)}" width="48" height="${f(h)}" rx="6" fill="#fff" stroke="${RED}" stroke-width="2.5" ${DASH}/>` : R(x - 24, y, 48, h, STEEL, INK, 2.5, 6) + C(x, y + 14, 4, '#fff', INK, 1.5) + C(x, y + h - 14, 4, '#fff', INK, 1.5)) + T(x, 126, q ? '？' : s.split(' ')[0], q ? 28 : 20, 'middle', q ? RED : INK) + (q ? '' : T(x, 148, '公分', 14)); });
  return svg(330, 262, b + T(28, 238, '聲音低', 17, 'start') + arrow(98, 238, 232, 238, GREEN, 4) + T(302, 238, '聲音高', 17, 'end')); })();

/* ===== 第 17 關 烏克麗麗的琴格、直笛的笛孔 ===== */
figs['17-a'] = (() => { let b = C(286, 104, 58, '#e9b872', INK, 2.5) + C(236, 104, 40, '#e9b872', INK, 2.5) + `<rect x="232" y="64" width="50" height="80" fill="#e9b872"/>` + C(256, 104, 17, '#5b3a1c', INK, 1.5) + R(56, 90, 176, 28, '#7a4a24', INK, 2) + P([[56, 86], [18, 78], [18, 130], [56, 122]], '#a8703c', INK, 2);
  for (const [x, y] of [[28, 72], [46, 74], [28, 136], [46, 134]]) b += C(x, y, 6, '#e8eef2', INK, 1.5); for (let i = 1; i < 8; i++) b += L(56 + i * 22, 90, 56 + i * 22, 118, '#e8d9b8', 2); b += L(40, 104, 310, 104, '#fff', 2.5) + R(306, 92, 8, 24, '#5b3a1c', INK, 1.5);
  const fin = (x, n) => C(x, 104, 9, '#ffcfa8', INK, 2) + L(x, 95, x, 52, INK, 1.8) + badge(x, 38, n); b += fin(89, '甲') + fin(199, '乙') + D('M256,150 L256,122', 'none', RED, 3) + T(256, 176, '在這裡彈撥', 16, 'middle', RED) + T(36, 160, '旋鈕', 16) + T(144, 140, '琴格', 16) + T(318, 28, '音箱', 16, 'middle'); return svg(350, 192, b); })();
figs['17-b'] = (() => { let b = ''; [7, 5, 3].forEach((on, i) => { const x = 62 + i * 108; b += P([[x - 9, 12], [x + 9, 12], [x + 13, 34], [x - 13, 34]], '#fff7e0', INK, 2) + R(x - 14, 34, 28, 190, '#fff7e0', INK, 2) + P([[x - 14, 224], [x + 14, 224], [x + 18, 250], [x - 18, 250]], '#fff7e0', INK, 2) + R(x - 5, 40, 10, 8, '#5b5b5b', INK, 1); for (let j = 0; j < 7; j++) b += C(x, 76 + j * 23, 7, j < on ? INK : '#fff', INK, 2); if (i) b += arrow(x - 74, 140, x - 34, 140, GREEN, 4); });
  return svg(340, 290, b + C(76, 274, 7, INK, INK, 2) + T(90, 274, '按住', 16, 'start') + C(196, 274, 7, '#fff', INK, 2) + T(210, 274, '放開', 16, 'start')); })();

/* ===== 第 18 關 紙盒琴 ===== */
figs['18-a'] = (() => { let b = R(20, 24, 300, 176, '#d9a566', INK, 3, 8) + `<ellipse cx="236" cy="112" rx="40" ry="50" fill="#7a5226" stroke="${INK}" stroke-width="2"/>`; b += L(92, 184, 196, 40, '#f3dfb6', 14, 'stroke-linecap="round"') + L(92, 184, 196, 40, '#c7a86a', 1.5); ['丙', '乙', '甲'].forEach((n, i) => { const y = 62 + i * 50; b += L(20, y, 320, y, [RED, BLUE, GREEN][i], 4) + badge(338, y, n, 13); });
  return svg(360, 246, b + T(142, 220, '冰棒棍', 16) + L(126, 210, 112, 172, INK, 1.5) + T(256, 220, '右邊是彈撥的部分', 15)); })();

/* ===== 第 19 關 分貝 ===== */
figs['19-a'] = (() => { let b = ''; const X = (v) => 92 + v * 1.8; for (let v = 0; v <= 120; v += 20) b += L(X(v), 18, X(v), 204, v ? '#d5d9de' : INK, v ? 1.2 : 2.5) + T(X(v), 218, v, 15); [['樹葉飄動', 10, GREEN], ['蚊子飛', 20, GREEN], ['大笑', 60, '#e8a020'], ['割草機', 90, RED], ['雷聲', 120, RED]].forEach(([n, v, c], i) => { const y = 24 + i * 36; b += R(X(0), y, v * 1.8, 24, c, INK, 1.5) + T(84, y + 12, n, 16, 'end'); }); return svg(340, 250, b + T(200, 238, '分貝', 16)); })();

//__MORE__

for (const [n, s] of Object.entries(figs)) writeFileSync(new URL(`ns5b-${n}.svg`, OUT), s);
writeFileSync(new URL('../drafts/ns5b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>五下自然的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:8px;margin:8px;align-items:flex-start}figure{margin:0;border:1px solid #ccc;padding:4px}img{display:block;max-width:330px;height:auto}</style>\n${Object.keys(figs).map((n) => `<figure><figcaption>${n}</figcaption><img src="../../data/fig/ns5b-${n}.svg"></figure>`).join('\n')}\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
