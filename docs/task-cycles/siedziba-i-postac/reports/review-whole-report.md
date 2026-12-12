FAIL 04236d84749207b00a3236eba08d7c62d602c2ef

# Review of the whole change — task `siedziba-i-postac`

Range `c5ae2f435acaff0b81389d83211ac0efc813c7f9..04236d84749207b00a3236eba08d7c62d602c2ef` (57 commits, 58 files,
+8726 −1854), branch `task/siedziba-i-postac`. `git rev-parse HEAD` = `04236d84749207b00a3236eba08d7c62d602c2ef`, the
head of the dispatch; `.the-way` at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, the pinned commit. Every slice was
judged here (none had a review of its own).

Counts: 2 blocking findings (Important), 10 Minor findings within the task, 0 Minor findings outside the task;
7 lines under Declined to judge.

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

## Mismatches the orchestrator passed on (verdicts)

1. Files outside a slice's *Change*: each is the task's work and sound — slice 8's rules in `over-screen.css` are the
   plaque's explanation (but see M3); slice 9's and 12's test edits follow D-27/D-184/D-475 with assertions kept;
   `tab-closers.ts` breaks an import cycle; slice 14's `wearable-words` edit follows D-475; slice 17's two tokens carry
   mockup values with sources (`postac.html` lines 75-77) and its tests hold them; the picture's repairs of slices 8,
   10, 13 (`c1c0b798`, `914f2635`) are sound.
2. Foundation step: the shortenings of D-39, D-40 and D-44 keep their meanings (the discovery icon stays in D-43,
   `foundations/decisions.md:5214`; the value cell's background stays in D-40's third paragraph); row 1's list in the
   *Verification* pair of D-40 is acceptable, the binding sentence holding the rule. D-275: B1. The track on `page`: M2.
   The invariant `loop2-container-sprites`: its sentence matches the projected one; its test's docstring is B2.
3. Chosen values: 200 ms of the sheet with its reason in a comment (`over-screen.css:106-112`), `GAP = 8` (geometry
   computed in TypeScript, D-43's exemption, commented as `--space-s`), `phoneLayout()` reading `innerWidth` against the
   same 1280 px as the `@media` blocks, the tile's and explanation button's spacing (mockup lines 85-86, 112-120),
   card padding (`--card-padding`), tab height 52/48 px, `--tree-row-gap` 6 px (`postac.html` line 97), wear gaps
   (lines 75-77), „Zatrzymaj” at the plain height (no mockup state; Q4 of task 1 gives 52 px only to the button that
   sends the player on): faithful. The plaque's remount at a change of tab and at a leaving loses no focus a player
   holds (the focus is on the clicked tab, or the screen is left): sound.
4. Known differences: tabs' padding and phone stretch (task 1's shared control), the pick cell's look (D-461 gives the
   program editor's cells), the 48 px name on the phone card (D-396), „Kieszeń” without „2/3” (To do 10: the rest of
   the gear stays), „+1 pkt czeka w pętli” without „ · ” (D-199's and To do 11's wording) — none breaks criterion 1;
   the icon square is M6 (a).
5. Quotations: the foundation check exits 0 with 0 errors at the head; `character-parts.test.mjs:96` is M4.
7. Reported outside the task: the Wiedza comment of lines 224-229 was made false by this change (M8); lines 111-116 stay
   true. The two fixtures of `shared-controls.test.mjs` are M5 (this change re-pointed the lines above them). The
   comment of `tests/view/condition-window.test.mjs:546` and other screens' sticky bars: Declined.

## Declined to judge

- The tabs' side padding and the phone tabs not stretched: task 1's shared `ReactTabBar`, *Out of scope* („Wspólny wygląd … zakładki”).
- The pick cell's background and text: the shared pick cell of the program editor that D-461 names.
- „Kieszeń” without „2/3” on a pocket tile: behaviour of the gear the task keeps (To do 10, last point).
- „+1 pkt czeka w pętli” with no „ · ” before it: the wording of D-199 and To do 11.
- `tests/view/condition-window.test.mjs:546` comment „+ postać”: another screen's test comment, not made worse.
- A sticky tab bar covered by scrolling content on screens other than Siedziba and Postać: outside the task.
- The full gate (`npm test` with no file): held back by the start argument; CI on the request is the final gate.

## Structure of the code the change leaves

`python -B .the-way/task-cycle/change_file_sizes.py c5ae2f43… 04236d84…` (exit 0): largest growths
`src/browser/view/over-screen.tsx` +273 (new), `chest-grid.tsx` +198 (new), `headquarters.tsx` 295→476,
`character-screen.tsx` 261→335, `react-button.tsx` 343→450, `styles.css` 1630→1746. The size rules
(`node tests/quality/eslint-size-rules.mjs`) report 0 functions and files over a threshold on the base (504 files) and on
the head (515 files); `tests/quality/test_function_and_file_size.py` passes on the head; the invariant
`function-and-file-size` is not marked violated. No code lost its user: `resurrectionLine` stays for „Kto idzie”
(`maps-screen.tsx:271`), `chestLines` is gone with its cases. No finding of structure.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` | `04236d84…`, the dispatch's head |
| Pin | `git -C .the-way rev-parse HEAD` vs `git ls-files --stage -- .the-way` | both `c81d2fa3…` |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | exit 0, „0 errors” |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | exit 0, 0 error, 0 warn, 118 info |
| Sizes of files | `python -B .the-way/task-cycle/change_file_sizes.py c5ae2f43… 04236d84…` | exit 0 |
| Size rules, base | `node tests/quality/eslint-size-rules.mjs` in a worktree of `c5ae2f43` | exit 0, 0 over threshold in 504 files |
| Size rules, head | same in a worktree of `04236d84` | exit 0, 0 over threshold in 515 files |
| Dependencies | `npm ci --no-audit --no-fund` in both worktrees | exit 0 each |
| Focused tests (head worktree), each `npm test -- <file>` | `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_design_token_contrast.py`, `test_browser_view_focus_outline.py`, `test_icon_credits.py`, `test_application_build_kitchen_sink.py`; `tests/view/` `shared-controls`, `over-screen`, `character-parts`, `item-details`, `chest-lines`, `headquarters-screen` (65 pass), `character-screen`, `character-gear`, `character-gear-pick`, `character-gear-pieces`, `account-screen`, `team-lines`, `chest-pieces`, `wearable-words`, `gear-lines`, `icons`, `away-report`, `camp-picture`, `maps-screen`, `program-editor`, `rule-editor`, `screen-address`, `judging-cache-gear`, `spell-trees`, `character-skills`, `knowledge-facts`, `hand-piece-words`, `end-window`, `condition-window`, `knowledge-screen` (`.test.mjs`) | exit 0 for every one; run 03:57:48–04:00:28 |
| Formatter | `node node_modules/prettier/bin/prettier.cjs --check` on the changed `.ts/.tsx/.mjs/.css/.html` | exit 0 |
| Linter | `node node_modules/eslint/bin/eslint.js` on the changed `.ts/.tsx/.mjs` | exit 0 |
| Types | `npm run typecheck` | exit 0 |
| Contrast of the tree bar's track | WCAG 2.2 formula from `tokens.css` (`python -c`) | `page` 2.54, `panel` 2.36, `highlight` 2.09 (M2) |
| Copies of the skill | `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | equal |
| Trust boundaries | diff against the part map's *Trust boundary* list | no boundary file changed |
| Screenshots in the range | `git diff --stat` | no image file |
| Reserved choices | `package.json`, lock file | unchanged |
| Not run | `tests/invariants/test_loop2_container_sprites.py` (needs Docker and a container build); the full gate (held back); a walk in a real browser (judged from the executors' walks and the code) | unverified |

`tests/view/game-stylesheets.test.mjs` in my list does not exist (the helper is `game-stylesheets.mjs`); no check stood
for it. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-275 whole (`foundations/decisions.md:5535-5566`): the handoff named it as a mismatch; for B1.
- D-43's sentence of the discovery icon (`:5214`) and D-40's third paragraph: to check the foundation step's shortenings.
- The mockups `siedziba.html` lines 1-147 and `postac.html` lines 60-135 and 228-252: values of M6 and the tab panes.
- `src/browser/knowledge-screen.css:108-118, 224-231` and `character-screen.css` at the base: M8.
- `.the-way/product-guidelines/styleguide/template.md:56-189`: the template the changed styleguide follows.
- `.the-way/elements/common/way_of_working.md` (Reading the foundation, step 2): the index script.

## Working copies

Worktrees `.runs\review-whole\base` (`c5ae2f43`) and
`…\review-whole\head` (`04236d84`), each with `.the-way` populated and `npm ci`, removed with `git worktree remove --force`;
the runner script, logs and diff copies there removed. Remains: the index of my selection,
`.runs\review-whole\decision-index.md` (43 decisions,
`decision_index.py --decision …`). The reviewed worktree is unchanged.

## Unread material

Decisions of the index read whole: 6 of 43 — D-275, D-502, D-503, D-446, D-447, D-282. Read in part (binding part and
the changed hunks of the diff): D-27, D-39, D-40, D-42, D-44, D-217, D-445, D-280; read in their binding wording only
(task's *Decisions in play* or the index): D-199, D-184, D-246, D-461, D-467, D-474, D-475, D-389, D-201, D-274, D-276,
D-272, D-287, D-330, D-499; not read: D-43 (one sentence), D-396, D-285, D-421, D-462, D-218, D-244, D-245, D-51, D-54,
D-349, D-416, D-487, D-471. The index itself read in its first part only. The rewording of D-461's *Verification* was
not checked.
Guidelines: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` and the
`browser-view` entry of `foundations/part_map.md` read whole; `guidelines/testing.md` read whole but the rows of the
trust-boundary tables (lines 176-193, 210-249) cut at 400 characters; `guidelines/styleguide-browser-view.md` not read
whole — read lines 100-173, 627-666, 1036-1047, 1818-1831, 2664-2941 and the rows `highlight`, `accent`, `positive` of
Roles, the rest by search. `.the-way/product-guidelines/template.md` and the coding template not read.
Record: `task.md` and `plan.md` read whole; `plan-size.md`, `planner-report.md`, `plan-as-written-by-planner.md`,
`foundation-a-report.md`, the executor handoffs not read; executor reports read in part (17: differences and walk;
9, 10, 12, 13: walk sections; `foundation-b-report.md`: concerns and rows 16-25). The executors' own-work checks were not
judged one by one. Tests: names of all new and removed cases read, a few cases read; not every changed or removed case
was checked for naming its forcing entry (sampled the D-330 case of `headquarters-screen.test.mjs` and the commit
messages).

## Searches not found or unclear

- `tests/view/game-stylesheets.test.mjs`: no such file (my list's error).
- Whether the cycle routes foundation corrections such as B1, M2 and M4 to the return step rather than to the fix: the
  handoff says the return step settles D-275 and the track; unclear whether that applies to an Important finding.

## Questions

1. D-275 and the link „Autorzy grafiki” (B1): (a) amend D-275 with the human's approval, adding the link at the foot of
   Siedziba as a second kind of secondary action — the code and the styleguide stay, and the screen keeps the mockup's
   look; (b) draw the link as the plain shared button — no foundation change, but it departs from the mockup
   (`siedziba.html` lines 126-127) and from To do 6. Recommended: (a).
2. The icon square of an item's details (M6 a): (a) follow the mockup, a 40 px square with a 28 px icon — the task's
   text („ikona przedmiotu 40 × 40 px”) misread line 134 under the mockup's `border-box`; (b) keep the task's literal
   40 px icon in a 52 px square. Recommended: (a), with the human's word, since the task states (b).
