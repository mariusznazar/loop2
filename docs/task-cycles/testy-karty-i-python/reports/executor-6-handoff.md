# Handoff — executor of Slice 6

The orchestrator holds the human's delegation for intermediate choices; never treat an answer as the human's approval.

- Worktree (work from its root): the worktree root, branch task/testy-karty-i-python. Slice base: c26add96.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole; variant: "a slice, or the retry of a slice". `.the-way/task-cycle/change/slice.md` when its step comes. Read `guidelines/coding.md` and `guidelines/testing.md` whole (also named in the slice) and `src/browser/AGENTS.md` where the slice touches `src/browser/`.
- Stage and boundary: make this one slice, commit it by paths, return. Do not start another slice. The slice's *Checks* are focused checks; no full gate.
- Frozen task: `.runs/task-cycles/testy-karty-i-python/task.md`; plan `.runs/task-cycles/testy-karty-i-python/plan.md` (you do not open the plan: your section is copied below); no spec.
- Answers of step 4: trust boundary: no for the change as a whole (a slice's own *Risk* is in its section); irreversible operation: no.
- The line ranges of `tests/view/account-screen.test.mjs` in your section were true on the plan's base; earlier slices moved tests out of that file, so find each section again by its heading (the `describe`/section comment named in the range text) and use the current lines.
- Foundation moved since the plan: the foundation step wrote D-83 (commit 5e34af60) — line numbers of `foundations/decisions.md` after D-83 are 2 lines later than in the plan's ranges below; find an entry by its heading.

- The executor measures each test that fails for it on its slice's base (`task-cycle/change/slice.md`); none listed here. The base of the whole task had no failing tests.
- Your directory for working copies: `.runs/executor-6/`. Report path: `.runs/task-cycles/testy-karty-i-python/reports/executor-6-report.md`. The report holds, besides the sections the method gives, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check (WAY-164) and each check with its command and exit code.

## The slice's section of the plan, word for word

### Slice 6 — the page around the card in its own file

- **Goal:** The tests of the section „the page around the card” of `tests/view/account-screen.test.mjs` move whole into a new file `tests/view/page-around-card.test.mjs`, which imports `tests/view/page-document.mjs` first and the shared setup from `tests/view/page-setup.mjs`, the module of the page's setup on jsdom: „A helper or a constant that tests of two files need moves into `tests/view/page-setup.mjs`, imported from there by both; one that only the moved tests need moves with them; no helper is copied.” No test is lost: the occurrences of `test(` in the two files after the slice add up to those in `tests/view/account-screen.test.mjs` before it. In the moved tests a `decision:` line stands only at a test that holds its sentence — a break of the code against that sentence fails the test —, and a test that only stands on the sentence — a precondition it asserts, data it prepares — carries none. Where taking a line away would leave its decision held by nothing (no other test and no lines `complies`/`violates` in its *Verification*), the line stays for now and the report names the decision and the test, for the foundation step to give that decision what holds it.
- **Change:** `tests/view/account-screen.test.mjs` · `tests/view/page-setup.mjs` · `tests/view/page-around-card.test.mjs`
- **Read:** `.runs/task-cycles/testy-karty-i-python/task.md:32-32` To do · `.runs/task-cycles/testy-karty-i-python/task.md:35-35` To do · `tests/view/account-screen.test.mjs:1-465` the page on jsdom · `tests/view/account-screen.test.mjs:5710-5959` the page around the card · `foundations/decisions.md:1421-1481` D-264 · `foundations/decisions.md:1483-1541` D-268 · `foundations/decisions.md:1096-1109` D-82 · `tests/view/page-document.mjs` · `guidelines/testing.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/page-around-card.test.mjs`; `npm test -- tests/view/account-screen.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 5


Working copies, the first paragraph of the cycle's rule, word for word:

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

General: the agent reads `cycle.md` and other agents' handoffs and reports only where this handoff names them (it does not). Its report file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), the case the note about refused writes of `report*` files leaves open. The report holds **Unread material**, **Searches not found or unclear** (`none` is an answer) and the line on working copies. Commit by explicit paths (`git add <path>`), never `git add -A` / `git add .` / `git commit -a`; commit messages in English in the style of `git log` of this repository. Never run the product's gate (`npm test` without an argument, or all of `tests/invariants`); a single test file is `npm test -- <file>` (D-77). The shell is Git Bash on Windows; a script that writes a file keeps its line endings (read and write with newline=''), paths use `/`.
