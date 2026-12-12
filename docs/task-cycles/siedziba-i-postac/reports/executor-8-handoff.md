# Handoff — executor of slice 8, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `adb1a374aad56dfc82e02e188e3fa39a935a148f` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `cheaper`; you were asked to work on `haiku`.
- **Stage and boundary:** slice 8 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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
- **Walk:** none; nothing a user sees changes in this slice.

## The plan's section for this slice (copied word for word from `.runs/task-cycles/siedziba-i-postac/plan.md`)

### Slice 8 — the picture of a character and the plaque of the resurrection, shared by both screens

- **Goal:** Two shared parts both screens will place (Choices, „shared parts”). The picture of a
  character, `src/browser/view/character-portrait.tsx` with `src/browser/character-portrait.css` and
  its `<link>` in `src/browser/index.html`: one still frame of the character's idle sheet, the same
  part of the frame at two sizes — on the card on Siedziba a field 56 × 56 px with the sheet drawn as
  336 × 84 px and shifted by −14 px and −28 px (scale 1.3125, `siedziba.html`, lines 99-100), on a
  `panel` field framed in `divider` that stays on `panel` under the pointer; in the header card a
  field 96 × 96 px with the sheet drawn as 576 × 144 px and shifted by −24 px and −48 px (scale 2.25,
  `postac.html`, lines 63-64), radius 8 px, on `highlight` framed in `divider` — fractional scales, as
  Foundation entries, row 6 gives; hidden from a reader of the screen, no control. Its frame and field
  stand in the view's TypeScript as Choices, „picture of a character” gives: „The part of the frame and
  the field of the character's picture stand in the view's TypeScript, in `character-portrait.tsx`;
  the file name of the idle sheet and its frame of 64 px come from `src/browser/sim/data/scene.ts`,
  read, not changed.” The plaque of the resurrection, `src/browser/view/resurrection-plaque.tsx`: the
  explanation button of Slice 6 (kind `explain`) with the text „♥ Wskrzeszenia {u} z {c}” in `danger`
  at zero uses and in `text` otherwise, the count {c} from the balance data, „ⓘ” after it; a click or
  a touch opens beside it, over the screen, its explanation in the window beside an anchor of Slice 7,
  with no „✕” and no layer, 300 px wide in both layouts, one paragraph in `text-secondary` at the size
  of a detail, the sentence of what a death takes in `danger`, the time to the next return rewritten at
  each reading of the clock while it stands open; a second click or touch on the plaque, a click
  outside and Escape close it, the focus as Choices, „focus” gives for the plaque: „The explanation of
  the plaque closed by a second click on the plaque or by Escape gives the focus to the plaque, and
  closed by a click outside it leaves the focus where the click landed, and on the plaque where that
  place takes no focus.”; at opening the focus stays on the plaque (Foundation entries, rows 24 and 30).
  The words of the plaque and of its explanation are pure functions of `src/browser/view/team-lines.ts`
  beside `resurrectionLine`, which stays until the screens stop using it (Slice 13). Each new length
  enters `src/browser/tokens.css` with its source. The cases in `tests/view/team-lines.test.mjs` (the
  words) and in `tests/view/character-parts.test.mjs` (the picture and the plaque) are written first.
  No screen places either part yet: the walk is left to Slice 10 (task To do 2 and 3, the plaque and
  the picture on Siedziba) and Slice 13 (task To do 8, the plaque and the picture in the header card).
- **Added at the foundation step:** The docstring and the „Does NOT cover” of `tests/invariants/test_loop2_container_sprites.py` (lines 1-4, 10-11 and 36-39), which state the old sentence of the invariant `loop2-container-sprites`, say what the sentence now says (the container serves every picture D-272 places, the picture of a character on its card and in the header card included); no assertion changes (Foundation entries, row 29).
- **Change:** `src/browser/view/character-portrait.tsx` · `src/browser/character-portrait.css` ·
  `src/browser/view/resurrection-plaque.tsx` · `src/browser/view/team-lines.ts` ·
  `src/browser/index.html` · `src/browser/tokens.css` · `tests/view/team-lines.test.mjs` ·
  `tests/view/character-parts.test.mjs` · `tests/invariants/test_loop2_container_sprites.py`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:39-40` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:43-43` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:65-65` To do ·
  Foundation entries, rows 6, 23, 24, 29 and 30 ·
  `foundations/decisions.md:4940-4964` D-445 · `foundations/decisions.md:12522-12590` D-349 ·
  `foundations/decisions.md:5212-5226` D-43 · `foundations/decisions.md:6752-6784` D-217 ·
  `foundations/invariants.md:478-516` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `foundations/invariants.md:1208-1226` sprite-file-content; loop2-container-sprites ·
  `tests/invariants/test_loop2_container_sprites.py:1-40` the docstring ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:100-161` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:567-691` A stylesheet of its own; Every value with its source ·
  `src/browser/view/character-figure.tsx` · the module Slice 7 made, src/browser/view/over-screen.tsx ·
  `src/browser/sim/data/scene.ts:40-112` the pixel of a picture and the sheets of the mage ·
  `src/browser/sim/data/scene.ts:352-384` the camp and the figure · mockup S:85-87 and mockup S:96-100 the plaque and the picture on the card · mockup S:247-250 the plaque in the tab · mockup P:63-64 and mockup P:232-240 the picture in the header card
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/team-lines.test.mjs` · `npm test -- tests/view/character-parts.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_loop2_container_sprites.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js`
  on the changed files
- **Depends on:** Slice 7 · Foundation entries, rows 6, 23, 24, 29 and 30

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Objaśnienie plakietki wskrzeszeń zamyka się drugim kliknięciem albo dotknięciem plakietki, kliknięciem poza nim i klawiszem Escape, bez „✕”.
- row 6 — Ekrany budują plakietkę „♥ Wskrzeszenia” ze wspólnej kontrolki, nowego rodzaju przycisku: pigułki z tekstem, która otwiera objaśnienie, nazwanego innym słowem niż „plakietka przedmiotu”, plakietki „teraz” / „potem” i plakietka odkrycia.
- row 10 — Po tekście plakietki „♥ Wskrzeszenia {u} z {c}” stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który czytnik ekranu pomija; znak to dopisek obok tekstu plakietki, nie jego część.
- row 11 — Obrazek postaci stoi na karcie w Siedzibie w polu 56 px w skali 1,3125, a w karcie nagłówka ekranu Postać w polu 96 px w skali 2,25, ta sama część klatki arkusza stania — w skalach ułamkowych, jak na makietach, bo obrazek się nie rusza i nie drga.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-8/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-8-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the report of slice 7 (the block over the screen, commits 74ab80d9 to adb1a374)

- The shared part you build the explanation of the plaque on is `src/browser/view/over-screen.tsx` with `src/browser/over-screen.css`. Read the section "What the part is (the interface the later slices take)" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md` (about lines 21-39) for how to use it: the part listens in the capture phase and treats the opener as inside, so the opener must toggle, keep open or move the block itself; the plaque toggles its explanation, a second click on it closes it.
- The ranges of the styleguide in the section above are those at the plan's base and have moved (the foundation step and Slices 1 and 2 changed the file); find the rules again by their headings.
