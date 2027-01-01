> ⚠️ This copy lives in the SANDBOX repo — the live guide is in game-show-studio.

# Game Show Studio: Handoff Guide

*For anyone (person or AI, including Muse) who joins Matt in building this app. Last updated December 29, 2026.*

The code shows **what** the studio does. This guide holds the **why**: Matt's vision, the rules that live outside the code, decisions already made, and what his group has liked or ruled out. Read it before changing anything, and keep it up to date when a decision changes. **Standing rule: whoever ships a change updates this guide in the same push (or a docs-only follow-up commit right after), so the guide never drifts from the app again.**

---

## 🧪 In the sandbox right now — NOT live yet

These changes exist **only in the sandbox** (staging site) and are waiting for Matt's play-test. They are **not** in the live app, and not in the live guide's main text.

**Dec 31, 2026 — 🎆 Confetti resize fix (sandbox v20261231-1055).** Matt photographed the New Year confetti "moved to that box" on his smartboard (Hot Seat Q14; he reports it in all games, occasionally). Root cause, proven in the harness: the ambient layer's pieces are scattered from `innerWidth`/`innerHeight` and the piece count is computed from the window's area **once, at `Confetti.start()`** — `fit()` resized only the canvas. A resize after start (the ⛶ fullscreen button, maximising the window, a resolution change) therefore left the confetti falling inside the OLD window's box at the OLD, smaller count, permanently sparse. Fix (`app/confetti.js` only): on a real size change, `fit()` now re-scatters the pieces across the new viewport and tops the count up (or trims it) to the new size's number. Look, colours, counts at a given size, and the Calm gate are unchanged; snow (snow.js) carries the same latent pattern and is NOT changed here. NOT pushed anywhere as of this entry — it waits for Matt's word, because live changes on his Dec 31 demo day are his call.

**Dec 28, 2026 — the winter build promoted to live.** Everything that used to be listed here shipped to live on Dec 28, 2026 at Matt's go (live v20261228-0745, commit `e532d4b0`): the seasonal theme system (Auto / Winter / Cozy Cats / Off) with the soft-snow build and both prevalence bumps, the beanie cat and his winter crossings, the always-Cat companion, the Spin & Solve glossy TV stage, Group as the default everywhere, the UI scrub + mobile pass, the phone-review fixes (Prompt Studio Letters default, header overlap, drippy snow caps, Kindness Cards round 3), the Classic home polish, the pen-lag fix, Check-In no-repeat cycles, and the Hot Seat lifeline swap with the 60-second Phone a Peer. (Kindness Cards and the Prompt Studio Christmas parking had already gone live on Dec 26.) The live GUIDE.md documents all of it in its main text. What remains sandbox-only is the one item below.

**Dec 30, 2026 — 🎆 Auto rings in the New Year (sandbox v20261230-1026; live v20261230-1023 in the same step).** At Matt's direct instruction ("make the live version we just pushed have the new years theme as default"), Auto is date-aware again for one window, in BOTH repos: with the season preference on **Auto**, `Season.resolved()` returns **🎆 New Year for visits through January 2, 2027** (visitor-local date < Jan 3, 2027), then **❄️ Winter**. Explicit picks and the stored 'xmas' → Winter migration are untouched; the header button shows the resolved icon while on Auto, and the Settings picker's Auto entry names the current resolution via `Season.autoLabel()`. The live GUIDE's Dec 30 bullet documents it in full. This note is the only 🧪-section change in this push — the fuller reconciliation of this section (the Dec 29 items below have since promoted to live) is still pending a later push.

- **🪑 Hot Seat: whole-group line-up trimmed to just the four (Dec 29, 2026, sandbox v20261229-1501)** — Matt reported back on the group lifelines he'd been testing and chose, verbatim on the options widget: "Trim group Hot Seat to just the four". **Whole-group games now offer exactly: 50:50 ×1, 🔍 Google It ×2 (two independent charges), 📞 Phone a Peer (60s).** Removed from the group line-up: 🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice — gone from the group `LIFE` array and their buttons are no longer rendered in group play, so they appear nowhere in a group game. **Their implementations were NOT deleted:** the three handlers remain in `hotseat.js`, now wired only if their button exists (`if (!who && $('#hSilent', el))` etc.), so restoring one is just its render line + its LIFE entry. **Team-rotation and solo/single-team line-ups are completely unchanged** (team: 50:50, 👥 Ask the Group, 📞 Phone a Peer, 🔍 Google It; single team: 50:50, 🔍 Google It ×2, 📞 Phone a Peer). Text caught up in the same push: the setup screen no longer says "seven when the whole group plays" (just "Four lifelines"), and the How to Play paragraph in `core.js` now says the whole-group line-up "is trimmed to exactly those same four". §6's line-up table above matches. Verified in the jsdom harness (160 checks, 0 failures): whole-group games fresh at 1586×721 and on a return visit at 390×844 start with exactly four lifeline buttons, the three removed lifelines appear nowhere in group play, both Google charges work independently, Phone opens at 60s, 50:50 fires once, spent lifelines stay spent across questions and reset in a new game — and solo and 3-team games confirm their line-ups and behaviour are exactly as before. A gameplay change, so sandbox-only under Matt's Dec 21, 2026 rule until he promotes it.
- **🛡️ Long-press armour, app-wide (Dec 29, 2026, sandbox v20261229-1457)** — Matt approved extending the Say It re-peek armour to everything: "Feel free to apply that to all buttons if you don't think it would conflict with anything." It is now an **app-wide convention**: one labeled `🛡️ LONG-PRESS ARMOUR` block in `styles.css` gives every button-like control (`button`, `.btn`, `[role="button"]`, `summary`, and the app's tappable classes — home cards, answer tiles, chips, tabs, lifelines, wheel/crossword cells, Check-In hub, Escape Room objects, Kindness chips/toggles, etc.) `-webkit-touch-callout: none; user-select: none; touch-action: manipulation`, and one delegated `contextmenu` guard in `App.init` (`core.js`) suppresses the OS copy/paste/highlight menu **only** when it starts on one of those controls. The two selector lists mirror each other — keep them in sync. **Audit exceptions (deliberately NOT armoured):** text entry is untouched — `input`/`select`/`textarea` keep the base rule's `user-select: text`, and the guard explicitly bails inside them, so typing, selecting and pasting in Prompt Studio, Kindness Cards type mode, the Editor, team-name fields and every dropdown work exactly as before; the pen canvases (Whiteboard, Kindness ink, Draw It) keep their own `touch-action: none` pointer handling; the Timer's draggable cat (`.tm-runner`) keeps its own drag rules (it already carried `user-select: none` + `touch-action: none`) and is excluded from the selector on purpose. No intentional long-press behaviour exists anywhere in the app (the audit found none — no long-press timers, no HTML5 drag-and-drop, no range sliders), so nothing else needed exempting. Desktop note: mouse text selection was already off app-wide via the base `body { user-select: none }` rule (fields excepted) — this change neither adds nor removes that; right-click on plain (non-control) text is NOT suppressed by the guard, and the UI scrub's keyboard focus rings are unaffected. The Say It-specific armour from v20261229-1443 stays in place, now redundant but harmless. Verified in the jsdom harness (67 checks, 0 failures): home, Teams, Settings, Prompt Studio (incl. the Kindness Cards tab and Type mode), Whiteboard and Timer screens, fresh + return visits at 1586×721 and 390×844, zero page errors — buttons/cards/tabs computed armoured, name inputs and the Kindness textarea type and select normally with their context menu intact, selects untouched, both pen canvases still `touch-action: none`, the Timer cat still on its own drag rules, and `contextmenu` prevented on controls but not on plain text, fields, or canvases. A UI-layer change, so sandbox-only under Matt's Dec 21, 2026 rule until he promotes it.
- **🪑 Hot Seat: 📞 Phone a Peer joins the whole-group line-up (Dec 29, 2026, sandbox v20261229-1455)** — Matt's call: "In group hot seat, we should have two Googles, a 50/50 and a phone a friend. Let's try those lifelines. Phone a friend should be 60 seconds but the time on the test is good." Until now the whole-group game was the one mode with **no** Phone: its line-up swapped Ask the Group *and* Phone a Peer out. The button (📞, title "Phone a Peer — 60 seconds with one person", overlay headed "📞 Phone a Peer" — the shipped label is unchanged) now renders and wires in group games too, reusing the exact solo/team implementation: the same 60-second ring-clock overlay, the same once-per-game charge. Nothing else about the group line-up moved — the three group lifelines being tested (🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice) all stay. **The per-mode line-ups after this change:** a team in the seat with 2+ teams — 50:50, 👥 Ask the Group, 📞 Phone a Peer (60s), 🔍 Google It; a single team in the seat — 50:50, 🔍 Google It ×2 (two independent charges), 📞 Phone a Peer (60s); the whole group — 50:50, 🔍 Google It ×2, 📞 Phone a Peer (60s), 🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice (seven in all; the setup screen's count now says so, and the How to Play paragraph in `core.js` matches). Group Phone was **not** already 60s — group had no Phone at all; the 60 seconds is the existing solo/team duration, carried over untouched. Verified in the jsdom harness (156 checks, 0 failures): whole-group games fresh at 1586×721 and on a return visit at 390×844 — line-up present and live at start, Google #1's 30s overlay leaves Google #2 live, Phone opens at exactly 60s under the "Phone a Peer" heading, 50:50 removes two answers once, spent lifelines stay spent across questions and reset in a new game — plus solo and 3-team games confirming their line-ups are behaviour-identical to before. A gameplay change, so sandbox-only under Matt's Dec 21, 2026 rule until he promotes it.
- **👀 Say It "Peek again" (Dec 29, 2026, sandbox v20261229-1443)** — Matt's ask: after the clue-giver peeks, they needed another peek in case they forget the word or the don't-say list mid-turn. A **👀 Peek again** button now sits in the Say It play screen's top bar (ghost button), visible **only while describing** — never before the first peek, during it, between words, or after the turn. **One tap** swaps the card to the same peek card the first look uses (word + full don't-say chips; the first peek and the re-peek now share one `peekCardHTML` renderer); it **hides itself after ~3 seconds**, and a **second tap hides it sooner** — on a shared smartboard the secret never latches. (The first build used press-and-hold; Matt reported the same day that a long press pops the OS copy/paste menu on his classroom board, so hold was dropped for tap.) The button, the peek card and the action buttons are armoured against long-press regardless — `user-select: none`, `-webkit-touch-callout: none`, `touch-action: manipulation` on the button, and a screen-level `contextmenu` suppression — and that armour covers the existing first-peek controls too. It is purely visual: the clock is never paused or reset, scoring and round state are untouched, and it can be used any number of times per word. Verified in the jsdom harness (83 checks, 0 failures): full rounds fresh at 1586×721, a return visit at 390×844, and a no-clock round — control absent before/during the first peek and at turn end, tap reveals, second tap hides, auto-hide at ~3s, clock seconds keep counting through reveals, tally unchanged across repeated re-peeks, armour checks pass, zero page errors. Sibling note (unchanged): Draw It already has a mid-round re-peek (its whiteboard 👀 Peek button); Charades still shares Say It's old one-peek pattern — flag to Matt if he wants the same treatment there. A gameplay-mechanic change, so sandbox-only under Matt's Dec 21, 2026 rule until he promotes it.
- **🎆 New Year seasonal theme (Dec 28, 2026, sandbox v20261228-0806)** — Matt's commission the morning the winter build promoted: "kick over the new years theme… just be sure not to overwrite any of the others" and "I'd still like to toggle through the themes." A fifth mode, **🎆 New Year** (`gss-season: 'newyear'`), joins the Settings picker and the header-button cycle — **Auto · Winter · New Year · Cozy Cats · Off** — as a purely ADDITIONAL mode: Winter, Cozy Cats and Off are untouched, Auto still means Winter, and a stored `xmas` still reads as Winter. The treatment (one labeled `🎆 NEW YEAR` block in the seasonal section of `styles.css`, keyed off `body.season-newyear`): midnight-navy body gradients with gold/violet glows, a midnight header with a gold shimmer and gold trim, midnight panels/modals/menu/scorebar with gold borders, golden title glow, gold medallion rings on Classic (where Winter's are icy), a **sparkle band** on the home game cards — our own inline-SVG four-point stars in gold/silver/violet over a faint gold wash — **instead of** the snow cap (caps stay keyed to `body.season-winter`, so they can never show here), and a small **"🎆 Happy New Year!"** banner beside the home title (one absolutely-positioned element in the Cozy Cats yarn-ball slot; no layout change). The falling layer is **confetti** (new file `app/confetti.js`, built to snow.js's conventions: one canvas at z-index 9000 under the cat, pointer-events none): ≈85 small gold/silver/violet paper rectangles at 1586×721 (`min(88, area ÷ 13500)`, the snow boost's cap) that fall, sway, spin and tumble; **snow never falls in New Year mode** (season.js forces the snow layer off, whatever the Falling snow setting says) and **confetti never falls in any other mode**; Calm motion settles it to the same 10% near-static drift snow uses. The cats wear a **gold party hat** in this mode instead of the beanie (inline SVG in `kitty.js`: gold cone, violet sash + band, pale star, gold pom-pom; worn by the wandering cat in ground scenes and by the Escape Room helper): a cone seated like the beanie — mass above the crown, band landing at ≈.21–.32em on the crown line (`.k-partyhat`: width .8em, top -.32em, rotate(-6deg), same JS left offsets 30%/2% wanderer and 26%/1% ER helper) — so no band crosses the face. **Content rule baked in: the New Year vocabulary is fireworks, confetti, stars, sparkles and the countdown — no drinks imagery or references anywhere in the mode.** Verified in the jsdom harness (151 checks, 0 failures): fresh + return visits at 390×844, 844×390, 768×1024 and 1586×721 for every stored `gss-season` value (auto / winter / newyear / cats / off / legacy xmas / bogus), the per-mode matrix (snow only in Winter, confetti only in New Year at the capped count in palette colours, caps only in Winter, sparkle band + banner only in New Year, beanie only in Winter, party hat only in New Year, bare-headed cats otherwise), in-visit toggling through the whole cycle, and the Settings picker listing all five modes. jsdom has no layout engine, so pixel judgement — the hat seating and the band on real cards — is Matt's smartboard/phone verdict, as usual. A UI/UX change, so sandbox-only under Matt's Dec 21, 2026 rule until he promotes it.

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
  - Team in the hot seat: 50:50, 👥 Ask the Group, 📞 Phone a Peer, 🔍 Google It. Single team in the seat: 50:50, 🔍 Google It ×2, 📞 Phone a Peer.
  - Whole group: **exactly four** — 50:50, 🔍 Google It ×2, 📞 Phone a Peer (60 seconds). (Ask the Group doesn't fit a room that's already answering together. The group line-up is **sandbox-only** in this form — Phone a Peer joined it Dec 29, 2026 and Matt trimmed it to just the four the same day; live group games don't have Phone yet and still carry the older line-up. See the 🧪 section.)
  - The three extra group lifelines (🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice) were **removed from the group line-up on Dec 29, 2026** at Matt's word after testing — he chose "Trim group Hot Seat to just the four" on the options widget. Their implementations remain in `hotseat.js`, guarded on their buttons existing, so restoring one is just its render line + its LIFE entry. Don't re-add any without Matt's say-so.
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
