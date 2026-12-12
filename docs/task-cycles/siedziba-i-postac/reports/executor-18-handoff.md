# Handoff — executor of slice 18, task `siedziba-i-postac`

You are the executor of one slice of a planned change. The person who requested the cycle delegated every intermediate
choice to the orchestrator; nothing in this handoff is the human's approval of a choice.

- **Worktree (your working directory for everything):** `the task's worktree`, branch `task/siedziba-i-postac`; the slice's base is `6e559de18e7699bc736696b1e33b752a08323fb7` (the branch's head now; the foundation step's commits are below it). `.the-way` is populated at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`. Run the-way's scripts from the worktree's root as `python -B .the-way/<path>`.
- **Method of your stage:** `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole. Your variant is "a slice, or the retry of a slice": read `.the-way/task-cycle/change/slice.md` as the row of that variant gives, and each other file the method names only when the step that names it comes. The class of your slice is `same`; you were asked to work on `sonnet`.
- **Stage and boundary:** slice 18 of the plan. You make this slice's *Goal*, in the files of its *Change*, and nothing of another slice; you do not run the product's full gate; you do not review. Where the plan and the code disagree, `slice.md` says what to do.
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

### Slice 18 — the clock-tick cases of the resurrection in the tests of the account screen, for the plaque

- **Goal:** The two cases of `tests/view/account-screen.test.mjs` that read the resurrection line — „a clock tick rewrites the resurrection line of the
  headquarters at the clock's moment, writes a line only when it changed, and saves nothing” (about line 3328) and „a clock tick rewrites the resurrection
  line of Siedziba, of Postać and of Mapy while a manual map run waits, and saves nothing” (about line 5325) — check the plaque that replaced the line on
  Siedziba and on the screen Postać (Foundation entries, rows 24 and 30): its text „♥ Wskrzeszenia {u} z {c}” without the time, and its explanation,
  opened by a click on the plaque, whose line of the time to the next return („Następne za {g} godz. {m} min czasu realnego.”, rounded up to a whole
  minute before the split) is rewritten at each reading of the clock while the explanation stands open, writes the line only when its text changed, and a
  tick saves nothing; the branch `#/mapy/forest` of the second case keeps checking the line of the character in „Kto idzie” as it stands. Each quotation
  `decision: D-217` of these two cases quotes the passage of the written D-217 that holds the requirement the case checks, and the comment of the case at
  about line 4561 that says „a first click that is no item of the bar” says that the first click may also be the main button „Wybierz mapę →” of the card
  of a character (Foundation entries, row 26, D-330). Two more cases of the same file that pass on the base and fail after Slice 10 are made to pass here: the case around line 2615 that looks for the button „+ postać” (the closed tile now reads „+ nowa postać”) and the case around lines 4573-4581 that expects the buttons of Siedziba to be `["+ postać"]` (they now are „+ nowa postać” and the plaque of the resurrection); their expected values follow the written D-44 and D-217, and their assertions stay. The cases keep their other assertions. No walk: nothing a user sees changes.
- **Change:** `tests/view/account-screen.test.mjs`
- **Read:** `.runs/task-cycles/siedziba-i-postac/task.md:39-40` To do ·
  `.runs/task-cycles/siedziba-i-postac/task.md:65-65` To do ·
  Foundation entries, rows 24, 26 and 30 ·
  `foundations/decisions.md:6752-6784` D-217 · `foundations/decisions.md:6807-6828` D-219 ·
  `guidelines/coding.md` · `guidelines/testing.md` ·
  `tests/view/account-screen.test.mjs:1-120` the head of the file and its helpers ·
  `tests/view/account-screen.test.mjs:3290-3420` the first case ·
  `tests/view/account-screen.test.mjs:5300-5420` the second case ·
  `tests/view/account-screen.test.mjs:4552-4568` the case of D-330 ·
  `tests/view/account-screen.test.mjs:2600-2630` the case that looks for „+ postać” ·
  `tests/view/account-screen.test.mjs:4569-4590` the case of the buttons of Siedziba ·
  `src/browser/view/team-lines.ts` · `src/browser/view/resurrection-plaque.tsx`
- **Model:** same — two clock-driven cases that count writes of a line and saves, rewritten for a new control with an explanation that opens
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/account-screen.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the file ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about `tests/view/account-screen.test.mjs`)
- **Depends on:** Slice 13 · Slice 19 · Foundation entries, rows 24, 26 and 30

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Objaśnienie plakietki wskrzeszeń zamyka się drugim kliknięciem albo dotknięciem plakietki, kliknięciem poza nim i klawiszem Escape, bez „✕”.
- row 6 — Ekrany budują plakietkę „♥ Wskrzeszenia” ze wspólnej kontrolki, nowego rodzaju przycisku: pigułki z tekstem, która otwiera objaśnienie, nazwanego innym słowem niż „plakietka przedmiotu”, plakietki „teraz” / „potem” i plakietka odkrycia.
- row 10 — Po tekście plakietki „♥ Wskrzeszenia {u} z {c}” stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który czytnik ekranu pomija; znak to dopisek obok tekstu plakietki, nie jego część.

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Your directory for working copies is `.runs/executor-18/`. Before you return, remove each copy by its full path as the method gives, keep what the report needs in `reports/`, and state in the report where each copy stood and that it was removed.

## Report

Write your full report to `.runs/task-cycles/siedziba-i-postac/reports/executor-18-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it, the case the note on report names leaves open; if your tool refuses the write, return the report whole as your answer). Its first line is your status (`done`, `done with concerns`, `questions`, `returned` or `blocked`). It holds what `task-cycle/change/SKILL.md` section 6 gives: each check with its command and exit code, the failing test of each kind with its result on the slice's base (`slice.md`), the own-work check (WAY-164), each reach beyond this handoff (what, where, why), **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed** (places outside your *Change* that still state what you altered: file, place, what), the commits, the walk and its evidence where the slice has one, and the working-copy line.

`cycle.md` and the other files of the record directory (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

## Notes of the orchestrator from the reports of the earlier slices

- The plaque (slice 8: `src/browser/view/resurrection-plaque.tsx`, words in `src/browser/view/team-lines.ts`) stands on Siedziba (slice 10) and in the header card of Postać (slice 13). Its explanation is the block over the screen of slice 7 (`src/browser/view/over-screen.tsx`; its interface: section "What the part is" of `.runs/task-cycles/siedziba-i-postac/reports/executor-7-report.md`, about lines 21-39). It opens by a click on the plaque. Slices 10 and 13 close it at a change of tab and at a leaving by remounting the plaque under a new key.
- The cases of the clock at `#/mapy/forest` keep checking the line of the character in „Kto idzie" as it stands: `resurrectionLine` stays in `team-lines.ts` because Mapy draws it.
- Slice 10's report (`reports/executor-10-report.md`) and slice 13's (`reports/executor-13-report.md`) name the classes and the way the plaque is placed on each screen; the executors of both walked it in a real browser.
- The ranges of `tests/view/account-screen.test.mjs` in the section above were set before slices 9, 10, 12 changed that file (slice 9 changed 4 cases and slice 12 4 lines): find the cases by their titles, which the Goal quotes.
