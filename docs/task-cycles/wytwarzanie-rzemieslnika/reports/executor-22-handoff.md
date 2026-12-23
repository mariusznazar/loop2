# Handoff — executor-22

You are the executor of slice 22 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 22 alone, commit it, and return.
- Slice base: dba8ff759e00db0dec98c2d31d949c68092580d5
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-22-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-22/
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
- One test run at a time. A browser may be opened, one at a time, only while at least 6 GB of memory is free; say in the report what that left unchecked.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 22 — no screen writes „0 min szybciej”

- **Goal:** The words of a piece of a tool give „, {m} min szybciej” only where the piece shortens something, so a flint reads „Krzesiwo — {n}/{limit} użyć” and a hatchet as today; and the line of base values on a card of Wiedza, which the tile's details in the chest repeat, gives the minutes of shortening only where the data's number is above 0. The places are `pieceNumbers` in `src/browser/view/gear-lines.ts` and `gearParts` in `src/browser/view/knowledge-facts.ts`; the second also writes what the tool serves only where its row says it, since the flint of slice 23 has no such field before slice 25. The tests start red with a tool of shortening 0: a piece for the first, a row laid in the data by the test for the second.
- **Change:** `src/browser/view/gear-lines.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/gear-words.test.mjs` · `tests/view/knowledge-facts.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1562-1595` The screen Siedziba · `guidelines/styleguide-browser-view.md:1693-1714` The screen Wiedza · `guidelines/styleguide-browser-view.md:1596-1630` The screen Postać · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:62-63` To do, point 4, the words of the piece and of the card · `foundations/decisions.md:5107-5130` D-416 · `foundations/decisions.md:14942-14955` D-475 · `foundations/decisions.md:12023-12052` D-503 · Foundation entries, row 17
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 16 · Foundation entries, row 17

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 23 — Decyzja o zużyciu wyposażenia obejmuje też ubrania i tarczę. — D-467

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 17 — D-467: its question and one sentence also about clothing and the shield; the words of the flint — D-467

## Passages of the task your section reads (word for word)

### task.md lines 62-63

   - krzesiwo leży w plecaku, nie w wyposażeniu, każde skończone „Skrzesaj” zdejmuje jedno użycie krzesiwa, które bierze, a krzesiwo, którego zużyte użycia dochodzą do granicy jego egzemplarza, pęka (Q2; zmiana D-451 — *Decisions in play*); zużycie krzesiwa widać w skrzynce Siedziby, gdzie każdy egzemplarz ma własny kafel, a jego liczby stoją w nazwie pod kursorem i w szczegółach kafla (D-475, D-503), a w plecaku na ekranie przejścia stoją same liczby sztuk, jak dziś (Q2); słowa egzemplarza to „Krzesiwo — {n}/{limit} użyć”, a „, {m} min szybciej” dochodzi tylko wtedy, gdy egzemplarz coś skraca (Q13.1; zmiana D-467);
   - ta sama zasada rządzi linią wartości bazowych krzesiwa na karcie ekranu Wiedza, którą powtarzają szczegóły kafla w skrzynce (D-503): stoi w niej liczba użyć i minuty wytworzenia, bez „o 0 min szybciej”, bo karta podaje „each number the game's data hold for the thing that the player feels in the game” (D-416), a zera gracz nie czuje; dziś `gearParts` w `src/browser/view/knowledge-facts.ts` pisze minuty skrócenia przy każdym narzędziu;

