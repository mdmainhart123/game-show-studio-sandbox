// 🐈 Wandering cat — a little buddy who pops in now and then along the bottom of the screen.
// He trots, chases a butterfly, bats a ball of yarn, snacks from a bowl or naps in a corner —
// and now and then flies by in a little plane, rides a sled, or chases an elf across the screen.
// SAFE BY DESIGN: the whole layer ignores taps/clicks (pointer-events: none), stays in front of
// everything (topmost layer), and NEVER fades or dims — his opacity is locked at 1, fully present
// for the whole crossing (Matt, Dec 22, 2026: the old fade-over-tappable-things behavior read as
// flicker and "not in the foreground" on the card-dense home screen, so it was removed outright).
// Movement is transform-based (translateX), never `left`, so crossings composite on the GPU
// instead of repainting every frame. Silent. Hidden in print.
// Settings → Every game → Wandering cat. (To remove completely: say "REVERT CAT".)
const Kitty = {
  layer: null, run: 0, wait: null, busy: false,
  COATS: [
    { name: 'orange tabby', f: 'none' },
    { name: 'gray', f: 'grayscale(1) brightness(1.15)' },
    { name: 'black', f: 'grayscale(1) brightness(.42) contrast(1.2)' },
    { name: 'cream', f: 'sepia(.35) saturate(.55) brightness(1.18)' },
    { name: 'ginger', f: 'saturate(1.6) hue-rotate(-8deg)' },
  ],
  // 🎄 SEASON: a little Santa hat (inline SVG) worn in Winter + Christmas mode —
  // by this cat in his ground scenes, and by the Escape Room helper cat (escape.js).
  HAT: `<svg viewBox="0 0 64 48"><path d="M10 33 C12 16 26 6 40 8 C50 9.5 55 15 53 22 L44 26 C45 20 40 17 33 17.5 C22 18.5 16 24 15 33 Z" fill="#d8344c"/><circle cx="52" cy="24" r="6.5" fill="#ffffff"/><rect x="4" y="31" width="48" height="9.5" rx="4.75" fill="#ffffff"/></svg>`,
  set(on) { on ? this.start() : this.stop(); },
  // phones (small screens) get no wandering cat; the smartboard and computers keep him
  phone() { return matchMedia('(max-width: 760px), (max-height: 500px)').matches; },
  // touch screens (iPhone/iPad Safari) can drop a CSS colour filter on an emoji for a frame,
  // which looks like flicker, so touch screens always get the plain orange tabby
  coat() { return matchMedia('(pointer: coarse)').matches ? this.COATS[0] : this.COATS[Math.floor(Math.random() * this.COATS.length)]; },
  // which way does this device's 🐈 emoji face? (the head side has more ink in the top third)
  facesRight: null,
  detectFacing() {
    try {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      g.font = '56px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; g.textBaseline = 'top'; g.fillText('🐈', 2, 2);
      const d = g.getImageData(0, 0, 64, 64).data; let sx = 0, n = 0, minY = 64, maxY = 0;
      for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
      const top = minY + (maxY - minY) / 3; let cx = 0, cn = 0;
      for (let y = minY; y < top; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { sx += x; n++; }
      for (let y = minY; y <= maxY; y++) for (let x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 40) { cx += x; cn++; }
      return n && cn ? sx / n > cx / cn : false;
    } catch (e) { return false; }
  },
  start() {
    if (this.layer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (this.facesRight === null) this.facesRight = this.detectFacing();
    const L = this.layer = document.createElement('div');
    L.id = 'kittyLayer'; L.setAttribute('aria-hidden', 'true');
    document.body.appendChild(L);
    this.schedule(3000 + Math.random() * 5000);
  },
  stop() {
    this.run++; clearTimeout(this.wait); this.busy = false;
    this.layer?.remove(); this.layer = null;
  },
  schedule(ms) { clearTimeout(this.wait); this.wait = setTimeout(() => this.visit(), ms); },

  // ---------- one visit: enter, do a little scene, leave ----------
  async visit(force) {
    if (!this.layer || this.busy) return;
    if (document.hidden) return this.schedule(5000);
    if (this.phone()) return this.schedule(10000);   // 📱 no wandering cat on phones (iPhone Safari made him flicker)
    this.busy = true; const id = ++this.run;
    const L = this.layer, W = innerWidth;
    const coat = this.coat();
    // 🎭 COMPANION (companion.js): in Winter + Christmas mode a picked character
    // performs this visit instead of the cat. With the Cat picked (the default),
    // comp is 'cat' and every line below is the original cat behaviour, unchanged.
    const comp = (typeof Companion !== 'undefined') ? Companion.activeId() : 'cat';
    const isCat = comp === 'cat';
    const faceR = isCat ? this.facesRight : Companion.facing(comp);
    this.curFacing = faceR;
    // class suffix re-applied by go()/pose() (they rewrite className): carries the
    // companion's glow/face classes; '' for the cat, so his classes stay identical
    const cls = isCat ? '' : ` comp-${comp} ${faceR ? 'face-r' : 'face-l'}`;
    const cat = document.createElement('div'); cat.className = 'kitty' + cls;
    // the emoji sits in its own .k-emoji span so the coat filter tints the cat only —
    // the Santa hat lives on .k-body itself and stays red whatever coat he wears
    cat.innerHTML = isCat
      ? `<span class="k-body"><span class="k-emoji" style="filter:${coat.f}">🐈</span></span>`
      : `<span class="k-body">${Companion.bodyHTML(comp)}</span>`;
    // 🎄 SEASON: in Winter + Christmas mode he wears his Santa hat in the ground
    // scenes (the plane/sled rigs replace innerHTML, so he goes bare-headed up there).
    // The hat is a child of .k-body — the very element that bobs, tilts and squashes —
    // so hat and head move as ONE unit (Dec 22, 2026 fix: as a child of .kitty it only
    // shared the flip, while the head bobbed underneath it → it floated and slid).
    // Seating (Dec 22, 2026, third pass — the standing state): the hat is sized/
    // seated in styles.css (.85em wide, top .05em, rotate -16deg) so it DRAPES:
    // brim band across the crown, cone tipped back toward the tail. The left
    // offsets below put the hat's mass over the REAR half of the head (back
    // from the first seating's 47%/0%, which centered it on the head and —
    // with the smaller, higher hat — read as a visor in Matt's smartboard
    // photo). A second pass (bigger/lower seat + a --hatflip pom mirror) was
    // reverted the same day at Matt's direction; do not re-apply THAT one —
    // this third pass has no mirror and different values throughout (see
    // BUILD_NOTES.md, "Hat re-seating #3").
    if (isCat && document.body.classList.contains('season-xmas')) {
      const h = document.createElement('span');
      h.className = 'k-hat'; h.innerHTML = this.HAT;
      h.style.left = this.facesRight ? '32%' : '5%';
      cat.querySelector('.k-body').appendChild(h);
    }
    L.appendChild(cat);
    const alive = () => id === this.run && this.layer;
    const props = [];
    const prop = (cls, html, x) => { const p = document.createElement('div'); p.className = 'k-prop ' + cls; p.innerHTML = html; p.style.left = x + 'px'; L.appendChild(p); props.push(p); return p; };
    // 🚀 vehicle rigs (plane + sled): an inline-SVG vehicle drawn facing right, flipped here to
    // match the cat emoji's own facing (this.facesRight), so nose and cat always point the same
    // way; the .kitty flip in place() then aims the whole rig at the direction of travel.
    const rig = svg => `<span class="k-rig" style="transform:scaleX(${faceR ? 1 : -1})">${svg}</span><span class="k-body" style="filter:${coat.f}">🐈</span>`;
    const PLANE = `<svg viewBox="0 0 132 52"><path d="M15 23 L5 5 L21 5 L29 21 Z" fill="#2f6fd0"/><path d="M6 34 Q8 24 30 21 L88 18 Q112 18 122 26 Q112 33 88 34 L28 36 Q10 36 6 34 Z" fill="#3d8bff"/><ellipse cx="86" cy="19" rx="10" ry="5" fill="#dff1ff"/><path d="M56 30 L44 46 L63 46 L73 31 Z" fill="#2f6fd0"/><circle cx="124" cy="26" r="3.5" fill="#ffd23f"/><g class="k-propeller"><ellipse cx="126" cy="26" rx="3" ry="14" fill="#26324a"/><ellipse cx="126" cy="26" rx="14" ry="3" fill="#26324a" opacity=".5"/></g></svg>`;
    const SLED = `<svg viewBox="0 0 132 44"><path d="M4 37 Q66 43 110 37 Q126 35 125 24" fill="none" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M30 38 L30 29 M66 40 L66 30 M100 37 L100 29" stroke="#8a5a2b" stroke-width="4"/><rect x="16" y="23" width="96" height="6" rx="3" fill="#d23b4e"/><path d="M17 23 L13 9 L23 9 L26 23 Z" fill="#d23b4e"/><circle cx="33" cy="17" r="8" fill="#1fb866"/><path d="M33 9 Q36 3 42 5" fill="none" stroke="#1fb866" stroke-width="3"/></svg>`;
    // 🧝 a generic festive elf (inline SVG, drawn facing right) for the chase scene
    const ELF = `<svg viewBox="0 0 48 58"><path d="M22 43 L13 53" stroke="#1d7a44" stroke-width="5" stroke-linecap="round"/><path d="M27 43 L37 51" stroke="#1d7a44" stroke-width="5" stroke-linecap="round"/><ellipse cx="11" cy="55" rx="4.5" ry="2.6" fill="#d23b4e"/><ellipse cx="39" cy="53" rx="4.5" ry="2.6" fill="#d23b4e"/><path d="M17 28 L8 35" stroke="#f2c79b" stroke-width="4.5" stroke-linecap="round"/><path d="M31 28 L40 33" stroke="#f2c79b" stroke-width="4.5" stroke-linecap="round"/><path d="M16 25 Q24 20 32 25 L34 44 Q24 48 14 44 Z" fill="#e8475f"/><rect x="14.5" y="36" width="19" height="5" fill="#26324a"/><rect x="21.5" y="36" width="5" height="5" fill="#ffd23f"/><circle cx="24" cy="14" r="8" fill="#f2c79b"/><path d="M16.5 12 L8 8.5 L16 17 Z" fill="#f2c79b"/><path d="M16 10 Q9 -3 1 3 Q11 5 14.5 12.5 Z" fill="#1fb866"/><rect x="14.5" y="8.5" width="19" height="4.5" rx="2.2" fill="#ffffff"/><circle cx="2.5" cy="3.5" r="3" fill="#ffd23f"/></svg>`;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    let x, dir;
    const place = () => { cat.style.setProperty('--kx', x + 'px'); cat.style.setProperty('--dir', faceR ? -dir : dir); };
    // walk/run to a spot at a given speed (px per second) — transform-based, GPU-composited
    const go = async (to, speed = 110, mode = 'walk') => {
      dir = to > x ? -1 : 1; cat.className = 'kitty ' + mode + cls; place();
      const dist = Math.abs(to - x), ms = dist / speed * 1000;
      cat.style.transition = `transform ${ms}ms linear`; void cat.offsetWidth;
      x = to; place(); await sleep(ms);
      cat.style.transition = 'none';
    };
    const pose = (p, ms) => { cat.className = 'kitty ' + p + cls; return sleep(ms); };

    const fromLeft = Math.random() < 0.5, off = 90;
    x = fromLeft ? -off : W + 10; dir = fromLeft ? -1 : 1; place();
    const exit = fromLeft ? W + 20 : -off - 20;
    const mid = Math.round(W * (0.3 + Math.random() * 0.4));
    const corner = fromLeft ? W - 110 : 30;
    const scenes = ['stroll', 'butterfly', 'yarn', 'snack', 'nap', 'stroll', 'plane', 'elfchase', 'sled'];
    // 🎄 SEASON: Christmas mode adds the gift-drop scene and extra festive crossings
    if (document.body.classList.contains('season-xmas')) scenes.push('gift', 'elfchase', 'sled');
    // 🎭 COMPANION: a character companion skips the cat's vehicle rigs (the plane
    // and sled are built around the cat) and gets its own signature scene plus,
    // in Christmas mode, the gift drop, the elf chase and the Miser duel.
    if (!isCat) {
      const sig = { rudolph: 'fog', grinch: 'sneak', heat: 'melt', snow: 'frost', charlie: 'pop' }[comp];
      scenes.length = 0;
      scenes.push('stroll', 'butterfly', 'yarn', 'snack', 'nap', 'stroll', 'elfchase', sig, sig);
      if (document.body.classList.contains('season-xmas')) scenes.push('gift', 'duel');
    }
    const scene = force || scenes[Math.floor(Math.random() * scenes.length)];
    try {
      if (scene === 'stroll') {
        await go(mid, 100); if (!alive()) return;
        await pose('sit', 2200); if (!alive()) return;
        await pose('groom', 2400); if (!alive()) return;
        await go(exit, 120);
      } else if (scene === 'butterfly') {
        const b = prop('k-fly', '🦋', fromLeft ? -40 : W);
        const bdx = fromLeft ? (W + 100) : -(W + 80);
        b.style.transition = 'transform 5.5s linear'; void b.offsetWidth; b.style.transform = `translateX(${bdx}px)`;
        await sleep(700); if (!alive()) return;
        await go(exit, 230, 'run');
      } else if (scene === 'yarn') {
        const yx = mid + (fromLeft ? 60 : -60);
        const y = prop('k-yarn', '🧶', yx);
        await go(mid, 110); if (!alive()) return;
        for (let i = 0; i < 3 && alive(); i++) {
          await pose('bat', 650); if (!alive()) return;
          const nx = yx + (fromLeft ? 1 : -1) * (40 + i * 30);
          y.style.transition = 'transform .7s cubic-bezier(.2,.8,.3,1)';
          y.style.transform = `translateX(${nx - yx}px) rotate(${(fromLeft ? 1 : -1) * 360 * (i + 1)}deg)`;
          await go(nx - (fromLeft ? 60 : -60), 160, 'walk'); if (!alive()) return;
        }
        await pose('sit', 1500); if (!alive()) return;
        y.style.transition = 'transform 1.6s ease-in'; y.style.transform = `translateX(${exit - yx}px) rotate(${(fromLeft ? 1 : -1) * 1800}deg)`;
        await go(exit, 200, 'run');
      } else if (scene === 'snack') {
        const bx = fromLeft ? W - 74 : 16;
        prop('k-bowl', `<svg viewBox="0 0 120 70"><g><circle cx="38" cy="30" r="8" fill="#b5651d"/><circle cx="56" cy="24" r="8" fill="#c97a2b"/><circle cx="74" cy="28" r="8" fill="#a0522d"/><circle cx="86" cy="32" r="7" fill="#d98c3a"/><circle cx="48" cy="33" r="7" fill="#a0522d"/></g><path d="M8 34 H112 L100 64 Q98 68 92 68 H28 Q22 68 20 64 Z" fill="#e8475f"/><rect x="4" y="30" width="112" height="9" rx="4.5" fill="#ff6b81"/></svg>`, bx);
        await go(fromLeft ? bx - 58 : bx + 58, 110); if (!alive()) return;
        cat.classList.add('eat'); cat.className = 'kitty eat' + cls;
        for (let i = 0; i < 4 && alive(); i++) { const n = prop('k-nom', 'nom', (fromLeft ? bx - 20 : bx + 40) + Math.random() * 20); setTimeout(() => n.remove(), 1400); await sleep(900); }
        if (!alive()) return;
        await pose('groom', 1800); if (!alive()) return;
        dir = fromLeft ? 1 : -1;
        await go(fromLeft ? -off - 20 : W + 20, 120);
      } else if (scene === 'nap') {
        await go(corner, 100); if (!alive()) return;
        await pose('sit', 1200); if (!alive()) return;
        cat.className = 'kitty nap' + cls;
        for (let i = 0; i < 6 && alive(); i++) { const z = prop('k-z', 'z', corner + 30 + Math.random() * 16); setTimeout(() => z.remove(), 2600); await sleep(1300); }
        if (!alive()) return;
        await pose('stretch', 1300); if (!alive()) return;
        await go(exit, 130);
      } else if (scene === 'gift') {
        // 🎄 SEASON: he trots in, drops a present, gives it a proud bat, and trots off
        await go(mid, 110); if (!alive()) return;
        await pose('sit', 500); if (!alive()) return;
        const g = prop('k-gift', '🎁', x + (fromLeft ? 52 : -52));
        await sleep(350); if (!alive()) return;
        await pose('bat', 650); if (!alive()) return;
        g.style.transition = 'transform .45s cubic-bezier(.2,1.6,.4,1)'; g.style.transform = 'translateY(-9px)';
        await sleep(480); if (!alive()) return;
        g.style.transform = '';
        const sp = prop('k-nom', '✨', x + (fromLeft ? 46 : -58)); setTimeout(() => sp.remove(), 1400);
        await pose('groom', 1500); if (!alive()) return;
        await go(exit, 130);
      } else if (scene === 'fog') {
        // 🦌 RUDOLPH: the fog rolls in (a soft dim glow around him) and his nose
        // lights up bright — the way is clear again and off he trots.
        await go(mid, 110); if (!alive()) return;
        await pose('sit', 500); if (!alive()) return;
        const glow = prop('k-fogglow', '', x - 44);
        cat.classList.add('nose-lit');
        const sp = prop('k-nom', '✨', x + (fromLeft ? 40 : -50)); setTimeout(() => sp.remove(), 1400);
        await sleep(2300); if (!alive()) return;
        cat.classList.remove('nose-lit'); glow.remove();
        await pose('groom', 1200); if (!alive()) return;
        await go(exit, 130);
      } else if (scene === 'sneak') {
        // 💚 THE GRINCH (reformed!): he tiptoes to a bauble, "borrows" it for one
        // admiring moment, his heart floats up — and he puts it right back.
        const ox = mid + (fromLeft ? 90 : -90);
        const orn = prop('k-bauble', '', ox);
        await go(ox - (fromLeft ? 56 : -56), 55); if (!alive()) return;   // tiptoe in
        await pose('bat', 550); if (!alive()) return;                      // got it!
        orn.style.transition = 'transform 1.15s linear';
        orn.style.transform = `translateX(${fromLeft ? -84 : 84}px)`;      // carried off…
        await go(ox - (fromLeft ? 140 : -140), 75); if (!alive()) return;
        const heart = prop('k-nom', '💚', x + (fromLeft ? 30 : -40)); setTimeout(() => heart.remove(), 1500);
        await pose('sit', 1500); if (!alive()) return;                     // …one admiring moment…
        orn.style.transform = '';                                          // …and back it goes
        await go(ox - (fromLeft ? 56 : -56), 75); if (!alive()) return;
        await sleep(1150); if (!alive()) return;
        await pose('groom', 1300); if (!alive()) return;                   // pleased with himself
        await go(exit, 130);
      } else if (scene === 'melt') {
        // 🔥 HEAT MISER: he pauses to admire the room and leaves a little puddle
        await go(mid, 110); if (!alive()) return;
        await pose('sit', 600); if (!alive()) return;
        const pud = prop('k-puddle', '', x + 2);
        requestAnimationFrame(() => pud.classList.add('on'));
        for (let i = 0; i < 3 && alive(); i++) { const d = prop('k-drip', '💧', x + 8 + i * 13); setTimeout(() => d.remove(), 1100); await sleep(420); }
        if (!alive()) return;
        await pose('groom', 1400); if (!alive()) return;
        pud.classList.remove('on'); setTimeout(() => pud.remove(), 1300);
        await go(exit, 130);
      } else if (scene === 'frost') {
        // ❄️ SNOW MISER: he pauses, and frost sparkles drift up around him
        await go(mid, 110); if (!alive()) return;
        await pose('sit', 500); if (!alive()) return;
        for (let i = 0; i < 5 && alive(); i++) { const f = prop('k-frost', '❄️', x - 14 + Math.random() * 56); setTimeout(() => f.remove(), 2500); await sleep(380); }
        if (!alive()) return;
        await pose('groom', 1300); if (!alive()) return;
        await go(exit, 130);
      } else if (scene === 'pop') {
        // 📦 CHARLIE IN THE BOX: ducks right down into his box… then POP!
        await go(mid, 110); if (!alive()) return;
        for (let i = 0; i < 2 && alive(); i++) {
          cat.classList.add('duck'); await sleep(750); if (!alive()) return;
          cat.classList.remove('duck');
          const sp = prop('k-nom', '✨', x + (fromLeft ? 36 : -46)); setTimeout(() => sp.remove(), 1400);
          await sleep(1250); if (!alive()) return;
        }
        await pose('groom', 1200); if (!alive()) return;
        await go(exit, 130);
      } else if (scene === 'duel') {
        // 🔥❄️ MISER DUEL (companion.js): fireballs vs snowflakes, mid-screen burst
        await Companion.duel({ comp, layer: L, go, pose, prop, track: el => props.push(el), sleep, alive, W, corner, exit, curX: () => x });
      } else if (scene === 'plane') {
        cat.innerHTML = rig(PLANE);   // ✈️ fly-by: higher path (see .kitty.fly), propeller spinning
        await go(exit, 265, 'fly');
      } else if (scene === 'sled') {
        cat.innerHTML = rig(SLED);    // 🛷 sled ride: fast glide along the bottom
        await go(exit, 250, 'sled');
      } else if (scene === 'elfchase') {
        const elf = prop('k-elf', ELF, fromLeft ? 40 : W - 40);   // 🧝 elf gets a head start…
        const edx = (exit + (fromLeft ? 60 : -60)) - (fromLeft ? 40 : W - 40);
        const ed = Math.abs(edx);
        elf.style.transition = `transform ${ed / 235 * 1000}ms linear`; void elf.offsetWidth;
        elf.style.transform = `translateX(${edx}px) scaleX(${fromLeft ? 1 : -1})`;
        await sleep(200); if (!alive()) return;
        await go(exit, 235, 'run');   // …and the cat runs him down at the same speed
      }
    } finally {
      if (id === this.run) {
        cat.remove(); props.forEach(p => p.remove()); this.busy = false;
        this.schedule(15000 + Math.random() * 30000);   // next visit in ~15–45 seconds
      }
    }
  },
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && Kitty.layer && !Kitty.busy) Kitty.schedule(3000); });
