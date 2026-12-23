# Handoff — executor-32

You are the executor of slice 32 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 32 alone, commit it, and return.
- Slice base: bf4a94cab4128f435a001d74eb0ed17cb45e3059
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-32-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-32/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- Memory is short: one test run at a time; Node tests with at most 3 processes (`--test-concurrency=3` for every `node --test` run), the same tests as otherwise; before a full set of tests check the free memory and under 6 GB wait in the background, checking every minute; a background command killed for lack of memory is not a failed test: run it again later. A browser may be opened, one at a time, only while at least 6 GB is free; say in the report what that left unchecked.
- Every file you read or edit for this slice lies under  ; a path under src or tests is the main checkout and must never be edited.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 32 — the four picked icons are in the game, with their credits

- **Goal:** The SVG files of the four icons slice 5 picked — of the flint, of both „Skrzesaj”, of „Naostrz” and of „Załataj” — lie in `assets/icons/`, hold only the drawn shape as the invariant of icon files asks, and stand in „Autorzy grafiki” with title, author, page, licence and change. The data of the item and of the four actions name them in place of the icons borrowed until now. The titles are those of Foundation entries, row 34. The credits' table of authors gets the four, and the tests that hold the authors, the titles and the order of the credits get them by hand; both „Skrzesaj” give one credit. The files are taken from the same sources as the game's other icons; a picked name that turns out wrong goes back to the orchestrator, it is not changed here.
- **Change:** `assets/icons/<flint>.svg` · `assets/icons/<strike>.svg` · `assets/icons/<sharpen>.svg` · `assets/icons/<patch>.svg` · `src/browser/view/credits.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/actions.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/coding-content-data.md` · `guidelines/testing.md:197-197` Trust boundaries, assets/icons/ · `foundations/decisions.md:5284-5358` D-27 · `foundations/decisions.md:11391-11423` D-291 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-340` icon-credits · Foundation entries, rows 34 and 35 · `assets/icons/hatchet.svg`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/view/login-card.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 5 · Slice 31

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — four environment facts — the titles of the picked icons — the four environment facts of slice 5
- Foundation entries, row 35 — icon-credits: its *Rests on* gains the four facts

## Passages of the task your section reads (word for word)

none
