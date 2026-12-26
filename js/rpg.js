/* RPG（2026-12-21 老師決定給所有人，以前網址要加 ?rpg=1）：寵物蛋、答題時的戰鬥區、結算時的星光。
   規則見 docs/RPG玩法規劃-2026-11-23.md 第六～八節；星光怎麼算在 js/engine.js（starTotal、starterGrowth）。
   第一版只有起始寵物（三選一）和一種迷霧怪；沒有音效。
   選了哪一隻寵物、長大的路、閃亮版存在進度的 pet 欄位（2026-12-21 起，格式和合併規則見 js/save.js），
   登入時跟著帳號走，訪客就存在這台裝置；寵物長多大是從作答紀錄算的，所以換裝置、重選寵物都不會少。
   ui.js 呼叫這裡的地方：首頁（homeHTML / bindHome）、答題畫面（mark、battleHTML）、結算（resultHTML）。
   2026-12-04 加「寵物小屋」（點首頁的寵物卡）：成年後每 100 星光多一顆星、每顆星解鎖一個動作；
   一本書全部精熟，寵物變閃亮版（金色光圈＋閃光）。
   同一天再加「長大的路」：少年時在寵物小屋選森林守護者或星空守護者，成年後長成那個樣子（img/pet/<id>-2-<路>.webp）；
   成年以前可以改，成年以後就定了。每隻寵物各記各的。
   試玩開關：網址加 ?try=1 時，寵物小屋最下面多一排按鈕，可以直接變寶寶／少年／成年、多一顆星、閃亮版。
   只是在畫面上加減星光（存在這台裝置的 xk-rpg-try），不會改到作答紀錄；網址沒有 try=1 時一律照真的進度。 */
(function () {
  const PETS = [
    { id: 'bear', name: '小黑熊', sign: '胸前有 V 字白紋', mood: '穩重' },
    { id: 'magpie', name: '小藍鵲', sign: '紅嘴巴、長尾巴', mood: '活潑' },
    { id: 'pangolin', name: '小穿山甲', sign: '背上一片片鱗甲', mood: '害羞' },
  ];
  const STAGE = ['寶寶', '少年', '成年'];
  // 動作：at＝要幾顆星才解鎖（0＝一孵出來就會）。動畫在 css/rpg.css 的 .do-<id>
  const MOVES = [
    { id: 'hop', name: '開心跳', at: 0 },
    { id: 'spin', name: '轉一圈', at: 1 },
    { id: 'dance', name: '搖擺舞', at: 2 },
    { id: 'flip', name: '翻跟斗', at: 3 },
    { id: 'heart', name: '比愛心', at: 4 },
    { id: 'rain', name: '星光雨', at: 5 },
  ];
  // 成年的兩條路（造型在 js/3d/pets.js 的 PATHS／DECOR）
  const PATHS = [
    { id: 'forest', name: '森林守護者', sign: '頭上戴葉子花冠' },
    { id: 'star', name: '星空守護者', sign: '額頭有一顆金星' },
  ];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

  /* 寵物資料：st 是現在的進度（ui.js 的 state）。別台裝置的進度併進來時 ui.js 會換成新的一份，
     所以每次要讀、要改都用 now() 拿最新的，不要把舊的 state 留著用。 */
  let now = () => ({ books: {} });
  const data = () => now().pet || {};
  function change(f) { const s = now(); s.pet = s.pet || {}; f(s.pet); Save.save(s, { now: true }); }
  const pet = () => { const v = data().pick; return (v && PETS.find((p) => p.id === v.id)) || null; };
  const setPet = (id) => change((d) => { d.pick = { id, at: Date.now() }; });
  /* 2026-12-21 以前選的寵物和路只記在這台裝置（xk-rpg-*）。訪客：搬進這台的進度。
     登入的人不搬：共用的電腦上，那可能是別人選的。 */
  function adoptOld() {
    try {
      const id = localStorage.getItem('xk-rpg-pet');
      if (!id || Save.user) return;
      if (!now().pet && PETS.some((p) => p.id === id)) {
        let w = {}; try { w = JSON.parse(localStorage.getItem('xk-rpg-path') || '{}') || {}; } catch { /* 壞掉就不搬 */ }
        change((d) => {
          d.pick = { id, at: Date.now() };
          for (const p of PETS) if (PATHS.some((x) => x.id === w[p.id])) { d.paths = d.paths || {}; d.paths[p.id] = { id: w[p.id], at: Date.now() }; }
        });
      }
      for (const k of ['xk-rpg-pet', 'xk-rpg-path', 'xk-rpg-shiny']) localStorage.removeItem(k);
    } catch { /* 沒關係 */ }
  }
  // 過了任何一關就孵出來（從作答紀錄看，換裝置也一樣）
  const realHatched = (state) => Object.values(state.books || {}).some((b) => Object.values(b.levels || {}).some((l) => l.done));

  /* ---------- 試玩開關（網址有 try=1 才有作用） ---------- */
  const TRY = /[?&]try=1(&|$)/.test(location.search), TRY_KEY = 'xk-rpg-try';
  function tryGet() { if (!TRY) return null; try { const v = JSON.parse(localStorage.getItem(TRY_KEY) || 'null'); return v && typeof v === 'object' ? v : null; } catch { return null; } }
  function trySet(v) { try { if (v) localStorage.setItem(TRY_KEY, JSON.stringify(v)); else localStorage.removeItem(TRY_KEY); } catch { /* 沒關係 */ } }
  const hatched = (state) => realHatched(state) || !!tryGet();
  // 寵物用的星光合計：真的星光＋試玩開關加減的
  const starNow = (state) => Math.max(0, Engine.starTotal(state) + ((tryGet() || {}).bonus || 0));
  const growthOf = (state) => Engine.growth(starNow(state), Engine.STARTER_STEPS);
  const rankNow = (state) => Engine.rankOf(starNow(state), Engine.STARTER_STEPS[1]);
  const img = (p, stage) => `img/pet/${p.id}-${stage}.webp`;
  const pathOf = (p) => { const v = (data().paths || {})[p.id]; return (v && PATHS.find((w) => w.id === v.id)) || null; };
  const setPath = (p, id) => change((d) => { d.paths = d.paths || {}; d.paths[p.id] = { id, at: Date.now() }; });
  // 現在這隻寵物的圖：成年又選了路，就用那條路的樣子
  const petImg = (p, stage) => (stage === 2 && pathOf(p) ? `img/pet/${p.id}-2-${pathOf(p).id}.webp` : img(p, stage));

  /* 閃亮版：哪幾本書全部精熟了。要有題目資料才算得出來，所以算過的記下來；
     打開首頁時會把有徽章、還沒記的書載入再算一次。拿到了就不收回（以後那本書加新關卡也一樣）。 */
  const shinyBooks = () => Object.keys(data().shiny || {});
  function addShiny(id) { if (shinyBooks().includes(id)) return false; change((d) => { d.shiny = d.shiny || {}; d.shiny[id] = Date.now(); }); return true; }
  const bookTitle = (id) => { const b = (window.BOOKS || []).find((x) => x.id === id); return b ? b.title : id; };
  const checked = {};
  async function refreshShiny(state) {
    let changed = false;
    const me = (Save.user && Save.user.uid) || '';     // 同一個分頁換人登入：各算各的
    for (const [id, b] of Object.entries(state.books || {})) {
      const n = Object.keys(b.badges || {}).length;
      if (!n || shinyBooks().includes(id) || checked[me + id] === n || !(window.BOOKS || []).some((x) => x.id === id)) continue;
      checked[me + id] = n;
      try {
        const book = await Loader.loadBook(id);
        if (((Save.user && Save.user.uid) || '') !== me) return false;      // 載入題目的時候換人了
        if (Engine.bookComplete(now(), book)) changed = addShiny(id) || changed;
      } catch { /* 下次再算 */ }
    }
    return changed;
  }
  const shiny = () => shinyBooks().length > 0 || !!(tryGet() || {}).shiny;
  const stars = (n) => n <= 5 ? '★'.repeat(n) : `★×${n}`;
  const unlocked = (rank, adult) => MOVES.filter((m) => m.at === 0 || (adult && rank >= m.at));

  /* ---------- 首頁：寵物卡（還沒選就是「選一顆寵物蛋」；孵出來以後點了打開寵物小屋） ---------- */
  function homeHTML(state) {
    adoptOld();
    const p = pet();
    if (!p) return `<button class="pet-chip pick" id="rpgPet" type="button"><img src="img/pet/bear-egg.webp" alt=""><span><small>你的寵物</small><b>選一顆寵物蛋</b></span></button>`;
    if (!hatched(state)) return `<button class="pet-chip" id="rpgPet" type="button"><img src="${img(p, 'egg')}" alt=""><span><small>你的寵物蛋</small><b>${esc(p.name)}的蛋</b><em>過一關就會孵出來</em></span></button>`;
    const g = growthOf(state), r = rankNow(state);
    const bar = g.next ? `<i class="pet-bar"><i style="width:${Math.min(100, (g.got / g.next) * 100)}%"></i></i><em>${ICON_STAR} ${g.got}／${g.next} 星光</em>`
      : `<i class="pet-bar gold"><i style="width:${(r.into / r.need) * 100}%"></i></i><em>${ICON_STAR} 再 ${r.need - r.into} 星光多一顆星</em>`;
    return `<button class="pet-chip${shiny() ? ' shiny' : ''}" id="rpgPet" type="button"><img src="${petImg(p, g.stage)}" alt=""><span><small>你的寵物・${g.stage === 2 && pathOf(p) ? esc(pathOf(p).name) : STAGE[g.stage]}${shiny() ? '・閃亮版' : ''}${g.stage >= 1 && !pathOf(p) ? '・<i class="pet-new">選長大的路</i>' : ''}${tryGet() ? '・<i class="pet-new">試玩中</i>' : ''}</small><b>${esc(p.name)}${r.rank ? ` <i class="pet-stars">${stars(r.rank)}</i>` : ''}</b>${bar}</span></button>`;
  }
  function bindHome(root, rerender) {
    const b = root.querySelector('#rpgPet');
    if (!b) return;
    b.onclick = () => (pet() && (hatched(now()) || TRY) ? openRoom(now(), rerender) : openPick(rerender));   // 試玩開關：蛋還沒孵也能進小屋
    refreshShiny(now()).then((changed) => { if (changed && document.body.contains(b)) rerender(); });
  }
  function openPick(after) {
    const cur = pet();
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win pet-pick"><div class="ribbon">${ICON_STAR} 選一顆寵物蛋</div>
      <p class="pet-lead">過一關，蛋就會孵出來。答對題目得到星光，寵物會慢慢長大。<br><small>寵物不會餓、不會生病，放假沒玩也不會離開。可以隨時換，換了也不會變小。</small></p>
      <div class="pet-eggs">${PETS.map((p) => `<button class="pet-egg${cur === p ? ' on' : ''}" data-id="${p.id}" type="button">
        <img src="${img(p, 1)}" alt=""><b>${esc(p.name)}</b><small>${esc(p.sign)}</small></button>`).join('')}</div>
      <button class="btn wide" id="petClose" type="button">${cur ? '不換了' : '等一下再選'}</button></section>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.querySelectorAll('.pet-egg').forEach((b) => { b.onclick = () => { setPet(b.dataset.id); close(); after(); }; });
    modal.querySelector('#petClose').onclick = close;
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  }

  /* ---------- 寵物小屋：看星星、表演動作、閃亮版 ---------- */
  function openRoom(state, after) {
    const p = pet(), g = growthOf(state), r = rankNow(state), sb = shinyBooks();
    const can = unlocked(r.rank, r.adult);
    const prog = g.next
      ? `<p class="room-prog"><i class="pet-bar"><i style="width:${Math.min(100, (g.got / g.next) * 100)}%"></i></i><span>${ICON_STAR} ${g.got}／${g.next} 星光，再 ${g.next - g.got} 星光變${STAGE[g.stage + 1]}</span></p>
         <p class="room-note">長成成年以後，每再拿 ${Engine.RANK_STEP} 星光多一顆星，星星會解鎖新動作。</p>`
      : `<p class="room-prog"><i class="pet-bar gold"><i style="width:${(r.into / r.need) * 100}%"></i></i><span>${ICON_STAR} 再 ${r.need - r.into} 星光多一顆星（共 ${g.got} 星光）</span></p>`;
    const moves = MOVES.map((m) => {
      const ok = can.includes(m);
      return `<button class="room-move${ok ? '' : ' locked'}" data-m="${m.id}" type="button" ${ok ? '' : 'disabled'}>${ok ? `<b>${esc(m.name)}</b>` : `<b>${esc(m.name)}</b><small>${m.at} 顆星解鎖</small>`}</button>`;
    }).join('');
    // 長大的路：少年可以選、可以改；成年還沒選的也可以選（選了就定了）
    const cur = pathOf(p), canPick = g.stage === 1 || (g.stage === 2 && !cur);
    const pathBox = g.stage === 0 ? `<p class="room-note">長成少年以後，可以選一條長大的路：${PATHS.map((w) => esc(w.name)).join('或')}。</p>`
      : canPick ? `<div class="room-paths"><p><b>${g.stage === 1 ? '長大以後要變成哪一種？' : '選一條路，選了就不能改喔'}</b>${g.stage === 1 ? '<small>成年以前都可以改</small>' : ''}</p>
          <div>${PATHS.map((w) => `<button class="room-path${cur === w ? ' on' : ''}" data-path="${w.id}" type="button"><img src="img/pet/${p.id}-2-${w.id}.webp" alt=""><b>${esc(w.name)}</b><small>${esc(w.sign)}</small></button>`).join('')}</div></div>`
      : '';
    const shinyLine = shiny()
      ? `<p class="room-shiny on">${ICON_STAR} <span><b>閃亮版！</b>${sb.length ? `${sb.map((id) => esc(bookTitle(id))).join('、')}全部精熟` : '（試玩開關）'}</span></p>`
      : `<p class="room-shiny">${ICON_STAR} <span>一本書<b>每一關都精熟</b>，寵物會變成<b>閃亮版</b>。</span></p>`;
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `<section class="win pet-room"><div class="ribbon">${ICON_STAR} 寵物小屋</div>
      <button class="room-stage${shiny() ? ' shiny' : ''}" id="roomPet" type="button" aria-label="點寵物表演"><img src="${petImg(p, g.stage)}" alt=""><span class="room-fx" aria-hidden="true"></span></button>
      <h3 class="room-name">${esc(p.name)} <small>${g.stage === 2 && cur ? esc(cur.name) : STAGE[g.stage]}</small>${r.rank ? ` <i class="pet-stars">${stars(r.rank)}</i>` : ''}</h3>
      ${prog}
      ${pathBox}
      <div class="room-moves">${moves}</div>
      ${shinyLine}
      ${TRY ? `<div class="room-try"><p><b>試玩開關</b><small>只改畫面，不會改到真的進度（真的星光 ${Engine.starTotal(state)}）</small></p>
        <div>${[['0', '變寶寶'], ['160', '變少年'], ['320', '變成年'], ['+100', '多一顆星'], ['shiny', shiny() ? '閃亮版：關' : '閃亮版：開'], ['off', '回到真的進度']]
          .map(([k, t]) => `<button class="btn" data-try="${k}" type="button">${t}</button>`).join('')}</div></div>` : ''}
      <div class="row"><button class="btn" id="roomSwap" type="button">換一隻</button><button class="btn gold" id="roomClose" type="button">關閉</button></div></section>`;
    document.body.appendChild(modal);
    const stage = modal.querySelector('#roomPet'), fxEl = modal.querySelector('.room-fx');
    const play = (id) => {
      stage.className = stage.className.replace(/\s*do-\w+/g, '');
      void stage.offsetWidth;                      // 讓同一個動作可以連續再播一次
      stage.classList.add('do-' + id);
      fxEl.innerHTML = id === 'heart' ? '<i>♥</i><i>♥</i><i>♥</i>' : id === 'rain' ? '<i>★</i><i>★</i><i>★</i><i>★</i><i>★</i>' : '';
    };
    stage.onclick = () => play(can[Math.floor(Math.random() * can.length)].id);
    modal.querySelectorAll('.room-move:not(.locked)').forEach((b) => { b.onclick = () => play(b.dataset.m); });
    const close = () => modal.remove();
    modal.querySelector('#roomClose').onclick = close;
    modal.querySelector('#roomSwap').onclick = () => { close(); openPick(after); };
    modal.querySelectorAll('.room-path').forEach((b) => {
      b.onclick = () => {
        if (g.stage === 2 && !confirm(`確定要讓${p.name}變成${PATHS.find((w) => w.id === b.dataset.path).name}嗎？選了就不能改。`)) return;
        setPath(p, b.dataset.path); close(); after(); openRoom(now(), after);
      };
    });
    modal.querySelectorAll('[data-try]').forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.try, real = Engine.starTotal(state), v = tryGet() || { bonus: 0, shiny: false };
        if (k === 'off') trySet(null);
        else {
          if (k === 'shiny') v.shiny = !v.shiny;
          else if (k === '+100') v.bonus = starNow(state) + Engine.RANK_STEP - real;
          else v.bonus = +k - real;
          trySet(v);
        }
        close(); after(); if (k !== 'off' || realHatched(state)) openRoom(state, after);
      };
    });
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    setTimeout(() => play('hop'), 250);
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
    const pi = p ? (st && hatched(st) && run.rpgHatched !== false ? petImg(p, growthOf(st).stage) : img(p, 'egg')) : '';
    const wait = Math.max(0, run.lockUntil - Date.now());
    // 霧從角色這一邊往迷霧怪那邊散；剛剛散掉的那一層有爆開的動畫
    const gone = total - left;
    const fog = run.ok.map((_, k) => `<i class="${k < gone ? 'gone' : ''}${hit && k === gone - 1 ? ' pop' : ''}"></i>`).join('');
    const cap = say ? `<small class="rpg-say">${esc(say)}</small>`
      : combo >= 2 ? `<small class="rpg-combo">連擊 ${combo}！</small>` : `<small>霧還有 ${left} 層</small>`;
    return `<div class="rpg-strip${run.review && run.fix ? ' small' : ''}${hit ? ' attack' : ''}${hit && first ? ' strong' : ''}" style="--lock:${wait}ms">
      <span class="rpg-team"><img class="hero" src="${heroSrc}" alt="">${pi ? `<img class="pet${shiny() ? ' shiny' : ''}" src="${pi}" alt="">` : ''}</span>
      ${hit ? `<span class="rpg-shot" aria-hidden="true">${ICON_STAR}</span>` : ''}
      <span class="rpg-fog" role="img" aria-label="迷霧還有 ${left} 層，共 ${total} 層"><span class="rpg-layers">${fog}</span>${cap}</span>
      <span class="rpg-mon ${mcls}">${MONSTER}${fx ? `<span class="rpg-fx">${esc(fx)}</span>` : ''}</span>
    </div>`;
  }

  /* ---------- 結算：這次得到的星光、寵物長大了沒、多一顆星、變閃亮版 ---------- */
  function resultHTML(run, state, book) {
    const p = pet();
    if (!p || run.rpg0 == null) return '';
    const gain = starNow(state) - run.rpg0;
    if (!hatched(state)) return '';
    const before = Engine.growth(run.rpg0, Engine.STARTER_STEPS), g = growthOf(state);
    const rb = Engine.rankOf(run.rpg0, Engine.STARTER_STEPS[1]), r = rankNow(state);
    const newMove = r.adult && r.rank > rb.rank ? MOVES.find((m) => m.at === r.rank) : null;
    const born = !hatchedBefore(run);
    const nowShiny = !!book && !shinyBooks().includes(book.id) && Engine.bookComplete(state, book) && addShiny(book.id);
    const msg = born ? `<b>蛋孵出來了！</b>是${esc(p.name)}！${gain ? `第一次就得到 <b>${gain}</b> 星光。` : ''}`
      : g.stage > before.stage ? `<b>${esc(p.name)}長大了！</b>變成${g.stage === 2 && pathOf(p) ? esc(pathOf(p).name) : STAGE[g.stage]}了！${g.stage === 2 ? '之後每 100 星光會多一顆星。' : '回首頁點寵物，選一條長大的路。'}`
      : r.adult && r.rank > rb.rank ? `<b>${esc(p.name)}多了一顆星！</b>現在是 ${stars(r.rank)}${newMove ? `，學會新動作「${esc(newMove.name)}」，回首頁點寵物看看` : ''}。`
      : gain ? `${esc(p.name)}得到 <b>+${gain}</b> 星光${g.next ? `，再 ${g.next - g.got} 星光就會長大` : `，再 ${r.need - r.into} 星光多一顆星`}。`
      : `這次沒有新的星光（已經拿過的題目不會重複給）。`;
    const up = born || g.stage > before.stage || r.rank > rb.rank;
    return `<p class="banner pet-banner${up ? ' up' : ''}"><img class="${shiny() ? 'shiny' : ''}" src="${petImg(p, g.stage)}" alt=""><span>${msg}</span></p>`
      + (nowShiny ? `<p class="banner pet-banner up shiny-get"><img class="shiny" src="${petImg(p, g.stage)}" alt=""><span><b>${esc(bookTitle(book.id))}全部精熟！</b>${esc(p.name)}變成<b>閃亮版</b>了！</span></p>` : '');
  }
  // 這次闖關之前孵出來了沒（開始時記下來）
  const hatchedBefore = (run) => !!run.rpgHatched;
  // 開始一次闖關時呼叫：記下開始前的星光，結算時算差多少
  function mark(run, state) {
    if (run.rpg0 != null) return;
    run.rpg0 = starNow(state);
    run.rpgHatched = hatched(state);
  }

  const ICON_STAR = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z"/></svg>';
  // 迷霧怪：一團圓圓的霧，兩個眼睛（不可怕）
  const MONSTER = `<svg class="mon" viewBox="0 0 64 56" aria-hidden="true">
    <g class="body"><circle cx="20" cy="30" r="15"/><circle cx="34" cy="22" r="17"/><circle cx="46" cy="32" r="13"/><rect x="12" y="30" width="40" height="16" rx="8"/></g>
    <g class="face"><ellipse cx="27" cy="29" rx="3.2" ry="4"/><ellipse cx="39" cy="29" rx="3.2" ry="4"/><circle cx="28" cy="27.5" r="1.1" fill="#fff"/><circle cx="40" cy="27.5" r="1.1" fill="#fff"/><path class="mouth" d="M29 37q4 3 8 0"/></g></svg>`;

  window.Rpg = { use(f) { now = f; }, homeHTML, bindHome, battleHTML, resultHTML, mark };
})();
