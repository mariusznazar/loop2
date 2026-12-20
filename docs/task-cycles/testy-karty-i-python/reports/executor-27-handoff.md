# Handoff — executor of Slice 27

The orchestrator holds the human's delegation for intermediate choices; never treat an answer as the human's approval.

- Worktree (work from its root): the worktree root, branch task/testy-karty-i-python. Slice base: e1611e9c.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole; variant: "a slice, or the retry of a slice". `.the-way/task-cycle/change/slice.md` when its step comes. Read `guidelines/coding.md` and `guidelines/testing.md` whole (also named in the slice) and `src/browser/AGENTS.md` where the slice touches `src/browser/`.
- Stage and boundary: make this one slice, commit it by paths, return. Do not start another slice. The slice's *Checks* are focused checks; no full gate.
- Frozen task: `.runs/task-cycles/testy-karty-i-python/task.md`; plan `.runs/task-cycles/testy-karty-i-python/plan.md` (you do not open the plan: your section is copied below); no spec.
- Answers of step 4: trust boundary: no for the change as a whole (a slice's own *Risk* is in its section); irreversible operation: no.
- The line ranges of `tests/view/account-screen.test.mjs` in your section were true on the plan's base; earlier slices moved tests out of that file, so find each section again by its heading (the `describe`/section comment named in the range text) and use the current lines.
- Foundation moved since the plan: the foundation step wrote D-83 (commit 5e34af60) — line numbers of `foundations/decisions.md` after D-83 are 2 lines later than in the plan's ranges below; find an entry by its heading.

- The executor measures each test that fails for it on its slice's base (`task-cycle/change/slice.md`); none listed here. The base of the whole task had no failing tests.
- Your directory for working copies: `.runs/executor-27/`. Report path: `.runs/task-cycles/testy-karty-i-python/reports/executor-27-report.md`. The report holds, besides the sections the method gives, **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check (WAY-164) and each check with its command and exit code.

## The slice's section of the plan, word for word

### Slice 27 — the scan of the test of isolation reads a field as a field

- **Goal:** The scan of the sources in `tests/invariants/test_simulation_isolation.py` no longer takes a field of a type named as a global of the browser after `;` for that global, and the field `screen` of `HintMoment` in `src/browser/sim/data/hints.ts` goes back to its place, without the comment „`screen` stands first: the isolation test's scan reads a name after `;` as the browser's global.” The scan stays whole (D-393): every form it flags today it still flags. The slice starts from a failing control case of the test: made-up text of a type whose field named as a global of the browser stands after `;` is not flagged, which fails before the fix.
- **Change:** `tests/invariants/test_simulation_isolation.py` · `src/browser/sim/data/hints.ts`
- **Read:** `.runs/task-cycles/testy-karty-i-python/task.md:45-45` To do · `foundations/decisions.md:837-850` D-393 · `foundations/invariants.md:214-224` simulation-isolation · `tests/invariants/source_lexer.py` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the new control case of `npm test -- tests/invariants/test_simulation_isolation.py` fails before the fix and passes after it, with every other case passing; `npm test -- tests/sim/hints.test.mjs`; `npm test -- tests/sim/rules.test.mjs`; from the repository's root in Git Bash, `git ls-files -z -- ':!.the-way' src | xargs -0 rg -nU 'stands\s+first:\s+the\s+isolation\s+test'` prints no match; `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** none


Working copies, the first paragraph of the cycle's rule, word for word:

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

General: the agent reads `cycle.md` and other agents' handoffs and reports only where this handoff names them (it does not). Its report file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), the case the note about refused writes of `report*` files leaves open. The report holds **Unread material**, **Searches not found or unclear** (`none` is an answer) and the line on working copies. Commit by explicit paths (`git add <path>`), never `git add -A` / `git add .` / `git commit -a`; commit messages in English in the style of `git log` of this repository. Never run the product's gate (`npm test` without an argument, or all of `tests/invariants`); a single test file is `npm test -- <file>` (D-77). The shell is Git Bash on Windows; a script that writes a file keeps its line endings (read and write with newline=''), paths use `/`.
