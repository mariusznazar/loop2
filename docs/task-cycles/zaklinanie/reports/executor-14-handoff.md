# Handoff — executor of slice 14

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `7d2512cf`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-14-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-14/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 14 — the tests of the data list the new content by hand

- **Goal:** The tests of the simulation that write the content out by hand pass, with the new things in their places, written by hand and not read from the data: the actions `enchantFlame` „Zaklnij płomykiem”, `enchantEmber` „Zaklnij żarem”, `enchantFrost` „Zaklnij szronem” and `enchantWarmth` „Zaklnij ciepłem”, right after „Odnów” at the end of the group „Czary”, with their targets — club, stone knife, spear and fang knife for the first three, the cap, the three tunics and the leggings for the last — 60 minutes, 40 nature energy and their events (`craftedAny` of the weapons marked `enchantable` and of clothing; the discovery of the tree for ember and frost); the skill `enchanting` „Zaklinanie przedmiotów” last among the twenty-one and last among the mage's predispositions, thresholds 1, 3, 6, 10, 16, 24, so a place counted from the end moves by one; its branches `strongerWeaponFlame` 1, 1, `longerClothingWarmth` 1, `weaponEmber` 2, `weaponFrost` 2, `cheaperEnchanting` 1, 1 with tiers 1, 2, 3, 4, 5. The rows of the club, the stone knife, the spear and the fang knife carry the mark `enchantable: true`, which slice 5 brought and which `tests/sim/data.test.mjs` does not write out yet (red since slice 5). The ten new identifiers stand in the tripwire `tests/sim/content-identifiers.test.mjs` and in the register `tests/sim/former-names.test.mjs`; no former name is added, since nothing was removed or renamed. The fang's description is „Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.” Quotations of D-290, D-495 and D-121 follow their entries. A failure whose cause is the code and not a list by hand is reported, not written into the test.
- **Change:** `tests/sim/program-closed-lists.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/archetypes.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/spells-data.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `.runs/task-cycles/zaklinanie/task.md:32-33` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:54-54` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:70-75` To do, point 5 · `.runs/task-cycles/zaklinanie/task.md:90-91` To do, point 7 · Foundation entries, rows 12, 19 and 20 · `foundations/decisions.md:4632-4646` D-549 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:363-372` program-closed-lists · `foundations/invariants.md:1427-1435` former-identifiers · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here)
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/program-closed-lists.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/rule-pick-data.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 13 · Foundation entries, rows 12, 19 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 13 — Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. — D-793, D-495, D-496, D-497, D-379
- Settlements to record, row 14 — „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. — D-121

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. D-121: what reveals the four actions — D-121
- Foundation entries, row 19 — 19. D-290: the four actions at the end of the group „Czary” — D-290
- Foundation entries, row 20 — 20. D-495 and D-496: the curve and the tiers of the new tree; twenty-one skills, also in the question of D-495 — D-495

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-290: `foundations/decisions.md:11599-11633`
- D-495: `foundations/decisions.md:8812-8829`
- D-121: `foundations/decisions.md:9095-9213`
- D-549: `foundations/decisions.md:4634-4649`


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
