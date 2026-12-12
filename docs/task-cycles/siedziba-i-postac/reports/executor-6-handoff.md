# Handoff — executor of slice 6, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `4d2208c49d80af6e5e9d572a4500aa7ceb115d24` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `cheaper`; you were asked to work on `haiku`.
- **Stage and boundary:** slice 6 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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
- **Task 1 is merged** (the base holds the common look: palette, text sizes, button levels, tabs, collapser, section cards). Read the current styleguide and code, not the quotations of the task at a2d43a64.
- **Rules of the cycle for you:** the product's full gate (`npm test` with no file) is held back by the start argument of the cycle: **no agent runs it**; you run the focused checks the section's *Checks* names, and `npm ci` first where `node_modules` is absent in the worktree. A new or changed test comes first and fails for the right reason before the code. Commit with explicit paths (`git add <path> <path>`, never `git add -A`, `git add .` or `git commit -a`), a message in English in the style of the log (`feat: :sparkles: ...`, `fix: :bug: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`, `style: :art: ...`), one or more commits, nothing under `.runs/` committed, and a clean tree when you return. Read `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `src/browser/AGENTS.md` where the section's *Read* names them, whole. Code in English; what the code writes into the product (texts for the player) stays Polish as the task gives it.
- **"Added at the foundation step"** in the section is part of your *Goal*: places that state the old shape and quotations of changed entries in your files.
- **Walk:** this slice's *Change* alters what a user sees in the running product, so you walk the change (and the part of it the *Goal* leaves to no later slice) in the running product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`; `.the-way/task-cycle/change/ui_check.md` gives where a screenshot shown to the human goes. The limit below on running checks holds back the full gate and does **not** hold back the walk or your browser.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 6 — two new kinds of the shared button, and the sizes of the slot tile and the dashed button

- **Goal:** The shared button `ReactButton` of `src/browser/view/controls/react-button.tsx` has two new
  kinds, with their look in `src/browser/styles.css` alone (task To do 12; Foundation entries, rows 20
  and 30). The item tile, kind `item-tile` („kafel przedmiotu”): a square carrying the icon of an item
  30 × 30 px in its middle as a mask in `text-strong`, an optional count in its lower right corner in
  `text-strong` at 11 px (a new size of text, named by what it serves, with its source
  `siedziba.html`, line 120), the item's name in the browser's own hint (`title`) and a name for a
  reader of the screen the screen gives it, on a standing `highlight` with its frame in
  `control-border`, under the pointer with no change of background and frame, and, while its details
  stand open, framed in `accent` 2 px thick with `aria-expanded`; 56 × 56 px in the computer layout,
  radius 6 px, and in the phone layout square at the width of its column, at least
  `--touch-target-min`. The explanation button, kind `explain` („przycisk objaśnienia”): a pill of text
  with fully rounded ends, padding 2 px above and below and 10 px at the sides, text at the small size,
  48 px high in the phone layout, on a standing `highlight` with its frame in `control-border`, no
  change under the pointer and no change while its explanation stands open, which `aria-expanded`
  says; after its text the sign „ⓘ”, hidden from a reader of the screen and no part of the button's
  name; a text the screen marks as `danger` stands in `danger`. The names of the kinds are those of
  Choices, „names of the two kinds”: „item tile” and „explanation button”, never the word „plakietka”.
  The tile of a slot (kind `tile`) stands on a standing `highlight`, under the pointer with no change of
  background and frame, and takes a variant of 64 × 64 px with its icon 34 × 34 px and the pale name of
  an empty slot at 12 px (a new size of text with its source `postac.html`, lines 71-73); the dashed
  button takes a variant at least 150 px high in the computer layout and 56 px in the phone layout
  (`siedziba.html`, lines 108-109); the screens set these variants in their slices (Slices 10 and 14).
  Every new length enters `src/browser/tokens.css` with its source as task To do opens with: „wybór
  Mariusza z przeglądu makiet z 2026-12-11, plik makiety i linia”. The kitchen-sink page shows each
  state of both new kinds, the tile of a slot on its new background, and its sample of the dashed
  button carries „+ nowa postać”. Each new kind and state has its case in
  `tests/view/shared-controls.test.mjs`, written first. The new kinds stand on no screen until Slices
  10, 12 and 13; the background of the tile of a slot shows on the screen Postać at once, so the
  executor walks the tiles of the gear on Postać in both layouts, at rest and under the pointer.
- **Added at the foundation step:** Every line `decision: D-44` of `tests/view/shared-controls.test.mjs` that the foundation check reports (lines 148, 1036, 1065, 1088, 1167 and 1254: the pick of a slot stands beside its tile, „+ nowa postać”, the new kinds) quotes the wording of D-44 the foundation step wrote (Foundation entries, rows 20 and 30), with no change of an assertion that the new wording does not force; the comments of `react-button.tsx` (line 17) and `styles.css` (line 819) that say „+ postać” say „+ nowa postać”.
- **Change:** `src/browser/view/controls/react-button.tsx` · `src/browser/styles.css` ·
  `src/browser/tokens.css` · `src/browser/kitchen-sink/control-samples.tsx` ·
  `tests/view/shared-controls.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:27-29` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:39-39` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:47-51` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:70-70` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:77-77` To do ·
  Foundation entries, rows 16, 18, 20 and 30 ·
  `foundations/decisions.md:5212-5226` D-43 · `foundations/decisions.md:5295-5309` D-48 ·
  `foundations/invariants.md:478-526` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources; application-build-kitchen-sink ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:270-300` States of shared controls, the states ·
  `guidelines/styleguide-browser-view.md:332-355` States of shared controls, the button ·
  `guidelines/styleguide-browser-view.md:386-393` States of shared controls, the dashed button ·
  `guidelines/styleguide-browser-view.md:494-551` States of shared controls, the cell, the tile and the hint ·
  `guidelines/styleguide-browser-view.md:607-733` Every value with its source; The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:835-893` Everything is done by touch ·
  `tests/view/shared-controls.test.mjs:1-68` the head of the file ·
  `tests/view/shared-controls.test.mjs:140-155` a case that quotes D-44 ·
  `tests/view/shared-controls.test.mjs:1035-1310` the tile and the dashed button ·
  `tests/view/shared-controls.test.mjs:1680-1760` the variants of size ·
  mockup S:85-87 the plaque (mockup S:108-109 the dashed tile) (mockup S:112-120 the chest's tile) · mockup P:71-77 the tile of a slot ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/character-gear.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files · the walk of the tiles of the gear on Postać in both layouts, as
  `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 2 · Foundation entries, rows 16, 18, 20 and 30

Rows of the task's *Settlements to record* that the section above names:
- row 1 — `highlight` stoi też jako stałe tło rzeczy wyodrębnionej na swojej karcie — kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka, kwadratu ikony w szczegółach przedmiotu, a także kafelka postaci w karcie „Wyślij na wyprawę”, plakietki przedmiotu i zegara na ekranie wyprawy; kontrolka na tym tle ma ramkę w `control-border` i pod kursorem nie zmienia tła ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej.
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.
- row 6 — Ekrany budują plakietkę „♥ Wskrzeszenia” ze wspólnej kontrolki, nowego rodzaju przycisku: pigułki z tekstem, która otwiera objaśnienie, nazwanego innym słowem niż „plakietka przedmiotu”, plakietki „teraz” / „potem” i plakietka odkrycia.
- row 10 — Po tekście plakietki „♥ Wskrzeszenia {u} z {c}” stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który czytnik ekranu pomija; znak to dopisek obok tekstu plakietki, nie jego część.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-6/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-6-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.
