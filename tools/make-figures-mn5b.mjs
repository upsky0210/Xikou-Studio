// 產生五下數學（mn5b）題目用的圖（SVG）：node tools/make-figures-mn5b.mjs
// 圖上的長度和角度都從下面的資料算出來，不手繪；改了題目的數字，這裡也要跟著改，再跑一次。
// 輸出到 data/fig/，檔名 mn5b-<關卡>-<代號>.svg。看圖：瀏覽器開 drafts/mn5b/figs.html（這支程式會一起更新）。
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', GRID = '#cfcfcf', BLUE = '#1f5fc0', RED = '#d6452f', FILL = '#fbe3a1', SIDE = '#d8ebfb', SIDE2 = '#bcd9f2', GREEN = '#dff2d8', HOLE = '#8b95a1', WATER = '#8cc8f0';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const f = (n) => Math.round(n * 100) / 100, rad = (d) => (d * Math.PI) / 180;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" font-family="${FONT}" font-size="20" font-weight="700">\n<rect width="${f(w)}" height="${f(h)}" fill="#fff"/>\n${body}\n</svg>\n`;
const text = (x, y, s, anchor = 'middle', size = 20, fill = INK, halo = '') => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${size}" fill="${fill}"${halo ? ` stroke="${halo}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"` : ''}>${s}</text>`;
const line = (x1, y1, x2, y2, stroke = INK, w = 2, extra = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const seg = (a, b, stroke = INK, w = 2.5, extra = '') => line(a[0], a[1], b[0], b[1], stroke, w, `stroke-linecap="round" ${extra}`);
const dash = (a, b, c = INK, w = 2) => seg(a, b, c, w, 'stroke-dasharray="7 5"');
const poly = (pts, fill = FILL, w = 2.5, extra = '') => `<polygon points="${pts.map((q) => `${f(q[0])},${f(q[1])}`).join(' ')}" fill="${fill}" stroke="${w ? INK : 'none'}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const dot = (x, y, r = 4, c = INK) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}"/>`;
const figs = {};

/* ---------- 立體：斜投影，x 往右、y 往後（右上）、z 往上；k＝一單位幾像素 ---------- */
const OB = [0.5, 0.36];
const proj = (k, L, base) => ([x, y, z]) => [L + (x + y * OB[0]) * k, base - (z + y * OB[1]) * k];
/* 標長度：線段 a-b 的中點，往 (dx, dy) 像素移開 */
const lab = (P, a, b, s, dx, dy, anchor = 'middle', c = BLUE, size = 21) => { const p = P(a), q = P(b); return text((p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, s, anchor, size, c, '#fff'); };

/* 厚容器（外面 a×b×c，厚 t）：open＝沒有蓋子 */
function thickBox({ a, b, c, t, k, open = true, outer = [], inner = [], note }) {
  const L = 66, base = 26 + (c + b * OB[1]) * k, P = proj(k, L, base); let o = '';
  o += poly([[0, 0, 0], [a, 0, 0], [a, 0, c], [0, 0, c]].map(P), SIDE) + poly([[a, 0, 0], [a, b, 0], [a, b, c], [a, 0, c]].map(P), SIDE2) + poly([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]].map(P), FILL);
  if (open) {
    const I = [[t, t], [a - t, t], [a - t, b - t], [t, b - t]], top = I.map(([x, y]) => P([x, y, c]));
    o += poly(top, HOLE) ;
    // 裡面看得到的底和後面的牆（被前面擋住的用虛線）
    const bot = I.map(([x, y]) => P([x, y, t])); for (let i = 0; i < 4; i++) o += dash(bot[i], bot[(i + 1) % 4], '#5b6470', 1.6) + dash(top[i], bot[i], '#5b6470', 1.6);
  } else o += seg(P([0, 0, c - t]), P([a, 0, c - t]), INK, 1.8) + seg(P([a, 0, c - t]), P([a, b, c - t]), INK, 1.8);
  for (const [x, y, s, dx, dy, an] of outer) o += lab(P, x, y, s, dx, dy, an);
  for (const [x, y, s, dx, dy, an] of inner) o += lab(P, x, y, s, dx, dy, an, RED);
  const w = L + (a + b * OB[0]) * k + 66, h = base + 70;
  return svg(w, h, o + text(w - 8, h - 14, note, 'end', 16));
}
/* 透明水箱 a×b×c，水深 z；ball＝水裡的東西 [x, y, z, 半徑像素]；水面高用紅色標在左邊 */
function tank({ a, b, c, z, k, L, base, name, ball, ballOut, zlab, showAB = true }) {
  const P = proj(k, L, base); let o = '';
  const w = [[0, 0, 0], [a, 0, 0], [a, b, 0], [a, b, z], [0, b, z], [0, 0, z]].map(P);
  o += poly(w, WATER, 0, 'fill-opacity="0.55"') + poly([[0, 0, z], [a, 0, z], [a, b, z], [0, b, z]].map(P), '#b9e0f8', 1.5, 'fill-opacity="0.9"');
  o += dash(P([0, 0, 0]), P([0, b, 0]), INK, 1.6) + dash(P([0, b, 0]), P([a, b, 0]), INK, 1.6) + dash(P([0, b, 0]), P([0, b, c]), INK, 1.6);
  if (ball) { const [x, y] = P(ball); o += `<path d="M${f(x - 24)},${f(y + 10)} q-6,-20 14,-26 q18,-8 28,8 q12,16 -6,22 q-20,8 -36,-4 z" fill="#a3978a" stroke="${INK}" stroke-width="2"/>`; }
  o += seg(P([0, 0, 0]), P([a, 0, 0])) + seg(P([a, 0, 0]), P([a, b, 0])) + seg(P([0, 0, 0]), P([0, 0, c])) + seg(P([a, 0, 0]), P([a, 0, c])) + seg(P([a, b, 0]), P([a, b, c])) + poly([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]].map(P), 'none');
  if (showAB) o += lab(P, [0, 0, 0], [a, 0, 0], String(a), 0, 20) + lab(P, [a, 0, 0], [a, b, 0], String(b), 12, 13, 'start');
  o += lab(P, [0, 0, 0], [0, 0, z], String(zlab ?? z), -12, 0, 'end', RED) + seg([P([0, 0, 0])[0] - 5, P([0, 0, 0])[1]], [P([0, 0, z])[0] - 5, P([0, 0, z])[1]], RED, 3);
  o += text(P([a / 2, 0, 0])[0], base + 48, name, 'middle', 19);
  return o;
}
const arrow = (x, y) => `<path d="M${x},${y - 7} h26 v-9 l18,16 l-18,16 v-9 h-26 z" fill="#6b7280"/>`;
const pairFig = (o1, o2, k, a, b, c, note, n1, n2, b1, b2) => {
  const L1 = 44, wide = (a + b * OB[0]) * k, L2 = L1 + wide + 104, base = 24 + (c + b * OB[1]) * k, w = L2 + wide + 34, h = base + 92;
  return svg(w, h, tank({ a, b, c, k, z: o1, L: L1, base, name: n1, ball: b1 }) + arrow(L1 + wide + 14, base - (c * k) / 2 - 4) + tank({ a, b, c, k, z: o2, L: L2, base, name: n2, ball: b2 }) + text(w - 8, h - 14, note, 'end', 16));
};

/* ===== 單元九 容積和容量 ===== */
/* L20-Q2：沒有蓋子的木盒，外面 24×16×12，厚 2，裡面 20×12×10 */
figs['20-a'] = thickBox({ a: 24, b: 16, c: 12, t: 2, k: 12, note: '（單位：公分；藍色是外面，紅色是裡面）',
  outer: [[[0, 0, 0], [24, 0, 0], '24', 0, 20], [[24, 0, 0], [24, 16, 0], '16', 14, 12, 'start'], [[0, 0, 0], [0, 0, 12], '12', -10, 0, 'end']],
  inner: [[[2, 14, 12], [22, 14, 12], '20', 0, 14], [[22, 2, 12], [22, 14, 12], '12', -12, 6, 'end'], [[2, 2, 12], [2, 2, 2], '10', 9, 8, 'start']] });
/* L21-Q2：裡面長 20、寬 15 的水箱，水深 6 → 10 */
figs['21-a'] = pairFig(6, 10, 8, 20, 15, 14, '（單位：公分）', '放進石頭以前', '石頭完全沉入', null, [11, 7, 2.4]);
/* L21-Q3：裡面長 30、寬 20 的水箱，水深 25 → 18 */
figs['21-b'] = pairFig(25, 18, 5.2, 30, 20, 30, '（單位：公分）', '石像完全沉在水裡', '把石像拿出來', [17, 9, 4], null);
/* L22-Q3：有蓋的木箱，外面 44×34×24，厚 2 */
figs['22-a'] = thickBox({ a: 44, b: 34, c: 24, t: 2, k: 6.2, open: false, note: '（單位：公分；厚度都是 2 公分）',
  outer: [[[0, 0, 0], [44, 0, 0], '44', 0, 20], [[44, 0, 0], [44, 34, 0], '34', 14, 12, 'start'], [[0, 0, 0], [0, 0, 24], '24', -10, 0, 'end']] });
/* L22-Q4：沒有蓋子的陶盆，外面 27×17×13，厚 1 */
figs['22-b'] = thickBox({ a: 27, b: 17, c: 13, t: 1, k: 10, note: '（單位：公分；厚度都是 1 公分）',
  outer: [[[0, 0, 0], [27, 0, 0], '27', 0, 20], [[27, 0, 0], [27, 17, 0], '17', 14, 12, 'start'], [[0, 0, 0], [0, 0, 13], '13', -10, 0, 'end']] });

/* ===== 單元一 分數：把一張紙分成 cols 直排 × rows 橫排，前 on 直排塗色，其中上面 deep 橫排加深 ===== */
const gridShade = ({ cols, rows, on, deep, w = 330, h = 200, hatch, dashRows, note }) => {
  const L = 20, T = 20, cw = w / cols, rh = h / rows; let o = `<defs><pattern id="hx" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${FILL}"/><line x1="0" y1="0" x2="0" y2="12" stroke="${RED}" stroke-width="4"/></pattern></defs>`;
  o += `<rect x="${L}" y="${T}" width="${f(cw * on)}" height="${h}" fill="${hatch ? FILL : '#fbe3a1'}"/><rect x="${L}" y="${T}" width="${f(cw * on)}" height="${f(rh * deep)}" fill="${hatch ? 'url(#hx)' : '#e7a53a'}"/>`;
  for (let i = 1; i < cols; i++) o += line(L + i * cw, T, L + i * cw, T + h, INK, 2);
  for (let j = 1; j < rows; j++) o += line(L, T + j * rh, L + w, T + j * rh, INK, 2, dashRows ? 'stroke-dasharray="8 6"' : '');
  o += `<rect x="${L}" y="${T}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return svg(w + 40, h + 40 + (note ? 26 : 0), o + (note ? text(L + w / 2, T + h + 24, note, 'middle', 18) : ''));
};
figs['02-a'] = gridShade({ cols: 4, rows: 3, on: 3, deep: 2, hatch: true, note: '一張紙' });
figs['03-a'] = gridShade({ cols: 5, rows: 3, on: 4, deep: 1, dashRows: true, note: '一塊蛋糕' });

/* ===== 單元四 扇形：角度從右邊（0 度）起逆時針量 ===== */
const at = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
const arcTo = (cx, cy, r, a0, a1) => { const p = at(cx, cy, r, a1); return `A${f(r)},${f(r)} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f(p[0])},${f(p[1])}`; };
const sector = (cx, cy, r, a0, a1, fill = '#f7c56b') => { const p = at(cx, cy, r, a0); return `<path d="M${f(cx)},${f(cy)} L${f(p[0])},${f(p[1])} ${arcTo(cx, cy, r, a0, a1)} Z" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; };
const ring = (cx, cy, r, dashed = true, fill = '#fff') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" stroke="${INK}" stroke-width="2" ${dashed ? 'stroke-dasharray="6 5"' : ''}/>`;
const angleArc = (cx, cy, r, a0, a1, c = RED) => { const p = at(cx, cy, r, a0); return `<path d="M${f(p[0])},${f(p[1])} ${arcTo(cx, cy, r, a0, a1)}" fill="none" stroke="${c}" stroke-width="2.5"/>`; };
/* L08-Q1：甲 頂點不在圓心、乙 圓心角 250 度的扇形、丙 弓形、丁 圓心和兩點連成的三角形 */
figs['08-a'] = (() => { const r = 74, X = [100, 290], Y = [94, 304]; let o = '';
  const cell = (i, body, name) => { const cx = X[i % 2], cy = Y[(i / 2) | 0]; o += ring(cx, cy, r) + body(cx, cy) + dot(cx, cy, 4.5) + text(cx, cy + r + 24, name, 'middle', 21); };
  cell(0, (cx, cy) => { const v = at(cx, cy, r, 100), p = at(cx, cy, r, 230); return `<path d="M${f(v[0])},${f(v[1])} L${f(p[0])},${f(p[1])} ${arcTo(cx, cy, r, 230, 310)} Z" fill="#f7c56b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; }, '甲');
  cell(1, (cx, cy) => sector(cx, cy, r, 145, 395), '乙');
  cell(2, (cx, cy) => { const p = at(cx, cy, r, 20); return `<path d="M${f(p[0])},${f(p[1])} ${arcTo(cx, cy, r, 20, 160)} Z" fill="#f7c56b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; }, '丙');
  cell(3, (cx, cy) => poly([[cx, cy], at(cx, cy, r, 25), at(cx, cy, r, 115)], '#f7c56b'), '丁');
  return svg(390, 416, o); })();
/* L08-Q2：甲 弧、乙 半徑、丙 圓心角、丁 圓心 */
figs['08-b'] = (() => { const cx = 190, cy = 210, r = 130, a0 = 25, a1 = 115; let o = ring(cx, cy, r) + sector(cx, cy, r, a0, a1) + angleArc(cx, cy, 34, a0, a1) + dot(cx, cy, 5);
  const m = at(cx, cy, r, 62), t = at(cx, cy, r + 46, 62); o += seg(t, at(cx, cy, r + 5, 62), BLUE, 2) + text(t[0] + 16, t[1] - 6, '甲', 'middle', 23, BLUE);
  const h = at(cx, cy, r * 0.62, a0); o += seg([h[0] + 62, h[1] + 44], [h[0] + 4, h[1] + 5], BLUE, 2) + text(h[0] + 76, h[1] + 52, '乙', 'middle', 23, BLUE);
  const c = at(cx, cy, 36, 80); o += seg([c[0] - 100, c[1] - 26], [c[0] - 4, c[1] - 3], BLUE, 2) + text(c[0] - 114, c[1] - 28, '丙', 'middle', 23, BLUE);
  o += seg([cx - 52, cy + 48], [cx - 6, cy + 6], BLUE, 2) + text(cx - 64, cy + 58, '丁', 'middle', 23, BLUE);
  return svg(400, 360, o); })();
/* L08-Q3：量角器，扇形從右邊的 0 度到 125 度；外圈從左邊數、內圈從右邊數 */
figs['08-c'] = (() => { const cx = 230, cy = 236, r = 200, a = 125; let o = '';
  o += sector(cx, cy, 200, 0, a, '#fbe3a1') + `<path d="M${cx - r},${cy} ${`A${r},${r} 0 0 1 ${cx + r},${cy}`} Z" fill="#8cc8f0" fill-opacity="0.18" stroke="${INK}" stroke-width="2"/>`;
  for (let d = 0; d <= 180; d += 5) { const big = d % 10 === 0; o += seg(at(cx, cy, r, d), at(cx, cy, r - (big ? 14 : 8), d), INK, big ? 2 : 1.2); if (big && d > 0 && d < 180) { const p = at(cx, cy, r - 28, d), q = at(cx, cy, r - 56, d); o += text(p[0], p[1], String(180 - d), 'middle', 13.5) + text(q[0], q[1], String(d), 'middle', 13.5, BLUE); } }
  o += text(cx + r - 26, cy - 12, '180', 'middle', 13.5) + text(cx + r - 62, cy - 12, '0', 'middle', 15, BLUE) + text(cx - r + 24, cy - 12, '0', 'middle', 15) + text(cx - r + 62, cy - 12, '180', 'middle', 13.5, BLUE);
  o += seg([cx, cy], at(cx, cy, r + 26, a), RED, 4) + seg([cx, cy], [cx + r + 18, cy], RED, 4) + angleArc(cx, cy, 44, 0, a) + dot(cx, cy, 6);
  return svg(470, 268, o); })();
/* L08-Q4：白色部分的圓心角 132 度，求塗色部分 */
figs['08-d'] = (() => { const cx = 150, cy = 140, r = 116, a0 = 204, a1 = 336; return svg(300, 280, ring(cx, cy, r, false) + sector(cx, cy, r, a1 - 360, a0) + angleArc(cx, cy, 32, a0, a1) + text(cx, cy + 56, '132°', 'middle', 23, RED) + dot(cx, cy, 5)); })();
/* L09-Q4：平分成 10 片的派，吃掉 2 片，剩下 8 片 */
figs['09-a'] = (() => { const cx = 150, cy = 146, r = 122; let o = ring(cx, cy, r); for (let i = 0; i < 8; i++) o += sector(cx, cy, r, 90 + i * 36, 126 + i * 36); return svg(300, 292, o + dot(cx, cy, 5)); })();

/* ===== 單元五 體積：幾個長方體合起來的形體 [x0,x1,y0,y1,z0,z1]，只畫看得到的面和真的邊 ===== */
function solid({ boxes, k, dims, unit = '公分', L = 64, note }) {
  const cut = (i) => [...new Set(boxes.flatMap((b) => [b[i], b[i + 1]]))].sort((a, b) => a - b), X = cut(0), Y = cut(2), Z = cut(4);
  const has = (i, j, m) => i >= 0 && j >= 0 && m >= 0 && i < X.length - 1 && j < Y.length - 1 && m < Z.length - 1 && boxes.some((b) => b[0] <= X[i] && b[1] >= X[i + 1] && b[2] <= Y[j] && b[3] >= Y[j + 1] && b[4] <= Z[m] && b[5] >= Z[m + 1]);
  const base = 30 + (Z.at(-1) + Y.at(-1) * OB[1]) * k, P = proj(k, L, base); let o = '';
  const F = { front: (i, j, m) => has(i, j, m) && !has(i, j - 1, m), right: (i, j, m) => has(i, j, m) && !has(i + 1, j, m), top: (i, j, m) => has(i, j, m) && !has(i, j, m + 1) };
  const draw = (kind, i, j, m, fill, pts, nb) => { if (!F[kind](i, j, m)) return ''; let s = poly(pts.map(P), fill, 0, `style="stroke:${fill};stroke-width:1"`); nb.forEach(([di, dj, dm], e) => { if (!F[kind](i + di, j + dj, m + dm)) s += seg(P(pts[e]), P(pts[(e + 1) % 4])); }); return s; };
  for (let j = Y.length - 2; j >= 0; j--) for (let m = 0; m < Z.length - 1; m++) for (let i = 0; i < X.length - 1; i++) {
    const [x0, x1, y0, y1, z0, z1] = [X[i], X[i + 1], Y[j], Y[j + 1], Z[m], Z[m + 1]];
    o += draw('top', i, j, m, FILL, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]);
    o += draw('right', i, j, m, SIDE2, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [[0, 0, -1], [0, 1, 0], [0, 0, 1], [0, -1, 0]]);
    o += draw('front', i, j, m, SIDE, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]]);
  }
  for (const [a, b, s, side] of dims) { const D = { 下: [0, 20], 上: [0, -16], 左: [-10, 0, 'end'], 右: [11, 0, 'start'], 斜: [13, 13, 'start'] }[side]; o += lab(P, a, b, s, D[0], D[1], D[2] || 'middle'); }
  const w = L + (X.at(-1) + Y.at(-1) * OB[0]) * k + 58, h = base + 66;
  const vol = (() => { let v = 0; for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) for (let m = 0; m < Z.length - 1; m++) if (has(i, j, m)) v += (X[i + 1] - X[i]) * (Y[j + 1] - Y[j]) * (Z[m + 1] - Z[m]); return v; })();
  return [svg(w, h, o + text(w - 8, h - 14, `（單位：${unit}${note ? '；' + note : ''}）`, 'end', 16)), vol];
}
const SOLIDS = {
  /* L10-Q1 */ '10-a': { boxes: [[0, 11, 0, 6, 0, 4]], k: 22, dims: [[[0, 0, 0], [11, 0, 0], '11', '下'], [[11, 0, 0], [11, 6, 0], '6', '斜'], [[0, 0, 0], [0, 0, 4], '4', '左']] },
  /* L11-Q1 */ '11-a': { boxes: [[0, 4, 0, 5, 0, 8], [4, 12, 0, 5, 0, 3]], k: 19, dims: [[[0, 0, 0], [12, 0, 0], '12', '下'], [[12, 0, 0], [12, 5, 0], '5', '斜'], [[0, 0, 0], [0, 0, 8], '8', '左'], [[0, 5, 8], [4, 5, 8], '4', '上'], [[12, 5, 0], [12, 5, 3], '3', '右']] },
  /* L11-Q2：10×7×8 右上角缺 4×7×3 */ '11-b': { boxes: [[0, 10, 0, 7, 0, 5], [0, 6, 0, 7, 5, 8]], k: 20, dims: [[[0, 0, 0], [10, 0, 0], '10', '下'], [[10, 0, 0], [10, 7, 0], '7', '斜'], [[0, 0, 0], [0, 0, 8], '8', '左'], [[6, 7, 5], [10, 7, 5], '4', '上'], [[6, 0, 5], [6, 0, 8], '3', '右']] },
  /* L11-Q3 */ '11-c': { boxes: [[0, 5, 0, 3, 0, 2], [5, 9, 0, 3, 0, 6]], k: 27, dims: [[[0, 0, 0], [5, 0, 0], '5', '下'], [[5, 0, 0], [9, 0, 0], '4', '下'], [[9, 0, 0], [9, 3, 0], '3', '斜'], [[0, 0, 0], [0, 0, 2], '2', '左'], [[9, 3, 0], [9, 3, 6], '6', '右']] },
  /* L11-Q4 頒獎台 */ '11-d': { boxes: [[0, 4, 0, 3, 0, 3], [4, 8, 0, 3, 0, 5], [8, 12, 0, 3, 0, 2]], k: 23, dims: [[[0, 0, 0], [4, 0, 0], '4', '下'], [[4, 0, 0], [8, 0, 0], '4', '下'], [[8, 0, 0], [12, 0, 0], '4', '下'], [[12, 0, 0], [12, 3, 0], '3', '斜'], [[0, 0, 0], [0, 0, 3], '3', '左'], [[8, 0, 0], [8, 0, 5], '5', '左'], [[12, 3, 0], [12, 3, 2], '2', '右']] },
  /* L11-Q5 凹字形：12×5×7 上面中間挖掉 4×5×4 */ '11-e': { boxes: [[0, 4, 0, 5, 0, 7], [4, 8, 0, 5, 0, 3], [8, 12, 0, 5, 0, 7]], k: 20, dims: [[[0, 0, 0], [12, 0, 0], '12', '下'], [[12, 0, 0], [12, 5, 0], '5', '斜'], [[0, 0, 0], [0, 0, 7], '7', '左'], [[4, 0, 3], [8, 0, 3], '4', '下'], [[8, 0, 3], [8, 0, 7], '4', '右']] },
  /* L11-Q6：左邊那塊的長要自己算 */ '11-f': { boxes: [[0, 6, 0, 6, 0, 10], [6, 15, 0, 6, 0, 4]], k: 16, dims: [[[0, 0, 0], [15, 0, 0], '15', '下'], [[15, 0, 0], [15, 6, 0], '6', '斜'], [[0, 0, 0], [0, 0, 10], '10', '左'], [[6, 0, 4], [15, 0, 4], '9', '下'], [[15, 6, 0], [15, 6, 4], '4', '右']] },
  /* L11-Q7：底 12×4×3，左邊上面 5×4×5（總高 8） */ '11-g': { boxes: [[0, 12, 0, 4, 0, 3], [0, 5, 0, 4, 3, 8]], k: 20, dims: [[[0, 0, 0], [12, 0, 0], '12', '下'], [[12, 0, 0], [12, 4, 0], '4', '斜'], [[0, 0, 0], [0, 0, 8], '8', '左'], [[0, 4, 8], [5, 4, 8], '5', '上'], [[12, 4, 0], [12, 4, 3], '3', '右']] },
};
const vols = {}; for (const [k, v] of Object.entries(SOLIDS)) [figs[k], vols[k]] = solid(v);
console.log('體積：' + Object.entries(vols).map(([k, v]) => `${k} ${v}`).join('、'));

/* ===== 單元十 柱體、錐體、球體。o：[a,b] 斜投影量；view 0＝從正前方稍微往下看 ===== */
const TILT = [0, 0.32];
const pj = (cx, base, s = 1, m = TILT) => ([x, y, z]) => [cx + s * (x + y * m[0]), base - s * (z + y * m[1])];
/* 凸多面體：看得到的面塗色，看不到的邊畫虛線 */
function convex(V, F, P, m = TILT, fills = []) {
  const c = V.reduce((a, v) => a.map((n, i) => n + v[i] / V.length), [0, 0, 0]), eye = [m[0], -1, m[1]], dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const vis = F.map((face) => { const [a, b, d] = face.map((i) => V[i]), u = b.map((n, i) => n - a[i]), w = d.map((n, i) => n - a[i]); let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (dotp(n, a.map((q, i) => q - c[i])) < 0) n = n.map((q) => -q); return { see: dotp(n, eye) > 1e-6, n }; });
  const edges = new Map(); F.forEach((face, i) => face.forEach((a, j) => { const b = face[(j + 1) % face.length], k = [Math.min(a, b), Math.max(a, b)].join(); edges.set(k, (edges.get(k) || false) || vis[i].see); }));
  let back = '', o = '', front = '';
  F.forEach((face, i) => { if (vis[i].see) { const n = vis[i].n, len = Math.hypot(...n), up = n[2] / len, side = n[0] / len; o += poly(face.map((q) => P(V[q])), fills[i] || (up > 0.9 ? FILL : side > 0.25 ? SIDE2 : side < -0.25 ? '#e9f4fd' : SIDE), 0); } });
  for (const [k, see] of edges) { const [a, b] = k.split(',').map(Number); if (see) front += seg(P(V[a]), P(V[b])); else back += dash(P(V[a]), P(V[b]), '#5b6b7b', 1.8); }
  return o + back + front;
}
const ngon = (n, r, z, rot) => [...Array(n).keys()].map((i) => { const t = rad(rot + (360 / n) * i); return [r * Math.cos(t), r * Math.sin(t), z]; });
const prism = (n, r, h, P, { rot = -90, fills } = {}) => convex([...ngon(n, r, 0, rot), ...ngon(n, r, h, rot)], [[...Array(n).keys()], [...Array(n).keys()].map((i) => i + n), ...[...Array(n).keys()].map((i) => [i, (i + 1) % n, n + ((i + 1) % n), n + i])], P, TILT, fills);
const pyramid = (n, r, h, P, { rot = -90 } = {}) => convex([...ngon(n, r, 0, rot), [0, 0, h]], [[...Array(n).keys()], ...[...Array(n).keys()].map((i) => [i, (i + 1) % n, n])], P);
const ell = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" stroke="${INK}" stroke-width="2.5" ${extra}/>`;
const half = (cx, cy, rx, ry, front, hidden) => `<path d="M${f(cx - rx)},${f(cy)} A${f(rx)},${f(ry)} 0 0 ${front ? 0 : 1} ${f(cx + rx)},${f(cy)}" fill="none" stroke="${hidden ? '#5b6b7b' : INK}" stroke-width="${hidden ? 1.8 : 2.5}" ${hidden ? 'stroke-dasharray="7 5"' : ''}/>`;
const cylinder = (cx, base, r, h, ry = r * 0.32) => `<path d="M${f(cx - r)},${f(base - h)} L${f(cx - r)},${f(base)} A${f(r)},${f(ry)} 0 0 0 ${f(cx + r)},${f(base)} L${f(cx + r)},${f(base - h)} Z" fill="${SIDE}" stroke="none"/>` + ell(cx, base - h, r, ry, FILL) + seg([cx - r, base - h], [cx - r, base]) + seg([cx + r, base - h], [cx + r, base]) + half(cx, base, r, ry, false, true) + half(cx, base, r, ry, true, false);
const cone = (cx, base, r, h, ry = r * 0.32) => { const s = ry / h, c = Math.sqrt(1 - s * s), L = [cx - r * c, base - ry * s], R = [cx + r * c, base - ry * s], T = [cx, base - h];
  return `<path d="M${f(T[0])},${f(T[1])} L${f(L[0])},${f(L[1])} A${f(r)},${f(ry)} 0 1 0 ${f(R[0])},${f(R[1])} Z" fill="${SIDE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${f(L[0])},${f(L[1])} A${f(r)},${f(ry)} 0 0 1 ${f(R[0])},${f(R[1])}" fill="none" stroke="#5b6b7b" stroke-width="1.8" stroke-dasharray="7 5"/>`; };
const ball = (cx, cy, r, shade = true) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${SIDE}" stroke="${INK}" stroke-width="2.5"/>${shade ? `<ellipse cx="${f(cx - r * 0.35)}" cy="${f(cy - r * 0.42)}" rx="${f(r * 0.3)}" ry="${f(r * 0.18)}" fill="#fff" opacity="0.8" transform="rotate(-35 ${f(cx - r * 0.35)} ${f(cy - r * 0.42)})"/>` : ''}`;
/* 躺著的三角柱（像帳篷） */
const tent = (cx, base, w, h, d) => { const m = [0.55, 0.38], P = pj(cx - w / 2 - d * 0.2, base, 1, m); return convex([[0, 0, 0], [w, 0, 0], [w / 2, 0, h], [0, d, 0], [w, d, 0], [w / 2, d, h]], [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [0, 2, 5, 3]], P, m, [FILL]); };

/* L23-Q1：甲 躺著的三角柱、乙 四角錐、丙 圓柱、丁 圓錐 */
figs['23-a'] = svg(400, 400, tent(92, 150, 92, 78, 100) + pyramid(4, 62, 118, pj(300, 142), { rot: -70 }) + cylinder(100, 336, 44, 96) + cone(300, 336, 50, 112)
  + [['甲', 100, 184], ['乙', 300, 184], ['丙', 100, 378], ['丁', 300, 378]].map(([s, x, y]) => text(x, y, s, 'middle', 22)).join(''));
/* L23-Q5：五角柱的展開圖，五個長方形排成一排，上下各一個正五邊形 */
figs['23-b'] = (() => { const s = 62, H = 104, x0 = 20, y0 = 124, name = '乙丙丁戊己'; let o = '';
  const penta = (x, y, dir) => { const pts = [[x, y]]; let a = 0, p = [x, y]; for (let i = 0; i < 4; i++) { p = [p[0] + s * Math.cos(rad(a)), p[1] - dir * s * Math.sin(rad(a))]; pts.push(p); a += 72; } return pts; };
  const mid = (p) => [p.reduce((a, q) => a + q[0], 0) / 5, p.reduce((a, q) => a + q[1], 0) / 5];
  const up = penta(x0 + s, y0, 1), dn = penta(x0 + 3 * s, y0 + H, -1); o += poly(up, FILL) + poly(dn, FILL);
  for (let i = 0; i < 5; i++) o += poly([[x0 + i * s, y0], [x0 + (i + 1) * s, y0], [x0 + (i + 1) * s, y0 + H], [x0 + i * s, y0 + H]], SIDE, 0) + text(x0 + (i + 0.5) * s, y0 + H / 2, name[i], 'middle', 23);
  o += `<rect x="${x0}" y="${y0}" width="${5 * s}" height="${H}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 1; i < 5; i++) o += seg([x0 + i * s, y0], [x0 + i * s, y0 + H], SIDE, 3.5) + dash([x0 + i * s, y0], [x0 + i * s, y0 + H]);
  for (const [i, y] of [[1, y0], [3, y0 + H]]) o += seg([x0 + i * s + 2, y], [x0 + (i + 1) * s - 2, y], '#fff', 4) + dash([x0 + i * s, y], [x0 + (i + 1) * s, y]);
  const a = mid(up), b = mid(dn); return svg(350, 352, o + text(a[0], a[1], '甲', 'middle', 23) + text(b[0], b[1], '庚', 'middle', 23)); })();
/* L23-Q6：圓柱的展開圖，長方形的長＝圓周長（2πr） */
figs['23-c'] = (() => { const r = 42, W = 2 * Math.PI * r, H = 92, x = 50, y = 2 * r + 14, cx = x + W / 2; let o = ell(cx, y - r, r, r, FILL) + ell(cx, y + H + r, r, r, FILL) + `<rect x="${x}" y="${y}" width="${f(W)}" height="${H}" fill="${SIDE}" stroke="${INK}" stroke-width="2.5"/>`;
  o += seg([x, y], [cx - 14, y], RED, 5) + seg([cx + 14, y], [x + W, y], RED, 5) + seg([cx - 14, y], [cx + 14, y], RED, 5) + text(x + 34, y - 17, '甲', 'middle', 23, RED);
  o += seg([x, y], [x, y + H], BLUE, 5) + text(x - 20, y + H / 2, '乙', 'middle', 23, BLUE);
  o += seg([cx - r, y - r], [cx + r, y - r], '#15803d', 4) + text(cx, y - r - 16, '丙', 'middle', 22, '#15803d', '#fff') + dot(cx, y - r, 4);
  o += seg([cx, y + H + r], [cx + r, y + H + r], '#15803d', 4) + text(cx + r / 2, y + H + r - 15, '丁', 'middle', 22, '#15803d', '#fff') + dot(cx, y + H + r, 4);
  return svg(W + 80, H + 4 * r + 28, o); })();
/* L24-Q1：五角錐 */
figs['24-a'] = svg(300, 290, pyramid(5, 112, 205, pj(150, 236), { rot: -83 }));
/* L24-Q5：甲 三角錐、乙 四角錐、丙 四角柱、丁 圓錐 的展開圖 */
figs['24-b'] = (() => { const net = (cx, cy, pts, h, fill = SIDE) => { let o = poly(pts, FILL); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], d = [m[0] - cx, m[1] - cy], l = Math.hypot(...d), t = [m[0] + (d[0] / l) * h, m[1] + (d[1] / l) * h]; o += poly([p, q, t], fill) + seg(p, q, '#fff', 3.5) + dash(p, q); }); return o; };
  const reg = (cx, cy, n, r, rot) => [...Array(n).keys()].map((i) => { const a = rad(rot + (360 / n) * i); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  let o = net(104, 116, reg(104, 116, 3, 36, 90), 58) + net(304, 102, reg(304, 102, 4, 36, 45), 58);
  const s = 34, H = 58, x = 36, y = 272; for (let i = 0; i < 4; i++) o += `<rect x="${x + i * s}" y="${y}" width="${s}" height="${H}" fill="${SIDE}" stroke="${INK}" stroke-width="2.5"/>`;
  o += `<rect x="${x + s}" y="${y - s}" width="${s}" height="${s}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/><rect x="${x + s}" y="${y + H}" width="${s}" height="${s}" fill="${FILL}" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 1; i < 4; i++) o += seg([x + i * s, y + 2], [x + i * s, y + H - 2], '#fff', 3.5) + dash([x + i * s, y], [x + i * s, y + H]);
  for (const yy of [y, y + H]) o += seg([x + s + 2, yy], [x + 2 * s - 2, yy], '#fff', 3.5) + dash([x + s, yy], [x + 2 * s, yy]);
  const R = 88, ang = 110, r = (R * ang) / 360, ax = 304, ay = 236, p = at(ax, ay, R, 270 - ang / 2); o += `<path d="M${ax},${ay} L${f(p[0])},${f(p[1])} ${arcTo(ax, ay, R, 270 - ang / 2, 270 + ang / 2)} Z" fill="${SIDE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` + ell(ax, ay + R + r, r, r, FILL);
  return svg(410, 430, o + [['甲', 104, 206], ['乙', 304, 206], ['丙', 104, 404], ['丁', 304, 404]].map(([t, a, b]) => text(a, b, t, 'middle', 22)).join('')); })();
/* L24-Q6：圓錐，紅線從頂點到底面的圓周 */
figs['24-c'] = svg(300, 300, cone(150, 240, 92, 200) + (() => { const t = rad(62); return seg([150, 40], [150 + 92 * Math.cos(t), 240 + 92 * 0.32 * Math.sin(t)], RED, 4, 'stroke-dasharray="9 6"') + dot(150, 40, 5, RED); })());
/* L25-Q1：六角柱，正面塗紅色標甲（側面），上面塗黃色標乙（底面） */
figs['25-a'] = (() => { const P = pj(150, 246), n = 6, r = 98, h = 158, rot = -120, fl = []; fl[2] = '#f6b8b0'; fl[1] = '#fbe08a'; return svg(300, 300, prism(n, r, h, P, { rot, fills: fl }) + text(150, 246 - h / 2 + 24, '甲', 'middle', 26) + text(150, 246 - h, '乙', 'middle', 26)); })();
/* L25-Q5：球的四種切法，丙通過球心 */
figs['25-b'] = (() => { const cx = 170, cy = 160, r = 116; let o = ball(cx, cy, r, false) + dot(cx, cy, 5) + text(cx + 12, cy - 12, '球心', 'start', 18);
  const cut = (d, a, s, c, end) => { const n = [Math.cos(rad(a)), -Math.sin(rad(a))], t = [-n[1], n[0]], h = Math.sqrt(r * r - d * d) + 16, m = [cx + n[0] * d, cy + n[1] * d], A = [m[0] + t[0] * h, m[1] + t[1] * h], B = [m[0] - t[0] * h, m[1] - t[1] * h], E = end ? B : A, u = end ? -1 : 1; return dash(A, B, c, 3) + text(E[0] + t[0] * u * 14, E[1] + t[1] * u * 14, s, 'middle', 22, c); };
  o += cut(78, 90, '甲', BLUE, false) + cut(62, 180, '乙', '#15803d', false) + cut(0, 60, '丙', RED, true) + cut(74, 292, '丁', '#7a4bb0', true); return svg(340, 320, o); })();
/* L25-Q6：3 顆半徑 6 公分的球排成一排，剛好放進盒子（從前面看） */
figs['25-c'] = (() => { const r = 54, x = 26, y = 24; let o = `<rect x="${x}" y="${y}" width="${6 * r}" height="${2 * r}" fill="#fdf3d8" stroke="${INK}" stroke-width="3"/>`; for (let i = 0; i < 3; i++) o += ball(x + r + 2 * r * i, y + r, r, i > 0); o += seg([x + r, y + r], [x + 2 * r, y + r], RED, 3) + dot(x + r, y + r, 4) + text(x + 1.45 * r, y + r - 16, '6 公分', 'middle', 18, RED, '#cfe6f8');
  const yy = y + 2 * r + 20; return svg(376, 200, o + seg([x, yy], [x + 6 * r, yy], BLUE, 2) + seg([x, yy - 6], [x, yy + 6], BLUE, 2) + seg([x + 6 * r, yy - 6], [x + 6 * r, yy + 6], BLUE, 2) + text(x + 3 * r, yy + 20, '？公分', 'middle', 21, BLUE)); })();
/* L25-Q7：六個形體分類 */
figs['25-d'] = svg(420, 370, prism(4, 50, 92, pj(76, 136), { rot: -62 }) + cone(210, 136, 44, 108) + pyramid(6, 54, 112, pj(344, 136), { rot: -105 }) + cylinder(76, 314, 40, 88) + ball(210, 270, 52) + prism(3, 54, 90, pj(344, 306), { rot: -70 })
  + [...'甲乙丙丁戊己'].map((s, i) => text(76 + 134 * (i % 3), i < 3 ? 176 : 350, s, 'middle', 22)).join(''));

/* ===== 王城 ===== */
/* L26-Q6：直角 90 度、白色 126 度，塗色 144 度 */
figs['26-a'] = (() => { const cx = 150, cy = 140, r = 116, q = 15; return svg(300, 280, ring(cx, cy, r, false) + sector(cx, cy, r, 90, 234) + seg([cx, cy], at(cx, cy, r, 0)) + `<path d="M${cx + q},${cy} v-${q} h-${q}" fill="none" stroke="${RED}" stroke-width="2.5"/>` + angleArc(cx, cy, 30, 234, 360) + text(cx + 34, cy + 52, '126°', 'middle', 22, RED) + dot(cx, cy, 5)); })();
/* L26-Q7：凸字形 14×6×4＋6×6×5 */
{ const [s, v] = solid({ boxes: [[0, 14, 0, 6, 0, 4], [4, 10, 0, 6, 4, 9]], k: 18, dims: [[[0, 0, 0], [14, 0, 0], '14', '下'], [[14, 0, 0], [14, 6, 0], '6', '斜'], [[14, 6, 0], [14, 6, 4], '4', '右'], [[4, 6, 9], [10, 6, 9], '6', '上'], [[4, 0, 4], [4, 0, 9], '5', '右']] }); figs['26-b'] = s; console.log('體積：26-b', v); }
/* L27-Q6：水位 8 → 13 公分 */
figs['27-a'] = pairFig(8, 13, 6.6, 24, 15, 18, '（單位：公分）', '放進鐵塊以前', '鐵塊完全沉入', null, [13, 7, 3]);
/* L27-Q7：甲 五角柱、乙 五角錐、丙 四角錐、丁 四角柱 */
figs['27-b'] = svg(400, 400, prism(5, 56, 92, pj(100, 140), { rot: -83 }) + pyramid(5, 60, 114, pj(300, 140), { rot: -83 }) + pyramid(4, 58, 112, pj(100, 332), { rot: -70 }) + prism(4, 54, 92, pj(300, 332), { rot: -62 })
  + [['甲', 100, 184], ['乙', 300, 184], ['丙', 100, 374], ['丁', 300, 374]].map(([s, x, y]) => text(x, y, s, 'middle', 22)).join(''));

/*NEXT*/
for (const [name, content] of Object.entries(figs)) writeFileSync(new URL('mn5b-' + name + '.svg', OUT), content);
writeFileSync(new URL('../drafts/mn5b/figs.html', import.meta.url), `<!doctype html><meta charset="utf-8"><title>五下數學的圖</title><style>body{font:16px sans-serif;display:flex;flex-wrap:wrap;gap:10px;margin:10px}figure{margin:0;border:1px solid #ccc;padding:4px}img{max-width:330px;max-height:300px}</style>
<script>const only=(location.search.slice(1)||'').split(',').filter(Boolean);for(const n of ${JSON.stringify(Object.keys(figs))})if(!only.length||only.some((x)=>n.startsWith(x)))document.write('<figure><figcaption>'+n+'</figcaption><img src="../../data/fig/mn5b-'+n+'.svg"></figure>')</script>\n`);
console.log('已產生 ' + Object.keys(figs).length + ' 張圖');
