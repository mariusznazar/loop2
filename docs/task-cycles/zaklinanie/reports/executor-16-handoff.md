# Handoff — executor of slice 16

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `704905d5`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-16-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-16/`. Other files of the record directory are not yours to read.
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

### Slice 16 — the tests of the picks and of the trees on the screens know the new content

- **Goal:** The tests of the view that write out by hand the group „Czary” or the trees pass: „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem” and „Zaklnij ciepłem” after „Odnów”, each „(1 kieł wilka, 40 energii natury)” where a test writes the price in brackets, their targets with no note about the backpack; the tree „Zaklinanie przedmiotów” last on Postać and on Wiedza with its five branches, „Żar w broni” and „Szron w broni” with a price alone, the others with their previews „4 obrażenia mniej → 5 obrażeń mniej”, „60 min → 90 min” and „40 energii natury → 35 energii natury”. The card of the action on Wiedza gets a case: „Czas: 60 min” and „Zużywa: 1 kieł wilka, 40 energii natury”. On Martwa strefa, which suppresses the skill since slice 10, the four actions stand greyed with „wygaszone na tej mapie” in `tests/view/suppressed-pick.test.mjs`. No product code changes; a failure that would need it is reported. Quotations of D-290, D-306 and D-495 follow, those in `tests/view/pressure-pick.test.mjs` and `tests/view/repair-pick.test.mjs` included. Then the whole of `tests/view` runs once, in the background, with at most two processes and at least 5 GB of memory free, and the foundation check runs with the citations of the tests: every citation the changed entries moved now stands. A file red there that no slice named is repaired here where only a list or a quotation is at fault, and is reported otherwise.
- **Change:** `tests/view/rule-picks.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/program-editor.test.mjs` · `tests/view/pressure-pick.test.mjs` · `tests/view/repair-pick.test.mjs` · `tests/view/character-skills.test.mjs` · `tests/view/spell-trees.test.mjs` · `tests/view/knowledge-trees.test.mjs` · `tests/view/knowledge-card-facts.test.mjs` · `tests/view/suppressed-pick.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `.runs/task-cycles/zaklinanie/task.md:32-32` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:46-46` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:52-52` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:70-78` To do, point 5 · Foundation entries, rows 18, 19 and 20 · `foundations/decisions.md:8472-8540` D-199 · `foundations/decisions.md:5143-5166` D-416 · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here)
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/pressure-pick.test.mjs` · `npm test -- tests/view/repair-pick.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/view/knowledge-trees.test.mjs` · `npm test -- tests/view/knowledge-card-facts.test.mjs` · `npm test -- tests/view/suppressed-pick.test.mjs` · `npm run build` and `node --test --test-concurrency=2 "tests/view/*.test.mjs"` in the background · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15 · Foundation entries, rows 18, 19 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 13 — Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. — D-793, D-495, D-496, D-497, D-379

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 18 — 18. D-306: the four actions among those whose target has no note — D-306
- Foundation entries, row 19 — 19. D-290: the four actions at the end of the group „Czary” — D-290
- Foundation entries, row 20 — 20. D-495 and D-496: the curve and the tiers of the new tree; twenty-one skills, also in the question of D-495 — D-495

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-290: `foundations/decisions.md:11599-11633`
- D-306: `foundations/decisions.md:11707-11725`
- D-495: `foundations/decisions.md:8812-8829`
- D-199: `foundations/decisions.md:8490-8559`
- D-416: `foundations/decisions.md:5145-5169`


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
