/* RPG 試玩（網址加 ?rpg=1 才會載入這個檔，index.html 判斷）：寵物蛋、答題時的戰鬥區、結算時的星光。
   規則見 docs/RPG玩法規劃-2026-11-23.md 第六～八節；星光怎麼算在 js/engine.js（starTotal、starterGrowth）。
   第一版只有起始寵物（三選一）和一種迷霧怪；沒有音效。
   試玩期間，選了哪一隻寵物只存在這台裝置（localStorage），不寫進雲端進度；
   寵物長多大是從作答紀錄算的，所以換裝置、重選寵物都不會少。
   ui.js 呼叫這裡的地方：首頁（homeHTML / bindHome）、答題畫面（mark、battleHTML）、結算（resultHTML）。 */
(function () {
  const PET_KEY = 'xk-rpg-pet';
  const PETS = [
    { id: 'bear', name: '小黑熊', sign: '胸前有 V 字白紋', mood: '穩重' },
    { id: 'magpie', name: '小藍鵲', sign: '紅嘴巴、長尾巴', mood: '活潑' },
    { id: 'pangolin', name: '小穿山甲', sign: '背上一片片鱗甲', mood: '害羞' },
  ];
  const STAGE = ['寶寶', '少年', '成年'];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

  // 樣式也只有試玩時才載入
  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'css/rpg.css';
  document.head.appendChild(css);

  function petId() { try { const v = localStorage.getItem(PET_KEY); return PETS.some((p) => p.id === v) ? v : null; } catch { return null; } }
  function setPet(id) { try { localStorage.setItem(PET_KEY, id); } catch { /* 私密模式：這次開著有效就好 */ } mem = id; }
  let mem = null;
  const pet = () => PETS.find((p) => p.id === (petId() || mem)) || null;
  // 過了任何一關就孵出來（從作答紀錄看，換裝置也一樣）
  const hatched = (state) => Object.values(state.books || {}).some((b) => Object.values(b.levels || {}).some((l) => l.done));
  const img = (p, stage) => `img/pet/${p.id}-${stage}.webp`;

  /* ---------- 首頁：寵物卡（還沒選就是「選一顆寵物蛋」） ---------- */
  function homeHTML(state) {
    const p = pet();
    if (!p) return `<button class="pet-chip pick" id="rpgPet" type="button"><img src="img/pet/bear-egg.webp" alt=""><span><small>試玩</small><b>選一顆寵物蛋</b></span></button>`;
    if (!hatched(state)) return `<button class="pet-chip" id="rpgPet" type="button"><img src="${img(p, 'egg')}" alt=""><span><small>你的寵物蛋</small><b>${esc(p.name)}的蛋</b><em>過一關就會孵出來</em></span></button>`;
    const g = Engine.starterGrowth(state);
    const bar = g.next ? `<i class="pet-bar"><i style="width:${Math.min(100, (g.got / g.next) * 100)}%"></i></i><em>${ICON_STAR} ${g.got}／${g.next} 星光</em>`
      : `<em>${ICON_STAR} ${g.got} 星光・已經長大了</em>`;
    return `<button class="pet-chip" id="rpgPet" type="button"><img src="${img(p, g.stage)}" alt=""><span><small>你的寵物・${STAGE[g.stage]}</small><b>${esc(p.name)}</b>${bar}</span></button>`;
  }
  function bindHome(root, rerender) {
    const b = root.querySelector('#rpgPet');
    if (b) b.onclick = () => openPick(rerender);
  }
  function openPick(after) {
    const cur = pet();
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win pet-pick"><div class="ribbon">${ICON_STAR} 選一顆寵物蛋</div>
      <p class="pet-lead">過一關，蛋就會孵出來。答對題目得到星光，寵物會慢慢長大。<br><small>寵物不會餓、不會生病，放假沒玩也不會離開。可以隨時換。</small></p>
      <div class="pet-eggs">${PETS.map((p) => `<button class="pet-egg${cur === p ? ' on' : ''}" data-id="${p.id}" type="button">
        <img src="${img(p, 1)}" alt=""><b>${esc(p.name)}</b><small>${esc(p.sign)}</small></button>`).join('')}</div>
      <button class="btn wide" id="petClose" type="button">${cur ? '不換了' : '等一下再選'}</button></section>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelectorAll('.pet-egg').forEach((b) => { b.onclick = () => { setPet(b.dataset.id); close(); after(); }; });
    modal.querySelector('#petClose').onclick = close;
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  }

  /* ---------- 答題畫面：戰鬥區（放在上方的題目列裡，捲動時也看得到） ----------
     一關幾題就有幾層霧，答對一題散一層。第一次就答對＝強力一擊、連擊加 1；重試才答對＝普通攻擊。
     答錯：迷霧怪躲進霧裡（和答錯鎖的秒數一樣），角色不會受傷。錯兩次要看提示：寵物提醒「先看看這個線索」。 */
  function streak(run) {
    let n = 0;
    for (const k of run.order) { const t = run.tries[k]; if (t === null) continue; n = t === true ? n + 1 : 0; }
    return n;
  }
  function battleHTML(run, state, feedback, mustHint, heroSrc) {
    const p = pet(), st = state;
    const total = run.ok.length, left = run.ok.filter((x) => !x).length;
    // 強力一擊：第一次就答對（拿到 EXP；複習時是這一次第一次就選對）。接著上次沒做完、這題之前答錯過的，算普通攻擊
    const i = run.index, first = run.tries[i] === true && (!!(feedback && feedback.gained) || !!run.review);
    const combo = streak(run);
    const hit = !!(feedback && feedback.ok);
    let fx = '', say = '', mcls = '';
    if (hit) { mcls = first ? 'hit big' : 'hit'; fx = first ? '強力一擊！' : '吹散一層霧'; }
    if (left === 0) { mcls += ' leave'; say = '霧都散了！迷霧怪走了'; }
    else if (hit) { /* 上面已經設好 */ }
    else if (mustHint) { say = '先看看這個線索！'; }
    else if (feedback) { mcls = 'hide'; say = '迷霧怪躲起來了，等一下再試'; }
    const pi = p ? (st && hatched(st) ? img(p, Engine.starterGrowth(st).stage) : img(p, 'egg')) : '';
    const wait = Math.max(0, run.lockUntil - Date.now());
    // 霧從角色這一邊往迷霧怪那邊散；剛剛散掉的那一層有爆開的動畫
    const gone = total - left;
    const fog = run.ok.map((_, k) => `<i class="${k < gone ? 'gone' : ''}${hit && k === gone - 1 ? ' pop' : ''}"></i>`).join('');
    const cap = say ? `<small class="rpg-say">${esc(say)}</small>`
      : combo >= 2 ? `<small class="rpg-combo">連擊 ${combo}！</small>` : `<small>霧還有 ${left} 層</small>`;
    return `<div class="rpg-strip${run.review && run.fix ? ' small' : ''}${hit ? ' attack' : ''}${hit && first ? ' strong' : ''}" style="--lock:${wait}ms">
      <span class="rpg-team"><img class="hero" src="${heroSrc}" alt="">${pi ? `<img class="pet" src="${pi}" alt="">` : ''}</span>
      ${hit ? `<span class="rpg-shot" aria-hidden="true">${ICON_STAR}</span>` : ''}
      <span class="rpg-fog" role="img" aria-label="迷霧還有 ${left} 層，共 ${total} 層"><span class="rpg-layers">${fog}</span>${cap}</span>
      <span class="rpg-mon ${mcls}">${MONSTER}${fx ? `<span class="rpg-fx">${esc(fx)}</span>` : ''}</span>
    </div>`;
  }

  /* ---------- 結算：這次得到的星光、寵物長大了沒 ---------- */
  function resultHTML(run, state) {
    const p = pet();
    if (!p || run.rpg0 == null) return '';
    const now = Engine.starTotal(state), gain = now - run.rpg0;
    if (!hatched(state)) return '';
    const before = Engine.growth(run.rpg0, Engine.STARTER_STEPS), g = Engine.starterGrowth(state);
    const born = !hatchedBefore(run);
    const msg = born ? `<b>蛋孵出來了！</b>是${esc(p.name)}！${gain ? `第一次就得到 <b>${gain}</b> 星光。` : ''}`
      : g.stage > before.stage ? `<b>${esc(p.name)}長大了！</b>變成${STAGE[g.stage]}了！`
      : gain ? `${esc(p.name)}得到 <b>+${gain}</b> 星光${g.next ? `，再 ${g.next - g.got} 星光就會長大` : ''}。`
      : `這次沒有新的星光（已經拿過的題目不會重複給）。`;
    return `<p class="banner pet-banner${born || g.stage > before.stage ? ' up' : ''}"><img src="${img(p, g.stage)}" alt=""><span>${msg}</span></p>`;
  }
  // 這次闖關之前孵出來了沒（開始時記下來）
  const hatchedBefore = (run) => !!run.rpgHatched;
  // 開始一次闖關時呼叫：記下開始前的星光，結算時算差多少
  function mark(run, state) {
    if (run.rpg0 != null) return;
    run.rpg0 = Engine.starTotal(state);
    run.rpgHatched = hatched(state);
  }

  const ICON_STAR = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z"/></svg>';
  // 迷霧怪：一團圓圓的霧，兩個眼睛（不可怕）
  const MONSTER = `<svg class="mon" viewBox="0 0 64 56" aria-hidden="true">
    <g class="body"><circle cx="20" cy="30" r="15"/><circle cx="34" cy="22" r="17"/><circle cx="46" cy="32" r="13"/><rect x="12" y="30" width="40" height="16" rx="8"/></g>
    <g class="face"><ellipse cx="27" cy="29" rx="3.2" ry="4"/><ellipse cx="39" cy="29" rx="3.2" ry="4"/><circle cx="28" cy="27.5" r="1.1" fill="#fff"/><circle cx="40" cy="27.5" r="1.1" fill="#fff"/><path class="mouth" d="M29 37q4 3 8 0"/></g></svg>`;

  window.Rpg = { homeHTML, bindHome, battleHTML, resultHTML, mark };
})();
