# Handoff — executor of slice 15

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `968fca9a`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-15-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-15/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Every file path you edit or write starts with `the task worktree`; `the main checkout` outside it is another checkout, which you only read, and you run no git command that changes it.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 15 — the tests of discoveries and of the team know the new tree

- **Goal:** The tests of the simulation that write out what a discovery brings or what a new mage holds pass: the first club, stone knife, spear or fang knife crafted brings „Zaklnij płomykiem” with the tree „Zaklinanie przedmiotów” and „Zaklnij żarem” and „Zaklnij szronem” beside what it brought before, such as „Odnów” with its tree at the club; the first clothing crafted brings „Zaklnij ciepłem”, with the tree and the two others where they are new; a second one brings nothing; a new or carried mage holds the skill `enchanting` with practice 0, last, and a craftsman does not; the points of the new tree buy 6 of its 9, with thresholds 1, 3, 6, 10, 16, 24 and tiers 1 to 5. Each expectation comes from the entries, not from what the code gives now. Quotations of D-121, D-290 and D-495 („twenty-one”) follow. Then the whole of `tests/sim` runs once, in the background, with at most two processes, with at least 5 GB of memory free; a file red there that no slice named is repaired here where only a list by hand is at fault and the limit of ten changed files allows, and is reported with its failure otherwise.
- **Change:** `tests/sim/team.test.mjs` · `tests/sim/tending.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/craft-and-tend.test.mjs` · `tests/sim/tree-entry.test.mjs` · `tests/sim/tiers.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `.runs/task-cycles/zaklinanie/task.md:30-30` To do, point 1 · `.runs/task-cycles/zaklinanie/task.md:54-54` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:86-88` To do, point 7 · Foundation entries, rows 1, 12 and 20 · `foundations/decisions.md:8406-8418` D-195 · `foundations/decisions.md:8925-8957` D-118 · `foundations/invariants.md:1207-1215` understanding-order · `foundations/invariants.md:1437-1445` first-exploration-discovery · `foundations/invariants.md:1447-1455` new-account-first-pass · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here)
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/spells-discovery.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/tree-entry.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm run build` and `node --test --test-concurrency=2 "tests/sim/*.test.mjs"` in the background · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 14 · Foundation entries, rows 1, 12 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 13 — Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. — D-793, D-495, D-496, D-497, D-379
- Settlements to record, row 14 — „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. — D-121

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-790 „Who enchants a piece of an item?” — D-790
- Foundation entries, row 12 — 12. D-121: what reveals the four actions — D-121
- Foundation entries, row 20 — 20. D-495 and D-496: the curve and the tiers of the new tree; twenty-one skills, also in the question of D-495 — D-495

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-121: `foundations/decisions.md:9095-9213`
- D-290: `foundations/decisions.md:11599-11633`
- D-495: `foundations/decisions.md:8812-8829`
- D-195: `foundations/decisions.md:8424-8437`
- D-118: `foundations/decisions.md:8981-9014`


## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
