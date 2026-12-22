// 🎄 SEASONAL THEMES — an additive layer on top of the Classic / Playful looks.
// Modes: Auto · Winter + Christmas · Winter · Cozy Cats · Off.
// OFF BY DEFAULT in spirit: with the mode Off (or this file removed), the app is
// exactly the app of Dec 21, 2026 — every seasonal style in styles.css is keyed
// off the body classes this file sets (season-winter / season-xmas / season-cats),
// and this file changes nothing else. The mode is Matt's in-room failsafe switch:
// Settings → Every game → 🎄 Seasonal theme, or the ❄ header button (tap to cycle).
// Persisted in localStorage key 'gss-season'. Auto = Winter + Christmas through
// Dec 26 local time, Winter only from Dec 27 (re-checked every minute).
const Season = {
  KEY: 'gss-season',
  MODES: ['auto', 'xmas', 'winter', 'cats', 'off'],
  LABEL: { auto: '✨ Auto (seasonal)', xmas: '🎄 Winter + Christmas', winter: '❄️ Winter', cats: '🐾 Cozy Cats', off: 'Off' },
  ICON: { auto: '❄️', xmas: '🎄', winter: '❄️', cats: '🐾', off: '❄️' },
  _resolved: null, _wired: false,

  // the saved preference ('auto' unless Matt picked something)
  pref() {
    try { const v = localStorage.getItem(this.KEY); return this.MODES.includes(v) ? v : 'auto'; } catch (e) { return 'auto'; }
  },
  // what the preference means right now: 'xmas' | 'winter' | 'cats' | 'off'
  resolved() {
    const p = this.pref();
    if (p !== 'auto') return p;
    const n = new Date();
    return (n.getMonth() === 11 && n.getDate() <= 26) ? 'xmas' : 'winter';
  },
  set(mode, silent) {
    if (!this.MODES.includes(mode)) return;
    try { localStorage.setItem(this.KEY, mode); } catch (e) {}
    this.apply(true);
    if (!silent && typeof toast === 'function') {
      const r = this.resolved();
      toast(mode === 'auto'
        ? `🎄 Seasonal theme: Auto — showing ${r === 'xmas' ? 'Winter + Christmas' : this.LABEL[r] || r}`
        : `🎄 Seasonal theme: ${this.LABEL[mode]}`);
    }
  },
  cycle() { const next = this.MODES[(this.MODES.indexOf(this.pref()) + 1) % this.MODES.length]; this.set(next); },

  apply(animate) {
    const r = this.resolved();
    this._resolved = r;
    const b = document.body;
    if (animate) { b.classList.add('season-switch'); setTimeout(() => b.classList.remove('season-switch'), 750); }
    b.classList.toggle('season-winter', r === 'winter' || r === 'xmas');
    b.classList.toggle('season-xmas', r === 'xmas');
    b.classList.toggle('season-cats', r === 'cats');
    b.dataset.season = r;
    // ❄️ snow: winter modes get the richer seasonal snowfall; anything else
    // hands the snow layer back to Matt's own Falling snow setting.
    if (typeof Snow !== 'undefined') {
      if (r === 'winter' || r === 'xmas') { Snow.boost = true; Snow.set(true); }
      else { Snow.boost = false; Snow.set(!!(typeof App !== 'undefined' && App.data && App.data.settings.snow)); }
    }
    // header button face follows the mode
    const btn = document.getElementById('seasonBtn');
    if (btn) {
      btn.textContent = this.ICON[this.pref()];
      btn.title = `Seasonal theme: ${this.LABEL[this.pref()]} — tap to change`;
      btn.classList.toggle('off', this.pref() === 'off');
    }
    // keep an open Settings screen's picker in step
    const sel = document.getElementById('sSeason');
    if (sel && sel.value !== this.pref()) sel.value = this.pref();
  },

  init() {
    if (this._wired) { this.apply(false); return; }
    this._wired = true;
    const btn = document.getElementById('seasonBtn');
    if (btn) btn.addEventListener('click', e => { e.stopPropagation(); this.cycle(); });
    this.apply(false);
    // Auto retires Christmas by itself overnight Dec 26 → 27 (and picks it up Dec 1)
    setInterval(() => { if (this.pref() === 'auto' && this.resolved() !== this._resolved) this.apply(true); }, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && this.pref() === 'auto' && this.resolved() !== this._resolved) this.apply(true); });
  },
};
