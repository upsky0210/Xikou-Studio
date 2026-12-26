// 產生六下社會（sk6b）的 4 張長條圖（SVG）：node tools/make-figures-sk6b.mjs
// 輸出到 data/fig/，檔名 sk6b-<關卡>-<代號>.svg。數字取自課本（頁碼寫在每張圖旁邊），圖是自己畫的。
import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../data/fig/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const INK = '#2b2b2b', FONT = "PingFang TC, 'Microsoft JhengHei', 'Noto Sans TC', sans-serif";
const T = (x, y, s, size = 15, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="central" font-size="${size}" fill="${INK}">${s}</text>`;

// bars：[[名稱（可用 / 換行）, 數值, 顏色]]
function chart(file, title, unit, max, step, bars, xname = '') {
  const W = 360, H = 270, L = 46, R = 12, top = 62, base = 212, h = base - top;
  let s = T(W / 2, 18, title, 16) + T(8, bars.some((b) => b[1] > max * 0.95) ? 37 : 43, unit, 13, 'start');
  for (let v = 0; v <= max; v += step) {
    const y = base - (v / max) * h;
    s += `<line x1="${L}" y1="${y}" x2="${W - R}" y2="${y}" stroke="${v ? '#d5d5d5' : INK}" stroke-width="${v ? 1 : 2}"/>` + T(L - 7, y, v, 13, 'end');
  }
  const gap = (W - L - R) / bars.length, bw = Math.min(40, gap * 0.62);
  bars.forEach(([name, v, c], i) => {
    const x = L + gap * (i + 0.5), y = base - (v / max) * h;
    s += `<rect x="${x - bw / 2}" y="${y}" width="${bw}" height="${base - y}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>` + T(x, y - 10, v, 14).replace('<text', '<text stroke="#fff" stroke-width="5" paint-order="stroke"');
    name.split('/').forEach((t, k) => { s += T(x, base + 16 + k * 17, t, 13); });
  });
  if (xname) s += T(W - R, H - 8, xname, 12, 'end');
  writeFileSync(new URL(`${file}.svg`, OUT), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}" font-weight="700">
<rect width="${W}" height="${H}" fill="#fff"/>
${s}
</svg>
`);
  console.log('寫出', file);
}
const O = '#f4a261', B = '#7da7d9', G = '#8cc26a';
// 課本 p.21
chart('sk6b-03-a', '加入世界貿易組織前後的米價', '價格（元／公斤）', 25, 5, [['2001 年/國產米', 18, O], ['2003 年/進口米', 12, B], ['2003 年/國產米', 16, O]]);
// 課本 p.38
chart('sk6b-06-a', '全球碳排放量', '單位：億噸', 400, 100, [['1970', 139, G], ['1980', 180, G], ['1990', 211, G], ['2000', 246, G], ['2010', 326, G], ['2024', 376, G]], '西元（年）');
// 課本 p.39
chart('sk6b-06-b', '每人搭乘運輸工具每公里的碳排放量', '單位：公克', 120, 20, [['家用/汽車', 115, '#e07a6a'], ['燃油/機車', 95, '#e07a6a'], ['一般/公車', 77, O], ['臺北/捷運', 75, O], ['臺鐵/區間車', 55, G], ['臺灣/高鐵', 29, G]]);
// 課本 p.47
chart('sk6b-07-a', '臺灣不同發電方式的比率', '百分率（%）', 100, 20, [['火力', 85.5, '#a9a9a9'], ['太陽能', 6.2, O], ['風力', 4.2, B], ['其他', 4.1, G]], '民國 115 年 1 月到 9 月');
