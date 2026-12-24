# Handoff — executor of slice 12

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `dab18e57`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-12-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-12/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 12 — the temperature cell tells that worn clothing warms

- **Goal:** While worn clothing warms (slice 4 gives the minutes left from `src/browser/sim/enchanting.ts`: to the end of the warmth or to the break of the piece, whichever comes first, the longest of two warm pieces, null where none warms; null too on a map that suppresses enchanting), three things follow. The note under temperature reads „ciepłe ubranie {n} min”, right after the notes of Otulina and before „bez ognia {n} min”, so with both the player reads Otulina, and „marznie”, „przy ogniu” and „nie stygnie” stand before it as today: a kind of its own in `TemperatureNote` of `src/browser/sim/body.ts` and its words in `src/browser/view/body-row.ts`. The frame of the cell is amber, `warming`, as by a fire and under Otulina. The explanation of temperature gains, after the sentence of a campfire, „Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez {n} min.” with the same {n} and the number of the data; it is not written under Otulina, whose warmth the clothing does not add to, nor on a map that does not cool the body. Task 11 puts its sentence of a warm meal after it, so keep the place easy to extend. `src/browser/view/body-row-cells.tsx` gives the explanation what it needs of the map run. The failing test first: the note at 60, 59 and 1 minute left and gone after, with a garment that has fewer minutes of wear left. The sentence on the frame now stands in D-509 and no longer in D-337, so its quotations in `tests/view/body-row.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/body-row-motion.test.mjs` and `tests/view/body-row-otulina.test.mjs` name D-509 and its words; no check in them is weakened. This slice's walk, in both layouts, covers also what slice 4 left to it, the note and the explanation in To do, point 6: the first hour of a map run in a warm tunic on Zbocze — grań, the same under Otulina, and minute 61.
- **Change:** `src/browser/sim/body.ts` · `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `tests/view/body-row.test.mjs` · `tests/view/body-row-cells.test.mjs` · `tests/view/body-row-motion.test.mjs` · `tests/view/body-row-otulina.test.mjs` · `tests/view/body-row-warm-clothing.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1846-1888` The screen of a map run · `.runs/task-cycles/zaklinanie/task.md:63-63` To do, point 3 · `.runs/task-cycles/zaklinanie/task.md:81-82` To do, point 6 · Foundation entries, rows 8, 25 and 26 · `foundations/decisions.md:12800-12926` D-337 · `foundations/decisions.md:13169-13240` D-450 · `foundations/decisions.md:13242-13261` D-509 · the whole file src/browser/sim/enchanting.ts (slice 3 makes it, so its size is not measured here) · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/body-row-warm-clothing.test.mjs` · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/view/body-row-motion.test.mjs` · `npm test -- tests/view/body-row-otulina.test.mjs` · `npm test -- tests/view/body-row-explanation.test.mjs` · `npm test -- tests/view/body-row-clothing.test.mjs` · `npm test -- tests/sim/body.test.mjs` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 11 · Foundation entries, rows 8, 25 and 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Noszone ubranie zaklęte ciepłem daje ciału 0,1 °C na minutę przez pierwsze 60 minut wyprawy, z „Dłuższym ciepłem” przez 90; dwa ubrania ani Otulina się z tym nie sumują. — D-58
- Settlements to record, row 16 — Póki grzeje zaklęte ubranie, komórka temperatury mówi „ciepłe ubranie {n} min” i ma bursztynową obwódkę, a objaśnienie temperatury podaje to ciepło i te minuty; Otulina stoi przed nim. — D-337, D-509, D-450

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-58: warmth of worn enchanted clothing — D-58
- Foundation entries, row 25 — 25. D-337 and D-509: the note „ciepłe ubranie {n} min” in D-337; the sentence of the frame moves whole from D-337 to D-509 and gains the clothing — D-337
- Foundation entries, row 26 — 26. D-450: the warmth of clothing in the explanation of temperature — D-450

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-509: `foundations/decisions.md:13298-13320`
- D-337: `foundations/decisions.md:12868-12979`
- D-450: `foundations/decisions.md:13221-13297`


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
