# 🧪 Game Show Studio — SANDBOX

This repo is the **staging twin** of the live Game Show Studio
(`mdmainhart123/game-show-studio`). Everything here is a copy of the live app,
used for building and testing changes safely before they reach Matt's group.

- **Staging site:** https://mdmainhart123.github.io/game-show-studio-sandbox/
- **Live site:** https://mdmainhart123.github.io/game-show-studio/

## The workflow

1. **Build and test here first.** New features, fixes, content changes, and
   redesigns land in this sandbox and get exercised on the staging site —
   including on a real smartboard-sized screen and a phone.
2. **Matt approves.** Nothing moves to live on a guess; Matt looks at the
   staging version and gives the go.
3. **Promote the same files to the live repo.** The exact files that were
   tested here are pushed to `game-show-studio`, with the usual version bump
   (and a new content id if `mycontent.js` changed). Then the live site is
   verified, and `GUIDE.md` is updated in step.

## Why it's safe

- The staging site is a **separate site with its own storage**. Browsers keep
  each site's local storage apart, so sandbox testing — saved teams, question
  cycles, merged content, settings — **never touches the live app's data** on
  any device.
- The live repo and live site are not affected by anything pushed here.

## Notes

- The app files live in `app/`; the "Publish to GitHub Pages" workflow
  publishes that folder as the site root, same as live.
- This sandbox started as an exact copy of live version `20261220-2151`
  (content id `muse-2026-12-20-cleanup2`) on Dec 20, 2026.
- The `GUIDE.md` in this repo is a copy for reference. The **live guide** is
  the one in `game-show-studio` — keep that one current.

## ❄️ Winter Showcase (Dec 21, 2026)

Matt may demo this app in a job-interview final round, so the sandbox became
the **seasonal showcase build**: a winter theme with animations, a warm
"Cozy Cats" theme, and a toggle to move between them. (A Christmas layer
sat on top of Winter from Dec 21 until Dec 26, 2026, when Matt had it
removed — see the Dec 26 entry under Experiments.) Everything seasonal is **additive and off by default**
— with the seasonal theme set to **Off**, the app is exactly the app of
Dec 21, 2026. The showcase **promoted to live on Dec 28, 2026** (live
v20261228-0745, commit `e532d4b0`) at Matt's go; the 🎆 New Year mode added
later that morning (see the Dec 28 entry under Experiments) is the
sandbox-only piece now.

### 🔙 Restore point — read this before changing anything

- **Pre-build commit:** `c09b0b2394fdd6d0374253006e100ccb812a5cfb`
  (sandbox v20261221-1953 — BETA badge, cat layering + plane/sled/elf
  crossings, Classic polish, pen fix, wheel randomization).
- **Restore branch on GitHub:** `restore-point-20261221` points at that
  exact commit. A pristine local copy of the pre-build tree is also kept at
  `~/workspace/game-show-studio-sandbox-restore-20261221`.
- **Fast in-app revert (no GitHub needed):** Settings → 🏆 Every game →
  ❄️ Seasonal theme → **Off**, or tap the ❄ button in the header until it
  cycles to Off. The seasonal layer is inert when off — today's app,
  pixel for pixel.
- **Full code revert (one step):** snapshot-push the contents of the
  `restore-point-20261221` branch (or the local pristine copy above) back
  onto `main` with the usual connector snapshot procedure, using a fresh
  version stamp. That returns every app file to the pre-build state.

### How the seasonal system works

- **One new file:** `app/season.js` (the `Season` object). `core.js` only
  gained three small marked hooks (`// ❄️ SEASON`): `Season.init()` in
  `App.start()`, a Settings picker, and nothing else. All seasonal styling
  lives in one labeled block at the end of `styles.css`
  (`❄️ SEASONAL THEMES START … END`), keyed off body classes
  `season-winter` / `season-cats`. Delete the block + the
  hooks + `season.js` and the app is back to Dec 21 exactly.
- **Modes** (Settings picker, persisted in `localStorage` key
  `gss-season`; also mirrored to the ❄ header button beside the BETA
  badge, which cycles modes with a tap):
  - **Auto** — Winter. (Before Dec 26, 2026, Auto also carried the
    Christmas layer through Dec 26; that layer is removed, and a stored
    `xmas` preference now reads as Winter.)
  - **Winter** — the snowy showcase look.
  - **New Year** — (added Dec 28, 2026, sandbox-only) midnight navy +
    gold, falling confetti instead of snow, a sparkle band on the home
    cards instead of snow caps, and a gold party hat on the cats instead
    of the beanie. See the Dec 28 entry under Experiments.
  - **Cozy Cats** — warm cream/ginger look, paw prints, yarn; the cats
    run this place.
  - **Off** — today's app, untouched.
- **Winter** brings falling snow (the existing `Snow` layer, slightly
  richer; Calm motion slows it to a near-static drift), an icy
  deep-blue/aurora body gradient, a frosted-glass top bar and panels,
  snow caps on the home cards, and icy rings around the Classic home
  medallions. Warm amber (Classic's gold) stays as the contrast accent.
- **The cats' winter kit:** in Winter mode the **Escape Room helper cat**
  and the **wandering cat** (ground scenes) wear a **knit beanie** — teal
  dome, ribbed band, white pom-pom. It replaced the Santa hat on
  Dec 26, 2026, when the Christmas layer was removed.
- **Calm / reduced motion:** snow drifts at ~10% speed, the aurora
  animation stops, the beanie is static — all seasonal motion
  goes through the same `body.motion-calm` gate as the rest of the app.
- Mode changes crossfade (a 0.7s `season-switch` transition class) —
  never a flash.

## Experiments

### Jan 1, 2027 — 🚀 The whole Jan 1 chain PROMOTED TO LIVE (live v20270101-2330, commit `03b94e77`)

At Matt's go ("Push everything live", 11:26 PM ET; the data resolution approved 11:29 PM ET), the entire sandbox chain below shipped to the live repo in one push: 🌐 Play Together (beta), 🔗 per-game deep links + the routing hardening, the 🧐 Lubbock, Texas deck, the 🐈 kitty nap fix, the 🧐📱 Myth or Fact? phone fit, the 📱 phone Home banner/topbar fixes, and the 🥳 Party Time rename with the held season flip (Auto → Party Time at every date). **Data reconciliation (the Dec 28 rule, enforced by a stop-and-report on the first attempt):** live's data files were ahead, so `mycontent.js` and `checkin.js` shipped as live's files byte-for-byte (sha256-verified; content id `muse-2026-12-29-livepromo2` unchanged), and `activities-data.js` shipped as **live's file verbatim + only the 16-line Lubbock block** inserted after the Christmas myths — live's parked-sets header and its Dec 21 fact-check-corrected "Jingle Bells" wording ("first song played on musical instruments in space") win over the sandbox's older copies; live's six extra Prompt Studio packages and six extra Myth or Fact? topics all survive. The live GUIDE.md was promoted in the same push (the chain's bullets moved into §5 main text and the season section was rewritten for Party Time), and this sandbox GUIDE's 🧪 section is cleared with the sandbox copy re-synced to the live GUIDE. Verified: full harness suite on the merged live tree (season 614 · deeplink 30/30 · deeplink-cat 18/18 · mythfact-phone 35/35 · Play Together 25/25 · confetti 20/20 · snow 35/35 · Hot Seat trim 160/160, zero failures), all nine pushed files read back blob-identical, and the deeplink + mythfact-phone harnesses re-run green against the deployed live build (`#myth-or-fact/lubbock` lands in the Lubbock deck; the served home resolves Auto → Party Time). The entries below are the build record of what shipped.

### Jan 1, 2027 — 🥳 New Year theme renamed "Party Time"; the Jan 3 season flip is HELD (sandbox v20270101-2152) — SANDBOX ONLY

- **Why:** Matt (9:51 PM ET): "Leave new years there and don't switch yet.
  Can we just rename it? It's pretty cool and looks like a party and gives
  the game a cool, fun vibe." He picked the name **🥳 Party Time** from a
  three-way choice. The navy-and-gold look stays as Auto's standing face —
  including across the FundView email send — with no mid-send theme shift.
- **What changed (theme chrome only):**
  - `app/season.js`: `LABEL.newyear` '🎆 New Year' → '🥳 Party Time';
    `ICON.newyear` '🎆' → '🥳'; `autoResolved()` now returns 'newyear' at
    every date (the `new Date() < new Date(2027, 0, 3)` boundary is gone).
    Header comments carry the dated rename note.
  - `app/core.js`: the Settings picker entry `['newyear', '🎆 New Year']` →
    `['newyear', '🥳 Party Time']`, and the no-Season fallback Auto label
    now reads '✨ Auto — 🥳 Party Time'.
  - `app/styles.css`: the Home banner `content: '🎆 Happy New Year!'` →
    `'🥳 Party Time!'` (placement/styling verbatim, incl. the v20270101-2117
    phone own-line rule); the banner block's comment updated to match.
- **Deliberately NOT changed:** the internal id stays `newyear` (stored
  `gss-season` value, `season-newyear` body class, every CSS hook) — a pure
  relabel, so stored explicit picks, first-visit defaults and the
  `xmas`→Winter migration are untouched. Palette, confetti behaviour,
  sparkle band and the cat's gold party hat: unchanged. **Content
  untouched:** New Year topics, Prompt Studio New Year packages, the
  Countdown Room (incl. its "Happy New Year!" win line), the core.js help
  text's topic list — all content strings left as-is per the scope guard.
  Internal code comments in confetti.js/kitty.js/escape.js still say "New
  Year mode" (history, not UI).
- **Harness:** `auto-ny-harness.js` rewritten to the new spec — Auto's
  expectations are now date-independent (Party Time at Dec 30, 2026 ·
  Jan 2, 2027 23:00 · Jan 3, 2027 00:00 · Jan 5, 2027 · Feb 15, 2027), the
  stored-`newyear` header icon expectation is 🥳, the Auto picker label is
  '✨ Auto — 🥳 Party Time' at every date, a new assertion pins the picker
  entry's own label '🥳 Party Time', the cat-hat checks expect the party
  hat at both headline dates, and the return-visit check now expects Party
  Time (confetti, no snow) when reopened Jan 5. Full regression suite
  re-run (see the verification line in GUIDE's 🧪 entry).

### Jan 1, 2027 — 🧐📱 Myth or Fact? phone fit: the reveal now fits a portrait phone (sandbox v20270101-2138) — SANDBOX ONLY

- **Why:** Matt retested the Lubbock deep link on his iPhone (~9:35 PM ET).
  The routing fix worked — he landed in the deck — but the reveal state
  didn't fit his phone: the "MYTH!" stamp was clipped at both edges, the
  card frame ran past both sides of the screen, the why-text spilled out
  of the card's bottom (running over the Next button and off behind the
  browser chrome), and the card top disappeared under the header.
- **🔍 ROOT CAUSE (two halves, both in the base `.mf` CSS):** (1) The
  stamp's font-size is driven by viewport **height** — `clamp(48px, 11vh,
  120px)` ≈ 93px on a 390×844 phone — so "🧐 MYTH!" had a ~550px
  min-content width, and a flex item never shrinks below its min-content:
  the card (and its frame) overflowed the 390px screen on both sides.
  (2) `.mf` was `height: 100%` with the card at `flex: 1; min-height: 0`,
  so a reveal taller than the screen stayed locked in a screen-height
  box and its **centred** content spilled symmetrically out of the card —
  up under the header and down over the Next button's row. The button
  never floated; the why-text was painting over it.
- **The fix (`app/styles.css`, ONE new block, marker "📱 MYTH OR FACT
  PHONE FIT"):** a single `@media (max-width: 760px) and (min-height:
  501px)` block — the Kindness containment pattern. `.mf` becomes
  `height: auto; min-height: 100%` so it **grows** and `#screen` scrolls;
  the card becomes `flex: 1 0 auto` so it can never be shorter than its
  content (no spill in either direction, and it still fills the screen
  and centres when the content is short); card children are capped
  (`min-width: 0; max-width: 100%`); the stamp is sized off viewport
  **width** (`clamp(30px, 12vw, 52px)`, letter-spacing 1px); statement,
  why and vote-button type drop a notch so a whole reveal sits closer to
  one screenful. Scope: Myth or Fact? only (setup, voting, reveal,
  finish). **Desktop is provably untouched:** the styles.css diff against
  the pre-fix file is a pure insertion (+27 lines, −0), every new rule
  lives inside the phone-only media condition, and the base `.mf` rules
  are verbatim (asserted in the harness).
- **Verified:** new `mythfact-phone-harness.js` **35/35** — Part A boots
  the real app at 390×844 and plays the full Lubbock deck (deep link →
  setup → 12 reveals → finish), asserting Next sits in normal flow after
  the card on every round (static position, outside the card, actions row
  follows the card) with zero errors; Part B is computed-style analysis
  (jsdom has no layout engine and ignores @media widths — probed) that
  evaluates the geometry arithmetically with **real Fredoka 700 glyph
  advances measured via fontTools** (MYTH! 2.985em · FACT! 2.843em ·
  Great job! 4.501em; emoji 1.2em; ×1.11 safety): "🧐 MYTH!" ≈273px and
  "✅ FACT!" ≈265px vs the card's ≈315px inner width at 390px — both fit
  on one line; "🎉 Great job!" (≈357px) wraps to two lines **inside** the
  card (no nowrap anywhere, children capped at 100%); vote-button labels
  ≈168px vs 175px buttons. Regressions: deeplink 30/30 · deeplink-cat
  18/18 (one 17/18 timing flake, clean on re-run) · Play Together 25/25 ·
  season 464/464 · confetti 20/20 · snow 35/35 · Hot Seat trim 160/160.
  Real-pixel layout remains Matt's phone verdict.
- **Watch-out for other games (noted, not fixed — this run was Myth or
  Fact? only):** the trap's ingredients — display type sized off viewport
  *height* inside a fixed-height layout — exist elsewhere too; Trivia's
  question card (`.tq-card`) already carries phone overrides for exactly
  this reason. Any other game that gets deep-linked for phone use
  deserves the same fit check first.

### Jan 1, 2027 — 🔗🐈 Deep-link routing fix + kitty nap fix + 📱 phone header/banner fixes (sandbox v20270101-2117) — SANDBOX ONLY

- **Why:** Matt tested the Lubbock deep link on his iPhone (~9:09 PM ET) and
  landed on **Home** — in the in-app browser AND in real Safari. This build
  is the diagnosis and the fix.
- **🔍 ROOT CAUSE (record this — future builds need it):** the deployed
  v20270101-2051 build was **correct but deaf**. Deployment was exonerated
  (the served `index.html`/`core.js` were fetched and are byte-identical to
  the repo, v20270101-2051, `openDeepLink` present), and the code was
  exonerated by running the **served** files in the harness with the cat
  enabled and full normal init: a fresh load of `#myth-or-fact/lubbock`
  routes to Myth or Fact? with Lubbock preselected — fresh and return
  visits, 390×844 and 1586×721. BUT v2051 read the hash **exactly once, at
  load**, with no `hashchange`/`pageshow` routing. On Matt's phone the link
  opened onto a page that was already loaded/restored (he'd had the sandbox
  open ~25 minutes earlier for the Play Together test), so the fragment
  change was a **same-document navigation — no reload, no routing** — and
  Home stayed up. Both browsers failed identically because they share the
  phone's WebKit page/cache machinery. **Lesson: a deep link must be routed
  whenever the hash appears, not only at load.**
- **The fix (`app/core.js`):** `openDeepLink()` now delegates to
  `routeDeepLink(atLoad)`, called (a) at the end of `App.start()` as
  before, (b) on `hashchange`, (c) on `pageshow` when the page is restored
  from the back/forward cache, and (d) once more 800 ms after load in case
  a webview applies the fragment late. Post-load calls never yank a session
  Home on an empty/unknown hash, and a hash that already landed is not
  routed twice (`App._dlHash`). The app itself never sets `location.hash`,
  so these listeners only ever fire for a real inbound link. The Snow /
  Kitty / Season init calls in `start()` are also wrapped in try/catch —
  a decorative layer throwing during init can never block routing again.
- **🐈 Kitty nap fix (`app/kitty.js` line 213):** the pre-existing
  ReferenceError flagged in the v20270101-2051 entry below is FIXED —
  `cat.className = 'kitty nap' + cls` → `'kitty nap'`. (Diagnosis note: the
  bug was real but **innocent** of the routing failure — it fires seconds
  after load inside the cat's async scene loop, wrapped in try/finally,
  and the cat-enabled harness routed fine with it present.)
- **📱 Phone Home fixes (`app/styles.css`, portrait-phone media queries
  only — desktop/smartboard rules untouched):** (1) the New Year banner
  (`.hm-head::after`, floated over the title) now takes its own line above
  "LET'S PLAY!" at ≤760px wide instead of overlapping it; (2) the top bar
  no longer clips ⛶/☰ off the right edge at 390px — the BETA pill hides,
  header buttons take the 38px phone size, and under 480px the "Game Show
  Studio" wordmark text steps aside (logo + season button stay as the
  brand/Home target).
- **Verified:** new `deeplink-cat-harness.js` — 18/18 against the fixed
  build, run against the pre-fix DEPLOYED build first to convict/acquit
  (routing 6/6 acquitted; nap + hashchange checks failed pre-fix, pass
  now): deep link lands at both sizes with the cat wandering, forced nap
  scene throws nothing and reaches class exactly `kitty nap`, return-visit
  freshness, and same-document `location.hash` assignment routes with the
  Lubbock preset. Regressions: deeplink 30/30, playtogether 25/25, season
  464/464, confetti 20/20, snow 35/35, Hot Seat trim 160/160. CSS fixes
  verified as scoped to phone media queries only (desktop rules
  byte-identical); real-pixel layout is Matt's phone verdict, as always.

### Jan 1, 2027 — 🔗 Per-game deep links + 🧐 Lubbock, Texas Myth or Fact? deck (sandbox v20270101-2051) — SANDBOX ONLY

- **Why:** In Matt's Dec 31 FundView final demo, the panel (playing library
  programming coordinators) asked whether local content could be programmed
  into the Studio for their local audience — Lubbock, Texas, FundView's home.
  Matt is emailing them an in-character follow-up with a link that opens
  Myth or Fact? pre-loaded with a Lubbock deck. This build makes that link
  and that deck. Promotion to live and the email are separate, later steps
  on Matt's go.
- **Deep links (`app/core.js`, `App.openDeepLink`):** the hash is read at
  load (and, since v20270101-2117, whenever it changes afterwards — see
  the fix entry above). `#<game>` opens the Studio straight into that game's entry
  screen instead of Home; no hash or an unknown hash lands on Home exactly
  as before, and all normal navigation works after landing. A deep link is
  a **fresh start**: it never resumes a saved in-progress game, and other
  games' saved state is untouched. Slugs: `trivia`, `quiz-board`,
  `hot-seat`, `myth-or-fact`, `two-truths`, `spin-solve`, `word-guess`,
  `crossword`, `match-it`, `draw-it`, `say-it`, `charades`,
  `would-you-rather`, `escape-room`, `play-together`, `prompt-studio`,
  `check-in`, `gratitude-jar`, `timer`, `whiteboard`, `home`.
- **Topic preset:** `#myth-or-fact/<segment>` also presets the Myth or
  Fact? topic — the segment is the start of the topic's slug (or the full
  slug), so `#myth-or-fact/lubbock` selects **Lubbock, Texas**, sets the
  count to the whole deck, and resets that topic's no-repeat cycle so the
  linked deck starts fresh and complete. An unknown segment still opens
  the game on its default topic. (Presets are Myth or Fact?-only for now;
  other games' setup state didn't make them trivial.)
- **The Lubbock deck (`app/activities-data.js`):** 12 new Myth or Fact?
  statements under the topic **Lubbock, Texas** — 6 FACT / 6 MYTH — on
  Lubbock high school football (the 1968 Estacado Matadors' first-year
  state title, the Lubbock High Westerners' back-to-back titles, a mascot
  mix-up), Texas Tech (founded 1923; Matadors before Red Raiders), Buddy
  Holly (born in Lubbock; the Holley→Holly contract typo), Prairie Dog
  Town, the "Hub City" nickname, United Supermarkets and the Silent Wings
  Museum. **Every claim fact-checked** against UIL, Lubbock ISD, Texas
  Tech, Texas Historical Commission, NPS and United's own sources —
  report: `~/workspace/game-show-studio-audit/fact-check-lubbock-myth-or-fact.md`.
  Two claims were reworded for accuracy (Prairie Dog Town's start is
  "1930s / four dogs," avoiding a 1935-vs-1937 source conflict); none
  dropped. House rules kept: no banned topics, no Buddy Holly death or
  1970 tornado content. The deck appears in the game's normal topic
  picker like any other topic. Content id unchanged (the deck lives in
  `activities-data.js`, not the `mycontent.js` the id governs).
- **The link Matt will send (sandbox form):**
  `https://mdmainhart123.github.io/game-show-studio-sandbox/#myth-or-fact/lubbock`
- **Verified:** new `deeplink-harness.js` — 30/30 (Lubbock landing +
  preset + full-deck play, plain slugs, unknown hash/preset fallbacks,
  return-visit freshness with other saved state intact, Home navigation,
  deck integrity + banned-word grep). Regressions re-run in the same pass.
- **⚠️ Found here, FIXED in v20270101-2117 (see the entry above):**
  `app/kitty.js` line 213 — `cat.className = 'kitty nap' + cls`
  referenced an undefined `cls`, so the wandering cat's nap scene threw
  a ReferenceError a few seconds into the visit whenever the random
  scene picker chose "nap." It surfaced by crashing this build's
  harness; it was in the shipped app (both repos), unrelated to this
  change.

### Jan 1, 2027 — 🌐 Play Together (beta): online multiplayer prototype (sandbox v20270101-2037) — SANDBOX ONLY, waiting for Matt's two-device test

- **What:** Matt asked for distance play ("others can join online to the
  same game") and approved a sandbox prototype the same evening. Home →
  Activities gains one entry, **🌐 Play Together (beta)**. One device
  hosts 🧐 **Myth or Fact?** and shows a big 4-letter room code; players
  open the Studio on their phones, enter code + name, and vote ✔ FACT /
  ✖ MYTH from their own screens. The host screen shows live vote counts
  (no names during voting), reveals with per-player results, and a
  running scoreboard. 100 points per right call, same statements as the
  on-board game (`GS_ACTIVITIES.myths`, via the usual `Cycles.draw`).
- **Architecture:** new `app/remote.js` is a transport-agnostic sync
  module — host is authoritative and broadcasts state; players send
  actions; presence via heartbeat (join / away / back / leave). Game
  code (`app/playtogether.js`) only talks to that interface, so a
  production backend can replace the transports without touching the
  game. Transport 1: **PeerJS** over the free public PeerJS cloud
  broker, lazy-loaded from CDN only when Play Together is opened (the
  room code is embedded in the host's peer id); `index.html` CSP now
  also allows the jsDelivr CDN and the PeerJS broker. Transport 2:
  **BroadcastChannel loopback** (same-device tabs), used automatically
  if the broker/CDN is unreachable — the lobby says so honestly
  ("Test mode"). If everything fails, the feature reports it and every
  existing game is untouched.
- **Edge cases handled:** duplicate names get a polite suffix (Sam →
  Sam 2); mid-game joiners spectate until the next round; a player who
  goes silent is marked *away* and the game continues; the host ending
  the game gives players a friendly goodbye screen; the host can't
  start with an empty room.
- **Verified:** new jsdom harness (`playtogether-harness.js`) driving
  the real screens in separate windows over the local transport —
  host + 3 players: room create/join, lobby presence, duplicate names,
  round open, both vote, tally, reveal scoring (+100 to exactly the
  right voter), mid-game spectate, disconnect → away, host end, fresh +
  return visits, 1586×721 host / 390×844 players, zero page errors —
  25/25. Regressions: season 464/464, confetti 20/20, snow 35/35,
  Hot Seat trim 160/160, `node --check` clean. **Not** proven by any
  harness: real cross-device PeerJS behavior — that's Matt's
  two-device test on this staging site.
- **Known limits / next step:** the public PeerJS broker is
  prototype-grade (free community relay, no SLA). Production =
  activating a Firebase backend behind the same `remote.js` interface;
  that needs one short Google-account step with Matt. No existing game
  files changed (one HOME_ACTS line + version stamps in `core.js`;
  script tags + CSP in `index.html`; data files untouched; content id
  unchanged).

### Jan 1, 2027 — ❄️ Snow resize fix (sandbox v20270101-1505) — IN FLIGHT to live in the same sequence

- **Why:** the Jan 1 intense audit proved `app/snow.js` carries the
  identical stale-scatter pattern the confetti fix just cured: flake
  count and scatter are computed once, at `Snow.start()`, and `fit()`
  resized only the canvas. A resize after start (the ⛶ fullscreen
  button, maximising, a resolution change) left the snow at the old,
  smaller count — start at 760×500 → 28 flakes; fullscreen to
  1586×721 → still 28 instead of ≈85. The spread self-healed as
  flakes recycled, but the density never recovered. With Winter
  taking over Auto on Jan 3, Matt's normal load-then-fullscreen flow
  would have run thin snow all session. Matt's go: "Fix the snow the
  same way now."
- **Fix:** on a real size change, `fit()` re-scatters the flakes
  across the new viewport and tops the count up (or trims it) to the
  new size's number — the same approach as `confetti.js`. Both count
  formulas preserved exactly (soft/boost `min(88, area ÷ 13500)`;
  original Falling-snow `min(90, area ÷ 16000)`), as are the two
  depth layers, flake look/sizes/speeds, sprites, and the Calm gate.
  `app/snow.js` is the only code change.
- **Verified:** new jsdom snow harness mirroring the confetti
  scenarios — 35/35 (grow tops up to 85 with immediate full-width
  coverage, shrink trims to 28, mid-fall + repeated resizes, no-change
  resize leaves flakes untouched, season cycling leaves one layer,
  fresh + return at 1586×721 and 390×844, non-boost flakes re-count
  too, zero page errors). Season regression 464/464, confetti harness
  20/20, `node --check` clean.
- **Housekeeping in the same push:** the GUIDE 🧪 section is fully
  reconciled (everything previously listed there is live; the sandbox
  GUIDE is re-synced to the live GUIDE plus the rewritten 🧪
  section), and the two superseded harnesses
  (`hotseat-group-phone-harness`, `ny-harness`) are marked retired in
  the audit folder, naming their successors.

### Dec 31, 2026 — 🎆 Confetti resize fix (sandbox v20261231-1055) — PUSHED to sandbox Jan 1, 2027; promoted to live the same day (live v20261231-1055)

- **Why:** Matt photographed the New Year confetti bunched into the
  question-card box on his smartboard (Hot Seat, Q14) and reports it in
  all games, occasionally: "the confetti moved to that box and doesn't
  fall all over the entire screen."
- **Root cause (harness-proven):** in `app/confetti.js`, the ambient
  layer's pieces are scattered from `innerWidth`/`innerHeight` and the
  piece count is computed from the window's area once, at
  `Confetti.start()`. `fit()` (the resize handler) resized only the
  canvas backing store — never the pieces or the count. Any resize
  after start (the ⛶ fullscreen button, maximising, a resolution
  change) left the confetti falling inside the old window's box at the
  old, smaller count (e.g. start at 760×500 → 28 pieces; fullscreen to
  1586×721 → still 28, all in the old box, ~0 in the new right half).
- **Fix:** on a real size change, `fit()` re-scatters the pieces across
  the new viewport and tops the count up (or trims it) to the new
  size's number. `app/confetti.js` only; look, colours, per-size
  counts, Calm behaviour unchanged. snow.js carries the same latent
  pattern — deliberately not touched in this change set.
- **Status:** verified in the jsdom harness (the B-FIX assertions fail
  on the live code and pass here; baseline/season-cycling/DPR/burst
  scenarios all pass; zero page errors). Held over Matt's Dec 31 demo
  day, then pushed to the sandbox Jan 1, 2027 at his go and promoted
  to live the same day (live v20261231-1055).

### Dec 30, 2026 — 🎆 Auto rings in the New Year (sandbox v20261230-1026, shipped to live the same step)

- **Why:** Matt's direct instruction: "make the live version we just
  pushed have the new years theme as default." Shipped straight to live
  (live v20261230-1023) as a one-off exception to sandbox-first, with the
  identical change applied here so the repos stay in sync.
- **Change:** `Season.autoResolved()` in `app/season.js` — with the
  preference on **Auto**, the resolved mode is 🎆 New Year for visits
  through Jan 2, 2027 (visitor-local date < Jan 3, 2027), then ❄️ Winter.
  Explicit picks (Winter / New Year / Cozy Cats / Off) and the stored
  'xmas' → Winter migration are untouched. The header theme button shows
  the resolved icon while on Auto, and the Settings picker's Auto entry
  names the current resolution via `Season.autoLabel()` (`app/core.js`).
- **Verified:** jsdom harness with the date stubbed in the test window
  only, 467 checks / 0 failures per repo tree — stored Auto → New Year
  (confetti, 🎆 icon, party hat) at Dec 30, 2026 and Jan 2, 2027, →
  Winter (boosted snow, caps, beanie) at Jan 3 and Jan 5, 2027; explicit
  values identical at both dates; fresh + return visits at 1586×721 and
  390×844, zero page errors.

### Dec 29, 2026 — 🪑 Hot Seat: whole-group line-up trimmed to just the four (sandbox v20261229-1501)

- **Why:** Matt's verdict on the group lifelines he'd been testing, chosen
  on the options widget: "Trim group Hot Seat to just the four."
- **Change:** whole-group games now offer exactly 50:50, 🔍 Google It ×2
  and 📞 Phone a Peer (60s). 🔄 Switch the Question, 🤫 Silent Vote and
  🎤 Quiet Voice are out of the group `LIFE` array and their buttons are
  no longer rendered in group play — but their implementations stay in
  `hotseat.js`, guarded on the button existing, so the trim is
  restorable. Team-rotation and solo line-ups untouched. Setup count
  text ("seven when the whole group plays") and the How to Play
  paragraph updated to match.
- **Verified:** jsdom harness, 160 checks / 0 failures — group games
  fresh at 1586×721 + return at 390×844 start with exactly four lifeline
  buttons, removed lifelines nowhere in group play, spent states and
  new-game reset intact; solo and team games behaviour-identical.

### Dec 29, 2026 — 🛡️ Long-press armour applied app-wide (sandbox v20261229-1457)

- **Why:** Matt, Dec 29, 2026: "Good call on armoring those buttons. Feel
  free to apply that to all buttons if you don't think it would conflict
  with anything." The Say It re-peek armour (v20261229-1443) is now one
  labeled `🛡️ LONG-PRESS ARMOUR` block in `styles.css` (callout off,
  selection off, `touch-action: manipulation` on `button`, `.btn`,
  `[role="button"]`, `summary` + the app's tappable classes) plus one
  delegated `contextmenu` guard in `App.init` (`core.js`) that suppresses
  the OS menu only on those controls.
- **Conflict audit (nothing armoured that shouldn't be):** text fields
  (`input`/`select`/`textarea`) keep `user-select: text` and their normal
  menu — typing/selecting/pasting verified working in Teams name fields,
  Settings selects, Prompt Studio and the Kindness Cards Type-mode
  textarea; pen canvases (Whiteboard, Kindness ink, Draw It) keep their
  own `touch-action: none`; the Timer's draggable cat (`.tm-runner`) is
  excluded on purpose and keeps its drag rules. No long-press timers,
  HTML5 drag-and-drop, or range sliders exist anywhere in the app.
- **Verified:** jsdom harness, 67 checks / 0 failures — home, Teams,
  Settings, Prompt Studio + Kindness tab, Whiteboard, Timer; fresh +
  return at 1586×721 and 390×844; zero page errors. Details in GUIDE §🧪.

### Dec 29, 2026 — 🪑 Hot Seat: 📞 Phone a Peer joins the whole-group line-up (sandbox v20261229-1455)

- **Why:** Matt, Dec 29, 2026: "In group hot seat, we should have two
  Googles, a 50/50 and a phone a friend. Let's try those lifelines.
  Phone a friend should be 60 seconds but the time on the test is
  good." The whole-group game already had the two Googles and the
  50:50 — but it was the one mode with **no Phone at all**: its
  line-up swapped Ask the Group *and* Phone a Peer out for the second
  Google It plus the three group lifelines.
- **What:** the 📞 Phone button now renders in whole-group games too,
  and its handler is wired unconditionally instead of only when a
  team is in the seat. It is the **same implementation** the solo and
  team modes already use — same overlay (headed "📞 Phone a Peer",
  button title "Phone a Peer — 60 seconds with one person" — the
  shipped label is unchanged), same **60-second** ring clock, same
  once-per-game charge tracked in the same `used.phone` slot. The
  group `LIFE` array gains `['hPhone', 'phone']`; nothing else in
  the line-up moved — 🔄 Switch the Question, 🤫 Silent Vote and
  🎤 Quiet Voice all stay (Matt is still testing them), so the group
  now plays with seven lifelines and the setup screen's count says
  "seven when the whole group plays". The How to Play Hot Seat
  paragraph in `core.js` was updated to match. Group Phone was not
  "already 60s" — there was no group Phone; the 60 seconds is the
  existing solo/team duration, carried over untouched, exactly the
  timing mechanism Matt said tested well.
- **Line-ups after this change:** team in the seat (2+ teams) —
  50:50, 👥 Ask the Group, 📞 Phone a Peer 60s, 🔍 Google It;
  single team — 50:50, 🔍 Google It ×2, 📞 Phone a Peer 60s;
  whole group — 50:50, 🔍 Google It ×2, 📞 Phone a Peer 60s,
  🔄 Switch the Question, 🤫 Silent Vote, 🎤 Quiet Voice.
- **Untouched:** the solo/single-team and team-rotation line-ups,
  every other lifeline's mechanics, question flow, scoring, strikes
  and the per-question timer.
- **Verified:** `node --check` on hotseat.js and core.js; jsdom
  harness (156 checks, 0 failures) driving real Hot Seat games —
  whole-group fresh at 1586×721 and on a return visit at 390×844
  with saved storage: the line-up is present and live at game start,
  Google #1's 30-second overlay leaves Google #2 live (independent
  charges), Phone opens under the "Phone a Peer" heading with the
  clock at exactly 60, 50:50 removes two answers once, spent
  lifelines stay spent across questions and reset in a new game;
  plus a solo game and a 3-team game confirming their line-ups and
  Phone behaviour are exactly as before. Zero page errors in every
  run. Live untouched (gameplay change — sandbox until Matt
  promotes it).

### Dec 29, 2026 — 👀 Say It: "Peek again" tap-to-reveal (sandbox v20261229-1443)

- **Why:** Matt, Dec 29, 2026: "In say it don't say it, we need another
  peek button somewhere after the clue giver peeks, in case they forget
  the clue and what not to say." Say It's flow was one-peek: the word and
  its "don't say" list showed for 5 seconds before describing, then were
  gone for the whole turn.
- **Design change, same day:** the first build used press-and-hold to
  reveal. Matt reported from his classroom smartboard that a long press
  pops the OS copy/paste/highlight menu — hold is out. The shipped
  interaction is a plain **tap**.
- **What:** a **👀 Peek again** button (`#sRepeek`, ghost `btn sm`) in
  the play screen's top bar, beside the tally pill. It exists only while
  describing (phase `say`) — hidden on the ready screen, during the
  first peek, between words and at turn end, so the flow can't be
  cheated. **One tap** swaps the card to the exact peek card the first
  look used (same `peekCardHTML` markup: the word + the full don't-say
  chips, with a 3-second hide bar); it **hides itself after ~3 seconds**,
  and a **second tap hides it sooner** — it never latches on a shared
  board. Purely visual: the clock is never paused or reset (it keeps
  counting behind the swap and repaints at its true value when the
  reveal ends), scoring and round state are untouched, and it can be
  used any number of times per word. **Long-press armour:** the button,
  the peek card and the action buttons carry `user-select: none`,
  `-webkit-touch-callout: none` (button also `touch-action:
  manipulation`), and a screen-level `contextmenu` handler suppresses
  the OS menu anywhere on the play screen — so no press, however long,
  can pop a menu or selection over the secret. That armour also covers
  the existing first-peek controls (the 👀 Peek button is a plain tap
  and never relied on hold, but it and the word card it reveals can no
  longer be long-pressed into the OS menu either). The first peek now
  renders through the same shared `peekCardHTML`, so the two looks
  can't drift apart.
- **Siblings (report only, unchanged):** Draw It already has this —
  its whiteboard toolbar carries a 👀 Peek button that re-opens the
  peek mid-drawing (and its post-peek card even says "Tap 👀 Peek again
  if you need another look"). Charades shares Say It's one-peek
  limitation exactly: peek between words, nothing during the acting
  phase.
- **Verified:** `node --check` on sayit.js; CSS braces balanced
  (3522/3522); jsdom harness (83 checks, 0 failures) driving full Say It
  rounds — fresh at 1586×721 and a return visit at 390×844 with the
  first run's saved storage, plus a no-clock round: no re-peek before
  the first peek or during it, visible while describing, a tap reveals
  the same word + full don't-say list, a second tap hides it, left
  alone it auto-hides at ~3s, the clock's seconds keep counting through
  the reveals (no pause/reset), tally unchanged across repeated
  re-peeks, the control is gone between words and at turn end, and the
  armour checks pass (computed `user-select: none` /
  `touch-action: manipulation` on the button, `contextmenu` suppressed
  on the button, the peek card and the first-peek button); zero page
  errors in every run. jsdom has no layout engine and no OS menus — the
  button's fit in the top bar, and the long-press behaviour on the real
  board, are Matt's verdict.

### Dec 28, 2026 — 🎆 New Year theme (sandbox v20261228-0806)

- **Why:** the morning the winter build promoted to live, Matt asked for
  the New Year's theme kicked over — "just be sure not to overwrite any of
  the others" and "I'd still like to toggle through the themes." So this
  is a purely ADDITIONAL season mode; nothing existing was overwritten.
- **What:** a fifth mode, **🎆 New Year** (`gss-season: 'newyear'`), in the
  Settings picker and the header-button cycle — **Auto · Winter · New Year
  · Cozy Cats · Off**. Auto still means Winter; a stored `xmas` still
  reads as Winter; Winter / Cozy Cats / Off behaviour is unchanged (one
  cosmetic side effect: the mode-change toast now prefixes the picked
  mode's own icon instead of always ❄️ — Winter's toast is unchanged).
  The look (one labeled `🎆 NEW YEAR` block in styles.css, keyed off
  `body.season-newyear`): midnight-navy gradients with gold/violet glows,
  a midnight header with gold shimmer + trim, midnight surfaces with gold
  borders, golden title glow, gold medallion rings on Classic, a
  **sparkle band** (inline-SVG gold/silver/violet stars over a gold wash)
  on the home cards **instead of** the snow cap — caps stay keyed to
  Winter only — and a small "🎆 Happy New Year!" banner beside the home
  title. The sky is **confetti** (new `app/confetti.js`, snow.js's
  conventions): ≈85 gold/silver/violet paper rectangles at 1586×721 that
  fall, sway, spin and tumble; snow is forced off in this mode and
  confetti runs in no other; Calm settles it to the same 10% drift snow
  uses. The cats wear a **gold party hat** (cone + violet sash/band +
  star + pom-pom, `kitty.js`) instead of the beanie — seated on `.k-body`
  with the beanie's discipline: mass above the crown, band at ≈.21–.32em.
  **No drinks imagery or references anywhere in the mode** — fireworks,
  confetti, stars, sparkles and the countdown are the whole vocabulary.
- **Docs in the same push:** the sandbox GUIDE.md 🧪 section was rewritten
  — it had still described the winter build as "not live yet"; it now
  records the Dec 28 promotion and lists only this theme as sandbox-only.
- **Verified:** `node --check` on all touched JS; CSS braces balanced
  (3519/3519); jsdom harness (151 checks, 0 failures) at 390×844, 844×390,
  768×1024 and 1586×721 — fresh + return visits for every stored
  `gss-season` value (auto / winter / newyear / cats / off / legacy xmas /
  bogus), the per-mode matrix (snow only in Winter; confetti only in New
  Year, 85 pieces in palette colours; caps only in Winter; sparkle band +
  banner only in New Year; beanie only in Winter; party hat only in New
  Year), in-visit toggling through the full cycle, and the Settings
  picker listing all five modes. jsdom has no layout engine — the hat
  seating and the band in pixels are Matt's screen verdict, as usual.

### Dec 26, 2026 — 📱 Phone-review fixes: Letters default, header overlap, drippy snow caps, Kindness round 3 (sandbox v20261226-2212)

- **Why:** Matt's phone review of staging, with two screenshots: "Prompt
  Studio should default on Letters." / "Check out the photos — some
  elements overlay." (a gold Done button overlapped by the sound and
  fullscreen icons; thick plain white bars on the game cards) / "The frost
  doesn't really look like frost or drippy melting snow on the [top] of
  the cards." / "Kindness Cards still need work and more room to write."
  Four fixes, sandbox only — live untouched, content id unchanged.
- **1) Prompt Studio defaults to 💌 Letters** (`app/prompts.js`): the
  screen entry was restoring the last-used tab from `s.psKind` (journal or
  cards). Entry now always starts `kind = 'letters'`; `save()` still
  records the tab on switches within a visit, but nothing reads it back at
  entry. The Dec 23 blank-screen guard (`if (kind !== 'cards') pick();`)
  is untouched and now doubly safe — kind can never be 'cards' at entry.
- **2) Header overlap** (`app/styles.css`, labeled block at the end of the
  file): the photographed button is the "Done ✓" that Editor / Teams /
  Settings put in `#topActions` via `App.setTopActions` (gold in Classic —
  `.btn.pink` is a gold gradient there). Root cause: `#topActions` is a
  flex child that may shrink (`min-width: 0`, `flex-shrink: 1`), but its
  child button cannot shrink below its label (`min-width: auto`), so at
  ~390px — where the fixed header chrome leaves ~25px — the button
  overflowed its box rightward and the later 🔊/⛶ buttons painted over
  it. Fix: at ≤900px wide, `.topbar:has(#topActions > button)` wraps and
  `#topActions` takes `order: 10; flex: 1 1 100%` — its own full-width
  row under the header, right-aligned. Nothing is hidden or clipped;
  every control stays reachable. Game bars contain only spans (title +
  turn pill), so they never match `:has(> button)` and keep the single
  row — verified explicitly. **Audit of the same class** (positioned /
  floated elements at 390×844 and 844×390): `.toast` was the one other
  item that could sit on header controls — it is now
  `pointer-events: none` (a notification, never a control). Everything
  else is sound: modals / host menu / dropdown panels (`.gf-menu`,
  `.fsel-panel`, `.cw-opts`) are overlays by design with backdrops or
  outside-click close; `.clue-view`, `.qz-intro`, `.hs-overlay`,
  `.wb-float` live inside `#screen`, below the header; the GoatCounter
  goat (`.goat-btn`) is Home-only, where the scorebar is hidden; the cat
  layer, snow layer, confetti, turn banner, score deltas and cat bubbles
  are all `pointer-events: none`; the Escape Room drag token is
  user-initiated and transient.
- **3) Snow caps look like melting snow** (`app/styles.css`, the
  `body.season-winter .hm-card::after` rule): the 13px white slab with a
  flat elliptical bottom edge is replaced by an original inline-SVG
  silhouette (300×20 viewBox, `preserveAspectRatio="none"`): a ≈5px body
  with nine uneven drips (depths 8–17 units ≈ 8–16px), a white →
  pale-blue (`#d7ecff`) gradient, and a `drop-shadow` filter so the
  shadow follows the drips. The pseudo now spans the card's full width
  and the card's own `overflow: hidden` + 20px radius clips it around the
  top corners — it reads as snow sitting ON the card. Slimmer than the
  slab, and the deepest drip (≈16px) stays well clear of the centred
  medallion/titles (≥ ~25px down on the smallest cards). Applies wherever
  the season system caps (the home game cards — the only capped panels);
  Winter mode only, hover/tap transforms carry it with the card, no new
  animation; Off / Cozy Cats rules untouched.
- **4) Kindness Cards round 3 — more room to write** (`app/kindness.js` +
  the same labeled CSS block): the idea chips collapse behind a
  **💡 Need an idea?** toggle button (new markup: `#kcIdeasToggle` +
  `#kcIdeasChips[hidden]`; collapsed by default, `aria-expanded` wired,
  one tap opens, picking a chip still fills the For field and leaves them
  open). Chrome tightening, containment untouched: Prompt Studio heading
  shrinks in cards mode only (`clamp(24px, 3.6vh, 36px)`), setup gap
  14.4px → 8px, card padding `clamp(12px, 2vh, 20px)` →
  `clamp(10px, 1.5vh, 16px)`, card gap 8px → 6px, Pen/Type vertical
  padding 4px → 3px, bottom-bar margin 10px → 8px, and the pager buttons
  take `min-height: 36px` — the card's own compact floor (the same 36px
  the scrub deliberately set for KC chips), not the generic 44px
  `.btn.sm` floor. The 44px For-field input floor and the 48px bottom-bar
  buttons stand. The v20261226-2137 containment rules were not modified:
  min-height chain, in-flow rows, scroll-instead-of-overlap (the harness
  re-ran those exact checks green).
- **Canvas share (analytic, from the shipped CSS — the same model that
  produced the post-containment figures, which it reproduces):**
  - 1586×721: card ≈418px tall before → ≈453px after (smaller heading +
    gaps above the card); fixed chrome inside the card ≈213px → ≈188px;
    **canvas ≈205px ≈ 49% → ≈265px ≈ 59%**. A point shy of the 60%
    target: what remains is tap floors (44px For input, 36px pager,
    36px toggle) and the words row — shrinking further would mean
    breaking the scrub's floors.
  - 390×844: card ≈586px → ≈606px; the collapsed chips alone freed the
    three wrapped chip rows (≈120px → one 36px toggle row); **canvas
    ≈270px ≈ 46% → ≈387px ≈ 64%**.
  - At 844×390 the card is taller than the screen and the page scrolls
    (containment behaviour, by design); at 768×1024 the share computes
    higher still (≈70%+) since the card is tall and the chrome is fixed.
- **Verified:** `node --check` on touched JS; CSS braces balanced
  (3492/3492); jsdom harness at 390×844, 844×390, 768×1024 and 1586×721 —
  fresh visits plus a return visit seeded with the first run's storage
  (saved `psKind: 'cards'`) — **zero page errors in all runs**, Prompt
  Studio opens on Letters in every case (including that return visit),
  tab switches work, the winter cap computes to the drip SVG at 19px
  (absent in Off and Cozy Cats), containment checks from the 2137 fix
  re-run green, and the full KC flow was exercised (toggle expand/collapse,
  chip → For field, Pen/Type flips, ＋ New card, pager, per-card state).
  Two jsdom limits, stated plainly: (a) jsdom evaluates `@media` at a
  fixed 1024px viewport, so the ≤900px header gate could not apply
  in-harness — its selector and declarations were validated separately
  with the gate simulated (matches exactly when a button is present;
  computed wrap/order/basis/justify all as shipped); (b) jsdom has no
  layout engine, so overlap-freedom and the canvas shares are structural
  / analytic, not pixels. Matt's phone is the verdict, as usual.

### Dec 26, 2026 — 👥 Group is the default + ❄️ snow prevalence round 2 (sandbox v20261226-1642)

- **Why:** Matt, reviewing staging: "Default should be Group." and "Snow is
  still weak." Two small changes, defaults and presence only — no mechanics,
  no content, content id unchanged. Live untouched.
- **Group default (fresh state):** `App.start()` in `core.js` gained a
  fresh-only branch: on starter data the app now starts in the Teams
  screen's **0 · Group** state (`settings.group = true`, one shared score
  called Group, colour `#7a5cff`) instead of 3 default teams. The branch
  runs only when starter data was just created — saved data loads exactly
  as saved, so **a host's saved teams/group choice always wins** (verified
  both ways in the harness).
- **Group default (setup pickers):** every setup picker with a whole-group
  option now preselects it. The per-game "How to play" selects were never
  persisted, so they open on the group option every visit:
  - Match It `#mMode`: "Teams (with points)" → **"No teams — the whole
    group plays together"** (`all`).
  - Myth or Fact? `#mfMode`: "Teams take turns (with points)" → **"Everyone
    together — just for fun"** (`all`).
  - Draw It `#dMode`: "Teams (with points)" → **"No teams — everyone
    guesses, just for fun"** (`all`; the rounds field now starts hidden,
    matching that mode).
  - Say It `#sMode` and Charades `#cMode`: "Teams (with points)" → **"No
    teams — just for fun"** (`all`).
  - Hot Seat `#hWho`: the next team in rotation → **"The whole group
    (no points)"** (`group`) on a fresh setup. A Next-contestant
    continuation (`opts.cont`) still preselects the next team — that
    rotation is carried session state, not a default.
  - Teams screen itself: the picker already had 0 · Group; in fresh state
    it now opens selected, via the core change above.
- **Left alone, deliberately:** Trivia's Play style (🎯 Take turns /
  👥 Everyone answers — an answering format with no whole-group option,
  and a persisted setting) and Two Truths' mode (🧠 Topic mode / 🙋 Our
  stories — a content source). Quiz Board, Spin & Solve, Crossword,
  Word Guess, Would You Rather? and Escape Room have no who-plays picker:
  they follow the Teams screen or are whole-group by design.
- **Snow prevalence round 2** (`app/snow.js`, winter boost path only; the
  non-boost path is byte-for-byte the original code): count
  `min(64, area ÷ 19000)` ≈ 60 → **`min(88, area ÷ 13500)` ≈ 85 flakes at
  1586×721** (still below the old 104-flake field); near flakes r 2.2–4.8
  → **2.4–5.6** and opacity .35–.60 → **.40–.70**; far opacity .15–.30 →
  **.20–.35**; centre-thinning floor .45× → **.60×**. Soft radial-gradient
  sprites, two depth layers, drift/sway (vy ≥ .25) and the Calm gate are
  unchanged — presence only, no hard static dots.
- **Verified:** `node --check` on all touched JS; jsdom harness
  (verify-group-snow.js) at 390×844, 844×390, 768×1024 and 1586×721 —
  fresh state plus two seeded return states (saved 2-teams/group-off and
  saved Group) — every picker above confirmed preselected as described,
  Hot Seat continuation confirmed, snow flakes sampled and checked against
  the shipped ranges (count 85 at 1586×721), **zero page errors in every
  run**. jsdom has no layout engine; the visual verdict is Matt's
  play-test, as usual.

### Dec 26, 2026 — 🧱 Kindness Cards containment fix: the card panel now contains its rows on phone portrait (sandbox v20261226-2137)

- **Why:** Matt's iPhone screenshot of staging (390×844, Prompt Studio →
  Kindness Cards): the white card panel ended after the idea chips, the
  "The kind words on the card…" label spilled half-clipped below the
  panel's edge, the Pen/Type toggle floated outside the panel, and the
  Clear ink / Delete buttons showed ghosted through the writing canvas.
  CSS only — no behaviour, content or id changes. Content id unchanged.
  Live untouched (read-only check below).
- **Root cause:** the Dec 26 declutter put Prompt Studio's cards mode on
  a FIXED-height flex chain — `.setup.ps:has(> #kcMount) { height: 100% }`
  → `#kcMount` flex:1 → `.kc-card` flex:1. A flex column keeps its
  height, so when the card's rows (the scrub's 44px tap floors, three
  wrapped rows of idea chips on a narrow phone, the ink area's 190px
  minimum) add up to more than the fixed height, the later rows don't
  push the panel taller — they paint outside its background, on top of
  the bottom bar that follows the card. The smartboard has height to
  spare, so it only broke on a short portrait phone; jsdom has no layout
  engine, so the harness could not see it.
- **The fix** (all inside the labeled `💌 KINDNESS CARDS` block in
  `styles.css`):
  - `.setup.ps:has(> #kcMount)`: `height: 100%` → `min-height: 100%`
    (+ `margin-bottom: 0`). The chain still fills the screen when the
    content is short, but when the rows need more room the setup GROWS
    and `#screen` (overflow: auto) scrolls. Scrolling is acceptable;
    overlap is not.
  - Ink area floor 190px → **150px** (`.kc-inkwrap`), and the Type-mode
    textarea gets the same floor (`.kc-card .kc-words` — the extra
    specificity also lifts it above the scrub's generic 44px
    `textarea.input` floor, which had silently capped it).
  - Nothing else moved: every row was already in normal flow inside the
    card; the only absolutely-positioned elements are the canvas and its
    hint INSIDE the ink wrapper (the writing surface itself). The bottom
    bar is an in-flow sibling after the card and can no longer be slid
    under it.
- **Honest canvas share** (analytic estimates from the shipped CSS
  values — no layout engine exists in this environment): ≈**47%** of
  the card height at 390×844 and ≈**49%** at 1586×721. These supersede
  the ≈57%/≈61% figures quoted for v20261226-2100, which under-counted
  the scrub's tap floors and the three chip rows on a phone. Containment
  won over the old 55–60% target; on portrait the canvas is still by far
  the largest single element, and the page scrolls rather than squeezes.
- **Live check (read-only):** live's Kindness Cards CSS has no
  fixed-height chain — its card is natural-height and the ink area is a
  fixed `clamp(260px, 46vh, 560px)`, so live's panel always contains its
  rows and the page simply scrolls. **Live does not have this bug.**
- **Verified:** structural jsdom harness (computed styles + DOM order,
  since jsdom can't lay out): all four viewports (390×844, 844×390,
  768×1024, 1586×721), fresh visits — setup `min-height: 100%` / height
  auto, flex chain min-heights 0, every row in flow inside the card,
  ink area flex:1 with the 150px floor, bar in flow after the card,
  Pen/Type flip, ＋ New card / pager, Letters + Journal tabs — plus a
  return visit at 390×844 with `psKind: 'cards'` persisted opening
  straight onto the cards. Zero page errors everywhere. What remains
  unverifiable without a real screen: actual pixel layout — Matt's
  phone is the verdict, as usual.

### Dec 26, 2026 — 🧹 UI scrub + mobile pass, and one prompt reword (sandbox v20261226-2118)

- **Why:** Matt: the Studio "is posted live in so many places and we're
  getting traffic"; "scrub the UI and menus for aesthetics" for "another
  clean version people can play"; "this still doesn't play well on
  mobile which I'm sure is where many are viewing this." Presentation
  only — no mechanics, no content changes beyond the one reword below.
  Content id `muse-2026-12-26-sandbox-scrub1`. Live untouched.
- **Item 0 — prompt reword** (`activities-data.js`): the Feel-good
  moments journal prompt "What is your favorite Christmas or winter
  memory? Who was there, and why does it stick with you?" now reads
  "What is your favorite **winter** memory? Who was there, and why does
  it stick with you?" (Matt: "Just reword the prompt to remove Xmas.")
  The parked Christmas sets stay parked and untouched.
- **The scrub** is ONE labeled block appended at the end of
  `styles.css` (`🧹 UI SCRUB (Dec 26, 2026)`), so deleting the block
  restores v20261226-2100 exactly:
  - **Touch floors everywhere:** main buttons ≥48px tall, small buttons
    and inputs/tabs/menu rows ≥44px, text links ≥40px, Kindness idea
    chips ≥36px; whiteboard swatches/brush/buttons up to 44px; Timer
    steppers floored at 40px; crossword nav arrows ≥40px.
  - **Portrait phones (≤760px wide, >500px tall):** fullscreen/nav
    arrows, quiz judge buttons and clue-close buttons up to 44px;
    crossword letter keys 44px; team-pick awards get bigger padding;
    the demo row stacks to one column.
  - **Short screens (≤500px tall, phones sideways):** deliberate
    compact floors so games still fit without scrolling — buttons
    40px, small buttons 36px, keyboards 30–38px, chrome 40px. Below
    the 44px ideal on purpose; the alternative was clipped games.
  - **Tablets (≤900px):** slightly smaller brand + tighter top bar
    and screen padding so the header stops crowding.
  - **Polish (all sizes):** visible cyan focus ring on keyboard focus,
    warm selection colour, slim styled scrollbars on the screen, score
    bar, menus and crossword clue list; the Spin & Solve lifeline menu
    can no longer overflow a narrow screen.
  - **Untouched by design:** Classic identity, the POGO glossy Spin &
    Solve block, the winter season system + beanie cat + new snow,
    the Kindness Cards declutter proportions, Prompt Studio parking.
- **Verification:** jsdom computed-style harness (headless Chromium
  can't run here) at 390×844, 844×390, 768×1024 and 1586×721, walking
  all screens and starting every game, on fresh AND return visits:
  **zero page errors and zero navigation failures in all 8 runs.**
  Small-target flags on the smartboard build fell 52 → 33 and on
  tablet 48 → 33; every remaining flag is a known false positive
  (%-sized hubs, the big Spin & Solve icon buttons, Escape Room scene
  objects) or a deliberate compact control (Kindness Pen/Type toggle
  and chips, 40px text links, landscape compact floors). The one
  wide-fixed flag everywhere is `#tmTrack` at jsdom's fixed 1024px
  internal viewport — an artifact, not a real overflow. jsdom has no
  layout engine, so overflow verdicts are computed-style analytic;
  the visual verdict stays Matt's, as usual.

### Dec 26, 2026 — 🧢 Christmas theme removed, winter beanie + winter cat scenes, snow prevalence bump, Kindness Cards declutter, Prompt Studio Christmas parking (sandbox v20261226-2100)

- **Why:** Matt, the same afternoon as the Spin & Solve restyle: "Remove
  the Christmas theme. Anything Christmas. The cat can still wear a hat if
  you want, idc. Have him chasing and riding more stuff, winter themed."
  Plus three follow-ups the same day: the soft snow had become too weak
  on his smartboard ("more prevalent," not overwhelming), the Kindness
  Card screen was cluttered on his phone ("give more room to write"), and
  the Christmas Prompt Studio sets should leave the picker but stay
  stored for next year. Content id `muse-2026-12-26-sandbox-winter1`.
  Live untouched throughout.
- **(A) Christmas theme layer removed** (`season.js`, `companion.js`,
  `core.js` hooks, one `styles.css` block):
  - Season modes are now **Auto (= Winter) · Winter · Cozy Cats · Off**.
    The `xmas` mode, the Dec 26 cutoff logic and its per-minute re-check
    are gone; a stored `gss-season: 'xmas'` reads as **Winter** (verified
    in the harness — picker shows Winter, no error). All `season-xmas`
    CSS (red/green accents, twinkle-lights strand, gold medallion rings)
    deleted; Winter and Cozy Cats styling untouched.
  - The Christmas companions (Rudolph, Grinch, Heat/Snow Misers, Charlie
    in the Box), their signature scenes and the Miser duel are deleted.
    `companion.js` is now a small always-Cat stub behind the existing
    call sites (`activeId()` → `'cat'`), so a stored `gss-companion`
    naming a removed character falls back to the Cat. The Settings
    🎭 Companion picker is retired (no dead control left behind).
  - NOT touched: Christmas CONTENT topics (Holiday Party, Christmas
    Encore), the Escape Room's holiday-topic room decorations, and the
    Spin & Solve glossy restyle from earlier today.
- **(B) The cat** (`kitty.js`, `escape.js`, `styles.css`):
  - The Santa hat is replaced by a **winter knit beanie** — teal dome,
    darker ribbed band, white pom-pom, our own inline SVG. First beanie
    seating: `.8em` wide, `top -.19em`, `rotate(-6deg)`, JS lefts 30%/2%
    (wanderer) and 26%/1% (ER helper), still a child of `.k-body` per the
    Dec 22 anchoring rule. The geometry is the point: the dome's mass
    sits above the crown and only the band touches the crown line
    (≈.20–.32em), where the hat's brim bar sat mid-face at ≈.46–.59em —
    the visor in Matt's photo is designed out, not tuned out.
  - **Nine new winter scenes** in the rotation, built on the existing
    scene machinery: chases — **rolling snowball** (grows to 1.55× as it
    rolls), **drifting snowflake**, **red cardinal**, **wind-blown
    scarf**; rides — **snow tube, skis, snowboard, ice skates, waddling
    penguin** (cat perched on top). The sled gained a slight downhill
    tilt baked into its travel transform. The elf chase and gift-drop
    left with Christmas; stroll/butterfly/yarn/snack/nap/plane/sled are
    unchanged. Calm mode: chased props fade in/out and rides glide at
    walk pace with bobs stilled — the cat's locked opacity, GPU
    transforms, z-index and "REVERT CAT" behaviour are intact.
- **(C) Snow prevalence bump** (`snow.js`, boost path only): count
  `min(48, area ÷ 34000)` ≈ 34 → **`min(64, area ÷ 19000)` ≈ 60 flakes**
  at 1586×721; near layer opacity .28–.50 → **.35–.60**, far .10–.25 →
  **.15–.30**; centre-thinning floor .25× → **.45×**. Soft sprites, two
  depth layers and drift/sway (vy ≥ .25) unchanged — prevalence only,
  nowhere near the old 104-flake starfield. The non-boost path (theme
  Off / Cozy Cats) is byte-for-byte the original.
- **(D) Kindness Cards declutter** (`kindness.js` markup + the `💌
  KINDNESS CARDS` CSS block; layout only, every id and behaviour kept):
  pager moved into a small header row beside a half-weight title;
  "This card is for…" is one slim row; idea chips are small pills
  (~.85em, ≤2 rows on a phone); Pen/Type is a compact segmented control
  on the words-label row; Clear ink moved into the bottom bar. The ink
  area is `flex: 1` in a full-height card (was a fixed
  `clamp(170px, 28vh, 280px)`): by the CSS numbers the canvas takes
  ≈57% of card height at 1586×721 and ≈61% at 390×844.
- **(E) Prompt Studio Christmas parking** (`activities-data.js` +
  one filter in `prompts.js`): five sets now carry `parked: true` and
  are excluded from the picker/rotation — letters **A holiday card**,
  **A Christmas card**, **A holiday thank-you letter**; journal
  **Christmas**, **Holiday Party**. Data kept in place; **restore =
  delete the flag**. A saved category naming a parked set falls back to
  All categories by itself. New Year prompts stay active; the Christmas
  game topics, other games' Christmas categories, Gratitude Jar and
  Check-In are untouched. One prompt mentioning "Christmas or winter
  memory" inside the general Feel-good moments journal set was left
  (flagged in the GUIDE 🧪 bullet) rather than parking 16 good prompts.
- **Verified:** `node --check` on every touched JS file; CSS braces
  balanced; per-file diffs against remote HEAD confined to the intended
  regions (wheel.js byte-identical — the Spin & Solve restyle is
  untouched). Two jsdom harnesses (server + the real app): 46 winter
  checks — fresh / stored-`xmas` / stored-`grinch` loads with zero page
  errors, Settings showing only the surviving modes, every cat scene
  probed (beanie on `.k-body` in ground scenes, rigs on the rides,
  calm-fade props), snow boost on with 41 flakes at the harness viewport
  (formula = 60 at 1586×721) and all alphas inside .15–.60, and a driven
  Escape Room start showing the helper cat wearing the beanie; and 29
  Prompt Studio / Kindness checks — parked sets absent from both tabs'
  pickers while their data remains in the shipped file, fresh AND
  return visits (cards tab persisted; parked category saved) error-free,
  and the full card flow (chip → for-field, add/pager, pen/type toggle,
  delete-with-confirm). Headless Chromium cannot run in this
  environment (Hatch WebGL policy), so no screenshots — **Matt's
  smartboard and phone are the verdict**, as usual.

### Dec 26, 2026 — 🎡✨ Spin & Solve: glossy TV stage restyle (sandbox v20261226-2047)

- **Why:** Matt's group loves the glossy online wheel game he plays with
  them (POGO-style clips he shared Dec 26), and he asked for Spin & Solve
  to look more like it. This restyle borrows the **stage feel** only, with
  original CSS/canvas art — **no show or site branding, logos or artwork**.
- **What changed (visual only — no gameplay, wedge values or puzzle
  changes):**
  - **Scenic stage backdrop** on the play screen and the Bonus Round: a
    dusk sky gradient, an original skyline silhouette (inline SVG: generic
    buildings, a clock tower, a dome, lit windows, tree line) behind the
    board, and a glossy stage floor with sweeping neon light arcs (teal +
    gold) under the board.
  - **Board frame:** the golden sunburst oval ring gains a glowing violet
    neon edge and a soft outer glow. Teal starburst tiles and white letter
    tiles are unchanged.
  - **Category bar** becomes a ribbon with angled-cut ends (clip-path,
    glow via drop-shadow so the clip can't cut it) — play screen and
    Bonus Round.
  - **Keyboard:** chunkier, glossier keys; unavailable and used letters
    now read as light grey keys instead of dimmed purple (vowels stay
    pink). Solve / Check actions become chunky pills.
  - **Wheel close-up:** the canvas rim is now a glowing cyan-blue band
    with brighter white/blue bulbs, the money numerals are dark TV-style
    bold (special-wedge labels stay white), the hub is a teal dome with
    chrome + gold rings, the pointer is icy blue, and the wheel's halo
    while raised is cyan.
- **Architecture / revert:** one labeled block at the end of the Spin &
  Solve stage section in `styles.css` (`🎡✨ Spin & Solve: glossy TV
  stage`) plus three small colour changes in `wheel.js`'s `drawWheel`
  (rim gradient, bulb colours, numeral fill). Deleting the block and
  reverting those colours restores the Dec 24 look exactly. The backdrop
  is fully static — **no new animation**, so Calm mode is unaffected —
  and the treatment is identical in Classic and Playful.
- **Verified:** `node --check` on the edited JS; a jsdom harness mounting
  the real app confirmed the play screen and Bonus Round render with the
  backdrop, ribbon clip-path, teal hub and grey disabled keys applied, a
  full spin lands and hands over the turn, and no page errors occur.
  Headless Chromium in this environment exits silently in screenshot
  mode, so no screenshots — **Matt's smartboard look is the verdict**, as
  usual. Fact/design notes:
  `~/workspace/game-show-studio-audit/pogo-look-sandbox-notes.md`.
  Content id unchanged — code only. Live untouched.

### Dec 24, 2026 — 🎄 Christmas Encore set ported for today's party (sandbox v20261224-1210)

- **Why:** the group played through the existing Christmas questions on
  Dec 23 at their request, so for the Dec 24 party Matt wanted every game
  fresh. A brand-new **Christmas Encore** topic was built and shipped to
  live this morning (live v20261224-1207, content id
  `muse-2026-12-24-encore1`), then ported here identically — same items,
  same ids — because the party runs from the sandbox.
- **What:** full §4 set — 24 Trivia (`lvl`/`ord` 1–24), 25 Quiz Board clues
  in 5 new categories (Sweet Tooth · Reindeer Games · Home for the
  Holidays · Cozy Corner · December Days), 12 Spin & Solve, 12 Word Guess,
  18 Crossword pairs, 15 Draw It (4 banned each), 11 Myth or Fact?
  (5 facts / 6 myths), 6 Two Truths rounds, 8 Would You Rather?,
  5 Gratitude Jar slips, 4 Check-In Wheel questions (A Win, Just for Fun,
  Connection, Grateful). Prompt Studio skipped (party day; the Kindness
  Cards tab covers it). Sandbox content id
  `muse-2026-12-24-sandbox-encore1`.
- **Dedupe:** the set was deduped against the ENTIRE bank before shipping
  (normalized exact match + token-similarity pass against every seasonal
  set + same-answer checks); 13 first-choice collisions were swapped out
  pre-ship and the final gate read 0 exact / 0 near-dup / 0 banned.
- **Port verification:** a parsed comparison (canonical JSON, per game)
  shows every Christmas Encore item identical to live. A post-insertion
  hole scan caught one array elision per bank at the insertion seam (the
  sandbox source's last items carry trailing commas; the inserter's
  leading comma doubled them) — all six seams repaired and the scan
  re-run clean before pushing. Fact-check:
  `~/workspace/game-show-studio-audit/fact-check-christmas-encore.md`.

### Dec 23, 2026 — 🐛 Prompt Studio blank on return visit with Kindness Cards saved (sandbox v20261223-1359)

- **What Matt reported:** from the smartboard, mid-session — the Kindness
  Cards "don't show up / it's blank." The whole Prompt Studio screen was
  empty, not just the cards pane.
- **Root cause:** `prompts.js` built its prompt pools only for `letters` and
  `journal`, but the screen's entry point called `pick()` unconditionally.
  Once a visit to the 💝 Kindness Cards tab had saved `psKind: 'cards'`,
  every later entry to Prompt Studio ran `pick()` with `kind = 'cards'`,
  and `cats()` spread `CATS['cards']` — `undefined` — throwing
  `TypeError: CATS[kind] is not iterable`. `App.show()` clears `#screen`
  before calling the screen and doesn't catch, so the throw left a fully
  blank screen. First visits worked (default kind is `letters`; clicking
  the tab was guarded), which is why the Node harness — it never re-entered
  the screen with `psKind='cards'` persisted — passed 15/15 while the real
  board failed. Reproduced faithfully in jsdom with the real files before
  fixing: return visit threw, screen HTML length 0.
- **The fix:** guard the entry `pick()` with `if (kind !== 'cards')` — the
  same guard both tab handlers already used — and add the same guard to the
  saved-category validation line above it. Two lines in `app/prompts.js`;
  nothing else changed. Re-ran the jsdom reproduction after the fix:
  letters visit, tab click, and return-as-cards visit all render, cards
  included.
- **Files:** `app/prompts.js` (fix), `app/core.js` + `app/index.html`
  (version stamps), `GUIDE.md` + this entry (paperwork). Content id
  unchanged.

### Dec 23, 2026 — 💌 Kindness Cards get real pen ink (sandbox v20261223-1346)

- **What Matt reported:** from the smartboard, mid-session — "The pen doesn't
  work when writing them." Root cause: the kind-words area shipped as a plain
  `<textarea>`, and a smartboard stylus can't handwrite into a text field.
  There was no pointer bug on top of that — the canvas that should have taken
  the pen simply didn't exist yet; the card had no ink surface at all.
- **The fix:** the kind-words area is now a **pen-writable canvas** built on
  the Whiteboard's own ink engine (the Dec 20 pen-lag tech): strokes stored
  per card in 0..1 card coordinates as `{color, size, pts}`, coalesced
  pointer events, cached canvas rect, frame-batched midpoint-quadratic
  rendering. Friendly blue pen ink (#2b50c8) on faint ruled card lines.
  **Per-card ink:** handwriting belongs to its card — write on card 1, ＋ New
  card, write on card 2, flip back and card 1's strokes are there stroke for
  stroke. Ink lives in module state with the stack (session only, not across
  reloads — same as Whiteboard pages).
- **Pen / Type toggle:** ✍️ Pen is the primary mode; ⌨️ Type restores the
  original textarea (both contents are kept per card — toggling loses
  nothing). "This card is for…" stays a text field in both modes and the
  starter chips still fill it. **🧽 Clear ink** rubs out the current card's
  handwriting (asks first, same spirit as Delete; the typed words and the
  For field stay). Delete's has-writing check and its confirm now count ink
  too. The canvas itself takes the pointer events — no overlay above it —
  with `touch-action: none` so strokes never scroll the page.
- **Files:** `app/kindness.js` (ink engine `KCInk` + mount rework),
  `app/styles.css` (ink surface, mode toggle, clear bar in the 💌 block).
  Verified by a Node harness driving the shipped handlers with simulated pen
  strokes: 15/15 (per-card stroke isolation, coalesced samples, redraw
  fidelity on navigation, clear/delete behaviour, cleanup). Content id
  unchanged — code feature.

### Dec 23, 2026 — 💌 Kindness Cards in Prompt Studio (sandbox v20261223-1329)

- **What Matt asked for:** after the Acts of Kindness session (Orly Wahba's
  Life Vest Inside talk featured kindness cards you hand out), he wanted
  Kindness Cards in Prompt Studio — and corrected the first spec the same
  morning: not a prompt set, but cards the group can **fill out on the fly**.
  "Have a card, fill it out, then add a new one keeping the old one. Kind of
  like Whiteboard does when you add a new page."
- **The feature:** Prompt Studio gains a third tab, **💝 Kindness Cards**. One
  card on screen, two fields — **This card is for…** and **The kind words on
  the card…** — typed in live. The stack mirrors Whiteboard's pages: ＋ New
  card inserts a blank after the current one and moves to it (earlier cards
  stay intact), ◀ ▶ flip with a "Card X of N" pager, ✕ Delete asks first when
  the card has writing, ←/→ flip cards (guarded against typing), and the
  stack lives in module state so cards survive trips to other screens within
  the session (not saved across reloads — same as Whiteboard).
- **Starters, kept small:** four chips suggest a recipient (Someone having a
  hard day · A coworker who helped you · Someone new · A stranger in line)
  and fill the For field. A prompt-only package version was built locally
  first and superseded before ever pushing — never shipped anywhere; only
  these four recipients survive, as the chips.
- **Files:** new `app/kindness.js` (stack logic + mount); `app/prompts.js`
  gains the `cards` kind (third tab, delegated mount, cleanup); one labeled
  💌 block in `app/styles.css`. Content id unchanged — code feature.

### Dec 22, 2026 — Companion Picker, soft snow, Santa hat re-seating #3 (sandbox v20261222-2005)

- **🎭 Companion Picker (Matt's idea, Dec 22, 2026):** the classic
  Christmas-special characters can now be picked as the wandering
  companion instead of the cat — Settings → Every game → 🎭 Companion:
  🐱 Cat (default), 🦌 Rudolph, 💚 the Grinch, 🔥 Heat Miser,
  ❄️ Snow Miser, 📦 Charlie in the Box. Each character performs the
  crossings with signature scenes (Rudolph's fog, the Grinch's bauble
  sneak — he puts it back, Heat Miser's melt, Snow Miser's frost,
  Charlie's pop), the two Misers duel in a Christmas-mode crossing
  (fireballs vs snowflakes, three volleys, nobody harmed), and the
  picked companion also fills the Escape Room helper slot. Characters
  perform only in Winter + Christmas mode; the choice persists
  (`localStorage` key `gss-companion`), falls back to the Cat in other
  modes and restores itself when Christmas mode returns. New file
  `app/companion.js`; the Cat's own code path is unchanged, and
  character companions never wear the Santa hat.
- **❄️ Soft snow:** Matt's smartboard photo showed the Winter-boosted
  snow as a dense uniform field of near-solid white dots — 104 flakes
  at 1586×721 at opacity 0.45–0.90 — reading as static over the
  Escape Room art. Boosted snow (`app/snow.js` only) is now soft:
  34 flakes at that size (cap 48, area ÷ 34000), pre-rendered
  radial-gradient sprites in two depth layers (far opacity
  0.10–0.25, near 0.28–0.50), alpha thinned over the centre of the
  play area, and every flake always drifting. Theme Off / Cozy Cats
  keep the original snow parameter-for-parameter.
- **🎅 Santa hat re-seating #3 — the "visor fix":** Matt's verdict on
  the restored first seating: it read as a visor, perched high and
  forward like a cap brim. Both hats (wandering cat + Escape Room
  helper) reseated a third time: width .66em → .85em, top -.03em →
  +.05em (the brim band now crosses the crown and grips the upper
  head), rotate(-8deg) → rotate(-16deg) so the tip flops back toward
  the tail, and left offsets shifted rearward (wanderer 47%/0% →
  32%/5%; helper 43%/-2% → 28%/3%). The hat stays on `.k-body`; the
  reverted v1629 `--hatflip` mirror was NOT resurrected. **This third
  seating supersedes the restored first seating (v20261222-1650);
  the second seating (v1629) stays reverted — do not re-apply it.**
- **No content changes** in this push — sandbox content id stays
  `muse-2026-12-22-sandbox-holidayparty2`.

### Dec 22, 2026 — Holiday Party classic-specials expansion added to the port (sandbox v20261222-1948)

- **Why:** Matt's direction (Dec 22, 2026): the classic Christmas specials
  belong in the party set — the Grinch, Rudolph, the Island of Misfit Toys,
  Heat Miser and Snow Miser, worked in for nostalgia. This overrides the
  earlier "no named characters" wording for these specials (song lyrics
  stay out). The expansion shipped to live first (live v20261222-1932,
  content id `muse-2026-12-22-holidayparty2`).
- **What:** +12 Trivia (ord 25–36), +6 Myth or Fact?, +6 Draw It,
  +4 Spin & Solve, +4 Would You Rather?, +3 Two Truths rounds and
  +2 Check-In Wheel questions (Just for Fun), inserted into the pending
  Holiday Party port before its first push — so this push carries the
  original port and the expansion together. Sandbox content id
  `muse-2026-12-22-sandbox-holidayparty2`. A parsed comparison against
  live confirms the whole Holiday Party set (incl. the expansion) is
  identical; the comparison also caught one original Holiday Party
  check-in question missing from the port (Looking Ahead slice), now
  added.
- **Not a promotion candidate** — already live; this copy exists for the
  party and feedback.

### Dec 22, 2026 — Holiday Party set + Escape Room ported from live (sandbox v20261222-1717)

- **Why:** Matt is running Thursday's (Dec 24) Christmas party from the
  sandbox, so the Holiday Party content that shipped to live earlier today
  (live v20261222-1710, content id `muse-2026-12-22-holidayparty1`) is
  mirrored here identically. Sandbox content id
  `muse-2026-12-22-sandbox-holidayparty1`.
- **What:** the full §4 "Holiday Party" set — 24 Trivia, 25 Quiz Board
  clues (Santa's Workshop · On the Menu · Deck the Halls · Winter Weather ·
  That's a Wrap), 12 Spin & Solve, 12 Word Guess, 18 Crossword pairs,
  15 Draw It, 11 Myth or Fact?, 6 Two Truths, 8 Would You Rather?,
  Prompt Studio journal + holiday thank-you-letter packages, 5 Gratitude
  Jar slips, 6 Check-In Wheel questions — plus the featured Escape Room
  **"The Night Before Lock-In"** (🍪, code `CAKE`, an `ER_ROOMS` entry in
  `escape.js`; pure content, no code changes).
- **Schema note:** the sandbox `mycontent.js` keeps its banks under
  `banks.standard` in plain `JSON.stringify` style (no internal trailing
  commas) — the items were inserted in that format; a parsed comparison
  against live confirms every Holiday Party item is identical.
- **Not a promotion candidate** — already live; this copy exists for the
  party and feedback.

### Dec 22, 2026 — Santa hat second seating REVERTED: first seating restored (sandbox v20261222-1650)

- **Matt's direction (Dec 22, 2026):** the v1629 second seating "made it
  worse lol" — reverted the same day.
- **What was undone (hat values only):** `.k-hat` / `.er-kit-hat` back to
  `top: -.03em; width: .66em; transform: rotate(-8deg)` (the
  `scaleX(var(--hatflip))` mirror removed); the JS `--hatflip` inline
  setting removed from `kitty.js` / `escape.js`; JS `left` offsets back
  to the first-seating values — wandering cat `47%` (faces right) /
  `0%` (faces left), helper cat `43%` / `-2%`.
- **What stayed:** the v1509 anchoring fix itself — the hats still sit on
  `.k-body` and the emoji still lives in `.k-emoji`. The Hot Seat
  lifeline swap (v1600) and Phone a Peer 60s (v1606), which landed
  between the two hat commits, are untouched.
- **Standing state:** the v1509 first seating. Do not re-apply the v1629
  second seating.

### Dec 22, 2026 — Santa hat second seating: bigger, lower, flop trailing (sandbox v20261222-1629) — ⚠️ REVERTED same day, see entry above

- **Matt's report (Dec 22, 2026, with screenshot):** after the v1509
  anchoring fix the hat still "looks silly" — measured off his screenshot,
  the hat was centered over the head horizontally but perched on the very
  top of the skull like a tiny cap, and its flop hung toward the face.
- **What changed (both hats — wandering cat `.k-hat` and Escape Room
  `.er-kit-hat`, which share values):**
  - **Seated like it's worn:** `top` `-.03em → .02em` and `width`
    `.66em → .8em` (hat height `.495em → .6em`). The hat's visual center
    drops ≈ .08em — about half the measured hat-center-to-head-center
    gap — and the brim band now cuts across the upper head instead of
    resting on the crown point.
  - **Still centered:** the JS `left` offsets were recomputed so the
    wider hat keeps the exact centers the .66em seating had — wandering
    cat `47% → 40%` (faces right) / `0% → -7%` (faces left); helper cat
    `43% → 36%` / `-2% → -9%`.
  - **Flop trails backward:** the HAT svg's pom sits on its +x side, so
    with a right-facing emoji (Matt's Windows 🐈) the unmirrored pom
    landed over the face. The hats now carry `--hatflip` (set inline from
    JS, `-1` when the emoji natively faces right, else `1`) and CSS
    `transform: scaleX(var(--hatflip, 1)) rotate(-8deg)` — a true mirror
    image, tilt included. The pom is on the tail side in `.k-body` local
    space, and the `.kitty` travel flip turns cat + hat together, so it
    trails behind in both travel directions. Left-facing emoji needed no
    mirror (pom already trailed) and get `--hatflip: 1`.
- **Poses checked:** nap (hat squashes with `.k-body`, still glued), bat
  and groom (hat rides the head; brim stays across the upper head, the
  face below it stays visible); nothing in the layer chain clips
  (`overflow` untouched, hat svg still `overflow: visible`).
- **Untouched:** scenes, speeds, paths, Calm gates, the gift-drop, and
  the bare-headed plane/sled rigs. Live untouched.

### Dec 22, 2026 — Hot Seat: Phone a Peer now 60 seconds (sandbox v20261222-1606)

- **Matt's direction (Dec 22, 2026):** "make the phone a peer 60 seconds."
- **What changed:** the 📞 Phone a Peer lifeline's own ring-clock overlay
  in `hotseat.js` counted down from 30; it now starts at **60** — the
  countdown value, the `RingClock` total, and the overlay copy ("You have
  60 seconds to talk it over!") all moved together. Expiry behavior is
  unchanged: at zero it buzzes and closes after the same short pause;
  Done ✓ still ends it early.
- **Copy aligned:** the Phone a Peer button tooltip ("60 seconds with one
  person") and the How to Play Hot Seat paragraph in `core.js` ("Phone a
  Peer (60 seconds with one person)").
- **Untouched:** 🔍 Google It stays at 30 seconds (both copies of it), and
  every other lifeline and Hot Seat rule. Live untouched (gameplay change
  → sandbox first, per Matt's Dec 21, 2026 rule).

### Dec 22, 2026 — Hot Seat: second Google It lifeline for Group / single-team play (sandbox v20261222-1600)

- **Matt's direction (Dec 22, 2026):** "There should be two Google lifelines
  in the Hot Seat, one replacing the ask the group one, if Group or only
  1 player are playing."
- **The rule, as built:** the lifeline line-up is decided once, at game
  start, from the configuration the game was started in (`solo` in
  `hotseat.js` = the whole group is playing, or the Teams list has a
  single team — which is also how the 0 · Group setting shows up, since
  Group mode keeps one pseudo-team named "Group"). In those line-ups the
  👥 Ask the Group slot becomes a second 🔍 Google It (`hGoogle2` /
  `google2`), so the player has **two independent, single-use Google
  lifelines** — spending one leaves the other live, and each greys out on
  its own. With 2+ teams and a team in the seat, nothing changes: 50:50,
  Ask the Group, Phone a Peer, Google It, exactly as before.
- **Whole-group line-up:** 50:50, 🔍 Google It ×2, 🔄 Switch the Question,
  🤫 Silent Vote, 🎤 Quiet Voice — the three group lifelines being
  live-tested are untouched; the second Google is added alongside them.
  Single-team line-up: 50:50, 🔍 (in Ask's old slot), 📞 Phone a Peer, 🔍.
- **Implementation notes:** the swap reuses the existing `google(k)`
  lifeline factory verbatim — same 30-second overlay, same behavior; only
  the key differs. `used` gained a `google2` flag; the Ask the Group
  click binding is now guarded `who && !solo` (its button is not rendered
  in the solo line-up). Lifelines live in the play screen's closure, so a
  restart or "Next contestant" rebuilds them fresh from the new game's
  configuration — a spent lifeline can't resurrect and the swap can't
  duplicate. Setup copy now reads "six when the whole group plays," and
  the How to Play Hot Seat paragraph in `core.js` describes the swap.
- **Untouched:** every other lifeline and Hot Seat rule, Calm behavior,
  and the multi-team line-up. Live untouched (gameplay change → sandbox
  first, per Matt's Dec 21, 2026 rule).

### Dec 22, 2026 — Santa hat anchoring fix: hat moved onto the cat's body (sandbox v20261222-1509)

- **Matt's report (Dec 22, 2026, with screenshot):** in Winter + Christmas
  mode the wandering cat's Santa hat floated above his head with a visible
  gap, sat too far back, and slid toward the front/back of his head as he
  moved. He was right on all three.
- **Root cause (structural):** the hat was a child of `.kitty` — the element
  that carries only the travel transform (`translateX` + the facing flip).
  Every bob, tilt and squash animation (walk, run, groom, bat, eat, nap)
  runs on the inner `.k-body`. So the head rocked and dipped underneath a
  hat that never bobbed with it: the gap opened and closed with the walk
  cycle, and the tilt made the hat appear to slide front-to-back. Its
  `top: -.12em` was also anchored to the whole glyph line box, not to the
  head, so even standing still the brim hovered above the skull.
- **Fix:** the hat is now a child of `.k-body` itself — the exact element
  that flips (via `.kitty`) and bobs — so hat and head move as one unit in
  both directions and through every pose. The emoji moved into its own
  `.k-emoji` span so the coat filter tints the cat only and the hat stays
  red under every coat (the two `drop-shadow` declarations this made live
  on `.k-body` were dead code — always overridden by the inline coat
  filter — and were removed; computed rendering of the cat is unchanged,
  and the touch-screen filter kill-switch now targets `.k-emoji` too).
  Seating: `top` lowered `-.12em → -.03em` and width `.62em → .66em`, so
  the brim now overlaps the top of the head; shifted toward the head end
  (left `44% → 47%` facing right, `2% → 0%` facing left). The old
  `.kitty.nap .k-hat` top override was deleted — with the hat on the body,
  the nap squash carries it automatically.
- **Escape Room helper cat:** same flaw, same fix. Its hat was a child of
  `.er-kit-body` (flip only) while the bob/tilt animations run on its inner
  `.k-body`. Hat moved onto `.k-body`, same reseating (`top -.03em`,
  width `.66em`, left `43% / -2%`), emoji likewise wrapped in `.k-emoji`.
- **Untouched:** plane/sled rigs still replace the cat's innerHTML, so he
  still flies bare-headed; gift-drop and all other scenes, speeds, paths
  and the Calm gates are unchanged. Live untouched.

### Dec 22, 2026 — Acts of Kindness set added for today's sandbox session (sandbox v20261222-1354)

- **Matt's request (Dec 22, 2026):** he is running today's group from the
  sandbox (winter theme + fixed cat) and asked for the new Acts of Kindness
  topic here too, to gather feedback.
- The set is **identical to the one shipped to live the same day** (live
  v20261222-1351, commit `8a5298f`, content id `muse-2026-12-22-kindness1`) —
  ported item-for-item, not regenerated; a parsed comparison confirms every
  Acts of Kindness item matches live exactly. Sandbox content id
  `muse-2026-12-22-sandbox-kindness1`.
- What it completes (the sandbox bank held the same partial set as live did):
  `lvl`/`ord` on all 24 Trivia + 2 new, Crossword to 18 pairs, Myth or Fact?
  to 11 (one duplicate statement replaced), +6 Two Truths, +8 Would You
  Rather?, Prompt Studio journal + letters packages (5 each), +5 Gratitude
  Jar slips, +4 Check-In Wheel questions. Quiz Board (25), Spin & Solve (15),
  Word Guess (12) and Draw It (20) were already at spec.
- Content-only push: no sandbox code (season.js, kitty, wheel randomization)
  touched. Fact-check record: `~/workspace/game-show-studio-audit/fact-check-acts-of-kindness-studio.md`.

### Dec 22, 2026 — Wandering cat flicker fix: fade removed, transform movement (sandbox v20261222-1346)

- **Matt's report (Dec 22, 2026):** on the sandbox the wandering cat "still
  flickers and isn't in the foreground" — even after yesterday's z-index fix.
  He was right; the z-index was never the real problem. Two root causes,
  both in the cat's own code:
  - **The fade was still on.** `Kitty.watch()` polled every 200 ms and
    added `.k-faded` (`opacity: .12 !important`) whenever the cat crossed
    anything tappable. The home screen is wall-to-wall tappable cards, so
    he spent most of every crossing at 12% opacity — a ghost, not a
    foreground cat — and the poll/hysteresis timing made him blink at
    every card gap. **Removed outright:** `watch()`, the `Kitty.watch()`
    call, and the `.k-faded` rule are gone. His opacity is locked at 1 in
    every scene, per Matt's Dec 21 spec ("always in the foreground, fully
    present"). The stray duplicate `.kitty { transition: opacity .5s }`
    rule went with it.
  - **Movement animated `left`.** Every crossing transitioned the layout
    property `left` (`will-change: left`), repainting every frame — over
    the Winter Showcase's frosted `backdrop-filter` panels that's a
    flicker machine. **Converted to transforms:** the cat now rides
    `translateX(var(--kx)) scaleX(var(--dir))` with `will-change:
    transform`, and the moving props (butterfly, yarn ball, elf) translate
    the same way (the yarn's roll and the elf's facing fold into the same
    transform string). Same paths, speeds, timing, scenes, rotation, Santa
    hats and gift-drop — only the rendering path changed.
- **Ruled out:** stacking. A full re-audit (including the seasonal block,
  appended last) confirms nothing sits above `#kittyLayer`'s z-index
  10000 — snow is next at 9000, everything else ≤ 83 — and no seasonal
  rule touches the cat. The coat filter was also cleared: it's already
  disabled on touch screens (where Safari drops filters mid-animation),
  phones don't get the cat at all, and on the smartboard the filtered
  emoji is now a cached texture moved by the compositor instead of a
  repaint-per-frame element. His coats (incl. the cream one) are unchanged.
- **Unchanged by design:** Calm / reduced-motion gating, the Settings
  toggle, scene timing, and the seasonal system (with the theme Off the
  app behaves exactly as before — this fix is in the theme-independent
  CAT block). Live untouched.

### Dec 21, 2026 — ❄️ Winter Showcase build (sandbox v20261222-0250)

- The full seasonal system described in the Winter Showcase section above:
  `app/season.js` (new), three marked hooks in `core.js`, calm/boost hooks
  in `snow.js`, Santa hats + gift-drop scene in `kitty.js`, helper-cat hat
  in `escape.js`, the ❄ header toggle in `index.html`, and one labeled
  seasonal block at the end of `styles.css`. Content id unchanged.
- Verified by code-path review: all touched JS passes `node --check`;
  every seasonal selector is keyed off `body.season-*`; with the theme Off
  the only diffs from the pre-build tree are the additive files/hooks
  above, each inert (snow boost defaults off, calm factor gated on
  `season-winter`, hats/scenes gated on `season-xmas`).

### Dec 21, 2026 — Wandering cat crossings: plane, sled, elf chase (sandbox v20261221-1953)

- **Three new crossings rotate into the cat's scene mix** (same random
  pick as the existing scenes; the original stroll/butterfly/yarn/snack/nap
  scenes are untouched):
  - **✈️ Airplane fly-by** — the cat rides an inline-SVG plane (spinning
    propeller, gentle bob) across the screen on a higher path
    (`bottom: clamp(84px, 19vh, 160px)`), faster than a ground run.
  - **🛷 Sled ride** — the cat glides along the bottom in an inline-SVG
    sled (curled runner, gift sack behind him) with a light gliding bob.
  - **🧝 Elf chase** — a generic festive elf (inline SVG: green flop hat,
    red tunic) gets a head start along the bottom and the cat runs him
    down at the same speed, same direction.
- **Built the same way as the existing cat:** emoji cat (with his coat
  filter) seated in/on simple inline-SVG vehicles — the same approach as
  the snack scene's SVG bowl; generic figures only, no characters. The
  vehicle SVGs are drawn facing right and flipped in JS to match the cat
  emoji's own facing (`Kitty.facesRight`), so nose and cat always point
  the same way; movement is the existing `left`-transition system, no
  per-frame work.
- **Layering/input rules cover all of it:** every variant lives inside
  `#kittyLayer`, so the topmost z-index (10000) and
  `pointer-events: none !important` on the layer and all children apply to
  the plane, sled, and elf exactly as to the cat. Motion gating is the
  shared one (Settings toggle + OS reduced-motion), same as every other
  scene.
- Matt's addition (Dec 21, 2026) to the always-on-top direction, same
  build. Sandbox-only, like the layering fix.

### Dec 21, 2026 — Wandering cat always on top (sandbox v20261221-1950)

- **The wandering cat now renders in front of everything** — `#kittyLayer`
  z-index raised from 45 to **10000**, above the highest layer in the app
  (the snow overlay at 9000; everything else sits at 83 or below). Modals,
  menus, banners, and game boards all pass underneath him now.
- **He still never intercepts a tap:** the layer already had
  `pointer-events: none`, and `#kittyLayer * { pointer-events: none
  !important; }` already covered the cat and his props — both verified and
  left exactly as they were. No stacking-context fix was needed: kitty.js
  appends the layer directly to `document.body` as a `position: fixed`
  element, so no ancestor can trap or clip him.
- **Nothing else about the cat changed** — same art, bottom path, scenes,
  timing, and fade-over-tappable-things behavior. The kitty.js header
  comment was updated to match ("stays in front of everything" instead of
  "sits under pop-ups").
- Matt's direction (Dec 21, 2026): "The cat that runs across the bottom of
  the screen should always be in the foreground in front of everything,
  though not affect any button taps." UI/behavior change, so sandbox-only
  under his publishing rule.

### Dec 21, 2026 — BETA badge in the header (sandbox v20261221-1948)

- A small static **BETA** pill now sits in the top header, immediately to
  the right of the "Game Show Studio" title in the brand block. One shared
  header markup, so it shows in both the Classic and Playful looks.
- Style: 11px uppercase, letter-spaced, pill outline in the theme accent
  (`--yellow`; Classic maps that variable to its gold, so the badge follows
  each look automatically). No animation. It stays visible next to the logo
  on narrow phones where the title text hides, and follows the title out
  when a game title takes over the topbar.
- Matt's direction (Dec 21, 2026): "add BETA to somewhere logical in the
  header." He also approved it for live the same day — the identical badge
  is being ported to the live repo separately (code-only push, content id
  unchanged).

### Dec 21, 2026 — Check-In Wheel no-repeat randomization (sandbox v20261221-1841)

- **Check-In Wheel questions now deal through `App.cycles`** (game key
  `checkin`, one pool per slice): a slice's questions come up without
  repeating — across sessions too — until that slice's pool runs out, then
  a fresh shuffled cycle begins. Same system as the question games, so
  Settings → "Reset all question cycles" covers check-ins as well. The old
  picker only avoided the immediately previous question.
- **Why it's here and not live:** Matt's Dec 21, 2026 publishing rule —
  content changes/additions may go straight to live, but UI/UX and
  **gameplay-mechanic changes stay in the sandbox until approved**. (The
  11 new New Year check-in *questions* are content, so they went straight
  to live with the series build; only this draw-mechanics change is
  sandbox-only. The new questions themselves are not in this repo's
  checkin.js yet — they'll arrive with the next sandbox refresh from live.)

### Dec 20, 2026 — Topic pickers sorted A–Z (sandbox v20261221-0004)

- **Every topic/set/category picker now renders its topics in ascending
  alphabetical order** (case-insensitive `localeCompare`), sorted at render
  time in the UI code — the content data files were not reordered, so future
  content (including imported sets) sorts itself automatically.
- Covered: Trivia and Spin & Solve category lists; Quiz Board board picker
  and the Questions editor's board filter; Hot Seat sources (themed ladders
  first, sorted among themselves, then sets A→Z — the "All trivia" entry
  stays pinned on top and the saved/default source logic is unchanged);
  Match It puzzle picker; Myth or Fact?, Two Truths & a Lie, and Would You
  Rather topic lists ("Mix of everything" stays first, Two Truths' "Easier
  mix" stays last); Prompt Studio category dropdown and prompt picker
  groups; the Crossword puzzle list (A→Z inside each month folder and in
  the un-foldered remainder); and the host Answer Key picker (boards and
  trivia categories A→Z within their groups).
- Already sorted, left alone: the "Question set" dropdown on setup screens
  (it sorts by topic with Easy → Intermediate → Hard ladders kept in
  progression order — plain A→Z would scramble ladders into Easy, Hard,
  Intermediate) and the Escape Room topic list (`erSets()` already sorts;
  its featured room cards keep their curated order).

### Dec 20, 2026 — Classic polish pass (home screen, sandbox v20261220-2330)

- **Per-game colour inside Classic:** navy cards keep their look, but each
  game's icon now sits in a circular medallion filled with the game's accent
  colour and the game name is printed in a lightened version of that accent.
  Escape Room gets a new teal-green accent; the Activities pills get the same
  treatment with their own per-activity accents.
- **Names readable, never cut off:** Classic card names are mixed case
  (no more all-caps) and wrap to two lines instead of truncating with "…";
  description text under the names is brightened for back-of-room reading.
- **Session tools promoted (Classic only):** Teams, Questions and Settings
  are real buttons under the home header; the small footer Teams pill and
  the "☰ Menu" hint retire in Classic (the header row takes the footer's
  space, so the home still fits one screen). Playful is unchanged.

### Dec 20, 2026 — Pen lag fix (Whiteboard + Draw It, sandbox v20261220-2345)

- **Coalesced pointer events + cached board position:** pointermove now
  recovers the pen samples browsers drop between frames via
  `getCoalescedEvents()`, and positions are computed from the canvas rect
  cached at pointerdown (refreshed on resize) — no layout read per event.
- **Frame-batched painting:** moves only record points; a
  `requestAnimationFrame` callback paints once per frame, and pointerup
  flushes any remaining points so no stroke tail is lost.
- **Midpoint curve smoothing:** both shared stroke renderers now draw
  midpoint-quadratic curves instead of straight segments, so live ink,
  redraws (page flips, undo, resize) and the Whiteboard PDF export all
  render the same smooth path. Stored stroke data is unchanged.

### Dec 20, 2026 — Three new topic packages: Christmas, Nostalgia Trip, Game Night (sandbox v20261221-0011, content id muse-2026-12-20-sandbox-fun1)

Content-generation test batch: the existing fun categories felt too easy and
repeated across games, so each topic was written fresh per game — no fact is
asked twice within a package (checked by answer + key-fact, not just wording).

- **Per topic:** Trivia 24 (difficulty ramp lvl 1×5 / 2×6 / 3×6 / 4×5 / 5×2,
  also feeds Hot Seat), Quiz Board 25 (5 new categories × 100–500),
  Spin & Solve 12, Word Guess 12 (all exactly 5 letters), Draw It / Say It /
  Charades 15 cards (4 banned words each), Crossword 18 pairs (also feeds
  Match It), Myth or Fact? 11 (balanced fact/myth, each with a "why"),
  Prompt Studio 5 journal prompts with follow-up asks + 5 letter prompts,
  Gratitude Jar 5 slips.
- **Christmas additions merge into the existing "Christmas" set** (which
  already had content in every game): the set now totals trivia 49 (new
  ord 26–49), board 50 across 10 categories, wheel 27, words 24, draw 50,
  two crosswords (15 + 18 pairs), myths 25. Nostalgia Trip and Game Night
  are brand-new topics.
- **Quality gates:** machine dedupe against the whole library plus
  cross-game same-fact checks — 28 exact collisions and 31 same-fact flags
  found and replaced, final run clean. Banned-word scan over all new items:
  zero hits. Items with shaky or disputed facts were dropped at writing
  time (e.g. "White Christmas best-selling single", the Christmas pickle's
  German origin, last-Blockbuster-in-Bend, first-Walkman price, longest
  Monopoly game records) rather than shipped as maybes.
- New item ids carry per-topic prefixes (mcx / mnt / mgn) so the batch is
  easy to find, adjust, or remove.

## 2026-12-20 — How the sandbox paperwork works (two files)

- **SANDBOX.md (this file) = the sandbox's running changelog.** Every
  sandbox change gets a dated entry here, newest first.
- **GUIDE.md (the sandbox copy) = the instruction file.** It carries a
  "🧪 In the sandbox right now — NOT live yet" section listing everything
  built here that hasn't been promoted, so anyone reading the guide in
  this repo sees the un-promoted work too.
- **On promotion:** the change's bullet moves into the **live** repo's
  GUIDE.md main text in the same push, the 🧪 section here is updated,
  and the sandbox GUIDE is re-synced to the live GUIDE plus its 🧪
  section. The live GUIDE never carries sandbox-only content in its main
  text.

## 2026-12-20 — Christmas board split (Matt's call)

- The 25 NEW Quiz Board clues (mcx ids; categories On the Calendar, Songs &
  Stories, Sweet Traditions, Bright Ideas, Snow Business) moved from board
  "Christmas" to their own board **"Christmas — More Merry"** (5 categories ×
  5 clues). The original "Christmas" board is back to its original 5
  categories / 25 clues.
- The new 18-pair crossword (mcxx01) renamed "Christmas" →
  **"Christmas — More Merry"**; the pre-existing 15-pair "Christmas"
  crossword keeps its title. Puzzle titles are unique again.
- Everything else in the Christmas package stays merged under "Christmas"
  (trivia, wheel, words, draw, myths, prompts, gratitude) — intentional.
- Renames only: no items added or removed. Content id
  `muse-2026-12-20-sandbox-fun2`, version 20261221-0049.
