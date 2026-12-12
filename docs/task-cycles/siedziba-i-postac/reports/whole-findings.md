# Findings of the review of the whole change — task `siedziba-i-postac`

Source: `reports/review-whole-report.md` (first line `FAIL 04236d84749207b00a3236eba08d7c62d602c2ef`), range `c5ae2f435acaff0b81389d83211ac0efc813c7f9..04236d84749207b00a3236eba08d7c62d602c2ef`. The findings below are the reviewer's words, cut from the report: first the two blocking findings, each with the reviewer's mark of contradiction with the settlements, then the Minor findings within the task. Where a finding's "Fix" offers ways, the orchestrator's choice stands in the handoff of the agent who fixes it.

## Blocking findings

### B1 — Important — „Autorzy grafiki” is drawn as a secondary action, which D-275 forbids

- Place: `src/browser/view/headquarters.tsx:247-259` (`ReactButton kind="secondary" text="Autorzy grafiki"`),
  `src/browser/headquarters.css` rule `.headquarters-credits .button`; the styleguide sentences that claim D-275
  for it: `guidelines/styleguide-browser-view.md:1038-1045` („… i tak samo odnośnik „Autorzy grafiki” … (D-275, D-27 …)”)
  and `:2913-2914` („jako akcja poboczna (D-275)”).
- What is wrong: D-275 (`foundations/decisions.md:5537-5540`) makes a secondary action only of „An action that opens
  or leaves a state of a form and stands under that form” and says „Every other action of the browser view keeps the
  button D-44 gives it”; its *Rejected* names „text wherever an action is secondary — each agent judges what is
  secondary, so the screens drift apart”. The link „Autorzy grafiki” opens a window over Siedziba and stands under no
  form, so by D-275 it keeps the plain button. The code draws it as underlined text in `text-secondary`, and the
  styleguide extends D-275's closed list while citing D-275 for the extension, which D-275 does not say.
- Why it matters: the foundation and the code say opposite things about one control; a later change read against
  D-275 will „fix” the link into a plain button, or a reviewer of another screen will take the styleguide's wider
  reading as licence for text actions anywhere, the drift D-275 rejects.
- Origin: the task itself mandates it (To do 6: „jako akcja poboczna (D-275)”), and neither the task's *Decisions in
  play* nor the plan's *Foundation entries* carry a change of D-275; so the finding is a defect the task and the
  plan's *Foundation entries* mandate (a gap of the foundation step), carried out by Slice 9 (`4dad84ba`) and written
  into the styleguide by Slices 1 and 2 (`4d2ee555`, `15b9bccb`).
- Fix (complete): either (a, recommended — the look matches the mockup, `siedziba.html` lines 126-127, and the task)
  amend D-275 with the human's approval, adding as a second kind of secondary action the link „Autorzy grafiki” that
  stands alone at the foot of Siedziba and opens the window of the credits, with a complies/violates pair, and keep the
  code and the styleguide, re-pointing the two styleguide sentences to the amended wording; or (b) draw the link as the
  plain shared button and rewrite the two styleguide sentences and `.headquarters-credits .button`. Way (a) changes an
  accepted decision outside the task's entries, so it needs the human; see Questions.
- Evidence: the quoted lines; `foundations/decisions.md:5535-5566`.
- Contradiction: yes — D-275.

### B2 — Important — the test of the invariant `loop2-container-sprites` restates the invariant's sentence differently

- Place: `tests/invariants/test_loop2_container_sprites.py:1-4` (docstring headed „Invariant loop2-container-sprites:”),
  also `:10-11` and `:36-39`.
- What is wrong: the invariant this change wrote (`foundations/invariants.md:1220`) reads „… every file the scene's
  drawing, the picture band's drawing, the picture behind the login card or another picture of the game D-272 places
  asks for.” The docstring, presented as the invariant's sentence, reads „… the picture behind the login card, or the
  picture of a character on its card and in the header card asks for.” — narrower: it drops „another picture of the
  game D-272 places”, and the reading and *Does NOT cover* lines repeat the narrower set. The plan (Slice 8, „Added
  at the foundation step”) asked that it say what the sentence now says.
- Why it matters: a file of the change restates an entry the change writes differently (WAY-263); the next reader of
  the test takes the narrow set for the invariant and a picture D-272 places elsewhere falls outside what the test
  claims to cover.
- Origin: Slice 8, commit `9be24c34`.
- Fix (complete): make the docstring's first sentence the invariant's sentence word for word, and in the reading (lines
  10-11) and *Does NOT cover* (lines 36-39) write „or another picture of the game D-272 places” in place of „or the
  picture of a character”; no assertion changes.
- Evidence: `git diff c5ae2f43..04236d84 -- tests/invariants/test_loop2_container_sprites.py foundations/invariants.md`.
- Contradiction: yes — invariant `loop2-container-sprites`.

## Minor findings (all within the task)

- **M1 — within the task.** `guidelines/styleguide-browser-view.md:154-159` says that the field of the picture of a
  character and the part of the frame it shows „stoją w TypeScripcie (`src/browser/view/character-portrait.tsx`) jako
  liczby pikseli” and that its stylesheet writes no length of the picture; the code keeps them as design tokens with
  sources (`src/browser/tokens.css`, `--portrait-card-*` and `--portrait-head-*`, added by `fd3b4e7e`), read by
  `src/browser/character-portrait.css`, and `character-portrait.tsx` holds no number. The rule now describes a place
  the values are not in, and line 126 still lists the picture among the exemptions it does not use. Fix: say in
  lines 154-159 that the field, the drawn size of the sheet and its shift are tokens of `tokens.css` with their
  sources, read by `character-portrait.css`, and drop the picture of the card and header card from the exemption list
  of line 126. Slices 2 (`15b9bccb`) and 8 (`fd3b4e7e`).
- **M2 — within the task.** The track of the bar of practice of a tree stands on `page` (the content of a tab of
  Postać has no card, `postac.html` lines 245-248) and on `highlight` under the pointer (the row takes `highlight`),
  while D-40 (`foundations/decisions.md`, paragraph „The bar of the practice of a tree …” and its *Rationale*, „stands
  out from the `panel` of the area the bar stands in”) and D-42 hold its floor of 2:1 „against `panel`”, and
  `design-token-contrast` checks only that pair. Today the real pairs hold (computed by the WCAG 2.2 formula from
  `tokens.css`: `text-disabled` on `page` 2.54:1, on `highlight` 2.09:1, on `panel` 2.36:1), but the pairs the track
  touches are unguarded, and `highlight` is 0.09 above the floor. Fix in the return step: D-40's sentence and rationale
  and D-42's pair name `page` and `highlight`, and the contrast test checks those pairs. The styleguide already says it
  (`guidelines/styleguide-browser-view.md:1825-1827`). Foundation step and Slice 19 (`1a2bd71e`).
- **M3 — within the task.** The rules of the explanation of the plaque of the resurrection — a shared part both
  screens place (`src/browser/view/resurrection-plaque.tsx`) — stand in another shared part's stylesheet,
  `src/browser/over-screen.css:129-141` (`.resurrection-explanation`, `.resurrection-explanation-danger`), against
  the rule „A stylesheet of its own for each screen and each shared part” (`guidelines/styleguide-browser-view.md:634-643`:
  „każda część, której używa kilka ekranów, ma własny arkusz”). Fix: move them to `src/browser/resurrection-plaque.css`
  with its `<link>` in `src/browser/index.html`, and name that stylesheet in the shared-parts sentence of
  `guidelines/styleguide-browser-view.md:2829-2830`. Slice 8.
- **M4 — within the task.** `tests/view/character-parts.test.mjs:95-96`, „the picture on the card stands on panel
  framed in divider and stays on panel under the pointer”, quotes D-272 („A figure of a character stands with no
  clearing under it, on the flat background of its area.”), which does not hold what the case checks; no entry of
  the foundation carries the field's `panel` and `divider` on the card (D-40's pair names only the field in the header
  card). By `guidelines/testing.md:99-104` the requirement goes into the foundation first. Fix in the return step: a
  sentence for the field of the picture on the card on Siedziba (`panel`, framed in `divider`, unchanged under the
  pointer) in D-446 or in D-40's pair, and the case quoting it. Slice 8 (`fd3b4e7e`), quoted line re-pointed in Slice 13.
- **M5 — within the task.** `tests/view/shared-controls.test.mjs:148-150` and `:1254-1264`: the `decision: D-44` line was
  re-pointed to „+ nowa postać”, while the fixture of the same case still draws `text: "+ postać"`. Fix: the fixture
  text „+ nowa postać” in both cases, assertions unchanged. Slice 6 (`cd52473f`).
- **M6 — within the task.** Values that differ from `siedziba.html` with no agreed change (acceptance criterion 1):
  (a) the square of the icon in an item's details is 52 px with a 40 px icon (`src/browser/item-details.css`,
  `.item-details-icon` with `box-sizing: content-box`; `--item-details-icon-size` 40 px), while the mockup's square is
  40 px in all, the icon 28 px (`siedziba.html` line 134 under `#app * { box-sizing:border-box }`, line 42) — the
  task's To do 5 reads the line as a 40 px icon, so this is a defect the task's text mandates; see Questions;
  (b) „✕” of a block over the screen stands 4 px from the upper right corner (`src/browser/over-screen.css:32-36`,
  `--space-xs`), the mockup 10 px (`siedziba.html` line 140, `.itempop .x { right:10px; top:10px }`); (c) the count of an
  item tile stands 2 px from the right edge (`src/browser/styles.css`, `.button.item-tile .item-count`,
  `right: var(--space-2xs)`), the mockup 4 px (line 120, `.slot .n { right:4px; bottom:2px }`). Fix: (b) and (c) take
  the mockup's offsets (12 px is not on the scale; a token with its source, as `--gear-wear-gap`); (a) as the human
  answers. Slices 6, 7, 11.
- **M7 — within the task.** Sources of two tokens: `src/browser/tokens.css:79` `--font-size-count` cites „siedziba.html
  line 120 (`.cnt`)”, but the class on that line is `.slot .n`; `--radius-pill` reads „Source:Mariusz's” with no space.
  Fix: `.slot .n`; „Source: Mariusz's”. Slice 6.
- **M8 — within the task.** `src/browser/knowledge-screen.css:224-227` says the branches of Wiedza in the phone layout
  „stand less indented, as those of the screen Postać do”; this change gives the branches of Postać no indent in the
  phone layout (`src/browser/character-screen.css`, phone `.character-branches { padding-left: 0 }`, To do 11), so the
  comment stopped being true. Fix: say the Wiedza branches stand 12 px indented in the phone layout on their own
  terms, with no comparison with Postać. Slice 15 (`44b709b0`).
- **M9 — within the task.** `guidelines/coding-browser-module.md:352`: „z znakiem „ⓘ”” — the Polish form before „zn…”
  is „ze znakiem”. Slice 16 (`d66a39a4`).
- **M10 — within the task.** After a click outside a block on plain text of Siedziba (for example the heading
  „Siedziba”), the focus lands on the screen's container `div.headquarters-host` (`tabindex="-1"`), not on the tile,
  the plaque or the link, while the styleguide says „a na kaflu, gdy to miejsce fokusu nie przyjmuje”
  (`guidelines/styleguide-browser-view.md:2890-2893`, likewise `:2746-2748` and `:2927-2929`). Cause:
  `src/browser/view/over-screen.tsx:180-191` returns the focus to the opener only where the focus is on nothing, the
  body or inside the block. A keyboard player then goes on from the top of the screen. Evidence: the walk of Slice 12,
  `reports/executor-12-report.md` case 5b („differs”). Fix: treat a focused element that is the host of a screen
  (tabindex −1, no control) like the body in `closeKeepingFocus`, with a case in `tests/view/over-screen.test.mjs`, or
  reword the three styleguide sentences to what happens. Slices 7 and 12.
