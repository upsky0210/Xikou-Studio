// 產生四下社會（ss4b）的 6 張圖（SVG）：node tools/make-figures-ss4b.mjs
// 輸出到 data/fig/，檔名 ss4b-<關卡>-<代號>.svg。全部自己畫，不用課本照片和插圖。
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const T = (x, y, s, size = 15, a = 'middle', c = INK) => `<text x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="central" font-size="${size}" fill="${c}">${s}</text>`;
const R = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.5" ${o}/>`;
const P = (d, f = 'none', w = 1.5, c = INK, o = '') => `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const C = (x, y, r, f, w = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="${w}"/>`;
const save = (file, W, H, s) => {
  writeFileSync(new URL(`${file}.svg`, OUT), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}" font-weight="700">
<rect width="${W}" height="${H}" fill="#fff"/>
${s}
</svg>
`);
  console.log('寫出', file);
};
const clip = (id, x, y, w, h) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>`;

// ───── 第 5 關第 3 題：石滬（甲）和牽罟（乙）─────
{
  const fish = (x, y, k = 1, c = '#f4a261') => `<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})">${P('M-11 0Q0 -9 11 0Q0 9 -11 0Z', c)}${P('M10 0L18 -6V6Z', c)}<circle cx="-6" cy="-1.5" r="1.4" fill="${INK}"/></g>`;
  let s = clip('a', 10, 34, 340, 150) + clip('b', 10, 226, 340, 170);
  s += T(22, 18, '甲', 18, 'start');
  s += `<g clip-path="url(#a)"><rect x="10" y="34" width="340" height="150" fill="#9fd3ee"/><path d="M10 156Q100 146 180 156T350 152V184H10Z" fill="#f1dba4"/>`;
  for (const [x, y] of [[40, 52], [300, 50], [325, 90], [24, 100], [180, 46]]) s += P(`M${x - 12} ${y}q6 -5 12 0t12 0`, 'none', 2, '#5fa8cc');
  const arc = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * (1 + i / 20); arc.push([180 + 112 * Math.cos(a), 154 + 84 * Math.sin(a)]); }
  arc.forEach(([x, y], i) => { s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="8.5" fill="${['#94867a', '#a89a8b', '#7b6f64'][i % 3]}" stroke="${INK}" stroke-width="1.3"/>`; });
  s += fish(140, 116) + fish(198, 104, -1, '#8cc26a') + fish(224, 134) + fish(166, 140, -1, '#e07a6a') + '</g>';
  s += R(10, 34, 340, 150, 'none', 'rx="8"') + T(180, 172, '海岸', 13);
  s += T(22, 210, '乙', 18, 'start');
  s += `<g clip-path="url(#b)"><rect x="10" y="226" width="340" height="170" fill="#f1dba4"/><path d="M10 226H140Q120 270 142 310T130 396H10Z" fill="#9fd3ee"/>`;
  s += P('M112 268Q30 262 24 314Q30 366 112 358', 'rgba(255,255,255,.45)', 2.5, '#7a5a3a');
  for (let i = 0; i < 5; i++) { s += P(`M${40 + i * 15} ${276 - i * 1.5}L${40 + i * 15} ${352 + i * 1.5}`, 'none', 1, '#7a5a3a'); s += P(`M${28 + i * 0} ${290 + i * 12}H112`, 'none', 1, '#7a5a3a'); }
  s += fish(64, 300, .8) + fish(84, 330, -.8, '#8cc26a') + fish(56, 340, .7, '#e07a6a');
  s += P('M112 268Q150 300 172 312H330', 'none', 3, '#7a5a3a') + P('M112 358Q150 330 172 312', 'none', 3, '#7a5a3a');
  ['#e07a6a', '#7da7d9', '#8cc26a', '#f4a261', '#b08fd8'].forEach((c, i) => {
    const x = 186 + i * 32;
    s += P(`M${x + 8} 322L${x - 2} 352M${x + 8} 322L${x + 20} 352`, 'none', 5, '#5a4636') + P(`M${x + 14} 296L${x + 8} 324`, 'none', 13, c) + P(`M${x + 12} 302L${x - 6} 312M${x + 14} 304L${x + 2} 312`, 'none', 4, '#e8b98f') + C(x + 17, 284, 8, '#e8b98f') + P(`M${x + 6} 281L${x + 17} 271L${x + 28} 281Z`, '#e2c98f');
  });
  s += '</g>' + R(10, 226, 340, 170, 'none', 'rx="8"');
  save('ss4b-05-a', 360, 404, s);
}

// ───── 第 5 關第 5 題：近海漁業產量（課本 p.32，數值是從課本的圖讀出來的約略值）─────
{
  const W = 360, H = 290, L = 44, top = 62, base = 222, max = 40, pts = [[70, 34], [80, 28], [90, 17], [100, 17], [110, 15]];
  const y = (v) => base - (v / max) * (base - top), x = (i) => L + 34 + i * 62;
  let s = T(W / 2, 18, '臺灣近海漁業的產量', 16) + T(8, 43, '產量（萬公噸）', 13, 'start');
  for (let v = 0; v <= max; v += 10) s += `<line x1="${L}" y1="${y(v)}" x2="${W - 12}" y2="${y(v)}" stroke="${v ? '#d5d5d5' : INK}" stroke-width="${v ? 1 : 2}"/>` + T(L - 7, y(v), v, 13, 'end');
  s += P('M' + pts.map(([, v], i) => `${x(i)} ${y(v)}`).join('L'), 'none', 3.5, '#d9662f');
  pts.forEach(([n, v], i) => { s += C(x(i), y(v), 6, '#fff', 3).replace(INK, '#d9662f') + T(x(i), base + 18, n, 14); });
  s += T(W - 12, base + 38, '民國（年）', 13, 'end') + T(8, H - 8, '依課本第 32 頁（漁業署資料）重畫，數值為約略值', 11.5, 'start', '#666');
  save('ss4b-05-b', W, H, s);
}

// ───── 第 10 關第 5 題：石橋鎮老街地圖 ─────
{
  const icon = {
    temple: (x, y) => P(`M${x - 13} ${y + 10}L${x} ${y - 12}L${x + 13} ${y + 10}Z`, '#e5493d'),
    book: (x, y) => P(`M${x} ${y - 7}Q${x - 8} ${y - 13} ${x - 15} ${y - 9}V${y + 9}Q${x - 8} ${y + 5} ${x} ${y + 11}Q${x + 8} ${y + 5} ${x + 15} ${y + 9}V${y - 9}Q${x + 8} ${y - 13} ${x} ${y - 7}Z`, '#7da7d9') + P(`M${x} ${y - 7}V${y + 11}`),
    coin: (x, y) => C(x, y, 12, '#ffc533') + R(x - 4, y - 4, 8, 8, '#fff'),
    house: (x, y) => R(x - 10, y - 2, 20, 13, '#fbfaf5') + P(`M${x - 14} ${y - 1}L${x} ${y - 13}L${x + 14} ${y - 1}Z`, '#8cc26a') + R(x - 3, y + 3, 6, 8, '#a06d3c'),
  };
  let s = T(180, 18, '石橋鎮老街地圖（自編）', 16);
  s += `<rect x="10" y="34" width="340" height="190" rx="8" fill="#eef6e6" stroke="${INK}" stroke-width="1.5"/>`;
  s += `<rect x="11" y="114" width="338" height="30" fill="#e6d5b0"/><rect x="164" y="35" width="24" height="188" fill="#e6d5b0"/>` + T(262, 129, '老　街', 15);
  const b = (x, y, n, k) => R(x, y, 100, 52, '#fff', 'rx="6"') + T(x + 24, y + 27, n, 19) + icon[k](x + 66, y + 27);
  s += b(40, 52, '甲', 'temple') + b(206, 52, '乙', 'book') + b(40, 158, '丙', 'coin') + b(206, 158, '丁', 'house');
  s += P('M330 104V72M323 81L330 70L337 81', 'none', 3) + T(330, 57, '北', 14);
  s += `<rect x="10" y="234" width="340" height="40" rx="8" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + T(20, 254, '圖例', 14, 'start');
  [['temple', '寺廟'], ['book', '書院'], ['coin', '商行'], ['house', '住宅']].forEach(([k, n], i) => { const x = 74 + i * 71; s += `<g transform="translate(${x} 254) scale(.8)">${icon[k](0, 0)}</g>` + T(x + 15, 254, n, 13.5, 'start'); });
  save('ss4b-10-a', 360, 284, s);
}

// ───── 第 14 關第 5 題：同一條街的以前和現在 ─────
{
  const low = (x, y, w, h, roof, wall) => R(x, y, w, h, wall) + P(`M${x - 6} ${y}L${x + 8} ${y - 20}H${x + w - 8}L${x + w + 6} ${y}Z`, roof) + R(x + w / 2 - 9, y + h - 30, 18, 30, '#a06d3c');
  const tea = (g) => low(140, g - 56, 80, 56, '#bf3a30', '#fbf0d9') + R(155, g - 53, 50, 20, '#ffc533') + T(180, g - 43, '茶行', 14);
  const road = (g) => `<rect x="11" y="${g}" width="338" height="42" fill="#cfcac0"/><line x1="11" y1="${g}" x2="349" y2="${g}" stroke="${INK}" stroke-width="1.5"/>`;
  const wheel = (x, y, r) => C(x, y, r, '#5a4636') + C(x, y, r / 3, '#fff', 1);
  let s = T(22, 17, '以前', 17, 'start') + R(10, 32, 340, 154, '#e8f4fb', 'rx="8"');
  { const g = 142; s += road(g) + low(238, g - 48, 84, 48, '#8a7a68', '#efe6d5') + low(66, g - 48, 60, 48, '#8a7a68', '#efe6d5') + tea(g);
    s += R(30, g - 38, 9, 38, '#76492a') + C(34, g - 56, 24, '#5fbf5d');
    s += R(196, g + 5, 46, 14, '#c99a5f') + wheel(218, g + 24, 11) + P(`M196 ${g + 14}H176`, 'none', 3) + `<ellipse cx="156" cy="${g + 14}" rx="20" ry="10" fill="#a47148" stroke="${INK}" stroke-width="1.5"/>` + C(134, g + 9, 7, '#a47148') + P(`M130 ${g + 3}q-6 -5 -3 -9M137 ${g + 2}q4 -6 0 -9`, 'none', 2.5) + P(`M146 ${g + 23}V${g + 34}M166 ${g + 23}V${g + 34}`, 'none', 4, '#6d4a2c'); }
  s += T(22, 208, '現在', 17, 'start') + R(10, 222, 340, 210, '#e8f4fb', 'rx="8"');
  { const g = 388; s += road(g);
    const tall = (x, w, h, c) => { let t = R(x, g - h, w, h, c); for (let yy = g - h + 12; yy < g - 34; yy += 22) for (let xx = x + 9; xx < x + w - 14; xx += 20) t += `<rect x="${xx}" y="${yy}" width="12" height="13" fill="#cfe8f7" stroke="${INK}" stroke-width="1"/>`; return t + R(x + w / 2 - 11, g - 26, 22, 26, '#4f5461'); };
    s += tall(30, 92, 150, '#b9c4d6') + tall(238, 88, 134, '#d9c2ae') + tea(g);
    s += R(46, g + 2, 84, 27, '#8cc26a', 'rx="5"') + [0, 1, 2, 3].map((i) => R(53 + i * 18, g + 7, 13, 10, '#e8f4fb')).join('') + wheel(64, g + 31, 7) + wheel(112, g + 31, 7);
    s += P(`M212 ${g + 28}V${g + 18}H226L236 ${g + 8}H262L272 ${g + 18}H284V${g + 28}Z`, '#e07a6a') + P(`M231 ${g + 18}L238 ${g + 11}H247V${g + 18}ZM251 ${g + 11}H260L267 ${g + 18}H251Z`, '#e8f4fb', 1) + wheel(230, g + 30, 7) + wheel(268, g + 30, 7); }
  save('ss4b-14-a', 360, 440, s);
}

// ───── 第 15 關第 5 題：石橋鎮的雨量（自編）─────
{
  const W = 360, H = 270, L = 44, top = 58, base = 218, max = 400, v = [30, 50, 80, 120, 230, 310, 260, 290, 140, 40, 25, 25];
  let s = T(W / 2, 18, '石橋鎮各月的平均雨量（自編）', 16) + T(8, 41, '雨量（毫米）', 13, 'start');
  const y = (n) => base - (n / max) * (base - top);
  for (let n = 0; n <= max; n += 100) s += `<line x1="${L}" y1="${y(n)}" x2="${W - 10}" y2="${y(n)}" stroke="${n ? '#d5d5d5' : INK}" stroke-width="${n ? 1 : 2}"/>` + T(L - 7, y(n), n, 13, 'end');
  const gap = (W - L - 10) / 12;
  v.forEach((n, i) => { const x = L + gap * (i + .5); s += R(x - 8, y(n), 16, base - y(n), '#5b9bd5') + T(x, base + 17, i + 1, 13); });
  s += T(W - 10, base + 38, '（月）', 13, 'end');
  save('ss4b-15-a', W, H, s);
}

// ───── 第 15 關第 6 題：石橋鎮的標誌（自編）─────
{
  let s = `<clipPath id="r"><circle cx="150" cy="150" r="118"/></clipPath><circle cx="150" cy="150" r="124" fill="#fff8e6" stroke="${INK}" stroke-width="3"/><g clip-path="url(#r)">`;
  s += P('M70 138L150 46L230 138Z', '#5aa85a', 3);
  s += P('M44 206V150H256V206H214A64 50 0 0 0 86 206Z', '#a3a3a3', 3);
  for (let i = 0; i < 2; i++) s += P(`M20 ${220 + i * 22}q16 -15 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0`, 'none', 9, '#3d8fd1');
  s += '</g>' + `<circle cx="150" cy="150" r="124" fill="none" stroke="${INK}" stroke-width="3"/>` + T(150, 290, '石橋鎮的標誌（自編）', 15);
  save('ss4b-15-b', 300, 306, s);
}
