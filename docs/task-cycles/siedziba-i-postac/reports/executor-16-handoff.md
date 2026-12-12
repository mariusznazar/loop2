# Handoff — executor of slice 16, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `44b709b00ff00cab3fec7bb72c4235919c6ad52d` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `cheaper`; you were asked to work on `haiku`.
- **Stage and boundary:** slice 16 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 16 — the browser-module guidelines describe the screen Postać and the controls after the change

- **Goal:** In `guidelines/coding-browser-module.md`, through the method of
  `maintain-coding-guidelines` named in *Read* (task To do 16): the example „Ekran w Reactcie: Postać”
  describes the screen after the change — its boundary names every act the screen sends, `onPutOn` and
  `onTakeOff` beside `onBuy`, `onTakeBack` and `onStop`, and „sekcja „Umiejętności”” is a tab; the
  example „Pasek menu w Reactcie” keeps to the shape of that boundary or says its own in its own words;
  the example „Kontrolki i ich aktualizacja” names the two new kinds of the button, `item-tile` and
  `explain`, and „Wybierz mapę →” among the main buttons where task 1 did not, and the dashed button as
  „+ nowa postać”; the rows of the table *Files of this kind* and *Where in code* follow the modules
  this change removed or renamed (none is removed or renamed by this plan's choices; a module added
  gets no row, by the rule of the table). Read the names from the code. No walk: no screen changes.
- **Added at the foundation step:** The foundation step found at `guidelines/coding-browser-module.md` line 345 (find it again by its words) „+ postać”, now „+ nowa postać” (D-44).
- **Change:** `guidelines/coding-browser-module.md`
- **Read:** `.the-way/product-guidelines/coding/SKILL.md` ·
  `.the-way/product-guidelines/coding/orchestrated_mode.md` ·
  `.the-way/product-guidelines/coding/template.md` ·
  `.runs/task-cycles/siedziba-i-postac/task.md:99-102` To do ·
  Foundation entries, rows 20 and 30 ·
  `src/browser/view/controls/react-button.tsx` · `src/browser/view/character-screen.tsx`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the root,
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'createCharacterScreen\(\{\s+onBuy,\s+onTakeBack,\s+onStop,\s+props\s+\}\)'`
  (no match, read from the printed matches)
- **Depends on:** Slice 15 · Foundation entries, rows 20 and 30

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Ekrany budują kafel skrzynki ze wspólnej kontrolki, nowego rodzaju przycisku „kafel przedmiotu”: kwadratu z ikoną przedmiotu, liczbą w rogu i ramką w `accent`, dopóki stoją jego szczegóły.
- row 6 — Ekrany budują plakietkę „♥ Wskrzeszenia” ze wspólnej kontrolki, nowego rodzaju przycisku: pigułki z tekstem, która otwiera objaśnienie, nazwanego innym słowem niż „plakietka przedmiotu”, plakietki „teraz” / „potem” i plakietka odkrycia.
- row 10 — Po tekście plakietki „♥ Wskrzeszenia {u} z {c}” stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który czytnik ekranu pomija; znak to dopisek obok tekstu plakietki, nie jego część.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-16/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-16-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- The names the examples must carry are in the code now: the two new kinds of the button are `item-tile` („kafel przedmiotu") and `explain` („przycisk objaśnienia") in `src/browser/view/controls/react-button.tsx` (read the kinds there; slice 6 also added the variants `slot` and `tall`); the screen Postać is `src/browser/view/character-screen.tsx` with `character-gear.tsx` and `character-trees.tsx` (its boundary: read `createCharacterScreen` and the acts it sends in the code, not from the old example); modules added by this change (`over-screen.tsx`, `item-details.tsx`, `character-portrait.tsx`, `resurrection-plaque.tsx`, `chest-grid.tsx`, `chest-lines.ts`, `tab-closers.ts`) get no row in the table *Files of this kind*, by the rule of that table; no module was removed or renamed.
- `guidelines/coding-browser-module.md` line 345 says „+ postać" for the dashed button: it is „+ nowa postać" now (D-44).
- The tab bar of Postać uses the shared `ReactTabBar` (slice 19); the example „Kontrolki i ich aktualizacja" lists the shared controls: check it against `src/browser/view/controls/`.
