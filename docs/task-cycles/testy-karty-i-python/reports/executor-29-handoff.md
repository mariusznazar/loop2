# Handoff — executor of Slice 29

The orchestrator holds the human's delegation for intermediate choices; never treat an answer as the human's approval.

- Worktree (work from its root): the worktree root, branch task/testy-karty-i-python. Slice base: 3b86445f.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole; variant: "a slice, or the retry of a slice". `.the-way/task-cycle/change/slice.md` when its step comes. Read `guidelines/coding.md` and `guidelines/testing.md` whole (also named in the slice) and `src/browser/AGENTS.md` where the slice touches `src/browser/`.
- Stage and boundary: make this one slice, commit it by paths, return. Do not start another slice. The slice's *Checks* are focused checks; no full gate.
- Frozen task: `.runs/task-cycles/testy-karty-i-python/task.md`; plan `.runs/task-cycles/testy-karty-i-python/plan.md` (you do not open the plan: your section is copied below); no spec.
- Answers of step 4: trust boundary: no for the change as a whole (a slice's own *Risk* is in its section); irreversible operation: no.
- The line ranges of `tests/view/account-screen.test.mjs` in your section were true on the plan's base; earlier slices moved tests out of that file, so find each section again by its heading (the `describe`/section comment named in the range text) and use the current lines.
- Foundation moved since the plan: the foundation step wrote D-83 (commit 5e34af60) — line numbers of `foundations/decisions.md` after D-83 are 2 lines later than in the plan's ranges below; find an entry by its heading.

- The executor measures each test that fails for it on its slice's base (`task-cycle/change/slice.md`); none listed here. The base of the whole task had no failing tests.
- Your directory for working copies: `.runs/executor-29/`. Report path: `.runs/task-cycles/testy-karty-i-python/reports/executor-29-report.md`. The report holds, besides the sections the method gives, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check (WAY-164) and each check with its command and exit code.

## The slice's section of the plan, word for word

### Slice 29 — the testing guidelines say where the tests of the built game stand

- **Goal:** `guidelines/testing.md` says where the tests that run the built game stand after D-83 changed (Foundation entries, row 1): in Node, in `tests/sim/` and `tests/view/`, beside the test of isolation, which stays in Python (D-393). The *Files* of the recipes of the three levels, the rule „Test files in the gate” and the sentence of the rule „Mutation testing” „Testy Pythona i widoku nie biorą udziału w tym przebiegu” no longer present those tests as Python tests in `tests/invariants/`; the sentence on mutation testing says what does take part — the files of `tests/sim/` but `tests/sim/rules.test.mjs` — and what does not. Through `.the-way/product-guidelines/testing/SKILL.md`. The part map already says it, Slices 11–19 having taken the Python paths out. Also (a place named by the executor of Slice 2): the line of `guidelines/testing.md` that lists the harness `tests/view/page-document.mjs` under "Where in code" (about line 485) also names the shared setup module `tests/view/page-setup.mjs` that Slice 2 made, and any further module of the split (Slices 3-10) that tests of the account screen share.
- **Change:** `guidelines/testing.md`
- **Read:** `.runs/task-cycles/testy-karty-i-python/task.md:47-47` To do · Foundation entries, row 1 · `foundations/decisions.md:1111-1124` D-83 · `foundations/decisions.md:1250-1263` D-94 · `foundations/decisions.md:837-850` D-393 · `foundations/part_map.md:35-68` simulation · `.the-way/product-guidelines/testing/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** from the repository's root in Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -nU 'Testy\s+Pythona\s+i\s+widoku\s+nie\s+biorą\s+udziału'` prints no match; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 1 · Slice 19


Working copies, the first paragraph of the cycle's rule, word for word:

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

General: the agent reads `cycle.md` and other agents' handoffs and reports only where this handoff names them (it does not). Its report file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), the case the note about refused writes of `report*` files leaves open. The report holds **Unread material**, **Searches not found or unclear** (`none` is an answer) and the line on working copies. Commit by explicit paths (`git add <path>`), never `git add -A` / `git add .` / `git commit -a`; commit messages in English in the style of `git log` of this repository. Never run the product's gate (`npm test` without an argument, or all of `tests/invariants`); a single test file is `npm test -- <file>` (D-77). The shell is Git Bash on Windows; a script that writes a file keeps its line endings (read and write with newline=''), paths use `/`.

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Wszystkie testy uruchamiające zbudowaną grę stoją w Node; Python zostaje dla testów plików, konfiguracji, gita, procesów i kontenerów oraz testu izolacji symulacji (D-393), bo testy mutacyjne nie widzą testów w Pythonie. Entry written: D-83 (commit 5e34af60).
