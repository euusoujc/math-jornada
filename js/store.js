// Estado do estudo, cronograma e sincronização.
// O estado foi pensado para ser mesclado sem conflito: cada sessão concluída, nota ou
// revisão carrega sua própria data de alteração, e a mescla fica com a mais recente.
(function () {
  const CFG = window.APP_CONFIG;
  const { sessions } = window.CURRICULUM;
  const KEY = 'basecalculo.state.v1';
  const REVIEW_STEPS = [1, 3, 7, 21];

  // ---------- datas (sempre no fuso do aparelho) ----------
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
  const today = () => ymd(new Date());
  const dow = s => parse(s).getDay();

  const blank = () => ({ v: 1, done: {}, reviewed: {}, notes: {}, scores: {}, settings: { start: CFG.START_DATE, matDays: CFG.MAT_DAYS, fisDays: CFG.FIS_DAYS, at: 0 } });
  let state = load();
  const listeners = new Set();

  function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...blank(), ...s, settings: { ...blank().settings, ...s.settings } }; } catch (e) { /* estado novo */ } return blank(); }
  function save(push = true) { localStorage.setItem(KEY, JSON.stringify(state)); listeners.forEach(f => f()); if (push) Sync.schedulePush(); }

  function mergeMap(a = {}, b = {}) { const out = { ...a }; for (const k in b) if (!out[k] || (b[k].at || 0) > (out[k].at || 0)) out[k] = b[k]; return out; }
  function merge(a, b) {
    const reviewed = { ...a.reviewed }; for (const k in b.reviewed || {}) reviewed[k] = Math.max(reviewed[k] || 0, b.reviewed[k]);
    return { v: 1, done: mergeMap(a.done, b.done), reviewed, notes: mergeMap(a.notes, b.notes), scores: mergeMap(a.scores, b.scores), settings: (b.settings?.at || 0) > (a.settings?.at || 0) ? b.settings : a.settings };
  }

  // ---------- ações ----------
  const now = () => Date.now();
  const Store = {
    get state() { return state; },
    on(f) { listeners.add(f); return () => listeners.delete(f); },
    complete(sid, { rating, minutes, score }) { state.done[sid] = { d: today(), r: rating, m: minutes, at: now() }; if (score) state.scores[sid] = { ...score, at: now() }; save(); },
    undo(sid) { state.done[sid] = { ...state.done[sid], removed: true, at: now() }; save(); },
    isDone(sid) { const d = state.done[sid]; return !!d && !d.removed; },
    note(sid, t) { state.notes[sid] = { t, at: now() }; save(); },
    score(sid, score) { const old = state.scores[sid]; if (!old || score.c >= old.c) { state.scores[sid] = { ...score, at: now() }; save(); } },
    reviewDone(sid) { state.reviewed[sid] = (state.reviewed[sid] || 0) + 1; save(); },
    setSettings(patch) { state.settings = { ...state.settings, ...patch, at: now() }; save(); },
    replace(s) { state = merge(blank(), s); save(); },
    exportJSON() { return JSON.stringify(state, null, 1); },
    importJSON(txt) { const s = JSON.parse(txt); if (s.v !== 1) throw new Error('arquivo inválido'); state = merge(state, s); save(); },
    mergeRemote(remote) { const before = JSON.stringify(state); state = merge(state, remote || {}); const changed = JSON.stringify(state) !== before; save(false); return changed; },
    reset() { state = blank(); save(); },
  };

  // ---------- cronograma ----------
  // A fila de sessões pendentes de cada trilha é distribuída nos próximos dias de estudo.
  // Um dia em que você já concluiu uma sessão daquela trilha conta como preenchido.
  function plan() {
    const t = today(), set = state.settings;
    const start = set.start > t ? set.start : t;
    const doneOn = {}; // data -> [sid]
    for (const sid in state.done) { const d = state.done[sid]; if (!d.removed) (doneOn[d.d] = doneOn[d.d] || []).push(sid); }
    const byDate = {}, dateOf = {};
    for (const track of ['mat', 'fis']) {
      const queue = sessions.filter(s => s.track === track && !Store.isDone(s.id));
      const days = track === 'mat' ? set.matDays : set.fisDays;
      if (!days.length) continue;
      let d = start, guard = 0;
      while (queue.length && guard++ < 2000) {
        const filledToday = d === t && (doneOn[t] || []).some(id => id[0] === track[0]);
        if (days.includes(dow(d)) && !filledToday) { const s = queue.shift(); (byDate[d] = byDate[d] || []).push(s.id); dateOf[s.id] = d; }
        d = addDays(d, 1);
      }
    }
    return { byDate, dateOf, doneOn };
  }

  function reviewsDue() {
    const t = today(), out = [];
    for (const sid in state.done) {
      const d = state.done[sid]; if (d.removed) continue;
      const s = sessions.find(x => x.id === sid); if (!s || s.review || s.exam || !s.gens) continue;
      const step = state.reviewed[sid] || 0; if (step >= REVIEW_STEPS.length) continue;
      const due = addDays(d.d, REVIEW_STEPS[step]);
      if (due <= t) out.push({ sid, due, step });
    }
    return out.sort((a, b) => a.due < b.due ? -1 : 1);
  }

  function streak() {
    const studied = new Set(Object.values(state.done).filter(d => !d.removed).map(d => d.d));
    const days = new Set([...state.settings.matDays, ...state.settings.fisDays]);
    let d = today(), n = 0;
    if (!studied.has(d)) d = addDays(d, -1);
    for (let i = 0; i < 400; i++) {
      if (studied.has(d)) n++;
      else if (days.has(dow(d))) break; // dia de folga não quebra a sequência
      d = addDays(d, -1);
    }
    return n;
  }

  // ---------- sincronização (Supabase) ----------
  const Sync = {
    client: null, user: null, status: 'off', timer: null, listeners: new Set(),
    enabled() { return !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase); },
    set(st) { this.status = st; this.listeners.forEach(f => f(st)); },
    async init() {
      if (!this.enabled()) { this.set('off'); return; }
      this.client = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit' } });
      const { data } = await this.client.auth.getSession();
      this.user = data.session?.user || null;
      this.client.auth.onAuthStateChange((_e, session) => { const was = this.user?.id; this.user = session?.user || null; if (this.user && this.user.id !== was) this.pull(); this.set(this.user ? 'ok' : 'signedout'); });
      this.set(this.user ? 'ok' : 'signedout');
      if (this.user) await this.pull();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') this.pull(); });
      window.addEventListener('online', () => this.pull());
    },
    async signIn(email) {
      const redirect = location.origin + location.pathname;
      const { error } = await this.client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect } });
      if (error) throw error;
    },
    async verifyCode(email, token) {
      const { error } = await this.client.auth.verifyOtp({ email, token, type: 'email' });
      if (error) throw error;
    },
    async signOut() { await this.client.auth.signOut(); this.user = null; this.set('signedout'); },
    async pull() {
      if (!this.client || !this.user || !navigator.onLine) return;
      this.set('syncing');
      const { data, error } = await this.client.from('progress').select('data').eq('user_id', this.user.id).maybeSingle();
      if (error) { this.set('error'); return; }
      Store.mergeRemote(data?.data);
      await this.push();
    },
    schedulePush() { if (!this.user) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 1500); },
    async push() {
      if (!this.client || !this.user) return;
      if (!navigator.onLine) { this.set('offline'); return; }
      this.set('syncing');
      const { error } = await this.client.from('progress').upsert({ user_id: this.user.id, data: state, updated_at: new Date().toISOString() });
      this.set(error ? 'error' : 'ok');
    },
  };

  window.Store = Store;
  window.Sync = Sync;
  window.Sched = { plan, reviewsDue, streak, today, addDays, parse, ymd, dow, REVIEW_STEPS };
})();
