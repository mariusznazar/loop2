# Handoff — slice 5, reviewer

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-5-report.md
- Your directory for working copies: .runs/reviewer-5/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:78-86)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 5 — the reader of older saves carries variables and values

- **Goal:** A game saved in version 44 or older enters the game with its functions and uses unchanged, and a document that holds variables is carried by `src/browser/sim/carried-programs.ts` with all of them. (Slices 1-4 brought the optional keys of variables, marks and values, their checks and the version 45, and kept the document of version 44 in `tests/sim/carried-document-44.mjs`.) What the reader does with each new field: names, numbers, kinds and initial values of variables are kept; a thing whose identifier has a former name (D-549) becomes today's; a thing the game no longer has stands in the use, and as an initial value, as a gone part under its name, so only the rules with it are passed over; a rule whose mark cannot be read loses the mark and keeps its thing or number; a number out of the range of its condition goes to the initial value; a use with a missing value gets the initial value, and one with a value of no variable loses it; a variable that cannot be read at all is left out, with its marks and its values. A use of a function whose number changed follows it, as today. A program whose use holds a gone value is named among those with gone parts. For every value a document can hold the reader refuses or gives a game the load accepts, and throws nothing. `tests/sim/carried-fields-44.test.mjs` is made in the form of the file of version 43, the carried-fields fixture names each field that is not carried with its reason, and `tests/sim/carried-versions.test.mjs` holds the case of version 44. The comments of `tests/sim/saved-game.test.mjs` that name 44 as the current version name 45, and its table of refused versions gets the entries that its own pattern asks for. Makes green `tests/sim/carried-fields-versions.test.mjs`, `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-fields-43.test.mjs`, which Slice 4 left red. What the reader carries of variables is decided in D-1209, beside D-206. Slice 2 left: `carriedUse` of `carried-programs.ts` probes `{ use }` without values, so a carried use of a function with variables becomes a gone part until it takes them. Slice 4 also left `tests/sim/carried-fields.test.mjs` and `tests/sim/carried-save.test.mjs` red (the reader does not carry variables and values yet): they pass after this slice. Its report names every other test of `tests/sim/` that reads the current documents and that this slice finds red.
- **Change:** `src/browser/sim/carried-programs.ts` · `tests/sim/carried-functions.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/carried-fields-44.test.mjs` · `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts:40-190` Condition, Action, GonePart · `src/browser/sim/types.ts:190-310` FunctionUse, ProgramFunction, ProgramCopy · src/browser/sim/function-variables.ts (made by an earlier slice) · `tests/sim/carried-fields-43.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/saved-game.test.mjs:314-340` the current version · `tests/sim/saved-game.test.mjs:828-845` the current version · `tests/sim/saved-game.test.mjs:940-1012` DOCUMENT_OF_VERSION · `.runs/task-cycles/zmienne-w-funkcjach/task.md:51-51` To do, item 12 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:54-54` To do, item 15 · `foundations/invariants.md:1088-1097` save-version · `foundations/invariants.md:1438-1457` saved-game-reader, former-identifiers · `foundations/decisions.md:4129-4180` D-206 · `foundations/decisions.md:10187-10209` D-547 · Foundation entries, rows 13 and 18
- **Model:** strongest — the reader has to hold for every value a document can hold, and a mistake costs players their programs
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts` reads saved games from outside
- **Checks:** first the failing case of a version 45 document with an unreadable value in `tests/sim/carried-functions.test.mjs`; then `npm run build`, `node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-fields-43.test.mjs tests/sim/carried-fields-44.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/saved-game.test.mjs`; the sweep of the reader through the shared queue in the background, `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 "tests/sim/carried-sweep-*.test.mjs"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 13 — Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”, a pomijane są tylko reguły funkcji, w których ona stoi. — D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — a thing the game no longer has as a value — D-547
- Foundation entries, row 18 — what the reader of an older saved game carries of variables — D-1209

## Foundation entries it names, at their current ranges (read each whole)

- D-206 — foundations/decisions.md:4129-4179
- D-547 — foundations/decisions.md:10193-10217
- D-549 — foundations/decisions.md:4686-4703
- D-1209 — foundations/decisions.md:10903-10917
- invariant save-version — foundations/invariants.md:1088-1096
- invariant saved-game-reader — foundations/invariants.md:1438-1446
- invariant former-identifiers — foundations/invariants.md:1448-1456

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:51-51

12. Użycie ma zawsze dokładnie te zmienne, które ma jego funkcja. Gdy zapis z przejścia doda funkcji zmienną, użycia w innych programach dostają jej wartość początkową, a wartość zmiennej, której funkcja już nie ma, znika.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:54-54

15. Zapis gry przechowuje zmienne i wartości, a numer wersji zapisu rośnie. Funkcje i użycia ze starszego zapisu wchodzą bez zmian. Rzecz, której gra już nie ma, stoi w użyciu jako „nie działa w tej wersji: {nazwa}”; pomijane są tylko reguły funkcji, w których ona stoi, a gracz wybiera inną.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.



## Your stage

You review Slice 5 of the plan with `review-change`: read .the-way/task-cycle/review/SKILL.md whole and follow it. You did not make the change; you are read-only.
- Range: 1c58db2b7..021c664d2, slice number 5.
- The executor's report: .runs/task-cycles/zmienne-w-funkcjach/reports/executor-5-report.md
- Trust boundary of the task: the saved game, the reader of older saves and the program check read documents from outside; check crafted input.
- Your report: .runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-5-report.md ; your directory for working copies: .runs/reviewer-5/
- Also run through the shared queue, in the background: the 17 files tests/sim/carried-fields-26.test.mjs to -42, which read test documents the slice changed and the executor did not run (name each file; no directory pattern).
