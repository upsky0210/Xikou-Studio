// 產生六上自然（ns6）單元三「水岸地貌」題目用的示意圖（SVG）：node tools/make-figures-ns6.mjs
// 輸出到 data/fig/，檔名 ns6-<關卡>-<代號>.svg。圖都是自己畫的，不用課本照片。
// 圖用 <img> 顯示，吃不到網頁字型，所以用系統字型。圖上只標甲、乙、丙，不寫地形名稱，才不會洩漏答案。
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const INK = '#2b2b2b', WATER = '#5aa9e6', DEEP = '#2f7fc4', LAND = '#cfe3a8', SOIL = '#c9a26b', ROCK = '#b08d62', ROCK2 = '#8c6d49', SAND = '#f0dca4', RED = '#d0342c';
const FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${FONT}" font-size="16" font-weight="700">
<defs><marker id="a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${RED}"/></marker></defs>
<rect width="${w}" height="${h}" fill="#fff"/>
${body}
</svg>
`;
const text = (x, y, s, size = 16, fill = INK, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="central" font-size="${size}" fill="${fill}">${s}</text>`;
const tag = (x, y, s) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${INK}" stroke-width="2"/>${text(x, y, s, 17)}`;
const arrow = (d) => `<path d="${d}" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" marker-end="url(#a)"/>`;
const lead = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="3.5" fill="${INK}"/>`;

const figs = {};

/* L13 a：一條河從山上流到海（側面）。甲在山區、乙在中段、丙在河口 */
{
  const bed = 'M20 48 C50 66 62 118 104 134 S190 160 226 170 S290 178 306 180';
  figs['ns6-13-a'] = svg(360, 236, `
<path d="${bed} L360 206 L360 226 L10 226 L10 42 Z" fill="${SOIL}" stroke="${ROCK2}" stroke-width="2"/>
<path d="M306 180 L360 180 L360 206 Z" fill="${DEEP}"/>
<path d="${bed}" fill="none" stroke="${WATER}" stroke-width="9" stroke-linecap="round"/>
${arrow('M112 104 C140 118 160 122 192 130')}${text(172, 98, '河水流向', 15, RED)}
${lead(66, 44, 54, 84)}${tag(72, 32, '甲')}
${lead(168, 186, 168, 156)}${tag(168, 200, '乙')}
${lead(290, 142, 290, 176)}${tag(290, 128, '丙')}
${text(334, 160, '海', 16, DEEP)}${text(40, 204, '山區', 15)}`);
}

/* L13 b：曲流的一個彎（從上往下看）。甲在彎道外側、乙在彎道內側 */
{
  const r = 'M56 -40 C150 30 262 40 262 118 S150 206 30 272';
  figs['ns6-13-b'] = svg(360, 240, `
<rect width="360" height="240" fill="${LAND}"/>
<path d="${r}" fill="none" stroke="${ROCK}" stroke-width="54"/>
<path d="${r}" fill="none" stroke="${WATER}" stroke-width="46"/>
${arrow('M140 28 C200 44 262 60 262 118 S190 186 128 216')}
${tag(314, 118, '甲')}${tag(206, 118, '乙')}
${text(52, 36, '上游', 15)}${text(36, 208, '下游', 15)}${text(306, 196, '紅色箭頭：', 14, RED)}${text(306, 215, '河水流向', 14, RED)}`);
}

/* L13 c：曲流變化的三張圖（順序打亂）。甲＝曲流頸剛被切穿；乙＝舊河道變成湖；丙＝曲流頸很窄 */
{
  const W = 112, H = 176;
  const p = (x, label, body) => `<g transform="translate(${x},4)"><clipPath id="c${x}"><rect width="${W}" height="${H}" rx="8"/></clipPath>
<g clip-path="url(#c${x})"><rect width="${W}" height="${H}" fill="${LAND}"/>${body}</g><rect width="${W}" height="${H}" rx="8" fill="none" stroke="#9aa58a" stroke-width="2"/></g>${tag(x + W / 2, 202, label)}`;
  const river = (d, w = 17) => `<path d="${d}" fill="none" stroke="${ROCK}" stroke-width="${w + 5}"/><path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}"/>`;
  // 只畫水、不畫岸：接在別的河段上才不會有斷線
  const water = (d, w = 17) => `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w}"/>`;
  const loop = 'M84 -6 V46 C84 74 66 74 48 66 C14 52 14 124 48 110 C66 102 84 102 84 130 V184';
  const plug = (x, y) => [[0, 0], [5, -5], [6, 4], [-5, 5], [-6, -4], [0, 8], [1, -9]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2" fill="${ROCK2}"/>`).join('');
  figs['ns6-13-c'] = svg(360, 224,
    p(4, '甲', river(loop) + river('M84 -6 V184') + water('M84 40 V136') + water('M80 66 C70 72 60 71 48 66') + water('M80 110 C70 104 60 105 48 110') + plug(64, 70) + plug(64, 106))
    + p(124, '乙', river('M84 -6 V184') + `<path d="M56 66 C8 44 8 132 56 110" fill="none" stroke="${ROCK}" stroke-width="22" stroke-linecap="round"/><path d="M56 66 C8 44 8 132 56 110" fill="none" stroke="${WATER}" stroke-width="17" stroke-linecap="round"/>`)
    + p(244, '丙', river(loop)));
}

/* L14 a：岩石海岸（側面）。甲＝陡峭的岩壁、乙＝岩壁前面接近海平面的平坦岩石 */
figs['ns6-14-a'] = svg(360, 220, `
<path d="M0 150 H200 V220 H0 Z" fill="${WATER}"/>
<path d="M40 220 L72 160 L112 152 L222 146 L230 120 L224 88 L236 40 L262 34 L360 28 V220 Z" fill="${ROCK}" stroke="${ROCK2}" stroke-width="2"/>
<path d="M236 62 L360 54 M228 96 L360 86 M230 122 L360 118 M100 174 L360 152 M70 198 L360 184" stroke="${ROCK2}" stroke-width="1.5" fill="none"/>
<path d="M236 40 L262 34 L360 28 V20 L262 25 Z" fill="#8fbf5a"/>
<path d="M58 150 C60 122 88 118 96 134 C84 132 82 144 92 152 Z" fill="${WATER}" stroke="${DEEP}" stroke-width="2"/>
${text(26, 178, '海', 17, '#fff')}${arrow('M20 122 H60')}${text(44, 100, '海浪', 15, RED)}
${lead(190, 62, 228, 76)}${tag(176, 56, '甲')}
${lead(158, 116, 158, 149)}${tag(158, 102, '乙')}`);

/* L14 b：兩種海灘的側面。甲＝坡度大、鋪滿礫石；乙＝坡度小、鋪滿細沙 */
{
  // 固定的亂數，每次產生的圖才會一樣
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const beach = (y0, x0, yEnd, body, label, cap) => `<g transform="translate(4,${y0})"><clipPath id="b${y0}"><rect width="352" height="104" rx="8"/></clipPath><g clip-path="url(#b${y0})">
<rect width="352" height="104" fill="#eef7fd"/><rect y="70" width="352" height="34" fill="${WATER}"/>
<path d="M${x0} 104 L352 ${yEnd} V104 Z" fill="${SAND}" stroke="${ROCK}" stroke-width="2"/>${body}</g>
<rect width="352" height="104" rx="8" fill="none" stroke="#b9c7d2" stroke-width="2"/>${tag(26, 24, label)}${text(50, 25, cap, 15, INK, 'start')}${text(24, 88, '海', 16, '#fff')}</g>`;
  let stones = '', grains = '';
  const at = (x, x0, yEnd) => 104 - (104 - yEnd) * (x - x0) / (352 - x0);
  for (let x = 178; x < 352; x += 13) for (let y = at(x, 160, 14) + 3; y < 108; y += 12) {
    const c = ['#9aa3aa', '#7f8a92', '#b7b2a6', '#8d8577'][Math.floor(rnd() * 4)];
    stones += `<ellipse cx="${(x + rnd() * 5).toFixed(1)}" cy="${(y + rnd() * 3).toFixed(1)}" rx="${(6 + rnd() * 3).toFixed(1)}" ry="${(4.5 + rnd() * 2).toFixed(1)}" fill="${c}" stroke="#5c646a" stroke-width="1"/>`;
  }
  for (let i = 0; i < 260; i++) {
    const x = 90 + rnd() * 262, top = at(x, 60, 52), y = top + 3 + rnd() * (102 - top);
    grains += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1" fill="#a9854c"/>`;
  }
  figs['ns6-14-b'] = svg(360, 224, beach(4, 160, 14, stones, '甲', '圓圓的石頭') + beach(116, 60, 52, grains, '乙', '細細的沙子'));
}

for (const [k, v] of Object.entries(figs)) writeFileSync(new URL(k + '.svg', OUT), v);
console.log('已產生：' + Object.keys(figs).join('、'));
