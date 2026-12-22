// 🎭 COMPANION PICKER — Matt's idea (Dec 22, 2026): in Winter + Christmas mode the
// classic Christmas-special characters can be picked as the wandering companion
// INSTEAD of the cat, and they fill the Escape Room helper slot too.
// Settings → Every game → 🎭 Companion. Persisted in localStorage 'gss-companion'
// (same pattern as Season's 'gss-season').
// AVAILABILITY: character companions exist only while the seasonal theme resolves
// to Winter + Christmas (body.season-xmas). In every other mode the picker offers
// the Cat only and activeId() falls back to the Cat — but the stored choice is
// KEPT, so when Christmas mode returns the character comes back on its own.
// The Cat is the default and is rendered by the original code paths untouched:
// with the Cat selected (or this file removed), kitty.js / escape.js behave
// exactly as they did before this feature existed.
const Companion = {
  KEY: 'gss-companion',
  ORDER: ['cat', 'rudolph', 'grinch', 'heat', 'snow', 'charlie'],
  LABEL: {
    cat: '🐱 Cat',
    rudolph: '🦌 Rudolph',
    grinch: '💚 The Grinch',
    heat: '🔥 Heat Miser',
    snow: '❄️ Snow Miser',
    charlie: '📦 Charlie in the Box',
  },
  // the Grinch has no emoji of his own, so he is a little inline SVG in the same
  // flat style as kitty.js's elf / plane / sled (drawn facing right; the .kitty
  // travel flip aims him). Green face, hair tuft, kind grin — he is the REFORMED
  // Grinch: his heart grew, so he is never mean in any scene.
  GRINCH: `<svg viewBox="0 0 48 58"><path d="M15 58 L18 36 Q24 31 30 36 L33 58 Z" fill="#3e8e2f"/><path d="M18 40 L7 47" stroke="#3e8e2f" stroke-width="4.5" stroke-linecap="round"/><path d="M30 40 L39 34" stroke="#3e8e2f" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="24" cy="20" rx="11" ry="12" fill="#69b53f"/><path d="M16 13 Q17 4 21 8 Q23 0 26 7 Q29 2 31 9 Q32 5 33 12 Q24 8 16 13 Z" fill="#69b53f"/><ellipse cx="19.5" cy="18" rx="2.6" ry="3.4" fill="#ffd94d"/><ellipse cx="29" cy="18" rx="2.6" ry="3.4" fill="#ffd94d"/><circle cx="20.5" cy="18" r="1.3" fill="#26324a"/><circle cx="30" cy="18" r="1.3" fill="#26324a"/><path d="M15 14 L22 16 M33 14 L27 16" stroke="#2f6b21" stroke-width="1.8" stroke-linecap="round"/><circle cx="34.5" cy="23" r="2" fill="#5da338"/><path d="M16 27 Q25 34 33 25" fill="none" stroke="#2f6b21" stroke-width="2" stroke-linecap="round"/></svg>`,
  // a little tied sack (inline SVG) the Grinch carries at his side
  SACK: `<svg viewBox="0 0 24 30"><path d="M9.5 7 Q12 2.5 14.5 7 L13.4 9.5 Q20 12.5 20 19.5 Q20 28 12 28 Q4 28 4 19.5 Q4 12.5 10.6 9.5 Z" fill="#a67c44"/><path d="M9.5 7 Q12 9.5 14.5 7" fill="none" stroke="#7c5a2a" stroke-width="1.8" stroke-linecap="round"/></svg>`,

  // the saved preference ('cat' unless Matt picked a character)
  pref() {
    try { const v = localStorage.getItem(this.KEY); return this.ORDER.includes(v) ? v : 'cat'; } catch (e) { return 'cat'; }
  },
  xmasOn() { return document.body.classList.contains('season-xmas'); },
  // who actually performs right now: the stored character only in Christmas mode,
  // otherwise the Cat (the stored choice itself is never erased)
  activeId() { const p = this.pref(); return (p !== 'cat' && !this.xmasOn()) ? 'cat' : p; },
  isChar() { return this.activeId() !== 'cat'; },
  set(id, silent) {
    if (!this.ORDER.includes(id)) return;
    try { localStorage.setItem(this.KEY, id); } catch (e) {}
    // keep an open Settings screen's picker in step (it lists the Cat only
    // outside Christmas mode, so show who is actually performing there)
    const sel = document.getElementById('sCompanion');
    if (sel && sel.value !== this.activeId()) sel.value = this.activeId();
    if (!silent && typeof toast === 'function') toast(`🎭 Companion: ${this.LABEL[this.activeId()]}`);
  },
  // options for the Settings select: characters are offered only in Christmas mode
  options() {
    const ids = this.xmasOn() ? this.ORDER : ['cat'];
    return ids.map(id => [id, this.LABEL[id]]);
  },

  // ---- facing: which way does this companion's head point? ----
  // Same canvas-ink test kitty.js uses for 🐈 (the head side carries more ink in
  // the top third), run per emoji and cached. Front-facing faces and the SVG
  // Grinch (drawn facing right) simply report true — a flip is harmless on them.
  _face: {},
  facing(id) {
    if (id in this._face) return this._face[id];
    let r = true;
    if (id === 'rudolph') r = this._detect('🦌');
    return (this._face[id] = r);
  },
  _detect(emoji) {
    try {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      g.font = '56px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textBaseline = 'top'; g.fillText(emoji, 2, 2);
      const d = g.getImageData(0, 0, 64, 64).data; let sx = 0, n = 0, minY = 64, maxY = 0;
      for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
      const top = minY + (maxY - minY) / 3; let cx = 0, cn = 0;
      for (let y = minY; y < top; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { sx += x; n++; }
      for (let y = minY; y <= maxY; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { cx += x; cn++; }
      return n && cn ? sx / n > cx / cn : true;
    } catch (e) { return true; }
  },

  // ---- the body markup that goes inside .k-body (kitty.js and escape.js) ----
  // Cat is NOT handled here — the original cat markup (emoji span + coat filter +
  // Santa hat) stays in kitty.js / escape.js exactly as it was.
  bodyHTML(id) {
    switch (id) {
      case 'rudolph': return `<span class="k-emoji">🦌</span><span class="k-nose"></span>`;
      case 'grinch': return `<span class="k-svg">${this.GRINCH}</span><span class="k-sack">${this.SACK}</span>`;
      case 'heat': return `<span class="k-emoji">🥵</span><span class="k-flames">🔥</span>`;
      case 'snow': return `<span class="k-emoji">🥶</span>`;
      case 'charlie': return `<span class="k-charlie"><span class="k-ch-head">😲</span><span class="k-ch-box">📦</span></span>`;
      default: return `<span class="k-emoji">🐈</span>`;
    }
  },

  // ---- 🔥❄️ the Miser duel (Christmas mode): Heat Miser and Snow Miser face off
  // from opposite sides and lob fireballs / snowflakes that collide mid-screen in
  // a little burst. Three volleys; both leave unharmed and pleased with themselves.
  // If the wandering companion IS one of the Misers, he duels from his own side and
  // the other Miser shows up as the guest actor; any other companion sits at the
  // corner and watches. Calm motion: no flying shots — the duelists fade in, the
  // burst gently fades in and out at centre, and everyone fades away.
  // Driven entirely through kitty.js visit() helpers (go/pose/prop/track/sleep/alive).
  async duel(h) {
    const { comp, layer, go, pose, prop, track, sleep, alive, W, corner, exit, curX } = h;
    const calm = document.body.classList.contains('motion-calm');
    const Lx = Math.round(W * 0.20), Rx = Math.round(W * 0.70), Cx = Math.round((Lx + Rx) / 2);
    const heatMain = comp === 'heat', snowMain = comp === 'snow';
    const mkActor = (id, spot, fromX) => {
      const a = document.createElement('div');
      a.className = 'kitty k-actor comp-' + id + (this.facing(id) ? ' face-r' : ' face-l');
      a.innerHTML = `<span class="k-body">${this.bodyHTML(id)}</span>`;
      a.style.setProperty('--dir', 1);
      a.style.setProperty('--kx', fromX + 'px');
      if (calm) a.style.opacity = '0';
      layer.appendChild(a); track(a);
      return { el: a, spot };
    };
    const bring = async (actor, ms) => {
      actor.el.classList.add('walk');
      if (calm) { actor.el.style.transition = 'opacity .5s ease'; void actor.el.offsetWidth; actor.el.style.opacity = '1'; actor.el.style.setProperty('--kx', actor.spot + 'px'); await sleep(550); }
      else { actor.el.style.transition = `transform ${ms}ms linear`; void actor.el.offsetWidth; actor.el.style.setProperty('--kx', actor.spot + 'px'); await sleep(ms); }
      actor.el.classList.remove('walk');
    };
    const sendOff = async actor => {
      if (calm) { actor.el.style.transition = 'opacity .5s ease'; actor.el.style.opacity = '0'; await sleep(520); }
      else {
        actor.el.classList.add('run');
        const out = actor.spot <= Cx ? -110 : W + 30;
        actor.el.style.transition = 'transform 900ms linear'; void actor.el.offsetWidth;
        actor.el.style.setProperty('--kx', out + 'px'); await sleep(920);
      }
      actor.el.remove();
    };
    let heat = null, snow = null;
    if (heatMain) { await go(Lx, 210, 'run'); if (!alive()) return; snow = mkActor('snow', Rx, W + 20); await bring(snow, 1050); }
    else if (snowMain) { await go(Rx, 210, 'run'); if (!alive()) return; heat = mkActor('heat', Lx, -100); await bring(heat, 1050); }
    else {
      await go(corner, 130); if (!alive()) return; await pose('sit', 60);
      heat = mkActor('heat', Lx, -100); snow = mkActor('snow', Rx, W + 20);
      await Promise.all([bring(heat, 1100), bring(snow, 1100)]);
    }
    if (!alive()) return;
    const heatX = () => heatMain ? curX() : Lx, snowX = () => snowMain ? curX() : Rx;
    const bounce = async () => {
      [heat, snow].forEach(a => a && a.el.classList.add('bat'));
      if (heatMain || snowMain) pose('bat', 10);
      await sleep(480); if (!alive()) return;
      [heat, snow].forEach(a => a && a.el.classList.remove('bat'));
      if (heatMain || snowMain) pose('sit', 10);
    };
    for (let v = 0; v < 3 && alive(); v++) {
      if (calm) {
        const b = prop('k-burst calm', '💥', Cx - 8);
        requestAnimationFrame(() => { b.style.opacity = '1'; });
        await sleep(650); if (!alive()) return;
        b.style.opacity = '0'; await sleep(450); if (!alive()) return;
        b.remove();
      } else {
        const f = prop('k-shot', '🔥', heatX() + 34), s = prop('k-shot', '❄️', snowX() - 6);
        f.style.transition = s.style.transition = 'transform .55s linear'; void f.offsetWidth;
        f.style.transform = `translateX(${Cx - heatX() - 42}px)`;
        s.style.transform = `translateX(${Cx - snowX() - 2}px)`;
        await sleep(580); if (!alive()) return;
        f.remove(); s.remove();
        const b = prop('k-burst', '💥', Cx - 8); setTimeout(() => b.remove(), 600);
        await bounce(); if (!alive()) return;
        await sleep(300);
      }
    }
    if (!alive()) return;
    const offs = [];
    if (heat) offs.push(sendOff(heat));
    if (snow) offs.push(sendOff(snow));
    await Promise.all(offs); if (!alive()) return;
    await go(exit, 200, 'run');
  },
};
