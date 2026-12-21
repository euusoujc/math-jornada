// Interface: Hoje, Sessão, Revisão, Trilha, Calendário, Progresso e Ajustes.
(function () {
  const { sessions, PHASES, PLAYLISTS, TRACKS } = window.CURRICULUM;
  const EX = window.EXERCISES, S = window.Sched;
  const byId = Object.fromEntries(sessions.map(s => [s.id, s]));
  const $view = document.getElementById('view');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const fmtDay = s => { const d = S.parse(s); return d.getDate() + ' de ' + MONTHS[d.getMonth()]; };
  const fmtShort = s => { const d = S.parse(s); return d.getDate() + '/' + String(d.getMonth() + 1).padStart(2, '0'); };
  const phaseName = s => s.track === 'fis' ? 'Fenômenos Mecânicos' : 'Fase ' + s.phase + ' · ' + PHASES[s.phase - 1].name;
  const icon = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
    arrow: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 3.2-1.8 4.6-3.2 6.6C7.6 10.8 7 12.4 7 14.2a5 5 0 0010 0c0-2.3-1.2-3.6-2-4.6-.3 1.4-1 2.3-2 2.6.5-2.9-.2-6.2-1-9.7z" fill="currentColor"/></svg>',
  };
  const NAVI = {
    hoje: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/></g></svg>',
    trilha: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 000-6H9a3 3 0 010-6h6.8"/></g></svg>',
    calendario: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none"/></g></svg>',
    progresso: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5h16"/><path d="M6.5 16V11M11 16V6.5M15.5 16v-4M20 16V8"/></g></svg>',
    ajustes: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></g></svg>',
  };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- navegação ----------
  const NAV = [['hoje', 'Hoje'], ['trilha', 'Trilha'], ['calendario', 'Calendário'], ['progresso', 'Progresso'], ['ajustes', 'Ajustes']];
  function renderNav(route) {
    const side = document.getElementById('nav'), bottom = document.getElementById('bottomnav');
    if (!renderNav.built) {
      const links = NAV.map(([k, l]) => `<a href="#/${k}" data-k="${k}">${NAVI[k]}<span>${l}</span></a>`).join('');
      side.innerHTML = bottom.innerHTML = '<span class="navpill" aria-hidden="true"></span>' + links;
      renderNav.built = true;
    }
    [side, bottom].forEach(c => c.querySelectorAll('a').forEach(a => a.dataset.k === route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    placeNav();
    const n = S.streak();
    document.getElementById('streak').innerHTML = `<span class="flame">${icon.flame}</span><small>Sequência</small><b>${n} ${n === 1 ? 'dia' : 'dias'}</b><small>folga não quebra a sequência</small>`;
  }
  // A pílula desliza até o item ativo, como no painel de finanças.
  function placeNav() {
    [['nav', 'y'], ['bottomnav', 'x']].forEach(([id, axis]) => {
      const c = document.getElementById(id), p = c.querySelector('.navpill'), a = c.querySelector('[aria-current]');
      if (!p) return;
      if (!a || !a.offsetWidth) { p.style.opacity = 0; return; }
      p.style.opacity = 1;
      if (axis === 'y') { p.style.transform = `translateY(${a.offsetTop}px)`; p.style.height = a.offsetHeight + 'px'; }
      else { p.style.transform = `translateX(${a.offsetLeft}px)`; p.style.width = a.offsetWidth + 'px'; }
      if (!c.classList.contains('ready')) requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('ready')));
    });
  }
  window.addEventListener('resize', () => { placeNav(); placeSegs(); });

  // Abas segmentadas com fundo que desliza de uma opção para a outra.
  const segPos = {};
  function placeSegs(root = document) {
    root.querySelectorAll('.seg').forEach(seg => {
      let p = seg.querySelector('.segpill'); if (!p) { p = document.createElement('span'); p.className = 'segpill'; p.setAttribute('aria-hidden', 'true'); seg.prepend(p); }
      const b = seg.querySelector('[aria-selected="true"]'); if (!b || !b.offsetWidth) return;
      const to = [b.offsetLeft, b.offsetTop, b.offsetWidth, b.offsetHeight], k = seg.dataset.k, from = segPos[k];
      const set = v => { p.style.transform = `translate(${v[0]}px, ${v[1]}px)`; p.style.width = v[2] + 'px'; p.style.height = v[3] + 'px'; };
      if (!p.dataset.placed) { p.style.transition = 'none'; set(from || to); p.offsetWidth; p.style.transition = ''; p.dataset.placed = 1; }
      set(to); segPos[k] = to;
    });
  }

  // Entrada da tela: blocos sobem em sequência, barras crescem, números contam.
  function animateView(el = $view) {
    placeSegs(el);
    if (reduceMotion) return;
    let i = 0;
    el.querySelectorAll(':scope > *, .grid2 > .col > *, .statgrid > *').forEach(x => { if (!x.matches('.grid2, .col')) x.style.setProperty('--i', Math.min(i++, 12)); });
    el.classList.remove('anim'); void el.offsetWidth; el.classList.add('anim');
    clearTimeout(animateView.t); animateView.t = setTimeout(() => el.classList.remove('anim'), 1600);
    el.querySelectorAll('[data-count]').forEach(n => {
      const end = +n.dataset.count; if (!end) return;
      const t0 = performance.now() + 150, dur = 900;
      const step = now => { const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 3); n.textContent = Math.round(end * e); if (k < 1) requestAnimationFrame(step); };
      n.textContent = '0'; requestAnimationFrame(step);
    });
  }
  function swapIn(el) { if (reduceMotion || !el) return; el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); clearTimeout(el._sw); el._sw = setTimeout(() => el.classList.remove('swap'), 1000); }

  function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); }
  function math(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); }

  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'hoje';
    const [name, arg] = h.split('/');
    stopTicker();
    renderNav(['s', 'r'].includes(name) ? 'trilha' : name);
    const views = { hoje: viewHoje, trilha: viewTrilha, calendario: viewCal, progresso: viewProg, ajustes: viewAjustes, s: viewSession, r: viewReview };
    (views[name] || viewHoje)(arg);
    math($view);
    animateView();
    if (!route.first) $view.focus({ preventScroll: true });
    route.first = false;
    window.scrollTo(0, 0);
  }
  route.first = true;

  // ---------- Hoje ----------
  function totals() {
    const mat = sessions.filter(s => s.track === 'mat'), done = Object.entries(Store.state.done).filter(([, d]) => !d.removed);
    const mins = done.reduce((a, [, d]) => a + (d.m || 0), 0);
    const matDone = mat.filter(s => Store.isDone(s.id)).length;
    return { matDone, matTotal: mat.length, mins, pct: Math.round(100 * matDone / mat.length) };
  }
  function hours(m) { const h = Math.floor(m / 60), r = m % 60; return h ? h + 'h' + (r ? ' ' + String(r).padStart(2, '0') : '') : r + ' min'; }

  function sessionCard(s, label) {
    const blocks = s.review || s.exam ? [[s.exam ? '60 min' : '45 min', s.exam ? 'Prova com 15 questões' : 'Lista de revisão com 12 questões', s.exam ? '70% ou mais marca a fase como dominada' : 'Mistura tudo o que foi visto']]
      : s.pending ? [['60 min', 'Vídeo e exercícios', 'O conteúdo completo desta sessão entra no site antes de você chegar aqui']]
        : !s.idea && s.videos?.length ? [['5 min', 'Revisão rápida', 'Questões de sessões anteriores, se houver'], ['45 min', 'Aula: ' + s.videos[0].title, s.videos[0].ch + '. Dá para assistir em partes'], ['10 min', 'Registro', 'Anote o que entendeu e dê uma nota de 1 a 5']]
        : [['5 min', 'Revisão rápida', 'Questões de sessões anteriores, se houver'], ['15 min', s.videos?.length ? 'Vídeo: ' + s.videos[0].title : 'Vídeo', s.videos?.length ? s.videos[0].ch : 'Playlist do curso e busca no YouTube'], ['10 min', 'Ideia central', 'Explicação curta com exemplo'], ['25 min', 'Exercícios', '10 questões em 3 níveis, com correção na hora'], ['5 min', 'Registro', 'Nota de 1 a 5 para o quanto entendeu']];
    return `<section class="card today">
      <div class="row between"><span class="eyebrow">${label} · ${esc(phaseName(s))}</span><span class="mono soft">nº ${s.n}${s.track === 'mat' ? ' de 234' : ' de 18'}</span></div>
      <h2>${esc(s.title)}</h2>
      <div class="blocks">${blocks.map(b => `<div class="block"><span class="mono accent2">${b[0]}</span><div><b>${esc(b[1])}</b><small>${esc(b[2])}</small></div></div>`).join('')}</div>
      <div class="row gap"><a class="btn primary" href="#/s/${s.id}">Começar sessão ${icon.arrow}</a></div>
    </section>`;
  }

  function viewHoje() {
    const t = S.today(), { byDate, doneOn } = S.plan(), tt = totals();
    const d = S.parse(t);
    const todayIds = byDate[t] || [];
    const doneToday = (doneOn[t] || []).map(id => byDate[id] || byId[id]);
    const greet = new Date().getHours() < 12 ? 'Bom dia' : new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite';
    const before = Store.state.settings.start > t;
    let main = '';
    if (before) main += `<section class="card"><h2>Sua jornada começa em ${fmtDay(Store.state.settings.start)}</h2><p class="soft">Dá para adiantar a primeira sessão agora mesmo se quiser.</p></section>`;
    todayIds.forEach(id => { main += sessionCard(byId[id], before ? 'Primeira sessão' : 'Sessão de hoje'); });
    if (!todayIds.length) {
      const next = sessions.find(s => s.track === 'mat' && !Store.isDone(s.id));
      main += doneToday.length ? `<section class="card done-card"><h2>Feito por hoje ✓</h2><p class="soft">Você concluiu ${doneToday.length} ${doneToday.length > 1 ? 'sessões' : 'sessão'} hoje. Se quiser adiantar, a próxima é <a href="#/s/${next?.id}">${esc(next?.title)}</a>.</p></section>`
        : `<section class="card"><h2>Hoje é folga</h2><p class="soft">Descanse, ou adiante a próxima sessão: <a href="#/s/${next?.id}">${esc(next?.title)}</a>.</p></section>`;
    }
    const due = S.reviewsDue();
    const weak = Object.entries(Store.state.done).filter(([, x]) => !x.removed && x.r && x.r <= 2).map(([id]) => byId[id]).filter(Boolean).slice(-3);
    $view.innerHTML = `
      <header class="pagehead"><div><p class="soft">${WD[d.getDay()][0].toUpperCase() + WD[d.getDay()].slice(1)}, ${fmtDay(t)}</p><h1>${greet}, Julio.</h1></div>
        <div class="stats"><div class="stat"><div class="ring"><svg viewBox="0 0 44 44" aria-hidden="true"><defs><linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C6C8EC"/><stop offset="1" stop-color="#5D62A6"/></linearGradient></defs><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - Math.max(tt.pct, 1)}"/></svg></div><div><b class="mono"><span data-count="${tt.pct}">${tt.pct}</span>%</b><small>da jornada</small></div></div><div class="stat"><div><b class="mono"><span data-count="${tt.matDone}">${tt.matDone}</span>/${tt.matTotal}</b><small>sessões de matemática</small></div></div><div class="stat"><div><b class="mono">${hours(tt.mins)}</b><small>estudadas</small></div></div></div></header>
      <div class="grid2">
        <div class="col">${main}</div>
        <div class="col">
          ${due.length ? `<section class="card outline warm"><h3 class="accent2">Revisar hoje (5 min)</h3><ul class="plain">${due.slice(0, 4).map(r => `<li><a href="#/r/${r.sid}">${esc(byId[r.sid].title)}</a> <small class="soft">revisão ${r.step + 1} de 4</small></li>`).join('')}</ul></section>` : ''}
          ${weak.length ? `<section class="card outline"><h3>Vale reforçar</h3><p class="soft small">Você marcou nota 1 ou 2 nestas. Refaça os exercícios quando der.</p><ul class="plain">${weak.map(s => `<li><a href="#/s/${s.id}">${esc(s.title)}</a></li>`).join('')}</ul></section>` : ''}
          ${miniCal(t)}
          ${phaseBars()}
        </div>
      </div>`;
  }

  function phaseBars() {
    const rows = PHASES.map(p => { const list = sessions.filter(s => s.track === 'mat' && s.phase === p.n), dn = list.filter(s => Store.isDone(s.id)).length; return [p.n + ' ' + p.name, Math.round(100 * dn / list.length)]; });
    const fis = sessions.filter(s => s.track === 'fis'); rows.push(['Fenômenos Mecânicos', Math.round(100 * fis.filter(s => Store.isDone(s.id)).length / fis.length)]);
    return `<section class="card"><h3>Progresso por fase</h3>${rows.map(([n, v]) => `<div class="bar"><span>${esc(n)}</span><div class="track"><div style="width:${v}%"></div></div><span class="mono soft">${v}%</span></div>`).join('')}</section>`;
  }

  // ---------- calendário ----------
  function monthGrid(y, m, opts = {}) {
    const { byDate, doneOn } = S.plan(), t = S.today();
    const first = new Date(y, m, 1), offset = (first.getDay() + 6) % 7;
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(y, m, 1 - offset + i), k = S.ymd(d), inMonth = d.getMonth() === m;
      if (i >= 35 && !inMonth && cells.length % 7 === 0) break;
      const dn = (doneOn[k] || []).length, pl = (byDate[k] || []).length;
      const cls = [k === t ? 'today' : '', dn ? 'done' : pl ? 'planned' : '', inMonth ? '' : 'out'].join(' ');
      const label = `${d.getDate()} de ${MONTHS[d.getMonth()]}: ${dn ? dn + ' feita(s)' : pl ? pl + ' planejada(s)' : 'livre'}`;
      cells.push(opts.big ? `<button class="day ${cls}" style="--k:${i}" data-day="${k}" aria-label="${label}"><span class="mono">${d.getDate()}</span>${dn || pl ? `<i>${'●'.repeat(dn)}${'○'.repeat(pl)}</i>` : ''}</button>` : `<div class="day ${cls}" style="--k:${i}" title="${label}"><span class="mono">${d.getDate()}</span></div>`);
    }
    return `<div class="cal ${opts.big ? 'big' : ''}">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map(w => `<div class="wd">${w}</div>`).join('')}${cells.join('')}</div>`;
  }
  function miniCal(t) { const d = S.parse(t); return `<section class="card"><div class="row between"><h3>${MONTHS[d.getMonth()][0].toUpperCase() + MONTHS[d.getMonth()].slice(1)} ${d.getFullYear()}</h3><a class="small" href="#/calendario">ver mês</a></div>${monthGrid(d.getFullYear(), d.getMonth())}<p class="legend"><span class="sw done"></span>feito <span class="sw planned"></span>planejado <span class="sw today"></span>hoje</p></section>`; }

  let calCursor = null;
  function viewCal() {
    const t = S.parse(S.today()); if (!calCursor) calCursor = [t.getFullYear(), t.getMonth()];
    const [y, m] = calCursor;
    $view.innerHTML = `<header class="pagehead"><h1>Calendário</h1></header>
      <section class="card"><div class="row between"><button class="icon-btn" data-act="cal-prev" aria-label="Mês anterior">${icon.left}</button><h2>${MONTHS[m][0].toUpperCase() + MONTHS[m].slice(1)} ${y}</h2><button class="icon-btn" data-act="cal-next" aria-label="Próximo mês">${icon.right}</button></div>
      ${monthGrid(y, m, { big: true })}<p class="legend"><span class="sw done"></span>feito <span class="sw planned"></span>planejado <span class="sw today"></span>hoje</p></section>
      <section class="card" id="daydetail"><p class="soft">Toque num dia para ver as sessões.</p></section>
      <p class="soft small">O plano se reorganiza sozinho: se você adianta, tudo anda para a frente; se falta, as sessões passam para os próximos dias de estudo. Os dias de estudo ficam em Ajustes.</p>`;
    showDay(S.today());
  }
  function showDay(k) {
    const { byDate, doneOn } = S.plan(), el = document.getElementById('daydetail'); if (!el) return;
    const done = (doneOn[k] || []).map(id => byId[id]).filter(Boolean), pl = (byDate[k] || []).map(id => byId[id]);
    document.querySelectorAll('.cal.big .day').forEach(b => b.classList.toggle('sel', b.dataset.day === k));
    swapIn(el);
    el.innerHTML = `<h3>${WD[S.dow(k)]}, ${fmtDay(k)}</h3>${!done.length && !pl.length ? '<p class="soft">Nada marcado.</p>' : ''}<ul class="plain">${done.map(s => `<li>${icon.check} <a href="#/s/${s.id}">${esc(s.title)}</a> <small class="soft">${esc(TRACKS[s.track])}</small></li>`).join('')}${pl.map(s => `<li>○ <a href="#/s/${s.id}">${esc(s.title)}</a> <small class="soft">${esc(TRACKS[s.track])}</small></li>`).join('')}</ul>`;
  }

  // ---------- trilha ----------
  let trilhaTrack = 'mat';
  function viewTrilha() {
    const { dateOf } = S.plan();
    const list = sessions.filter(s => s.track === trilhaTrack);
    const current = list.find(s => !Store.isDone(s.id));
    const groups = trilhaTrack === 'mat' ? PHASES.map(p => ({ title: p.n + ' · ' + p.name, sub: 'Semanas ' + p.weeks[0] + ' a ' + p.weeks[1], items: list.filter(s => s.phase === p.n) })) : [{ title: 'Fenômenos Mecânicos · UFABC', sub: '18 sessões, 3 por semana nas férias', items: list }];
    $view.innerHTML = `<header class="pagehead"><div><p class="soft">${list.length} sessões · 1 h cada</p><h1>Trilha</h1></div></header>
      <div class="seg" data-k="track" role="tablist">${Object.entries(TRACKS).map(([k, l]) => `<button role="tab" aria-selected="${k === trilhaTrack}" data-act="track" data-v="${k}">${l}</button>`).join('')}</div>
      ${groups.map(g => { const dn = g.items.filter(s => Store.isDone(s.id)).length, open = g.items.includes(current) || (trilhaTrack === 'fis');
        return `<details class="card phase" ${open ? 'open' : ''}><summary><div class="grow"><b>${esc(g.title)}</b><small class="soft">${esc(g.sub)}</small></div><div class="track mini"><div style="width:${Math.round(100 * dn / g.items.length)}%"></div></div><span class="mono soft">${dn}/${g.items.length}</span>${icon.chev}</summary>
          <ol class="sessions">${g.items.map((s, k) => { const isDone = Store.isDone(s.id), cur = s === current; const when = isDone ? 'feita ' + fmtShort(Store.state.done[s.id].d) : dateOf[s.id] ? fmtShort(dateOf[s.id]) : '';
            return `<li style="--k:${k}" class="${isDone ? 'is-done' : cur ? 'is-current' : ''}"><a href="#/s/${s.id}"><span class="dot">${isDone ? icon.check : ''}</span><span class="mono soft n">${s.n}</span><span class="t">${esc(s.title)}${s.pending ? '<span class="tag">em breve</span>' : ''}</span><small class="mono soft">${when}</small></a></li>`; }).join('')}</ol></details>`; }).join('')}`;
  }

  // ---------- sessão ----------
  let ticker = null; const timerKey = sid => 'timer.' + sid;
  function stopTicker() { clearInterval(ticker); ticker = null; }
  function timerGet(sid) { try { return JSON.parse(sessionStorage.getItem(timerKey(sid))) || { el: 0, run: null }; } catch { return { el: 0, run: null }; } }
  function timerSet(sid, t) { sessionStorage.setItem(timerKey(sid), JSON.stringify(t)); }
  const elapsed = t => t.el + (t.run ? Date.now() - t.run : 0);
  const mmss = ms => { const s = Math.floor(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };

  let tab = 'video', salt = 0, answers = {}, justAns = null;
  function viewSession(sid) {
    const s = byId[sid]; if (!s) { location.hash = '#/trilha'; return; }
    if (viewSession.last !== sid) { tab = s.review || s.exam ? 'ex' : s.pending ? 'video' : 'video'; salt = 0; answers = {}; viewSession.last = sid; }
    const done = Store.isDone(sid), d = Store.state.done[sid];
    const tabs = s.review || s.exam ? [['ex', s.exam ? 'Prova' : 'Exercícios'], ['notas', 'Concluir']] : [['video', 'Vídeo'], ['ideia', 'Ideia'], ['ex', 'Exercícios'], ['notas', 'Concluir']];
    const t = timerGet(sid);
    $view.innerHTML = `
      <div class="sessionhead">
        <a class="icon-btn" href="#/trilha" aria-label="Voltar para a trilha">${icon.back}</a>
        <div class="grow"><small class="soft">Sessão ${s.n} · ${esc(phaseName(s))}</small><h1 class="h2">${esc(s.title)}</h1></div>
        <button class="timer mono ${t.run ? 'run' : ''}" data-act="timer" aria-label="Cronômetro: iniciar ou pausar"><span id="clock">${mmss(elapsed(t))}</span><small>${t.run ? 'pausar' : 'iniciar'}</small></button>
      </div>
      <div class="progress" aria-hidden="true"><div id="tbar" style="width:${Math.min(100, elapsed(t) / 36000)}%"></div></div>
      ${done ? `<p class="badge">${icon.check} Concluída em ${fmtShort(d.d)}${d.r ? ' · nota ' + d.r : ''}</p>` : ''}
      <div class="seg" data-k="tab" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" data-act="tab" data-v="${k}">${l}</button>`).join('')}</div>
      <div id="tabbody">${tabBody(s)}</div>`;
    if (t.run) startTicker(sid);
  }
  function startTicker(sid) { stopTicker(); ticker = setInterval(() => { const t = timerGet(sid), c = document.getElementById('clock'), b = document.getElementById('tbar'); if (!c) return stopTicker(); c.textContent = mmss(elapsed(t)); b.style.width = Math.min(100, elapsed(t) / 36000) + '%'; }, 1000); }

  function videoBlock(s) {
    const pl = PLAYLISTS[s.playlist];
    const vids = (s.videos || []).map(v => `<figure class="video"><button class="ytthumb" data-act="yt" data-id="${v.id}" aria-label="Assistir: ${esc(v.title)}" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"><span class="playbtn">${icon.play}</span></button><figcaption><b>${esc(v.title)}</b><small>${esc(v.ch)} · <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">abrir no YouTube</a></small></figcaption></figure>`).join('');
    const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(s.search || s.title)}`;
    return `${vids || `<div class="card outline"><p>${s.pending ? 'Esta sessão ainda vai receber um vídeo escolhido a dedo.' : 'Ainda não escolhi um vídeo específico para este tópico.'} Enquanto isso, use a playlist do curso ou a busca abaixo.</p></div>`}
      <div class="links"><a class="btn ghost" href="${pl.url || 'https://www.youtube.com/playlist?list=' + pl.list}" target="_blank" rel="noopener">Playlist: ${esc(pl.title)} · ${esc(pl.ch)}</a><a class="btn ghost" href="${search}" target="_blank" rel="noopener">Buscar "${esc(s.search || s.title)}" no YouTube</a></div>`;
  }

  function tabBody(s) {
    if (tab === 'video') return videoBlock(s);
    if (tab === 'ideia') return `<article class="card prose">${s.idea || '<p>Conteúdo em breve.</p>'}</article>${s.ds ? `<aside class="card outline ds"><b>Na ciência de dados:</b> ${esc(s.ds)}</aside>` : ''}${(s.problems || []).length ? `<section class="card"><h3>Problemas para pensar</h3>${s.problems.map((p, i) => `<div class="problem"><p>${p.q}</p><details><summary>Ver resposta</summary><p>${p.a}</p></details></div>`).join('')}</section>` : ''}`;
    if (tab === 'ex') return exercisesBody(s);
    return notesBody(s);
  }

  function currentSet(s) { return EX.setFor(s, salt, s.exam ? 'exam' : s.review ? 'review' : 'aula'); }
  function exercisesBody(s) {
    if (!s.gens || !s.gens.length) return `<div class="card"><p>Os exercícios desta sessão entram junto com o conteúdo. Por enquanto, use os do vídeo ou do livro.</p></div>`;
    const set = currentSet(s).map(e => ({ ...e, q: e.q.replace(/\\frac/g, '\\dfrac'), sol: e.sol.replace(/\\frac/g, '\\dfrac') }));
    const correct = set.filter((e, i) => answers[i]?.ok).length, answered = set.filter((e, i) => answers[i]).length;
    const intro = s.review ? `<p class="soft">Revisão de: ${esc((s.covers || []).join(', '))}.</p>` : s.exam ? `<p class="soft">Responda tudo sem olhar as soluções. A nota aparece no fim. 70% ou mais marca a fase como dominada.</p>` : '<p class="soft">Níveis: 4 fáceis, 4 médias e 2 difíceis. Frações podem ser escritas como 3/4 e decimais com vírgula. Para mais de uma resposta, separe com ponto e vírgula.</p>';
    return `${intro}<ol class="exlist">${set.map((e, i) => { const a = answers[i]; const lv = i < 4 ? 1 : i < 8 ? 2 : 3, lvl = s.exam || s.review ? '' : ['', 'fácil', 'média', 'difícil'][lv];
      const input = e.ans.type === 'choice' ? `<div class="row gap">${e.ans.options.map(([v, l]) => `<button class="btn ghost ${a?.v === v ? 'sel' : ''}" data-act="choose" data-i="${i}" data-v="${v}" ${a ? 'disabled' : ''}>${l}</button>`).join('')}</div>`
        : `<form class="row gap" data-form="${i}"><label class="sr" for="in${i}">Resposta da questão ${i + 1}</label><input id="in${i}" inputmode="text" autocomplete="off" value="${esc(a?.v || '')}" ${a ? 'disabled' : ''} placeholder="resposta"><button class="btn" ${a ? 'disabled' : ''}>Conferir</button></form>`;
      return `<li style="--k:${i}" class="ex ${a ? (a.ok ? 'ok' : 'no') : ''}${justAns === i ? ' just' : ''}"><div class="row between gap"><span class="q">${e.q}</span>${lvl ? `<small class="lvl l${lv}">${lvl}</small>` : ''}</div>${input}${a && (!s.exam || answered === set.length) ? `<p class="sol">${a.ok ? '✓ Certo. ' : '✗ Não foi dessa vez. '}${e.sol}</p>` : ''}${!a && !s.exam ? `<details class="hint"><summary>Ver solução</summary><p>${e.sol}</p></details>` : ''}</li>`; }).join('')}</ol>
      <div class="card row between gap"><div class="scorebar"><span><b class="mono">${correct}/${set.length}</b> certas${answered < set.length ? ` · ${set.length - answered} sem responder` : ''}</span><div class="track"><div style="width:${Math.round(100 * correct / set.length)}%"></div></div></div><button class="btn ghost" data-act="newset">Novo conjunto de questões</button></div>`;
  }

  function notesBody(s) {
    const d = Store.state.done[s.id], note = Store.state.notes[s.id]?.t || '', sc = Store.state.scores[s.id];
    const rating = notesBody.r ?? d?.r ?? 0;
    return `<section class="card"><h3>Como foi?</h3><p class="soft">De 1 (não entendi) a 5 (consigo explicar para alguém). Nota 1 ou 2 coloca a sessão na lista de reforço.</p>
      <div class="rating" role="radiogroup" aria-label="Nota de 1 a 5">${[1, 2, 3, 4, 5].map(n => `<button role="radio" aria-checked="${rating === n}" data-act="rate" data-v="${n}">${n}</button>`).join('')}</div>
      <label for="note"><b>Anotações</b></label><textarea id="note" rows="5" placeholder="O que ficou claro, o que ainda confunde, uma dúvida para pesquisar…">${esc(note)}</textarea>
      ${sc ? `<p class="soft small">Melhor resultado nos exercícios: ${sc.c}/${sc.n}${s.exam ? ' (' + Math.round(100 * sc.c / sc.n) + '%' + (sc.c / sc.n >= 0.7 ? ', fase dominada' : '') + ')' : ''}.</p>` : ''}
      <div class="row gap">${Store.isDone(s.id) ? `<button class="btn primary" data-act="finish">Atualizar registro</button><button class="btn ghost" data-act="undo">Desmarcar como feita</button>` : `<button class="btn primary" data-act="finish">Concluir sessão</button>`}</div></section>`;
  }

  // ---------- revisão espaçada ----------
  let revAnswers = {}, revJust = null;
  function viewReview(sid) {
    const s = byId[sid]; if (!s) { location.hash = '#/hoje'; return; }
    const step = Store.state.reviewed[sid] || 0;
    if (viewReview.last !== sid) { revAnswers = {}; viewReview.last = sid; }
    const set = [0, 1, 2].map(i => EX.make(s.gens[i % s.gens.length], EX.hash(sid + '|rev' + step + '|' + i), 1 + i));
    const all = set.every((e, i) => revAnswers[i]);
    $view.innerHTML = `<div class="sessionhead"><a class="icon-btn" href="#/hoje" aria-label="Voltar">${icon.back}</a><div class="grow"><small class="soft">Revisão ${step + 1} de 4</small><h1 class="h2">${esc(s.title)}</h1></div></div>
      <p class="soft">Três questões rápidas. Revisar no dia certo é o que faz a matéria ficar.</p>
      <ol class="exlist">${set.map((e, i) => { const a = revAnswers[i]; const input = e.ans.type === 'choice' ? `<div class="row gap">${e.ans.options.map(([v, l]) => `<button class="btn ghost" data-act="rchoose" data-i="${i}" data-v="${v}" ${a ? 'disabled' : ''}>${l}</button>`).join('')}</div>` : `<form class="row gap" data-rform="${i}"><label class="sr" for="rin${i}">Resposta</label><input id="rin${i}" autocomplete="off" value="${esc(a?.v || '')}" ${a ? 'disabled' : ''}><button class="btn" ${a ? 'disabled' : ''}>Conferir</button></form>`;
        return `<li class="ex ${a ? (a.ok ? 'ok' : 'no') : ''}${revJust === i ? ' just' : ''}"><span class="q">${e.q}</span>${input}${a ? `<p class="sol">${a.ok ? '✓ ' : '✗ '}${e.sol}</p>` : ''}</li>`; }).join('')}</ol>
      ${all ? `<div class="row gap"><button class="btn primary" data-act="revdone" data-v="${sid}">Marcar revisão como feita</button><a class="btn ghost" href="#/s/${sid}">Rever a sessão</a></div>` : ''}`;
    viewReview.set = set;
  }

  // ---------- progresso ----------
  function viewProg() {
    const tt = totals(), done = Object.entries(Store.state.done).filter(([, d]) => !d.removed);
    const ratings = done.map(([, d]) => d.r).filter(Boolean), avg = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1).replace('.', ',') : '–';
    const fisDone = sessions.filter(s => s.track === 'fis' && Store.isDone(s.id)).length;
    const exams = sessions.filter(s => s.exam).map(s => ({ s, sc: Store.state.scores[s.id] }));
    const weeks = []; for (let w = 1; w <= 39; w++) { const l = sessions.filter(s => s.track === 'mat' && s.week === w), r = l.map(s => Store.state.done[s.id]).filter(d => d && !d.removed && d.r); weeks.push({ w, n: l.filter(s => Store.isDone(s.id)).length, avg: r.length ? r.reduce((a, d) => a + d.r, 0) / r.length : 0 }); }
    $view.innerHTML = `<header class="pagehead"><h1>Progresso</h1></header>
      <div class="statgrid"><div class="card"><b class="mono bignum" data-count="${tt.matDone}">${tt.matDone}</b><small>sessões de matemática</small></div><div class="card"><b class="mono bignum"><span data-count="${fisDone}">${fisDone}</span>/18</b><small>de Fenômenos Mecânicos</small></div><div class="card"><b class="mono bignum">${hours(tt.mins)}</b><small>de estudo</small></div><div class="card"><b class="mono bignum">${avg}</b><small>nota média de entendimento</small></div><div class="card warm"><b class="mono bignum" data-count="${S.streak()}">${S.streak()}</b><small>dias de sequência</small></div></div>
      <div class="grid2"><div class="col">${phaseBars()}</div><div class="col">
        <section class="card"><h3>Semanas</h3><p class="soft small">Cada quadrado é uma semana: quanto mais claro, mais sessões feitas; o número é a nota média.</p><div class="weeks">${weeks.map(x => `<div class="wk${x.n >= 3 ? ' lit' : ''}" style="--f:${x.n / 6};--k:${x.w}" title="Semana ${x.w}: ${x.n}/6"><span class="mono">${x.w}</span><small>${x.avg ? x.avg.toFixed(1).replace('.', ',') : ''}</small></div>`).join('')}</div></section>
        <section class="card"><h3>Provas</h3><ul class="plain">${exams.map(({ s, sc }) => `<li><a href="#/s/${s.id}">${esc(s.title)}</a> <span class="mono soft">${sc ? Math.round(100 * sc.c / sc.n) + '%' + (sc.c / sc.n >= 0.7 ? ' ✓ dominada' : '') : '–'}</span></li>`).join('')}</ul></section>
      </div></div>`;
  }

  // ---------- ajustes ----------
  function viewAjustes() {
    const st = Store.state.settings, cfgOk = Sync.enabled();
    const dayBoxes = (key, sel) => `<div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<label class="chip"><input type="checkbox" data-days="${key}" value="${d}" ${sel.includes(d) ? 'checked' : ''}> ${WD[d].slice(0, 3)}</label>`).join('')}</div>`;
    const status = { off: 'Sincronização não configurada', signedout: 'Não conectado', ok: 'Sincronizado', syncing: 'Sincronizando…', error: 'Erro ao sincronizar', offline: 'Sem internet; sincroniza quando voltar' }[Sync.status];
    $view.innerHTML = `<header class="pagehead"><h1>Ajustes</h1></header>
      <section class="card"><h3>Sincronizar entre aparelhos</h3><p class="soft"><span class="syncdot ${Sync.status}"></span>${esc(status)}${Sync.user ? ' como ' + esc(Sync.user.email) : ''}.</p>
        ${!cfgOk ? '<p class="small soft">Falta colocar a URL e a chave do Supabase em js/config.js. Enquanto isso, o progresso fica salvo neste aparelho.</p>'
        : Sync.user ? `<div class="row gap"><button class="btn ghost" data-act="sync-now">Sincronizar agora</button><button class="btn ghost" data-act="signout">Sair</button></div>`
          : `<form class="row gap" data-form="login"><label class="sr" for="email">E-mail</label><input id="email" type="email" required placeholder="seu e-mail" autocomplete="email" value="${esc(loginEmail)}"><button class="btn primary">Enviar link de acesso</button></form>
          ${loginEmail ? `<p class="small soft">Enviamos um e-mail para ${esc(loginEmail)}. Toque no link dele neste aparelho. Se o app estiver instalado, abra o link no mesmo navegador em que você instalou (no Android, o Chrome).</p>` : '<p class="small soft">Você recebe um link por e-mail para entrar, sem senha.</p>'}`}</section>
      <section class="card"><h3>Cronograma</h3>
        <label for="start"><b>Data de início</b></label><input id="start" type="date" value="${st.start}">
        <p><b>Dias de matemática</b></p>${dayBoxes('matDays', st.matDays)}
        <p><b>Dias de Fenômenos Mecânicos</b></p>${dayBoxes('fisDays', st.fisDays)}</section>
      <section class="card"><h3>Instalar como aplicativo</h3><p class="soft">No Android (Chrome): menu ⋮ → <b>Instalar app</b>. No iPhone/iPad (Safari): botão Compartilhar → <b>Adicionar à Tela de Início</b>. No computador (Chrome ou Edge): ícone de instalar na barra de endereço.</p>${installEvt ? '<button class="btn primary" data-act="install">Instalar agora</button>' : ''}</section>
      <section class="card"><h3>Cópia de segurança</h3><div class="row gap"><button class="btn ghost" data-act="export">Baixar meu progresso</button><label class="btn ghost">Importar arquivo<input type="file" accept="application/json" data-act="import" hidden></label></div></section>
      <section class="card"><h3>Sobre os conteúdos</h3><p class="soft small">Os vídeos são de professores do YouTube (Professor Ferretto, Uai Física, Universo Narrado, Cibele Russo do ICMC-USP, 3Blue1Brown e outros), conferidos um a um. Fenômenos Mecânicos segue a ementa da UFABC (BCJ0204-15).</p></section>`;
  }

  // ---------- eventos ----------
  let installEvt = null, loginEmail = '';
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });

  function answer(s, i, v) {
    const set = currentSet(s), e = set[i]; if (!e || answers[i]) return;
    answers[i] = { v, ok: EX.check(e.ans, v) };
    const correct = set.filter((x, k) => answers[k]?.ok).length;
    if (Object.keys(answers).length === set.length) Store.score(s.id, { c: correct, n: set.length });
    justAns = i; rerenderTab(s); justAns = null;
    if (!s.exam) document.querySelector(`[data-form="${i + 1}"] input`)?.focus();
  }
  function rerenderTab(s, anim) { const b = document.getElementById('tabbody'); b.innerHTML = tabBody(s); math(b); document.querySelectorAll('[data-act="tab"]').forEach(x => x.setAttribute('aria-selected', x.dataset.v === tab)); placeSegs(); if (anim) swapIn(b); }
  const cur = () => byId[(location.hash.match(/#\/s\/(\w+)/) || [])[1]];

  document.addEventListener('submit', async e => {
    const f = e.target; e.preventDefault();
    if (f.dataset.form === 'login') { const em = f.querySelector('input').value.trim(); try { await Sync.signIn(em); loginEmail = em; toast('Link enviado para ' + em); viewAjustes(); } catch (err) { toast('Não deu: ' + err.message); } return; }
    if (f.dataset.form === 'code') { try { await Sync.verifyCode(loginEmail, f.querySelector('input').value.trim()); toast('Conectado'); } catch (err) { toast('Código inválido ou expirado'); } return; }
    if (f.dataset.form != null) return answer(cur(), +f.dataset.form, f.querySelector('input').value);
    if (f.dataset.rform != null) { const i = +f.dataset.rform, e2 = viewReview.set[i]; revAnswers[i] = { v: f.querySelector('input').value, ok: EX.check(e2.ans, f.querySelector('input').value) }; revJust = i; viewReview(viewReview.last); revJust = null; math($view); }
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) { const day = e.target.closest('[data-day]'); if (day) showDay(day.dataset.day); return; }
    const a = b.dataset.act, s = cur();
    if (a === 'tab') { tab = b.dataset.v; rerenderTab(s, true); }
    else if (a === 'track') { trilhaTrack = b.dataset.v; viewTrilha(); math($view); animateView(); }
    else if (a === 'choose') answer(s, +b.dataset.i, b.dataset.v);
    else if (a === 'newset') { salt++; answers = {}; rerenderTab(s, true); }
    else if (a === 'yt') { const f = b.parentElement; f.innerHTML = `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" title="Vídeo da aula" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>` + f.querySelector('figcaption').outerHTML; }
    else if (a === 'timer') { const t = timerGet(s.id); if (t.run) { t.el += Date.now() - t.run; t.run = null; stopTicker(); } else { t.run = Date.now(); startTicker(s.id); } timerSet(s.id, t); b.querySelector('small').textContent = t.run ? 'pausar' : 'iniciar'; b.classList.toggle('run', !!t.run); }
    else if (a === 'rate') { notesBody.r = +b.dataset.v; document.querySelectorAll('[data-act="rate"]').forEach(x => x.setAttribute('aria-checked', x === b)); }
    else if (a === 'finish') { const ms = elapsed(timerGet(s.id)), old = Store.state.done[s.id], rating = notesBody.r ?? old?.r ?? null;
      Store.note(s.id, document.getElementById('note').value); Store.complete(s.id, { rating, minutes: ms > 60000 ? Math.round(ms / 60000) : (old?.m || 60) }); notesBody.r = null; sessionStorage.removeItem(timerKey(s.id)); toast('Sessão concluída. Bom trabalho!'); location.hash = '#/hoje'; }
    else if (a === 'undo') { Store.undo(s.id); toast('Sessão desmarcada'); route(); }
    else if (a === 'rchoose') { const i = +b.dataset.i, e2 = viewReview.set[i]; revAnswers[i] = { v: b.dataset.v, ok: EX.check(e2.ans, b.dataset.v) }; revJust = i; viewReview(viewReview.last); revJust = null; math($view); }
    else if (a === 'revdone') { Store.reviewDone(b.dataset.v); toast('Revisão registrada'); location.hash = '#/hoje'; }
    else if (a === 'cal-prev' || a === 'cal-next') { let [y, m] = calCursor; m += a === 'cal-next' ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } calCursor = [y, m]; viewCal(); animateView(); }
    else if (a === 'export') { const blob = new Blob([Store.exportJSON()], { type: 'application/json' }); const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = 'progresso-' + S.today() + '.json'; l.click(); URL.revokeObjectURL(u); }
    else if (a === 'signout') Sync.signOut().then(() => viewAjustes());
    else if (a === 'sync-now') Sync.pull().then(() => toast('Sincronizado'));
    else if (a === 'install' && installEvt) { installEvt.prompt(); installEvt = null; }
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (el.id === 'start' && el.value) { Store.setSettings({ start: el.value }); toast('Data de início atualizada'); }
    if (el.dataset.days) { const key = el.dataset.days; const vals = [...document.querySelectorAll(`[data-days="${key}"]:checked`)].map(x => +x.value); Store.setSettings({ [key]: vals }); toast('Dias de estudo atualizados'); }
    if (el.dataset.act === 'import' && el.files[0]) el.files[0].text().then(t => { Store.importJSON(t); toast('Progresso importado'); route(); }).catch(err => toast('Arquivo inválido: ' + err.message));
  });
  document.addEventListener('input', e => { if (e.target.id === 'note') { clearTimeout(e.target._t); const s = cur(); e.target._t = setTimeout(() => Store.note(s.id, e.target.value), 800); } });

  Sync.listeners.add(() => { if (location.hash.startsWith('#/ajustes')) { viewAjustes(); } });
  // Quando chega progresso de outro aparelho, redesenha as telas de leitura.
  Store.on(() => { const r = (location.hash.replace(/^#\/?/, '') || 'hoje').split('/')[0]; renderNav(['s', 'r'].includes(r) ? 'trilha' : r); if (['hoje', 'trilha', 'calendario', 'progresso'].includes(r) && Sync.status === 'syncing') { route(); } });

  window.addEventListener('hashchange', route);
  function boot() { route(); Sync.init(); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
