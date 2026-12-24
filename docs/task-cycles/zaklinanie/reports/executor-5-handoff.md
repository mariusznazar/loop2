# Handoff — executor of slice 5

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `18d8cb51`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-5-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-5/`. Other files of the record directory are not yours to read.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 5 — an event of the data can be the crafting of any thing of a list, and a carried game proves a crafting

- **Goal:** The revealing events in `src/browser/sim/data/revelations.ts` gain a kind beside `crafted`, which names one item: `craftedAny`, the first piece crafted of any item whose data hold a named property. The items gain that property for weapons: `enchantable` on the club, the stone knife, the spear and the fang knife — a mark in `TargetProperty`, on the model of the marks of repair and patching; the stick, the hatchet, the flint, the carrier, the rope and the shield have none —, while for clothing the standing property `clothing` joins `TargetProperty`. No entry of the data uses the new kind yet, and the Understanding in play does not read it, `src/browser/sim/understanding.ts` changing only as far as its types ask: slice 6 lays it at two actions and slice 7 makes it happen at „Wytwórz”. This slice brings the shape and the reader of older saves. `completedUnderstanding` in `src/browser/sim/completed-understanding.ts` gains one case: a held action whose event is the crafting of one named item proves that this item was crafted, and with it every event that crafting satisfies — `crafted` of that item and `craftedAny` of a list that holds it. The proof goes one way: an action revealed by any thing of a list proves no named thing, and a held item proves no crafting. The failing tests first, on made-up data as the standing cases of the file do: a held action of a named crafting brings the entries of that crafting and those of a list with the item, not those of a list without it; an action of a list held alone brings nothing of a named crafting. A guard on today's data: the actions the data reveal by a named crafting are exactly „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}” by the flint, „Opatrz” by the bandage and „Odnów” by the club, each with that one event; its comment tells the author who changes one, or gives such an action a second way in, to decide whether the action still proves the crafting, and to change D-548 where it does not. The description of the fang in `src/browser/sim/data/items.ts` becomes „Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.”; a test that holds the old words follows — `tests/sim/data.test.mjs`, where it does, is left red for slice 14.
- **Change:** `src/browser/sim/data/revelations.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/completed-understanding.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/testing.md:207-207` Trust boundaries, src/browser/sim/completed-understanding.ts · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-saved-game.md` · `.runs/task-cycles/zaklinanie/task.md:33-33` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:52-54` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:87-88` To do, point 7 · `.runs/task-cycles/zaklinanie/task.md:189-197` Q14 · Foundation entries, rows 12 and 13 · `foundations/decisions.md:4607-4630` D-548 · `foundations/decisions.md:9035-9150` D-121 · `foundations/decisions.md:9320-9378` D-128 · `foundations/decisions.md:8406-8418` D-195 · `foundations/decisions.md:9428-9443` D-487 · `foundations/invariants.md:1207-1215` understanding-order · `foundations/invariants.md:1417-1425` saved-game-reader · `tests/sim/carried-combat-set.test.mjs` · `src/browser/sim/data/actions.ts:240-330` the actions of the flint and of the bandage · `src/browser/sim/data/actions.ts:535-556` „Odnów”
- **Model:** same — an inference about what a player did, in the reader of older saves
- **Risk:** trust boundary — `src/browser/sim/completed-understanding.ts`
- **Checks:** `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/carried-combat-set.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `npm test -- tests/sim/descriptions.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 4 · Foundation entries, rows 12 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 14 — „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. — D-121
- Settlements to record, row 21 — Przeniesienie zapisu uznaje, że gracz wytworzył rzecz, gdy zna czynność, którą odkrywa wytworzenie tej jednej, nazwanej rzeczy, i dopisuje też to, co odkrywa to samo wytworzenie; czynność odkrywana dowolną rzeczą z listy nie dowodzi żadnej konkretnej. — D-548

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. D-121: what reveals the four actions — D-121
- Foundation entries, row 13 — 13. D-548: a held action that crafting one named thing reveals proves that crafting — D-548

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-548: `foundations/decisions.md:4607-4633`
- D-121: `foundations/decisions.md:9095-9213`
- D-128: `foundations/decisions.md:9382-9441`
- D-195: `foundations/decisions.md:8424-8437`
- D-487: `foundations/decisions.md:9490-9506`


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
