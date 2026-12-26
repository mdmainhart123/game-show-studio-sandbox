> ⚠️ This copy lives in the SANDBOX repo — the live guide is in game-show-studio.

# Game Show Studio: Handoff Guide

*For anyone (person or AI, including Muse) who joins Matt in building this app. Last updated December 20, 2026.*

The code shows **what** the studio does. This guide holds the **why**: Matt's vision, the rules that live outside the code, decisions already made, and what his group has liked or ruled out. Read it before changing anything, and keep it up to date when a decision changes. **Standing rule: whoever ships a change updates this guide in the same push (or a docs-only follow-up commit right after), so the guide never drifts from the app again.**

---

## 🧪 In the sandbox right now — NOT live yet

These changes exist **only in the sandbox** (staging site) and are waiting for Matt's play-test. They are **not** in the live app, and not in the live guide's main text.

- **Classic home polish pass** — per-game color medallions + colored names, mixed-case names that wrap instead of truncating, and Teams / Questions / Settings promoted into the header (Classic look only; Playful untouched). Sandbox v20261220-2330, commit `13b0bdb`.
- **Whiteboard + Draw It pen-lag fix** — the pen now uses coalesced pointer events, a cached canvas rect, frame-batched drawing, and midpoint-quadratic stroke smoothing, so the ink keeps up with the pen. Sandbox v20261220-2345, commit `7f6719d`.
- **Topic pickers sorted A–Z** — topic lists sort alphabetically at render time in 11 pickers, with meta entries ("All categories", "Mix of everything") still pinned. Two deliberate exceptions: the "Question set" picker keeps its Easy → Intermediate → Hard ladder order, and Escape Room's topic list was already sorted. Sandbox v20261221-0004, commit `6545156`. *(Promoted to live Dec 21, 2026, at Matt's go — live version `20261221-1847`, live commit `b2a0985`; code only, live content id unchanged.)*
- **Three fun topic packages in every game** — Christmas (new items merged into the existing Christmas set), Nostalgia Trip, and Game Night: 396 new items across the three packages, written fresh per game, machine-deduped against the whole library and fact-checked as written. Content id `muse-2026-12-20-sandbox-fun1`, commit `bc976f9`. *(Promoted to live Dec 21, 2026 — content only; live content id `muse-2026-12-21-funpromo1`.)*
- **Christmas board split** — the new Christmas board content became its own board, **"Christmas — More Merry"** (5 categories / 25 clues), and the new 18-pair crossword took the same title; the original "Christmas" board is back to its own 5 categories / 25 clues. Content id `muse-2026-12-20-sandbox-fun2`, commit `9b0f91a`. *(Promoted to live Dec 21, 2026, with the rest of the fun packages — content only.)*
- **BETA badge in the header** — a small static BETA pill beside the "Game Show Studio" title in the top header (both looks; accent-colored outline pill, no animation). Sandbox v20261221-1948. *(Shipped to live Dec 21, 2026, at Matt's same-day go — live version `20261221-1949`, live commit `827258e`; code only, live content id unchanged.)*
- **Check-In Wheel no-repeat randomization** — check-in questions now deal through `App.cycles` (per-slice pools, no repeats until a slice's pool cycles; Settings cycle reset covers it). A gameplay-mechanic change, so sandbox-only under Matt's Dec 21, 2026 rule (content goes straight to live; UI/UX and gameplay changes wait here for approval). Sandbox v20261221-1841.
- **❄️ Winter Showcase — seasonal theme system** — a demo-ready seasonal layer (Matt's commission Dec 21, 2026, in case the studio is his FundView final-round demo). Four modes — **Auto** (= Winter), **Winter**, **Cozy Cats** (warm cream/ginger, paw prints, yarn ball on Home), **Off** — picked in Settings → Every game → ❄️ Seasonal theme (persisted in `localStorage` key `gss-season`) or cycled with the **❄ button in the header** beside the BETA badge. Winter = boosted falling snow (soft sprites; Calm slows it to a near-static drift), icy aurora header, frosted-glass surfaces, snow caps on the home cards, icy medallion rings, and a **knit beanie on the Escape Room helper cat and the wandering cat** (Winter mode, ground scenes). **Architecture is the failsafe:** one new file (`app/season.js`), three marked hooks in `core.js`, all styling in one labeled block at the end of `styles.css` keyed off `body.season-*` classes — with the theme **Off the app is exactly the Dec 21 app**, and the restore branch **`restore-point-20261221`** (pre-build commit `c09b0b23`, sandbox v20261221-1953) plus the procedure at the top of SANDBOX.md's Winter Showcase section can revert the whole build in one step. Sandbox v20261222-0250. **Dec 26, 2026 (Matt's direction): the Christmas layer was removed** — the Winter + Christmas mode, its red/green dressing and twinkle lights, the Santa hats and the gift-drop cat scene are gone; a stored `gss-season: 'xmas'` preference now reads as Winter. Christmas CONTENT topics (Holiday Party, Christmas Encore) were not touched by that removal.
- **Wandering cat always on top + new crossings** — the cat's layer (`#kittyLayer`) z-index raised 45 → 10000, above every other layer in the app (snow was highest at 9000), so he trots in front of modals, menus, and boards too. He still can't block a tap: `pointer-events: none` on the layer and all its children, exactly as before. Same art, path, and fade behavior. Sandbox v20261221-1950. Three new crossings now rotate into his scene mix, built the same emoji + inline-SVG way: an **airplane fly-by** (higher path, spinning propeller), a **sled ride** along the bottom, and a festive **elf chase** (generic SVG elf, cat in pursuit). All inside `#kittyLayer`, so the layering and no-tap rules cover them too. Sandbox v20261221-1953. **Dec 22, 2026 follow-up (sandbox v20261222-1346):** Matt reported the cat still flickered and didn't read as foreground — the real causes were the surviving fade-over-tappable-things behavior (`Kitty.watch()` + `.k-faded` at opacity .12, now **removed entirely**; his opacity is locked at 1) and `left`-based movement (now **transform-based** `translateX` for the cat and the moving props — butterfly, yarn, elf). A re-audit confirmed the z-index 10000 stacking was already correct and untouched by the seasonal block. Same scenes, paths, speeds, hats and gift-drop. **Dec 22, 2026 hat fix (sandbox v20261222-1509):** Matt screenshot-verified the Santa hat floating above the head and sliding as he moved — it was anchored to `.kitty` (travel/flip only) while every bob/tilt animation runs on `.k-body`, so the head moved underneath a non-bobbing hat. The hat (and the Escape Room helper cat's, which had the identical flaw) now sits **on `.k-body` itself**, seated lower so the brim overlaps the top of the head; the emoji moved into a `.k-emoji` span so coat filters tint the cat only and the hat stays red. Rule of thumb for future props: anything worn by the cat must be a child of `.k-body`, never of `.kitty` or `.er-kit-body`. **Dec 22, 2026 second seating (sandbox v20261222-1629):** Matt's screenshot showed the anchored hat still perched like a tiny cap on the crown, flop toward the face — both hats reseated bigger and lower (`top` `-.03em → .02em`, `width` `.66em → .8em`, JS `left` offsets re-centered) so the brim cuts across the upper head, and mirrored via a `--hatflip` variable (set from the emoji's native facing) so the pom always trails toward the back of the head in both travel directions. **REVERTED the same day (sandbox v20261222-1650) at Matt's direction — it looked worse on his screen. The v1509 first seating is the standing state; do not re-apply the second seating.** **Dec 22, 2026 third seating (sandbox v20261222-2005):** Matt's smartboard photo showed the restored first seating reading as a VISOR — perched high and forward like a cap brim instead of draping the head. Both hats reseated a third time: bigger (`width` `.66em → .85em`), lower (`top` `-.03em → +.05em`, so the brim band crosses the crown line and grips the upper head), tilted back (`rotate(-8deg) → rotate(-16deg)`) and shifted toward the tail (wanderer `left` `47%/0% → 32%/5%`; ER helper `43%/-2% → 28%/3%`). The hat stays on `.k-body`, and the reverted v1629 `--hatflip` mirror was NOT resurrected — the flop comes from the hat's own drawing plus the stronger backward rotation. **The third seating supersedes the first seating as the standing state; the second seating stays reverted — do not re-apply it, and do not restore the first.** **Dec 26, 2026 follow-up (sandbox v20261226-2100):** the Santa hat was replaced by a **winter knit beanie** (teal dome + ribbed band + white pom-pom; first beanie seating: `.8em` wide, `top -.19em`, `rotate(-6deg)`, JS lefts 30%/2% wanderer and 26%/1% ER helper — the dome's mass sits above the crown and only the band touches the crown line at ≈.20–.32em, vs the hat brim's ≈.46–.59em mid-face bar that kept reading as a visor). Nine new winter crossings joined the rotation — chases: **rolling snowball** (grows as it rolls), **drifting snowflake**, **red cardinal**, **wind-blown scarf**; rides: **snow tube, skis, snowboard, ice skates, penguin** — and the sled gained a slight downhill tilt. The elf chase and the gift-drop left with the Christmas layer. Calm mode: chased props fade in/out and the rides glide slowly with their bobs stilled — the cat himself still never fades (opacity lock intact).

- **Acts of Kindness set (content, Dec 22, 2026)** — the full §4 Acts of Kindness set was added to the sandbox at Matt's request because he is running today's group from the sandbox and wants feedback on it here. It is the identical set that shipped to live the same day (live v20261222-1351); sandbox content id `muse-2026-12-22-sandbox-kindness1`, sandbox v20261222-1354. Not a promotion candidate — it is already live; this copy exists for today's session and feedback.
- **Hot Seat: second Google It for Group / single-team play** — at Matt's direction (Dec 22, 2026), when Hot Seat is played by the whole group or with a single team (the 0 · Group setting included — it keeps one pseudo-team), there is nobody else to ask, so the 👥 Ask the Group slot is replaced by a **second 🔍 Google It**: two independent single-use look-ups, each greying out on its own. The line-up is fixed at game start from the starting configuration; with 2+ teams and a team in the seat, the lifelines are exactly as before (50:50, Ask the Group, Phone a Peer, Google It). The whole-group line-up keeps Switch the Question, Silent Vote and Quiet Voice untouched and gains the second Google alongside them. A gameplay change, so sandbox-only under Matt's Dec 21, 2026 rule. Sandbox v20261222-1600. **Dec 22, 2026 follow-up (sandbox v20261222-1606):** at Matt's direction, 📞 **Phone a Peer now runs 60 seconds** (was 30) — its own ring-clock overlay counts down from 60 and buzzes out at zero, same expiry behavior as before; the button tooltip, the overlay copy and the How to Play Hot Seat paragraph all say 60 seconds. Google It stays at 30 seconds.

- **Holiday Party set + Escape Room (content, Dec 22, 2026)** — the full §4 Holiday Party set (36 Trivia, 25 Quiz Board clues in 5 party categories, 16 Spin & Solve, 12 Word Guess, 18 Crossword pairs, 21 Draw It, 17 Myth or Fact?, 9 Two Truths, 12 Would You Rather?, Prompt Studio journal + holiday thank-you-letter packages, 5 Gratitude Jar slips, 8 Check-In Wheel questions) plus the featured Escape Room **"The Night Before Lock-In"** (🍪, code `CAKE`, `ER_ROOMS` entry only — no code changes), ported identically from live because Matt is running Thursday's (Dec 24) Christmas party from the sandbox. Live v20261222-1932 / content id `muse-2026-12-22-holidayparty2`; sandbox content id `muse-2026-12-22-sandbox-holidayparty2`, sandbox v20261222-1948. A parsed comparison verified every Holiday Party item identical to live (the sandbox file's `banks.standard` + plain-JSON format was matched on insertion). **Expansion (Dec 22, 2026, at Matt's direction):** the classic-specials expansion — the Grinch, Rudolph, the Island of Misfit Toys, Heat Miser and Snow Miser (+12 Trivia, +6 Myth or Fact?, +6 Draw It, +4 Spin & Solve, +4 Would You Rather?, +3 Two Truths, +2 Check-In questions) — was added to this port before its first push, so the sandbox copy includes it from the start; one Holiday Party check-in question the port had missed (Looking Ahead) was also caught and added. Classic holiday-special characters are welcome content now (lyrics still out). Not a promotion candidate — it is already live; this copy exists for the party and feedback. Fact-check: `~/workspace/game-show-studio-audit/fact-check-holiday-party-studio.md`.
- **Christmas Encore set (content, Dec 24, 2026)** — the full §4 **Christmas Encore** set (24 Trivia with `lvl`/`ord`, 25 Quiz Board clues in 5 new categories — Sweet Tooth · Reindeer Games · Home for the Holidays · Cozy Corner · December Days, 12 Spin & Solve, 12 Word Guess, 18 Crossword pairs, 15 Draw It, 11 Myth or Fact?, 6 Two Truths, 8 Would You Rather?, 5 Gratitude Jar slips, 4 Check-In Wheel questions), ported identically from live (live v20261224-1207, content id `muse-2026-12-24-encore1`) because the group played through the existing Christmas questions on Dec 23 and Matt is running today's party from the sandbox. Sandbox content id `muse-2026-12-24-sandbox-encore1`, sandbox v20261224-1210. A parsed comparison verified every Christmas Encore item identical to live, ids included (the sandbox file's `banks.standard` + plain-JSON format was matched on insertion; one elision per bank array at the insertion seam was caught by a hole scan and repaired before pushing). Prompt Studio skipped (party day; the Kindness Cards tab covers it). Not a promotion candidate — it is already live; this copy exists for the party. Fact-check: `~/workspace/game-show-studio-audit/fact-check-christmas-encore.md`.

- **🐱 The Cat is the only companion + snow prevalence (Dec 26, 2026, sandbox v20261226-2100)** — the **Companion Picker was removed** at Matt's direction along with the Christmas layer: Rudolph, the Grinch, the Heat/Snow Misers, Charlie in the Box, their signature scenes (fog, sneak, melt, frost, pop) and the Miser duel are gone; the Settings → 🎭 Companion picker is retired; `app/companion.js` is now a small always-Cat stub behind the existing call sites (`activeId()` is always `'cat'`), and a stored `gss-companion` naming a removed character falls back to the Cat without error. The Cat fills the Escape Room helper slot as before. **Soft snow** (the Dec 22, 2026 fix stands: pre-rendered soft gradient sprites in two depth layers — far r 0.9–2.2 / opacity .15–.30, near r 2.2–4.8 / opacity .35–.60 — every flake falling and swaying, replacing the old dense hard-dot field that read as static). **Dec 26, 2026 prevalence bump** (Matt: the Dec 22 softening overshot — "more prevalent," not overwhelming): count is now `min(64, area ÷ 19000)` ≈ **60 flakes at 1586×721** (was `min(48, area ÷ 34000)` ≈ 34), layer opacities lifted to the ranges above, and the centre-thinning floor rose .25× → .45×. Sprites, depth layers and drift/sway unchanged; theme Off / Cozy Cats snow is the original code parameter-for-parameter; the Calm near-static drift gate is unchanged.
- **💌 Kindness Cards — fillable card stack in Prompt Studio (Dec 23, 2026)** — Matt's request after the Acts of Kindness session (the kindness cards in Orly Wahba's Life Vest Inside talk), corrected the same morning from a prompt set to the real thing: *"Have a card, fill it out, then add a new one keeping the old one — kind of like Whiteboard does when you add a new page."* Prompt Studio gains a third tab, **💝 Kindness Cards**: one card on screen with two fields (**This card is for…** and **The kind words on the card…**), filled in live by the group. The stack mirrors Whiteboard's page mechanics exactly — **＋ New card** inserts a fresh blank after the current card and moves to it, **◀ ▶** flip through the stack ("Card X of N"), **✕ Delete this card** asks first when the card has writing on it, ←/→ keys flip cards (never while typing), and the stack lives in module state so cards survive trips to other screens within the session (not saved across reloads — same as Whiteboard). Four starter chips suggest a recipient (Someone having a hard day · A coworker who helped you · Someone new · A stranger in line) and drop it into the For field; the cards themselves start blank. Architecture: one new file (`app/kindness.js`, stack logic + mount), a `cards` branch in `prompts.js` (third tab, delegated mount, cleanup on tab switch / screen exit), one labeled `💌 KINDNESS CARDS` block in `styles.css` (paper-card look reusing the Prompt Studio `psFlip` animation). A prompt-only package version was built first and **superseded before ever pushing** — it was never in the sandbox or live; only its four recipients survive as the starter chips. Sandbox v20261223-1329; content id unchanged (`muse-2026-12-22-sandbox-holidayparty2`) — code feature, no content change. **Dec 23, 2026 follow-up (sandbox v20261223-1346):** Matt reported from the smartboard that the pen didn't work on the cards — the kind-words area was a plain textarea, which a stylus can't handwrite into. The card now has **real pen ink**: a canvas on the Whiteboard's own ink engine (per-card strokes in 0..1 card coordinates, coalesced pointer events, cached rect, frame-batched midpoint-quadratic rendering), so handwriting belongs to its card and survives flips and screen trips within the session. **✍️ Pen** is the primary mode, **⌨️ Type** keeps the textarea (both kept per card), "This card is for…" stays a text field in both modes, and **🧽 Clear ink** rubs out the current card's handwriting with a confirm. No overlay sits above the canvas; `touch-action: none` keeps strokes from scrolling the page. **Dec 23, 2026 bug fix (sandbox v20261223-1359):** Matt found Prompt Studio completely blank on the board — once the Cards tab had saved `psKind: 'cards'`, the screen's entry `pick()` ran with `kind = 'cards'` and threw (`CATS['cards']` is undefined; the pools only hold letters/journal), and `App.show()` had already cleared the screen. The entry `pick()` and the saved-category check are now guarded with `kind !== 'cards'`, matching the tab handlers. Reproduced in jsdom with the real files (return visit threw, screen empty) and verified fixed the same way. Lesson: any future Prompt Studio kind that isn't a prompt pool must stay out of `pick()`/`cats()` on every path, including screen entry. **Dec 26, 2026 declutter (sandbox v20261226-2100):** Matt's phone screenshot showed the card chrome eating the writing space, so the layout was compacted (CSS + card markup only — no behaviour changes): the pager moved into a small header row beside a half-weight "💌 Kindness Card" title, "This card is for…" became one slim row, the idea chips shrank to small pills (~.85em, at most two rows on a phone), Pen/Type became a compact segmented control on the words-label row, and Clear ink moved into the bottom bar. The ink area is now `flex: 1` inside a full-height card instead of the old fixed `clamp(170px, 28vh, 280px)` — by the CSS numbers it takes ≈57% of the card height at 1586×721 and ≈61% at 390×844 (headless Chromium can't run in Muse's environment — WebGL policy — so Matt's screens are the verdict, as usual).
- **🅿️ Prompt Studio: Christmas sets parked (Dec 26, 2026, sandbox v20261226-2100)** — at Matt's direction ("remove the Christmas anything from the Prompt Studio but keep them stored for next year"), five Prompt Studio sets in `app/activities-data.js` now carry a `parked: true` flag and are excluded from the picker and rotation by one filter in `prompts.js` `buildCats()`: letters **A holiday card** (`holiday`), **A Christmas card** (`pkg-mcx`), **A holiday thank-you letter** (`pkg-mhp` — the Holiday Party thank-you package); journal **Christmas** (`pkg-mcx`) and **Holiday Party** (`pkg-mhp` — the Holiday Party journal package). The data is NOT deleted — **to restore a set next season, delete its `parked: true` flag; that is the whole restore.** A saved category pointing at a parked set falls back to "All categories" on its own. Out of scope and untouched: the Christmas game topics themselves, Myth or Fact? / Two Truths / Would You Rather? Christmas categories (other games' data), Gratitude Jar, Check-In questions, Kindness Cards, and the New Year prompts (still active). One judgement call, flagged to Matt: the built-in "A holiday card" set was parked with the rest (winter-holiday season set, includes a "Dear Santa" prompt). One prompt mentioning "Christmas or winter memory" inside the general Feel-good moments journal set was left alone — parking a whole general set for one prompt would have removed 16 non-Christmas prompts. Content id `muse-2026-12-26-sandbox-winter1`.

- **🎡✨ Spin & Solve glossy TV stage restyle (Dec 26, 2026)** — Matt's group loves the glossy online wheel game from his clips, so Spin & Solve (play screen **and** Bonus Round) borrows its stage feel with original CSS/canvas art only — **no show or site branding, logos or artwork**: a dusk-sky backdrop with an original skyline silhouette and a neon-arc stage floor, a glowing violet edge on the golden board frame, a ribbon-cut category bar, chunkier keyboard keys that turn light grey when unavailable/used (vowels stay pink), pill-shaped solve actions, and a cyan-lit wheel rim with dark TV-style numerals, a teal dome hub and an icy pointer. **Visual only** — no gameplay, wedge values or puzzle changes. Architecture: one labeled block (`🎡✨ Spin & Solve: glossy TV stage`) in `styles.css` after the stage section, plus three colour changes in `wheel.js` `drawWheel` (rim gradient, bulb colours, numeral fill); deleting the block and reverting those colours restores the Dec 24 look exactly. The backdrop is static (no new animation, Calm-safe) and identical in Classic and Playful. A UI/UX change, so sandbox-only under Matt's Dec 21, 2026 rule. Sandbox v20261226-2047; content id unchanged. Notes: `~/workspace/game-show-studio-audit/pogo-look-sandbox-notes.md`.

**Promotion rule:** when a change here is promoted to live, its bullet moves into the live GUIDE.md's main text in the same push, this section is updated, and the sandbox GUIDE is re-synced to the live GUIDE plus this section. SANDBOX.md remains the sandbox's running changelog.

---

## 1. What this is and who it's for

Game Show Studio is a browser game-show app (static HTML/CSS/JS, no server, no install). Matt runs it on a **classroom smartboard** with **adult recovery and mental-health groups**. It is also a portfolio piece he shares while job hunting, so polish matters.

- **Repo:** `mdmainhart123/game-show-studio`. All app files are in `app/`.
- **Live site:** https://mdmainhart123.github.io/game-show-studio/ (GitHub Pages, deploys on every push to `main`).
- The root `README.md`, `main.js`, `preload.js` and `build/` come from the older Windows/Electron version. The README's Netlify section is out of date: **GitHub Pages is the live site now.**

### What success looks like for Matt
- Readable from the back of the room, with no scrolling at smartboard size.
- Easy to run while facilitating: few taps, clear "whose turn" cues, nothing that blocks a tap.
- Hopeful, shame-free, and fun. The group should leave feeling good.
- Everyone gets a voice, including quieter members (see Silent Vote and Quiet Voice in Hot Seat).

## 2. Design intent

- **Screen target:** smartboard at about **1586×721**. This is the main target. Everything must fit without scrolling.
- **Two looks, same content:** **Classic** (navy and gold, Matt's favorite) and **Playful** (bright purple). Both use the same question bank. Never make content that only appears in one look.
- **Phones and tablets matter too.** Matt checks on his iPhone (portrait, Safari). See section 7.
- **Home screen** (Dec 2026 redesign): games in labeled rows: Quiz & Trivia, Word Games, Party Games (includes Escape Room), then an Activities row. Footer has team chips (tap to change teams) and the Menu hint. Code: `HOME_GROUPS` / `HOME_ACTS` in `core.js`, and the `🏠 HOME` block in `styles.css`.

## 3. Content rules (always)

- Recovery content is welcome in **every** game and both looks. Keep it **hopeful and shame-free**.
- **Never** reference drinking, alcohol, drugs or substances, smoking, suicide or self-harm. **No "war stories."** **No relapse words, ever** (Matt's rule, Dec 20): the word "relapse" and relapse-focused content are banned outright — keep everything positive, with no rebuttals. The Dec 20 cleanup removed every relapse item from the shipped content. ("Trigger" and "craving" legitimately appear in shipped content and are fine.)
- Avoid diet or calorie emphasis. **Flag sensitive topics to Matt** instead of quietly deciding.
- No copyrighted logos, music or song lyrics. **Classic holiday-special characters are welcome** (Matt's call, Dec 22, 2026): Santa, Rudolph, the Grinch, Heat Miser, Snow Miser, the Misfit Toys and their friends may appear and act in any game — nostalgia is the point. Famous short phrases are fine; song lyrics stay out. (Draw It otherwise uses generic subjects; the Hot Seat "Google It" lifeline uses 🔍, not a logo.)
- Trivia: don't let the correct answer always be the longest option.
- Word Guess words are exactly **5 letters**.

## 4. Lesson packages (ZIP or PDFs from Matt)

Build each package into **every game as one named set**. Use the quiz/Kahoot, handout, lesson plan, crossword and word-search files. **Skip** video reflection sheets, group notes and facilitator guides.

| Game | What to add |
|---|---|
| Trivia Blitz + Hot Seat | ~20–25 questions; add `lvl` 1–5 (and `ord`) so Hot Seat climbs |
| Quiz Board | 5 categories × 5 clues (100–500); up to 6 categories allowed |
| Spin & Solve | ~12 phrases (categories: Phrase, Thing, Place, Event) |
| Word Guess | ~12 five-letter words + hint |
| Draw It / Say It / Charades | ~15 words with 4 banned words each (`sayOnly: true` for vocab-only cards) |
| Crossword (+ Match It) | ~15–20 word/clue pairs |
| Myth or Fact | 10+ statements, balanced myths and facts, each with a "why" |
| Prompt Studio | journal + letter prompts; **5 new journal prompts with a follow-up ask** |
| Gratitude Jar | **5 slips** in the "I'm grateful for…, because…" format |

- **Vocabulary sheets:** build terms into the set **in teaching order**. Matt teaches terms in order, building to a "full circle" summary.
- **Where content goes:** new built-in content goes in `app/mycontent.js` under `banks.standard` (the old recovery bank was deleted on Dec 20). Activity content (`letters`, `journal`, `myths`, `gratitude`, `wyr`, `twoTruths`) is in `app/activities-data.js`.
- **Merging:** change `GS_MY_CONTENT.id` whenever you change `mycontent.js`, or browsers won't re-merge. An item with the **same id and a higher `rev`** replaces the old one. Items also match by key (question text, word, phrase), so reword a question if it collides.
- **Folders:** October and November sets are archived in folders (`archive` in `mycontent.js`). **December 2026 sets stay unfoldered.**
- Escape Room picks up sets automatically; sets with Trivia `lvl` values give it a better Hard mode.

## 5. Decisions already made (and why)

Please don't undo these without asking Matt.

- **Recovery ("Mental Health") look removed** (Dec 18). Matt wanted one content set shown in two looks. A saved "recovery" setting now opens as Classic.
- **Spin & Solve Pay It Forward / Gratitude wedges** were Recovery-only, so they disappeared with it (code still in `wheel.js`). Matt said: **don't add them back for now; maybe revisit later.**
- **Wandering cat** (`kitty.js`, on by default in Settings → Every game). It's **off on phones** (`Kitty.phone()`: max-width 760 or max-height 500) because iPhone Safari kept dropping its coat-color filter and it flickered, even after a fade fix. Touch screens (iPad) get a plain orange coat with no CSS filters. The Escape Room helper cat still shows on phones.
- **"REVERT CAT"** is Matt's undo word: remove the wandering cat. Revert commit `f34b229` ("CAT: wandering cat companion…"), or remove `app/kitty.js`, the `🐈 CAT START … CAT END` block in `styles.css`, the `kitty.js` script tag, and the `// 🐈 CAT` lines in `core.js`. Later commits (phone fixes, Escape Room helper cat using `Kitty.coat()`) touch the cat too, so check those. **Keep the GoatCounter CSP fix** (`adbd9aa`).
- **Visitor stats:** GoatCounter (cookie-free), Menu → For the host. The page CSP must allow `gc.zgo.at` and the goatcounter domain.
- **No-repeat question cycles** (`App.cycles`, Dec 20): questions don't repeat until a pool runs out; demos never use up questions; Settings has a reset.
- **Trivia score chips are clickable in Take turns mode** (Dec 20): tapping a team's score box hands them the turn — mid-question it restarts with a fresh clock and shows the hand-off banner; between questions it sets who goes next. Clicks never change scores, and Everyone-answers mode is unaffected.
- **Daily Double steal rule** (Dec 20): the other teams can steal only when the wagering team's clock runs out. A ✗ Wrong ends the clue with no steal. (The How to Play text was corrected to match.)
- **"You're up" hand-off banner** (Dec 20): exists in exactly four places — Trivia (Take turns), Quiz Board, Match It, and Myth or Fact?. Don't assume other games have it.
- **Animation Batch 2** (Dec 20): shared correct-answer glow (gold wash), gentle wrong-answer settle (no shake), Quiz Board tile flips, Match It 3D card flips, Crossword letter wave. WebKit note: Match It's 3D flips need `-webkit-transform-style: preserve-3d`, and the card faces swap via `visibility` mid-flip — plain `preserve-3d` flattens in Safari and mirrors the faces.
- **Dormant content gets deleted, not saved** (Matt's rule, Dec 20): "kill whatever is dormant." Dormant banks are deleted outright, never merged or rescued — the old recovery bank (~4,400 items) was deleted on Dec 20.
- **Content state after the Dec 20 cleanup:** content id `muse-2026-12-20-cleanup2`; counts: Trivia 1,278 · Quiz Board 1,255 · Spin & Solve 686 · Word Guess 468 · Draw It 961.

## 6. Group play

The full table of how every game plays with teams versus as one group is in the **Teams and Group play rules** doc (ask Matt for access). The key points:

- **☰ Menu → 👥 Teams:** 0 = "Group" (one shared score), 1 team (group with a custom name), or 2–10 teams taking turns.
- Some games are always whole-group and pointless by design: Word Guess, Crossword, Escape Room, Two Truths & a Lie, Would You Rather?, and all Activities. Keep it that way.
- **Hot Seat lifelines:**
  - Team in the hot seat: 50:50, 👥 Ask the Group, 📞 Phone a Peer, 🔍 Google It.
  - Whole group: 50:50, 🔍 Google It, 🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice. (Ask the Group / Phone a Peer don't fit a room that's already answering together.)
  - **Matt is still testing the three group lifelines with his group** to see which they like best. Don't remove any until he reports back.
- **Escape Room:** whole group, co-op, hints are free, wrong answers cost nothing, Easy/Medium/Hard, single room or a 3-room Escape Run (Living Room → Kitchen → Attic, each with its own look and one new lock). Holiday sets get decorations. A helper cat opens locks on right answers and encourages on misses. Plan: https://claude.ai/artifact/Tqtfro8tQCDBBn3atjBY8z

### Animation ground rules
- Short (under ~0.5s typically), **never block a tap**, no flashing more than 3 times a second, wrong answers get **soft cues, not shakes**.
- Every animation must respect **Calm mode** (Settings → Every game → ✨ Animations: Automatic / Full / Calm). Use `App.calm()` in JS and `body.motion-calm` in CSS. Calm = fades only.
- Motion CSS lives in the `✨ MOTION` block at the end of `styles.css`. Animation plan: https://claude.ai/artifact/PoxEFgKWp1aTX2tJSYUutA

## 7. Phones and tablets

- Check new screens at **1586×721** (smartboard), **~390×660** (phone upright) and **~750×340** (phone sideways).
- The Dec 2026 phone fixes are in the `📱 PHONES & TABLETS` block at the end of `styles.css`; older rules are spread through it (max-width 760/560, max-height 500).
- Escape Room keeps at least a 2.6:1 shape (`.er-pan`) and scrolls sideways on narrow screens, with a "swipe sideways" hint. The smartboard layout is unaffected.
- **Smartboard first:** a phone fix must never change the smartboard layout.

## 8. How Matt likes to work

- Warm, casual, collaborative. He iterates: build, show, adjust.
- **He likes a short written plan or summary before coding.** Plans also get saved to his Google Drive "Game Show Studio – Project Plans" folder (reference material for his job hunt), named `YYYY-MM-DD – <Plan name>`.
- Explain things in plain language; he isn't a developer by trade.
- When you suggest options, recommend one.

## 9. Publishing (GitHub Pages only)

1. Test in a browser at 1586×721 in **both looks** (and phone sizes for layout changes).
2. Bump the version: set `APP_VERSION` in `app/core.js` (line 1) and **every** `?v=` in `app/index.html` to the current UTC time, format `YYYYMMDD-HHMM`.
3. If `mycontent.js` changed, give `GS_MY_CONTENT` a new `id`.
4. Commit and **push straight to `main`**. Matt's standing rule: no need to ask first; he tests live and discusses changes afterward.
5. Confirm the "Publish to GitHub Pages" workflow run for that commit finished with **success**.

Docs-only changes (like edits to this guide) do **not** need a version bump — the app files didn't change.

**Current live version:** `20261220-2151` (Dec 20, 2026).

**Avoid pull requests and pushed side branches**, and **Netlify is off the table entirely**: it burns Matt's credits on every push and PR preview and gets expensive. GitHub Pages is the only publish target. **Never publish to Netlify unless Matt explicitly asks.**

**Working alongside Claude:** both of us push to `main`. Pull before you start, keep commits focused, and describe changes clearly in the commit message so the other can follow.

**Working alongside Muse:** Muse pushes through the Meta Muse AI GitHub App via the GitHub connector — writes require that app installed on the repo; reads work on OAuth alone.

## 10. Feedback history

What Matt and his group have liked, asked for, or ruled out:

| Date | Feedback | Outcome |
|---|---|---|
| Dec 2 | Remove any substance or smoking references | Cleaned from all built-in content |
| Dec 3 | Would You Rather should be simple: pick a side, no votes | A required typed "why" box was tried, then replaced by an "…and why?" pop-up after a pick |
| Dec 9 | Word Guess should be 5-letter words only; Draw It needs a thinner pen | Done; Extra-thin pen is the default |
| Dec 18 | Clean up the home screen; delete the Mental Health look | Grouped home rows; Recovery look removed |
| Dec 18 | Pay It Forward / Gratitude wedges | Leave out for now, maybe later |
| Dec 18 | "Animations are the next step in improving this studio" | Batches 1 and 2 built; more ideas welcome |
| Dec 18 | Hot Seat group play: drop Ask the Group / Phone a Peer | Group lifelines added (being tested) |
| Dec 18 | Escape Room questions too easy | Easy/Medium/Hard + harder locks first, then the 3-room run |
| Dec 18 | Escape Run rooms looked the same | Each room looks like a different room of a house, holiday decorations, a new lock per room |
| Dec 18 | Matt's idea: a cat that helps in the Escape Room | Built; Matt: "LOVE IT" |
| Dec 18–20 | App didn't look good on his phone; the cat flickered on iPhone | Phone layouts fixed; cat off on phones |
| Dec 20 | Cleanup: all relapse items removed and the word banned, topic names normalized, no-repeat cycles, Animation batch 2 | Live |
| Dec 20 | Trivia score chips should hand over the turn, like Quiz Board; Daily Double help text overstated steals | Chips clickable in Take turns mode; help text corrected (steal only on time-out) |
| Dec 20 | Match It card backs mirrored on iPhone Safari; correct-answer glow too subtle | WebKit 3D fix + visibility face swap; unmistakable gold-wash glow |
| Dec 20 | Teams & Group Play rules doc checked against the code | Verified; corrected to v2 (score-box clicks, Daily Double steal, banner scope) |
| Dec 20 | Full fact-check of every question (3,905 items): 2 confirmed wrong | Mehrabian board clue reworded to match its Trivia twin; Big Ben crossword clue corrected (the bell, not the tower) — both fixed same day; 6 disputed and 3 ambiguous items left for Matt's call |

Matt generally loves: playful touches (the cat, the goat for visitor stats, sound and sparkles), co-op play, and holiday theming. He pushes back on: anything that looks broken or cramped, repeated or too-easy questions, and extra steps for the facilitator.

## 11. Code map (quick)

- `index.html`: loads every script with `?v=`; has the CSP meta tag and GoatCounter.
- `core.js`: `App` (screens, settings, menus, help), home screen, sound (`Sfx`), teams/scoreboard, `App.cycles`, `App.calm()`, `APP_VERSION`.
- `mycontent.js`: Matt's built-in content (`GS_MY_CONTENT`). `data.js`: starter content. `activities-data.js`: activity content.
- One file per game or activity: `trivia.js`, `board.js`, `wheel.js`, `hotseat.js`, `escape.js`, `match.js`, `wyr.js`, `twotruths.js`, `checkin.js`, `gratjar.js`, `kitty.js`, `snow.js`, and so on.
- `styles.css`: theme variables (`body.theme-classic`, Playful is the default), with labeled blocks near the end (CAT, HOME, ESCAPE ROOM, MOTION, PHONES & TABLETS).

## 12. Open items (Dec 20, 2026)

Known gaps, recorded so the next person sees them:

- **Hot Seat default source:** on a fresh profile, Hot Seat setup can land on Halloween — the fallback is `sources[1]`, and the Halloween ladders come first in the file. Matt's regular browser has a saved choice, so this only bites fresh profiles.
- **Animation Batch 3 is unbuilt:** Trivia speed-bonus badge, Hot Seat 50:50 slide-away, Spin & Solve solved-puzzle light sweep, Would You Rather split bar (the `.wyr-fill` CSS exists but is never instantiated).
- **Two Truths & a Lie** still plays a buzzer on a wrong pick and doesn't have the Batch 2 glow/settle treatment the other games got.
- **Quiz Board used tiles** show no ✓ — the value just goes transparent.
- **Escape Room drift from its plan:** the Winter Cabin door code is the word GLOW (the plan said a 4-digit code), and `erSets()` room minimums are looser than the plan's thresholds, so rooms can be built from thin sets.
- **Demos exist for only 6 of 19 activities** (Trivia, Quiz Board, Spin & Solve, Word Guess, Draw It, Crossword). Hot Seat and Escape Room demos would help a substitute host most.
- **"Inner Critics" naming:** three variants in the wild — "Inner Critics" (Trivia/Board/Crossword), "Inner Critic & Self-Kindness" (Myth or Fact?), "Inner Critic" (Two Truths). Curriculum call pending with Matt; nothing breaks.
- **Check-In Wheel help text** names two buttons wrong ("Different question" / "Pass it on & spin"; the actual buttons are "New question" / "Spin again").
- **Dead code:** `useBank` in `core.js` is inert since the recovery bank was deleted — a leftover trap for future editors.
- **Home-screen makeover is pending:** Matt rejected crowded redesign mockups; any makeover starts from the existing Classic home (his ~90% view) and polishes it. Don't rebuild from scratch.
- **Content generation:** a durable spec + templates + automated validation are being built with Muse so generation stops depending on chat memory; §4 above is the starting spec.
- **Testing gap:** true 1586×721 smartboard size and a genuinely fresh profile have never been testable from Muse's browser — Matt's in-room check is the final confirmation.
