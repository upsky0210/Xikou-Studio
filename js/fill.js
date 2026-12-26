/* 自己填答案（試玩版，2026-12-26）：網址加 ?fill=1 才有作用，沒加時每一題照舊是選擇題。
   - 哪幾題改成填答案寫在下面的 FILLS：關卡代號 → 第幾題（0 起算）。題目、正解、提示、詳解都還是資料檔裡的，這裡不重寫。
   - pre／unit：答案格前面和後面的字。miss：學生常算錯的數 → 要說的話（只點出哪裡怪怪的，不說出正解）。
   - 答題規則不變（js/engine.js）：第一次就對 +10 EXP、答錯等 2 秒、錯兩次要看提示；進度和選擇題記在同一個地方。
   - 不算作答的兩種：填了剛才填過的錯數、算對但自己取了概數（請他寫完整）。
   改了這個檔案要跑 node tools/fill-test.mjs，最後印「填答案測試全部通過」。 */
(function () {
  const ON = typeof location !== 'undefined' && /[?&]fill=1(&|$)/.test(location.search);
  const AREA = '這是圓的面積。題目問的是繞圓一圈有多長。';
  const FILLS = {
    'mn6-07': {      // 六上數學第 7 關 圓周長和圓周率
      1: { pre: '約', unit: '公分', miss: {
        188.4: '30 公分已經是直徑了，還要再乘以 2 嗎？',
        47.1: '你用半徑去乘 3.14 了。圓周長是哪一個長度乘以 3.14？',
        706.5: AREA } },
      2: { pre: '約', unit: '公尺', miss: {
        12.56: '4 公尺是半徑還是直徑？圓周長要用哪一個乘以 3.14？',
        50.24: AREA,
        6.28: '4 公尺是半徑，直徑應該比半徑長還是短？' } },
      3: { pre: '約', unit: '公分', miss: {
        40: '這是直徑。題目問的是哪一個長度？',
        80: '半徑應該比直徑長還是短？',
        62.8: '圓周長的一半不是半徑。先想想怎麼從圓周長求出直徑。' } },
      5: { pre: '約', unit: '公尺', miss: {
        25.12: '32 公分是輪子的直徑，不用再除以 2。',
        5024: '這是幾公分。題目要的單位是什麼？',
        16: '輪子滾一圈，前進的是直徑，還是圓周長？',
        100.48: '這是滾一圈前進幾公分。一共滾了幾圈？',
        1.0048: '這是滾一圈前進幾公尺。一共滾了幾圈？' } },
    },
  };

  const same = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
  const numbers = (s) => (String(s).match(/\d+(\.\d+)?/g) || []).map(Number);
  const target = (q) => numbers(q.answer)[0];
  const round = (x, d) => Number(x.toFixed(d));

  // 這一題要不要自己填；不用就回傳 null
  function of(level, i) { return (ON && FILLS[level.id] && FILLS[level.id][i]) || null; }

  /* 對答案：typed 是學生打的字，tried 是這一題填錯過的數。
     回傳 { kind: 'ok' | 'no' | 'again' | 'round' | 'empty' }；again、round、empty 不算作答 */
  function judge(q, typed, tried) {
    if (!/\d/.test(typed)) return { kind: 'empty' };
    const x = Number(typed), want = target(q);
    if (same(x, want)) return { kind: 'ok' };
    if ((tried || []).some((t) => same(Number(t), x))) return { kind: 'again' };
    // 取了概數（整數或一位小數）；剛好是題目裡的數就不是概數，是填錯
    if (!numbers(q.stem).some((n) => same(n, x)) && [0, 1].some((d) => same(x, round(want, d)))) return { kind: 'round' };
    return { kind: 'no' };
  }

  // 填錯的數要說什麼；不認得的錯法就不說
  function note(spec, q, typed) {
    const x = Number(typed), want = target(q);
    const hit = Object.keys(spec.miss).find((k) => same(Number(k), x));
    if (hit) return spec.miss[hit];
    if (x > 0 && [0.001, 0.01, 0.1, 10, 100, 1000].some((p) => same(x, want * p))) return '再檢查一次小數點的位置。';
    return '';
  }

  // 按一個鍵以後，答案格裡的字
  function press(text, key) {
    if (key === 'back') return text.slice(0, -1);
    if (key === '.') return text.includes('.') ? text : (text || '0') + '.';
    if (!/^\d$/.test(key) || text.length >= 8) return text;
    return text === '0' ? key : text + key;
  }

  const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];
  const TIP = { ask: '把算出來的數完整填進來，不用取概數。', wait: '等 2 秒才能再填，先想想哪裡要改。', again: '這個數剛才填過了，換個方法再算一次。', round: '很接近了！這裡不用取概數，請把算出來的數完整寫出來。', empty: '先把答案填進格子裡。' };

  /* 答案格和數字鍵盤。o：{ spec, q, text, solved, tried, hold, must, just }，esc 由 ui.js 傳進來。
     must＝要先看提示：鍵盤先收起來，手機上「看提示」才不會被擠到畫面外。 */
  function html(o, esc) {
    const { spec, q } = o, dis = o.hold ? ' disabled' : '', cls = o.hold ? ' hold' : '';
    const tried = o.tried.map((t) => `<li><span class="n">${esc(t)}</span><span>${esc(note(spec, q, t) || '不是這個數。')}</span></li>`).join('');
    return `<div class="fill${o.solved ? ' right' : ''}${o.just ? ' ' + o.just : ''}">
      <div class="fill-line"><span>${esc(spec.pre)}</span><output class="fill-box" id="fillBox" aria-label="你填的答案">${esc(o.solved ? target(q) : o.text)}</output><span>${esc(spec.unit)}</span></div>
      ${tried ? `<ul class="fill-tried">${tried}</ul>` : ''}
      ${o.solved || o.must ? '' : `<p class="fill-tip" id="fillTip" aria-live="polite">${o.hold ? TIP.wait : TIP.ask}</p>
      <div class="pad">${KEYS.map((k) => `<button class="padkey${k === 'back' ? ' back' : ''}${cls}" data-key="${k}" type="button"${dis}${k === 'back' ? ' aria-label="刪掉一個字"' : k === '.' ? ' aria-label="小數點"' : ''}>${k === 'back' ? '⌫' : k === '.' ? '．' : k}</button>`).join('')}
        <button class="btn gold big padgo${cls}" id="fillGo" type="button"${dis}>送出答案</button></div>`}
    </div>`;
  }

  window.Fill = { ON, FILLS, TIP, of, judge, note, press, html, target };
})();
