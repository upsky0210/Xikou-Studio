// 自動試玩檢查：用 Edge（無畫面模式）把網站從頭點一遍，手機和電腦兩種畫面各跑一次
// 用法：node tools/smoke-test.mjs              （約 1～2 分鐘）
//       node tools/smoke-test.mjs --all        （再加：手機畫面把每一本書的每一題都答一遍，檢查題目、圖、三段提示、詳解排得下，要跑很久）
//       node tools/smoke-test.mjs --books mn6,ck6 --only phone （只答這幾本書的每一題，不跑主流程；可以開 3～4 個視窗分組同時跑）
//       node tools/smoke-test.mjs --only phone （只跑手機；desktop 只跑電腦）
//       node tools/smoke-test.mjs --only phone --part 1 （只跑主流程的上半；2 是下半。手機、電腦各兩半，四個同時跑約 1 分鐘）
//       node tools/smoke-test.mjs --selftest （故意在首頁塞進太寬的區塊、壞掉的圖、太小的按鈕，確認檢查抓得到）
//       找不到 Edge 時用 --browser 指定瀏覽器路徑（Chrome 也可以）
// 跑的流程：選角色 → 訪客 → 選寵物蛋 → 教材頁 → 進一本書 → 闖完一關（第 1 題故意答錯，蛋孵出來）→ 寵物小屋 → 隔天的錯題複習 → 每日修練場 → 我們班（示範）
//           → 每一款教材、每一本書的地圖和第 1 關說明 → 斷網（把本機伺服器關掉）還能進一關作答。
// 每一步都檢查：網頁有沒有出錯、圖有沒有破、畫面有沒有左右超出、按鈕有沒有被蓋住；手機上再看按鈕夠不夠大。
// 截圖存在 smoke-shots/（不上傳），最後印出問題清單；沒有問題時印「自動試玩全部通過」。
// 做法：開一個只在本機的小伺服器，用瀏覽器內建的遙控介面（DevTools Protocol）操作，不用另外安裝套件。
// 網站裡的 window.__xk（js/ui.js）只有被程式遙控的瀏覽器才有，用來讀正解，學生的瀏覽器不會有。
import http from 'node:http';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const BOOKS = arg('--books').split(',').filter(Boolean);
const SHOTS = path.join(ROOT, 'smoke-shots', ...(BOOKS.length ? ['books-' + BOOKS.join('-') + (arg('--only') ? '-' + arg('--only') : '')] : arg('--only') ? ['main-' + arg('--only') + arg('--part')] : []));   // 分組同時跑時各放各的
const ALL = process.argv.includes('--all');
const SELFTEST = process.argv.includes('--selftest');
const ONLY = arg('--only');
const PART = arg('--part');      // 1＝只跑上半、2＝只跑下半；沒寫就整個跑
const BROWSER = arg('--browser') || [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => existsSync(p));
if (!BROWSER) { console.error('找不到 Edge 或 Chrome，請用 --browser 指定路徑'); process.exit(1); }

const VIEWS = [
  { name: 'phone', label: '手機', width: 390, height: 844, scale: 2, mobile: true },
  { name: 'desktop', label: '電腦', width: 1366, height: 768, scale: 1, mobile: false },
].filter((v) => !ONLY || v.name === ONLY);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const problems = [];
let view = null, step = '';
const report = (kind, detail) => {
  const p = `[${view ? view.label : ''}] ${step}：${kind}${detail ? ' ' + detail : ''}`;
  if (!problems.includes(p)) { problems.push(p); console.log('  ✗ ' + kind + (detail ? ' ' + detail : '')); }
};

/* ---------- 本機小伺服器：只送檔案，不快取 ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let file = path.join(ROOT, decodeURIComponent(url.pathname));
  if (!file.startsWith(ROOT) || file.includes(path.sep + 'private' + path.sep)) { res.statusCode = 403; res.end(); return; }
  if (url.pathname.endsWith('/')) file = path.join(file, 'index.html');
  try {
    const buf = await readFile(file);
    res.setHeader('content-type', TYPES[path.extname(file)] || 'application/octet-stream');
    res.setHeader('cache-control', 'no-store');
    res.end(buf);
  } catch { res.statusCode = 404; res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const SITE = `http://127.0.0.1:${PORT}/`;
let offline = false;     // 斷網那一段：讀不到檔案是預期的，不算問題

/* ---------- 瀏覽器遙控（DevTools Protocol） ---------- */
async function launch() {
  const profile = path.join(os.tmpdir(), 'xk-smoke-' + process.pid + '-' + Date.now());
  const proc = spawn(BROWSER, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--enable-automation',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--window-size=1366,768', 'about:blank'], { stdio: 'ignore' });
  let port = 0;
  for (let k = 0; k < 100 && !port; k++) {
    await sleep(100);
    try { port = +readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* 還沒開好 */ }
  }
  if (!port) throw new Error('瀏覽器開不起來');
  const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
  const page = list.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map(), handlers = {};
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.j(new Error(m.error.message)) : p.r(m.result); }
    else if (m.method && handlers[m.method]) handlers[m.method].forEach((f) => f(m.params));
  };
  const send = (method, params = {}) => new Promise((r, j) => { const n = ++id; pending.set(n, { r, j }); ws.send(JSON.stringify({ id: n, method, params })); });
  const on = (method, f) => { (handlers[method] = handlers[method] || []).push(f); };
  // Windows 上 proc.kill() 只關得掉第一個程序，其他的會一直留著、越跑越慢：要請瀏覽器自己關，等它真的關掉
  const close = async () => {
    const gone = new Promise((r) => { ws.onclose = r; });
    send('Browser.close').catch(() => {});
    await Promise.race([gone, sleep(5000)]);
    proc.kill();
    await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }).catch(() => {});
  };
  return { send, on, close };
}

let cdp = null;
async function js(expr) {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error('頁面執行失敗：' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
}
async function waitFor(expr, label, ms = 10000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try { if (await js(expr)) return true; } catch { /* 換頁中 */ }
    await sleep(100);
  }
  report('等不到畫面', label);
  return false;
}
const has = (sel) => `!!document.querySelector(${JSON.stringify(sel)})`;
async function go(hash) {
  await js(`location.hash = ${JSON.stringify(hash)}`);
  await sleep(250);
}
// 像人一樣點：先捲到畫面中間，確認那個位置真的是這個按鈕（沒有被別的東西蓋住），再用滑鼠點下去
async function click(sel, label = sel) {
  const pos = await js(`(async () => {
    const el = document.querySelector(${JSON.stringify(sel)});
    if (!el) return null;
    el.scrollIntoView({ block: 'center', inline: 'center' });
    // 視窗彈出來的動畫、打開提示後的平滑捲動還沒停，算出來的位置會偏：等位置連續三格沒變、
    // 而且沒有被別的東西蓋住再按（最多等 1.5 秒，一直被蓋住才算問題）
    const clear = () => { const r = el.getBoundingClientRect(); const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!h && el.contains(h); };
    const at = () => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.width].map(Math.round).join(); };
    for (let last = at(), same = 0, end = performance.now() + 1500; same < 3 && performance.now() < end;) {
      await new Promise((ok) => setTimeout(ok, 30));
      const now = at(); same = now === last ? same + 1 : 0; last = now;
      if (same >= 3 && !clear()) { el.scrollIntoView({ block: 'center', inline: 'center' }); same = 0; }
    }
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const hit = document.elementFromPoint(x, y);
    const top = hit && !el.contains(hit) ? (hit.id ? '#' + hit.id : hit.tagName.toLowerCase() + '.' + String(hit.className).split(' ')[0]) : '';
    return { x, y, top, disabled: !!el.disabled };
  })()`);
  if (!pos) { report('找不到按鈕', label); return false; }
  if (pos.disabled) { report('按鈕不能按', label); return false; }
  if (pos.top) report('按鈕被蓋住', `${label}（上面是 ${pos.top}）`);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pos.x, y: pos.y });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pos.x, y: pos.y, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pos.x, y: pos.y, button: 'left', clickCount: 1 });
  await sleep(150);
  return true;
}
let shotNo = 0;
async function shot(name) {
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const file = path.join(SHOTS, `${view.name}-${String(++shotNo).padStart(2, '0')}-${name}.png`);
  await writeFile(file, Buffer.from(r.data, 'base64'));
}

// 檢查目前的畫面：圖破掉、左右超出畫面、按鈕裡的字被切掉、手機上太小的按鈕
async function check(opts = {}) {
  await js(`new Promise((ok) => { const end = Date.now() + 4000; (function w() { if ([...document.images].every((i) => i.complete) || Date.now() > end) ok(); else setTimeout(w, 100); })(); })`);
  const r = await js(`(() => {
    const W = innerWidth, H = innerHeight;
    const desc = (el) => (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : ''))
      + (el.textContent.trim() ? '「' + el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 14) + '」' : '');
    const shown = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
    // 父層會把超出的部分切掉或可以左右捲的，不算超出畫面
    const clippedByParent = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowX !== 'visible') return true; } return false; };
    const wide = document.documentElement.scrollWidth > W + 1;
    const over = [];
    for (const el of document.querySelectorAll('#app *, .modal *, #hud *')) {
      if (over.length >= 4) break;
      if (!shown(el) || el.closest('canvas, svg')) continue;
      const r = el.getBoundingClientRect();
      if ((r.right > W + 2 || r.left < -2) && !clippedByParent(el) && getComputedStyle(el).position !== 'fixed') over.push(desc(el) + ' 寬到 ' + Math.round(r.left) + '～' + Math.round(r.right));
    }
    const cut = [...document.querySelectorAll('.btn, .opt, .pill, h1, h2, .ribbon')].filter((el) => shown(el) && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'auto').slice(0, 4).map(desc);
    const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.getAttribute('src'));
    const small = ${view.mobile ? 'true' : 'false'} ? [...document.querySelectorAll('#app button, #app a[href], #app select, .modal button, .modal a[href], .modal select')]
      .filter((el) => { if (!shown(el)) return false; const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < H && (r.height < 32 || r.width < 32); })
      .slice(0, 4).map((el) => { const r = el.getBoundingClientRect(); return desc(el) + ' ' + Math.round(r.width) + '×' + Math.round(r.height); }) : [];
    return { wide, over, cut, broken, small };
  })()`);
  if (r.wide) report('畫面左右超出', r.over.join('、') || '（整頁變寬）');
  else if (r.over.length) report('東西超出畫面', r.over.join('、'));
  if (r.cut.length) report('字被切掉', r.cut.join('、'));
  if (r.broken.length) report('圖破掉', r.broken.join('、'));
  if (r.small.length && !opts.noSmall) report('按鈕太小（小於 32 像素）', r.small.join('、'));
}

/* ---------- 答題 ---------- */
const runInfo = () => js(`(() => { const r = window.__xk.run(); if (!r || !r.current) return null;
  const o = r.current.options; return { right: o.indexOf(r.current.answer), wrong: o.findIndex((x) => x !== r.current.answer), n: r.ok.length, done: r.ok.filter(Boolean).length }; })()`);
async function answer(right) {
  const info = await runInfo();
  if (!info) { report('讀不到題目'); return false; }
  const k = right ? info.right : info.wrong;
  if (!(await click(`.opt[data-k="${k}"]`, right ? '正確的選項' : '錯的選項'))) return false;
  return waitFor(right ? has('#next') : has('.fb.no'), right ? '答對後的「下一題」' : '答錯的提示');
}
// 一場答完：第一題可以故意先答錯；每一題答對後檢查畫面（題目、詳解、圖）
async function playAll({ wrongFirst = false, shots = 2, deep = false, tag = '' } = {}) {
  for (let q = 0; q < 40; q++) {
    if (!(await waitFor(has('.opt'), '選項'))) return false;
    if (q === 0 && wrongFirst) {
      if (!(await answer(false))) return false;
      const held = await js(`document.querySelectorAll('.opt.hold, .opt:disabled').length`);
      if (!held) report('答錯後選項沒有先鎖住');
      if (shots) await shot(tag + '答錯');
      await sleep(2100);
    }
    if (deep) {     // 三段提示都打開來看（不影響第一次就答對）
      await js(`for (let k = 0; k < 3; k++) document.querySelector('#hint')?.click()`);
      const n = await js(`document.querySelectorAll('.hints li').length`);
      if (n !== 3) report('提示打不開', `第 ${q + 1} 題只有 ${n} 段`);
      await check({ noSmall: true });
    }
    if (!(await answer(true))) return false;
    if (deep || q < shots) await check({ noSmall: deep });
    if (q < shots) await shot(tag + '答對-第' + (q + 1) + '題');
    if (await js(has('#flagBtn')) && !(await js('!!(window.Save && Save.user)'))) report('訪客也看得到「這題怪怪的」');
    const last = await js(`/看結算/.test(document.querySelector('#next').textContent)`);
    // 最後一題答對就要算過關，不必等按「看結算」
    if (last && !(await js(`(() => { const r = window.__xk.run(), s = window.__xk.state(); if (r.daily) return !!r.settled; if (r.fix) return true; return !!s.books[r.bookId].levels[r.level.id].done; })()`))) report('最後一題答對了，還沒算過關');
    await click('#next', last ? '看結算' : '下一題');
    if (last) return waitFor(has('.win.result'), '結算畫面');
  }
  report('答了 40 題還沒結束');
  return false;
}

/* ---------- 主流程 ---------- */
async function tour() {
  shotNo = 0;
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: view.width, height: view.height, deviceScaleFactor: view.scale, mobile: view.mobile });
  // 假的時鐘：localStorage 的 xk-test-shift 毫秒，讓「隔天」的錯題複習可以馬上測
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { try { const shift = +localStorage.getItem('xk-test-shift') || 0; if (shift) { const real = Date.now.bind(Date); Date.now = () => real() + shift; } } catch {} })();` });
  // 假的登入：有 localStorage 的 xk-test-login 才會動，不連 Firebase（測登入後的公告版）；沒登入時 u 是空的
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { try { if (!localStorage.getItem('xk-test-login')) return; let S;
    Object.defineProperty(window, 'Save', { configurable: true, get: () => S, set: (v) => { S = v;
      Object.defineProperty(v, 'user', { get: () => JSON.parse(localStorage.getItem('xk-test-login')).u });
      v.init = async () => {}; v.prepare = async () => true;
      v.signIn = async () => { localStorage.setItem('xk-test-login', JSON.stringify({ u: { uid: 'test', email: 'test@example.com', name: '測試同學' } })); return v.user; }; } }); } catch {} })();` });
  await cdp.send('Page.navigate', { url: SITE });

  step = '一開站：選角色';
  if (!(await waitFor(has('#hpClose'), '選角色視窗'))) return;
  await check(); await shot('選角色');
  await click('#hpClose', '先用貓劍士');
  step = '選好角色：要不要登入';
  if (!(await waitFor(has('#guestBtn'), '登入視窗'))) return;
  await check(); await shot('登入視窗');
  await click('#guestBtn', '先不登入');
  step = '首頁';
  await waitFor(`!document.querySelector('.modal') && document.querySelectorAll('a.book.set').length === window.openShelves().length`, '首頁的教材');
  await check(); await shot('首頁');
  if (BOOKS.length) return;      // 只答指定的書：到首頁就好
  if (SELFTEST) {
    step = '自我測試（故意弄壞）';
    const before = problems.length;
    await js(`(() => { const d = document.createElement('div'); d.id = 'xkBad'; d.innerHTML = '<div style="width:3000px;height:10px;background:red"></div><img src="img/no-such-file.webp" alt=""><button type="button" style="width:20px;height:20px">x</button>'; document.querySelector('#app').prepend(d); })()`);
    await check();
    const got = problems.slice(before).join('\n');
    const want = ['超出畫面', '圖破掉', ...(view.mobile ? ['按鈕太小'] : [])];
    const miss = want.filter((w) => !got.includes(w));
    problems.splice(before);          // 故意弄壞的不算真的問題
    if (miss.length) report('自我測試失敗：沒抓到', miss.join('、'));
    else console.log('  ✓ 自我測試：' + want.join('、') + '都抓到了');
    await js(`document.querySelector('#xkBad').remove()`);
    return;
  }

  if (PART !== '2') await tourPlay();
  if (PART !== '1') await tourSite();
}

// 上半：選寵物、闖關、錯題複習、修練場、我們班
async function tourPlay() {
  step = '選寵物蛋';
  await click('#rpgPet', '選一顆寵物蛋');
  if (await waitFor(has('.pet-egg'), '選蛋視窗')) {
    await check(); await shot('選寵物蛋');
    await click('.pet-egg[data-id="magpie"]', '小藍鵲');
    await waitFor(`/小藍鵲的蛋/.test(document.querySelector('#rpgPet')?.textContent || '')`, '首頁的寵物蛋');
    await check();
    // 選的寵物要存進進度（登入時跟著帳號走），不是只記在畫面上
    if (!(await js(`JSON.parse(localStorage.getItem('xk-practice-v1') || '{}').pet?.pick?.id === 'magpie' && window.__xk.state().pet?.pick?.id === 'magpie'`))) report('選的寵物沒有存進進度');
  }

  step = '教材頁（六上）';
  await click('a.book.set[href="#/s/6a"]', '六上教材');
  await waitFor(has('.daily-card') + ` && document.querySelectorAll('a[href^="#/b/"]').length >= 5`, '教材頁的課本');
  await check(); await shot('教材頁');

  step = '六上數學地圖';
  await click('a[href="#/b/mn6"]', '六上數學');
  await sleep(1500);
  await check(); await shot('地圖');
  await go('#/b/mn6/z/0');
  step = '六上數學第一區';
  await waitFor(has('a[href="#/p/mn6/mn6-01"]'), '第 1 關的入口');
  await check(); await shot('第一區');
  await click('a[href="#/p/mn6/mn6-01"]', '第 1 關');
  step = '第 1 關說明';
  await waitFor(has('#start'), '開始闖關');
  await check(); await shot('關卡說明');
  await click('#start', '開始闖關');

  step = '闖第 1 關';
  if (await playAll({ wrongFirst: true, shots: 2, tag: '闖關-' })) {
    step = '第 1 關結算';
    await check(); await shot('結算');
    if (!(await js(`/蛋孵出來了/.test(document.querySelector('.pet-banner')?.textContent || '')`))) report('過了第一關，蛋沒有孵出來');
    const s = await js(`(() => { const b = window.__xk.state().books.mn6; const l = b && b.levels['mn6-01']; return l ? { done: l.done, exp: b.exp, fix: l.q.filter((x) => x.fix).length } : null; })()`);
    if (!s || !s.done) report('過關沒有記下來');
    else if (s.exp !== 60) report('EXP 不對', `應該是 60（答對 6 題），實際 ${s.exp}`);
    else if (s.fix !== 1) report('答錯的題目沒有進錯題複習');
  }

  step = '首頁（過關後）';
  await go('#/');
  await waitFor(has('#heroChip'), '首頁');
  await check(); await shot('首頁-過關後');
  step = '寵物小屋';
  await click('#rpgPet', '首頁的寵物');
  if (await waitFor(has('.pet-room #roomClose'), '寵物小屋')) {
    await check(); await shot('寵物小屋');
    await click('.room-move[data-m="hop"]', '開心跳');
    await click('#roomClose', '關閉寵物小屋');
    await waitFor(`!document.querySelector('.modal')`, '寵物小屋關掉');
  }

  step = '隔天的錯題複習';
  await js(`localStorage.setItem('xk-test-shift', String(86400000 + 3600000))`);
  await cdp.send('Page.reload');
  await sleep(1500);
  await go('#/r/mn6');
  if (await waitFor(has('#startFix'), '開始複習')) {
    await check(); await shot('錯題複習');
    await click('#startFix', '開始複習');
    if (await waitFor(has('.opt'), '複習題')) {
      await answer(true);
      const note = await js(`document.querySelector('#app').innerText`);
      if (!/3 天後再練一次/.test(note)) report('複習答對後沒有說「3 天後再練一次」');
      await check(); await shot('複習答對');
      await click('#next', '看結算');
      await waitFor(has('.win.result'), '複習結算');
      await check(); await shot('複習結算');
    }
  }

  step = '每日修練場';
  await go('#/d/6a');
  if (await waitFor(has('#startDaily'), '開始修練')) {
    await check(); await shot('修練場');
    await click('#startDaily', '開始修練');
    step = '每日修練場：答題';
    if (await playAll({ shots: 1, tag: '修練場-' })) {
      step = '每日修練場結算';
      await check(); await shot('修練場結算');
      const t = await js(`document.querySelector('#app').innerText`);
      if (!/\+\s*20/.test(t)) report('修練場結算沒有 +20 EXP');
    }
  }

  // 我們班（示範資料，不連雲端）：首頁入口 → 看板 → 過一關，結算要說加了幾點
  step = '我們班';
  await go('#/');
  await waitFor(has('#classSlot'), '首頁');
  if (await js(`!!document.querySelector('#classSlot a')`)) report('沒登入卻看得到我們班');
  await cdp.send('Page.navigate', { url: SITE + 'index.html?demo=class' });
  await sleep(1000);
  if (await waitFor(has('a.class-card'), '首頁的我們班')) {
    await check(); await shot('我們班-首頁');
    await click('a.class-card', '我們班');
    await waitFor(has('.energy-box'), '班級能量');
    await check(); await shot('我們班');
    // 升起 0～3 面旗子：佈景、獎勵清單、旗子牆
    for (const n of [0, 1, 2, 3]) {
      step = `我們班 ${n} 面旗子`;
      await cdp.send('Page.navigate', { url: SITE + `index.html?demo=class&flags=${n}#/c` });
      await waitFor(has(`.scene.got${n}`), '佈景');
      const s = await js(`({ got: document.querySelectorAll('.gifts .got').length, spark: !!document.querySelector('.sparks'), now: document.querySelectorAll('.wall .now .flag3 .on').length, medal: !!document.querySelector('.wall .now:not(.part)'), wall: document.querySelectorAll('.wall .medal').length })`);
      if (s.got !== n || s.spark !== n > 1 || s.now !== n || s.medal !== n > 2 || !s.wall) report('旗子的獎勵不對', JSON.stringify(s));
      await check(); await shot(`我們班-${n}面旗子`);
    }
    step = '我們班結算';
    await go('#/p/mn6/mn6-03');
    if (await waitFor(has('#start'), '第 3 關說明')) {
      await check();
      await click('#start', '開始闖關');
      await playAll({ shots: 0 });
      const t = await js(`(document.querySelector('.banner.energy') || {}).innerText || ''`);
      if (!/加了 2 點班級能量/.test(t)) report('結算沒有說加了 2 點班級能量', t);
      await check(); await shot('我們班-結算');
    }
  }
  await cdp.send('Page.navigate', { url: SITE });
  await sleep(1000);

}

// 下半：公告版、每一本書的地圖和第 1 關說明、斷網
async function tourSite() {
  // 公告版：登入後跳出來；沒勾「看過了」下次還會跳，勾了就不跳；選單隨時看得到
  step = '公告版：登入';
  const NOTICE = has('.win.notice'), day = `(new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10))`;
  const esc = async () => { for (const type of ['keyDown', 'keyUp']) await cdp.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(200); };
  // 放兩則測試用的公告：一則還在期限內、一則過期（真的公告會過期，不能拿來測）
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { if (!localStorage.getItem('xk-test-login')) return; const d = ${day}; let real;
    Object.defineProperty(window, 'NOTICES', { configurable: true, get: () => [{ id: 't1', date: d, until: d, title: '測試公告：這是一個比較長的標題，看看會不會超出畫面', text: ['第一段文字。', '第二段文字比較長，用來看手機上換行以後的樣子好不好讀。'] }, { id: 't0', date: '2026-01-02', until: '2026-01-03', title: '過期的公告', text: ['過期了'] }], set: (v) => { real = v; } }); })();` });
  await js(`localStorage.setItem('xk-test-login', '{"u":null}')`);
  await cdp.send('Page.navigate', { url: SITE });
  await sleep(1000);
  if (await waitFor(has('#homeLogin'), '首頁的登入按鈕')) {
    if (await js(NOTICE)) report('還沒登入就跳出公告');
    await click('#homeLogin', '登入學校帳號');
    await sleep(300); await esc();
    if (await js(has('.win.login'))) report('登入視窗按 Esc 沒有關掉');
    await click('#homeLogin', '登入學校帳號（Esc 關掉以後再按一次）');
    if (await waitFor(has('#loginBtn:not(:disabled)'), '登入按鈕')) await click('#loginBtn', '用學校帳號登入');
    if (await waitFor(NOTICE, '登入後的公告')) {
      await sleep(300); await check(); await shot('公告版-登入後');
      if (await js(`/過期的公告/.test(document.querySelector('.win.notice').innerText)`)) report('過期的公告還跳出來');
      await go('#/s/6a'); await go('#/');
      await waitFor(NOTICE, '還沒看完，回首頁再出現的公告');
      await click('#ntClose', '知道了');
      if (await js(NOTICE)) report('公告關不掉');
    }
    step = '公告版：再打開一次';
    await cdp.send('Page.navigate', { url: SITE + '?again' });
    await sleep(800);
    if (await waitFor(NOTICE, '沒勾「看過了」，下次還要出現的公告')) { await click('.notice-seen', '看過了'); await esc(); if (await js(NOTICE)) report('公告按 Esc 沒有關掉'); }
    step = '公告版：勾過「看過了」';
    await cdp.send('Page.navigate', { url: SITE + '?seen' });
    await waitFor(has('a.book.set'), '首頁'); await sleep(1200);
    if (await js(NOTICE)) report('勾過「看過了」還跳出來');
    await click('#menuBtn', '選單'); await shot('公告版-選單');
    await click('#noticeBtn', '公告');
    if (!(await js(`/測試公告[\\s\\S]*過期的公告/.test(document.querySelector('.win.notice')?.innerText || '')`))) report('選單的公告沒有列出全部');
    await check(); await shot('公告版-從選單打開');
    await click('#ntClose', '關閉');
  }
  await js(`localStorage.removeItem('xk-test-login'); localStorage.removeItem('xk-notice-test')`);
  await cdp.send('Page.navigate', { url: SITE });
  await sleep(1000);

  // 每一款教材、每一本書：地圖、第一區、第 1 關說明
  for (const sh of await js('window.SHELVES.map((s) => s.id)')) {
    step = `教材頁 ${sh}`;
    await go('#/s/' + sh);
    await waitFor(has('.daily-card'), '教材頁');
    await check(); await shot('教材頁-' + sh);
    // 書卡上的關數、草稿標誌要和資料檔一樣（js/books.js 的 n、draft）
    for (const m of await js(`Promise.all(window.BOOKS.filter((b) => b.shelf === ${JSON.stringify(sh)}).map(async (e) => { const l = (await window.Loader.loadBook(e.id)).levels.filter((x) => window.Engine.playable(x)); return e.n === l.length && !!e.draft === l.some((x) => x.draft) ? '' : e.id + ' 應該是 ' + l.length + ' 關'; }))`)) if (m) report('js/books.js 的 n 或 draft 和資料檔不合', m);
    for (const b of await js(`Promise.all(window.BOOKS.filter((b) => b.shelf === ${JSON.stringify(sh)}).map(async (e) => { const b = await window.Loader.loadBook(e.id); const l = b.levels.find((x) => window.Engine.playable(x)) || {}; return { id: b.id, lv: l.id }; }))`)) {
      step = `${b.id} 地圖`;
      await go('#/b/' + b.id);
      await sleep(900);
      await check();
      if (!b.lv) { report('這本書沒有能玩的關'); continue; }
      step = `${b.id} 第 1 關說明`;
      await go(`#/p/${b.id}/${b.lv}`);
      if (await waitFor(has('#start'), '開始闖關')) await check();
    }
  }
  await shot('最後一本書');

  // 斷網還能玩：學校網路不穩，打開過一次的網站要能離線用（sw.js）。
  // 先正常重新整理一次、進六上數學（讓資料經過離線快取），再把本機伺服器關掉，重新整理後進第 2 關答一題。
  step = '斷網：先正常打開一次';
  await cdp.send('Page.reload');
  await sleep(1500);
  await go('#/p/mn6/mn6-02');
  await waitFor(has('#start'), '第 2 關說明');
  await sleep(800);
  step = '斷網後重新整理';
  offline = true;
  server.closeAllConnections();
  await new Promise((r) => server.close(r));
  try {
    await cdp.send('Page.reload');
    await sleep(2000);
    if (await waitFor(`!!document.querySelector('#app') && document.querySelector('#app').children.length > 0`, '斷網時網站打開', 8000)) {
      await go('#/p/mn6/mn6-02');
      if (await waitFor(has('#start'), '斷網時第 2 關說明')) {
        await click('#start', '開始闖關');
        if (await waitFor(has('.opt'), '斷網時的題目')) { await answer(true); await check(); await shot('斷網答題'); }
      }
    }
  } finally {
    await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
    offline = false;
  }
}

// --all：每一本書的每一題都答一遍（手機畫面），答對後檢查題目、選項、詳解、圖
async function everyQuestion() {
  const books = await js(`Promise.all(window.BOOKS.filter((b) => b.shelf && (!${JSON.stringify(BOOKS)}.length || ${JSON.stringify(BOOKS)}.includes(b.id))).map(async (e) => { const b = await window.Loader.loadBook(e.id); return { id: b.id, lv: b.levels.filter((l) => window.Engine.playable(l)).map((l) => l.id) }; }))`);
  const lost = BOOKS.filter((id) => !books.some((b) => b.id === id));
  if (lost.length) report('書架上沒有這本書', lost.join('、'));
  let n = 0, want = 0;
  for (const b of books) {
    console.log(`  ${b.id}：${b.lv.length} 關`);
    for (const lv of b.lv) {
      step = `${b.id} ${lv}`;
      await go(`#/p/${b.id}/${encodeURIComponent(lv)}`);
      if (!(await waitFor(has('#start'), '開始闖關'))) continue;
      const before = problems.length;
      await click('#start', '開始闖關');
      // 同時跑好幾組時，偶爾有一下沒按到（2026-12-19 查過，重試 714 次都正常）：再按一次並印出來；第二次還是沒反應，playAll 會回報
      if (!(await js(`new Promise((r) => { const end = performance.now() + 3000; (function f() { if (document.querySelector('.opt')) r(true); else if (performance.now() > end) r(false); else setTimeout(f, 50); })(); })`))) {
        console.log('  （開始闖關第一下沒反應，再按一次）');
        await click('#start', '開始闖關（第二次）');
      }
      await playAll({ shots: 0, deep: true });
      if (problems.length > before) await shot(`${b.id}-${lv}`);
      want += await js(`window.Loader.loadBook(${JSON.stringify(b.id)}).then((x) => x.levels.find((l) => l.id === ${JSON.stringify(lv)}).q.length)`);
      n += await js(`window.__xk.state().books[${JSON.stringify(b.id)}].levels[${JSON.stringify(lv)}].q.filter((x) => x && x.first).length`).catch(() => 0);
      await go('#/');
    }
  }
  console.log(`  ${books.reduce((a, b) => a + b.lv.length, 0)} 關，答對 ${n}／${want} 題`);
  if (n !== want) report('有題目沒答到');
}

await rm(SHOTS, { recursive: true, force: true });
await mkdir(SHOTS, { recursive: true });
const t0 = Date.now();
try {
  for (const v of VIEWS) {
    view = v;
    console.log(`\n＝＝ ${v.label}（${v.width}×${v.height}）＝＝`);
    cdp = await launch();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');
    await cdp.send('Network.enable');
    cdp.on('Runtime.exceptionThrown', (p) => report('網頁出錯', (p.exceptionDetails.exception?.description || p.exceptionDetails.text).split('\n')[0]));
    cdp.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') report('網頁出錯', p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 160)); });
    cdp.on('Network.responseReceived', (p) => { if (p.response.status >= 400 && p.response.url.startsWith(SITE)) report('檔案讀不到', p.response.status + ' ' + p.response.url.replace(SITE, '')); });
    cdp.on('Network.loadingFailed', (p) => { if (!p.canceled && p.type !== 'Ping' && !offline) report('檔案讀不到', p.errorText); });
    let last = '';
    const tick = setInterval(() => { if (step !== last) { last = step; console.log('· ' + step); } }, 50);
    try {
      await tour();
      if (BOOKS.length || (ALL && v.mobile)) { step = '每一題'; await sleep(100); await everyQuestion(); }
    } catch (e) {
      report('檢查程式中斷', e.message);
    } finally {
      clearInterval(tick);
      await cdp.close();
    }
  }
} finally {
  server.close();
}

const secs = Math.round((Date.now() - t0) / 1000);
const lines = [`自動試玩檢查（${new Date().toLocaleString('zh-TW')}，${secs} 秒）`, ...(problems.length ? problems : ['沒有問題'])];
await writeFile(path.join(SHOTS, '結果.txt'), lines.join('\n') + '\n');
console.log(`\n截圖在 smoke-shots/（${secs} 秒）`);
if (problems.length) {
  console.log(`\n找到 ${problems.length} 個問題：`);
  problems.forEach((p) => console.log('  ' + p));
  process.exit(1);
}
console.log('自動試玩全部通過');
process.exit(0);
