# Handoff — executor of slice 12, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `38cf2e039d44110baf6b538f25c389922f133ba5` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 12 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
- **Frozen task:** `.runs/task-cycles/siedziba-i-postac/task.md` (sha256 f674594db1fd); the passages your *Read* names are copied by their ranges there; read them whole. The plan is `.runs/task-cycles/siedziba-i-postac/plan.md`: you read only the slice section copied below and what its *Read* names.
- **Answers of step 4:** trust boundary: no; irreversible operation: no; risk of this slice per the plan: none.
- **Foundation entries are written** (the foundation step, commits a4cb3d30 to 539b176e). Where the slice's section names "Foundation entries, row N", the entry is as in this table; read each named entry whole, from its heading to the next heading, in `foundations/decisions.md` at the range given (the ranges are the log's at the slice's base):
  - row 1: D-502 (`foundations/decisions.md:11798-11821`)
  - row 2: D-503 (`foundations/decisions.md:11822-11848`)
  - row 3: D-27 (`foundations/decisions.md:5037-5110`)
  - row 4: D-282 (`foundations/decisions.md:4667-4706`)
  - row 5: D-475 (`foundations/decisions.md:14539-14553`)
  - row 6: D-446 (`foundations/decisions.md:4965-4999`)
  - row 7: D-447 (`foundations/decisions.md:5000-5032`)
  - row 8: D-199 (`foundations/decisions.md:7917-7985`)
  - row 9: D-184 (`foundations/decisions.md:9733-9752`)
  - row 10: D-246 (`foundations/decisions.md:10172-10295`)
  - row 11: D-445 (`foundations/decisions.md:4940-4964`)
  - row 12: D-461 (`foundations/decisions.md:14306-14326`)
  - row 13: D-201 (`foundations/decisions.md:8009-8027`)
  - row 14: D-389 (`foundations/decisions.md:11723-11797`)
  - row 15: D-474 (`foundations/decisions.md:14524-14538`)
  - row 16: D-499 (`foundations/decisions.md:5653-5671`)
  - row 17: D-39 (`foundations/decisions.md:5126-5154`)
  - row 18: D-40 (`foundations/decisions.md:5155-5177`)
  - row 19: D-42 (`foundations/decisions.md:5193-5211`)
  - row 20: D-44 (`foundations/decisions.md:5227-5249`)
  - row 21: D-274 (`foundations/decisions.md:5506-5534`)
  - row 22: D-276 (`foundations/decisions.md:5568-5596`)
  - row 23: D-272 (`foundations/decisions.md:5431-5472`)
  - row 24: D-217 (`foundations/decisions.md:6752-6784`)
  - row 25: D-280 (`foundations/decisions.md:4527-4620`)
  - row 26: D-330 (`foundations/decisions.md:11636-11655`)
  - row 27: D-287 (`foundations/decisions.md:11951-12024`)
  - row 28: D-467 (`foundations/decisions.md:14369-14385`)
  - row 30: D-217 (`foundations/decisions.md:6752-6784`), D-44 (`foundations/decisions.md:5227-5249`)
  - row 29: the invariant `loop2-container-sprites` (`foundations/invariants.md`, heading `## loop2-container-sprites`)
- **Rows of *Settlements to record*:** the plan's section names some by number; the task's table of them (`.runs/task-cycles/siedziba-i-postac/task.md`, section *Settlements to record*) gives each row's words, and `python -B .the-way/task-cycle/handoff_rows_check.py` has added them below.
- **Ranges of other files** in the section's *Read* (guidelines, tests, code) are those at the plan's base; where an earlier slice or the foundation step moved the text, find the passage again by its heading or its words. The line numbers of the task's own quotations "at a2d43a64" are only hints.
- **Mockups (outside the repository, read-only; the plan's *Read* names ranges of them as `mockup S:<first>-<last>` and `mockup P:<first>-<last>`):** mockup S = `the Siedziba mockup in the author's notes`; mockup P = `the Postać mockup (variant P-C) in the author's notes` (variant P-C). Open them with the Read tool (they are HTML files, readable as text) and read the named ranges: the values the task quotes come from these lines, and the source line you write beside a value in `tokens.css` is the line of the mockup.
- **Task 1 is merged** (the base holds the common look: palette, text sizes, button levels, tabs, collapser, section cards). Read the current styleguide and code, not the quotations of the task at a2d43a64.
- **Rules of the cycle for you:** the product's full gate (`npm test` with no file) is held back by the start argument of the cycle: **no agent runs it**; you run the focused checks the section's *Checks* names, and `npm ci` first where `node_modules` is absent in the worktree. A new or changed test comes first and fails for the right reason before the code. Commit with explicit paths (`git add <path> <path>`, never `git add -A`, `git add .` or `git commit -a`), a message in English in the style of the log (`feat: :sparkles: ...`, `fix: :bug: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`, `style: :art: ...`), one or more commits, nothing under `.runs/` committed, and a clean tree when you return. Read `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` where the section's *Read* names them, whole. Code in English; what the code writes into the product (texts for the player) stays Polish as the task gives it.
- **"Added at the foundation step"** in the section is part of your *Goal*: places that state the old shape and quotations of changed entries in your files.
- **Walk:** this slice's *Change* alters what a user sees in the running product, so you walk the change (and the part of it the *Goal* leaves to no later slice) in the running product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`; `.the-way/task-cycle/change/ui_check.md` gives where a screenshot shown to the human goes. The limit below on running checks holds back the full gate and does **not** hold back the walk or your browser.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 12 — Siedziba: the tab „Skrzynka”, its grid of item tiles and the details

- **Goal:** The tab „Skrzynka” holds at its top the bar of how full the chest is — 6 px high, radius
  3 px, track in `highlight`, fill in `accent`, the share Slice 11's `chest-lines.ts` gives with no
  least width, hidden from a reader of the screen, the track alone over „Skrzynka jest pusta.” for an
  empty chest — and under it the grid of item tiles of Slice 6 (kind `item-tile`), one for each tile of
  `chest-lines.ts` with its icon, count and names, ending at the last item or piece with no empty tiles
  (task To do 4; Foundation entries, rows 2, 5, 9, 15, 16, 20, 28): in the computer layout columns of
  56 px, as many as fit, gap 6 px; in the phone layout as many columns as fit, each at least 56 px wide,
  stretched evenly to the row, the tile square at the width of its column — five at an area of 360 px,
  more in a wider window of the phone layout (Settlements to record, row 14); an empty chest says
  „Skrzynka jest pusta.” in `text-secondary`. A click or a touch on a tile opens its details (task To do
  5), the content of Slice 11 (`item-details.tsx`) in the window beside the tile of Slice 7 in the
  computer layout, 300 px wide, radius 8 px, padding 14 px and 16 px, with „✕”, and in its sheet with
  the layer in the phone layout; the tile stands framed in `accent` while they stand open; a click
  outside in the computer layout closes them and acts where it landed — another tile shows its
  details at once, a tab changes — and a second click on the open tile leaves them open, while on the
  phone the layer takes every touch outside the sheet and only closes it (Settlements to record, row 15);
  at opening the focus stays on the tile, and after closing it follows Choices, „focus”: „The details
  closed by „✕”, by Escape or by a touch on the layer under the sheet give the focus to the tile whose
  details stood open, or to the tab „Skrzynka” where that tile is gone; closed by a click outside them
  in the computer layout they leave the focus where the click landed, and on the tile where that place
  takes no focus.” The details close at a change of tab and at leaving Siedziba, by the way Slice 9
  gave; when the chest changes under them, the details of a counted item follow its kind with its new
  count, the details of a piece follow that piece — at its place where it stands there and otherwise as
  the first equal piece — and close where there is none, the frame in `accent` following them. The
  grid is a new module `src/browser/view/chest-grid.tsx`; `chestLines` leaves `team-lines.ts`, its cases
  leaving `tests/view/team-lines.test.mjs` for those Slice 11 wrote, and the tests of the chest's list
  in `tests/view/chest-pieces.test.mjs` and `tests/view/wearable-words.test.mjs` check the tiles in
  its place, their quotations of D-475 following the written entry, each changed or removed case
  naming the entry whose new wording forces it. Written first: the cases of these requirements in
  `tests/view/headquarters-screen.test.mjs` and `tests/view/chest-pieces.test.mjs`. The walk covers the
  tab „Skrzynka” in both layouts — the chest empty, with counted items, with pieces, full, the details
  of a counted item and of a piece open, the window near the lower edge, the chest changing under open
  details — and the requirements of task To do 4 and 5 that Slices 7 and 11 left to it.
- **Added at the foundation step:** The line `decision: D-467` of `tests/view/chest-pieces.test.mjs` (line 129) quotes the wording of D-467 the foundation step wrote (Foundation entries, row 28), which says the chest stands as tiles.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `src/browser/view/chest-grid.tsx` ·
  `src/browser/view/headquarters.tsx` · `src/browser/view/team-lines.ts` ·
  `src/browser/headquarters.css` · `src/browser/tokens.css` · `tests/view/team-lines.test.mjs` ·
  `tests/view/chest-pieces.test.mjs` · `tests/view/wearable-words.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:47-57` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:107-110` Acceptance criteria ·
  Foundation entries, rows 2, 5, 9, 15, 16, 20 and 28 ·
  `tests/view/headquarters-screen.test.mjs:1-201` the head of the file and its helpers ·
  `tests/view/headquarters-screen.test.mjs:202-364` the order of the screen and the counters of the tabs ·
  `tests/view/headquarters-screen.test.mjs:661-739` the tab „Skrzynka” with today's list ·
  `tests/view/headquarters-screen.test.mjs:840-891` the closers of the tabs ·
  `tests/view/chest-pieces.test.mjs:120-135` the case that quotes D-467 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:793-982` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1175-1192` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:2810-2936` The section „Skrzynka” of Siedziba ·
  the modules Slices 7 and 11 made, src/browser/view/over-screen.tsx, src/browser/view/chest-lines.ts and src/browser/view/item-details.tsx ·
  mockup S:112-147 the grid, the tiles and the details · mockup S:262-347 the markup of the tab "Skrzynka" and its behaviour ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — the details follow the chest as it changes under them, in two layouts with a layer, across the grid, the shared parts and the screen
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` ·
  `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/team-lines.test.mjs` ·
  `npm test -- tests/view/over-screen.test.mjs` · `npm test -- tests/view/item-details.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · `python -B .the-way/elements/common/foundation_check.py` (no report about the
  test files of *Change*) · the walk of the tab „Skrzynka” in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 11 · Foundation entries, rows 2, 5, 9, 15, 16, 20 and 28

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.
- row 12 — „w skrzynce: {n}” w szczegółach przedmiotu podaje liczbę sztuk tego przedmiotu w skrzynce, także w szczegółach egzemplarza — przy dwóch tłukach „w skrzynce: 2”.
- row 14 — W układzie telefonu siatka skrzynki ma tyle kolumn, ile się mieści, każdą co najmniej 56 px szeroką i równo rozciągniętą do szerokości rzędu, a kafel jest kwadratem — przy 360 px pięć kafli po około 58 px, jak makieta, w szerszym oknie układu telefonu więcej kafli w rzędzie; od pięciu kolumn makiety odchodzi się tam, bo wymaga tego zatwierdzone „square tiles”.
- row 15 — Kliknięcie poza okienkiem szczegółów przedmiotu i poza oknem „Autorzy grafiki” w układzie komputera, a poza objaśnieniem plakietki wskrzeszeń w obu układach, zamyka blok i działa tam, gdzie trafiło; drugie kliknięcie otwartego kafla zostawia jego szczegóły otwarte. W układzie telefonu pod arkuszem szczegółów przedmiotu i arkuszem „Autorzy grafiki” leży warstwa bez wyglądu na cały widoczny ekran, która bierze każde dotknięcie poza arkuszem i tylko go zamyka — także drugie dotknięcie otwartego kafla — jak na makiecie, inaczej niż przy menu „Konto” (D-285).

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-12/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-12-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- **The block over the screen** (slice 7, `src/browser/view/over-screen.tsx`): read the section "What the part is (the interface the later slices take)" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (about lines 21-39): the part listens in the capture phase and treats the opener as inside, so the opener must toggle, keep open or move the block itself; a tile of the chest sets its details and never toggles them.
- **Siedziba after slices 9 and 10** (`reports/executor-9-report.md`, sections "Values taken", "Choices", "Other places that state what changed"; `reports/executor-10-report.md`): both tab cards stay mounted and the unchosen one is `hidden`; the chest card is therefore built while hidden: do not measure it by script, let the CSS grid lay it out. The boundary of the screen gives the content of the tabs a way to close what stands open at a change of tab and at a leaving; use it for the details. Slice 9 already repaired nine cases of `tests/view/chest-pieces.test.mjs` for the removed old heading.
- **The content of the details and the words of the tiles exist** (slice 11: `src/browser/view/chest-lines.ts`, `src/browser/view/item-details.tsx`, `src/browser/item-details.css`, `pieceNumbers` in `src/browser/view/gear-lines.ts`). Slice 11's report names, under "Other places that state what changed", tests that still state the old chest-list wording (`team-lines.test.mjs`, `wearable-words.test.mjs`, `chest-pieces.test.mjs`, `character-gear-pieces.test.mjs`): those in your *Change* are yours; `character-gear-pieces.test.mjs` is slice 14's.
- `tests/view/team-lines.test.mjs:35` quotes a D-475 sentence that no binding sentence holds any more: it is yours, with the cases of `chestLines` you move.
- **A difference outside this task** (Q-26): `src/browser/sim/gear.ts` counts only counted items against the chest cap, while the bar counts the pieces of all items as D-184 says; build the bar as D-184 says and do not touch the simulation; name it in your report.
- The ranges of the styleguide and of the tests in the section above were refreshed after slices 1-11; where one still points at the wrong text, find the passage by its heading or its words.
