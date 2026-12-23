// 💌 Kindness Cards — fillable cards the group writes together, inside Prompt Studio.
// Inspired by the kindness cards from Orly Wahba's Life Vest Inside talk (the Acts of
// Kindness session, Dec 22, 2026): a card you hand to someone, with kind words on it.
// Matt's spec (Dec 23, 2026): "Have a card, fill it out, then add a new one keeping the
// old one — kind of like Whiteboard does when you add a new page." So the stack mirrors
// Whiteboard's page mechanics exactly: one card on screen, ＋ New card inserts a fresh
// blank after the current one and moves to it, ◀ ▶ flip through the stack, ✕ deletes
// (with a confirm when the card has writing on it). The stack lives in module state, so
// the cards stay put if you visit another screen and come back — same as Whiteboard
// pages. Four starter chips suggest who a card could be for; the cards themselves are
// blank until the group fills them in.
const KC = {
  cards: [{ to: '', words: '' }], at: 0,
  blank() { return { to: '', words: '' }; },
  cur() { return this.cards[this.at]; },
  set(field, value) { this.cur()[field] = value; },
  add() { this.cards.splice(this.at + 1, 0, this.blank()); this.at += 1; return this.at; },
  go(i) { this.at = Math.max(0, Math.min(this.cards.length - 1, i)); return this.at; },
  del() {
    if (this.cards.length === 1) { this.cards = [this.blank()]; this.at = 0; }
    else { this.cards.splice(this.at, 1); this.at = Math.min(this.at, this.cards.length - 1); }
    return this.at;
  },
};
const KC_IDEAS = ['Someone having a hard day', 'A coworker who helped you', 'Someone new', 'A stranger in line'];

window.KindnessCards = {
  state: KC, ideas: KC_IDEAS,
  mount(mountEl) {
    mountEl.innerHTML = `
      <div class="kc-card" id="kcCard">
        <div class="kc-label">💌 Kindness Card</div>
        <label class="kc-flabel" for="kcTo">This card is for…</label>
        <input class="input kc-to" id="kcTo" type="text" autocomplete="off" placeholder="Who would you hand this card to?">
        <div class="kc-ideas"><span class="kc-ideas-label">Need an idea?</span>${KC_IDEAS.map(t => `<button class="kc-chip" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <label class="kc-flabel" for="kcWords">The kind words on the card…</label>
        <textarea class="input kc-words" id="kcWords" rows="4" placeholder="Write the kind words you would say as you hand it over…"></textarea>
      </div>
      <div class="kc-bar">
        <div class="kc-pager">
          <button class="btn ghost" id="kcPrev" title="Previous card" aria-label="Previous card">◀</button>
          <span class="kc-pg" id="kcPg"></span>
          <button class="btn ghost" id="kcNext" title="Next card" aria-label="Next card">▶</button>
        </div>
        <button class="btn pink" id="kcAdd" title="Add a new blank card — this one stays in the stack">＋ New card</button>
        <button class="btn ghost" id="kcDel" title="Remove this card">✕ Delete this card</button>
      </div>`;
    const cardEl = $('#kcCard', mountEl), toEl = $('#kcTo', mountEl), wordsEl = $('#kcWords', mountEl);
    const pgEl = $('#kcPg', mountEl), prevB = $('#kcPrev', mountEl), nextB = $('#kcNext', mountEl), delB = $('#kcDel', mountEl);
    const hasWriting = c => !!(c.to.trim() || c.words.trim());
    function pager() {
      const n = KC.cards.length;
      pgEl.textContent = `Card ${KC.at + 1} of ${n}`;
      prevB.disabled = KC.at === 0;
      nextB.disabled = KC.at >= n - 1;
      delB.disabled = n === 1 && !hasWriting(KC.cur());
    }
    function paint(flip) {
      const c = KC.cur();
      toEl.value = c.to; wordsEl.value = c.words;
      pager();
      if (flip) { cardEl.classList.remove('kc-flip'); void cardEl.offsetWidth; cardEl.classList.add('kc-flip'); }
    }
    const go = i => { const before = KC.at; KC.go(i); if (KC.at !== before) { Sfx.click(); paint(true); } };
    toEl.addEventListener('input', () => { KC.set('to', toEl.value); pager(); });
    wordsEl.addEventListener('input', () => { KC.set('words', wordsEl.value); pager(); });
    $$('.kc-chip', mountEl).forEach(b => b.onclick = () => { KC.set('to', b.dataset.t); toEl.value = b.dataset.t; pager(); Sfx.click(); wordsEl.focus(); });
    prevB.onclick = () => go(KC.at - 1);
    nextB.onclick = () => go(KC.at + 1);
    $('#kcAdd', mountEl).onclick = () => { KC.add(); paint(true); toast(`💌 Card ${KC.at + 1} added`); toEl.focus(); };
    delB.onclick = async () => {
      if (hasWriting(KC.cur()) && !await confirmBox(`Delete card ${KC.at + 1}? Anything written on it will be gone.`, 'Delete card', true)) return;
      KC.del(); paint(true);
    };
    // keyboard: ← → flip cards (never while typing — same guard as Whiteboard)
    const onKey = e => {
      if (Modal.stack.length || Menu.isOpen() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') go(KC.at - 1);
      else if (e.key === 'ArrowRight') go(KC.at + 1);
    };
    document.addEventListener('keydown', onKey);
    paint(false);
    return () => { document.removeEventListener('keydown', onKey); };
  },
};
