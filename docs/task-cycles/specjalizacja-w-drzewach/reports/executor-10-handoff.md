# Handoff: executor of slice 10

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-10/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-10-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 10 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-9 (head `262253f9`): tiers and `tierReached`, „Kontra” (branch id `counter`), `takeBackBranch`, saved-game version 22.
- Your slice crosses a trust boundary (`saved-game.ts`): another agent reviews it after you.
- `tests/sim/saved-game-pieces.test.mjs` has a comment about line 281 that calls version 21 the current one.
- No screen changes: no walk. Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 10 — the load refuses a rank above its tier and a dodge's damage with no „Kontra”

- **Goal:** A saved game of the current version is refused as `shape` where a branch holds a rank and the
  practice of the same record does not give the level of its tier, asked through `tierReached` of
  `src/browser/sim/skills.ts`, at a character of the team and at the character of a map run, a map run of
  an earning loop included; and where a turn of „Odskocz” in a combat record deals damage above 0 and
  the character of that map run, by the map run's own skills, bought no rank of „Kontra” (branch id
  `counter`). Admitted: any damage of „Odskocz” from 0 where „Kontra” is bought, with a shield or not,
  never compared with ranks; skills of a map run's character that differ from the team's. No new key and
  no further raise of the version. The paragraph of `guidelines/coding-saved-game.md` that lists what the
  load checks against the data names both checks. Written first, seen failing: the new
  `tests/sim/saved-game-tiers.test.mjs`, whose refusal cases carry `// invariant: save-version`; the table
  of trust boundaries of `guidelines/testing.md` names that file and its refusals. `tests/sim/saved-game-suppression.test.mjs` takes practice that
  reaches the tiers of its ranks; `tests/sim/saved-game-pieces.test.mjs`, failing since Slice 7, takes
  version 22 and passes again. No walk: the screens show nothing new.
  `tests/quality/test_mutation_test_selection.py` fails on this slice's base: `stryker.config.json` lacks, in `tap.testFiles`, the simulation tests `cheaper-spells`, `counter`, `deeper-branches`, `tiers` and `weakening` (`tests/sim/*.test.mjs`) of earlier slices; register them and your new test there.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-tiers.test.mjs` ·
  `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` ·
  `guidelines/coding-saved-game.md` · `guidelines/testing.md` ·
  `stryker.config.json`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81` The saved game state ·
  Foundation entries, row 3 · Foundation entries, row 6 · `foundations/decisions.md:699-743` D-213 ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:214-235` simulation-isolation; simulation-inputs ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:35-66` simulation ·
  `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `src/browser/sim/saved-game.ts:458-500` characterSkills · `src/browser/sim/saved-game.ts:1035-1180` characterAction and the turns ·
  `src/browser/sim/saved-game.ts:1470-1520` plainMapRun
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** the failing tests of `tests/sim/saved-game-tiers.test.mjs` first ·
  `npm test -- tests/sim/saved-game-tiers.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` ·
  `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-spells-cast.test.mjs` ·
  `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` ·
  `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/invariants/test_simulation_inputs.py` ·
  `python -B .the-way/instruction-files/check_instructions.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo jest głębsze przez rzędy otwierane poziomem umiejętności — gałąź wyższego rzędu da się kupić dopiero od poziomu, który podaje jej rząd — a punkty ze wszystkich poziomów kupują około dwóch trzecich drzewa. — entry: D-494 (tiers), D-493 (share)
- row 14 — „Uderz” z kupionym „Parowaniem” i „Kopnij” z kupionym „Podcięciem” ustawiają osłabienie następnego ciosu stworzenia, które nie daje wprawy Uniku, a „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu obrażenia. — entry: D-144
- row 16 — „Kontra” działa tylko u postaci bez tarczy w drugiej ręce: z tarczą „Odskocz” nie zadaje obrażeń, a gracz wybiera między tarczą a „Kontrą”. — entry: D-144

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-213: `foundations/decisions.md:699-743`
- D-206: `foundations/decisions.md:3896-3948`
- D-494: `foundations/decisions.md:8156-8172`
- D-144: `foundations/decisions.md:7272-7331`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 3: D-494 (new, which branches may be bought)
- Foundation entries, row 6: D-144 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81`

### 2. The saved game state: version 22 and what the load refuses

The version rises to the next number after the one on the main branch, 22 as the worktree stands. Two grounds: the count of decision 1 changes the shape, and the rows and the new numbers of the dodge branches change what the rules can make. Every document of an earlier version is refused whole as another version (D-206), so a saved character with two ranks of „Zwinny odskok” never reaches the check of shape, and nothing is migrated. As at every earlier raise, each saved game starts anew; the server keeps the replaced document as the previous save, whose programs an account with the privilege can pull (D-206, D-401).

A document of the current version is refused as `shape` where:

- a branch holds a rank and the practice of the same record does not give the level of the branch's tier — at a character of the team and at the character of a map run, a map run of an earning loop included;
- a branch holds more ranks than it has prices, the check that stands today, which follows the new data by itself;
- a turn of „Odskocz” in a combat record deals damage above 0 and the character of that map run, by the map run's own skills, bought no rank of „Kontra”.

It is admitted:

- damage of „Odskocz” of any amount from 0 where „Kontra” is bought, with a shield or without; the amount is not compared with the ranks;
- skills of a map run's character that differ from those of the team's character, as after a take-back while the map run waits;
- no new key for „Parowanie” or „Podcięcie”, since the reduction they set is in no saved state.

Rejected:

- Admitting a rank above the level of its tier: the load would take, and the game would act on, a state no rule makes.
- Admitting damage of „Odskocz” without „Kontra”, as the load does today: an effect that only a branch gives would stand with no branch, against what the load already holds for an action a branch opens.
- Refusing damage of „Odskocz” with a shield: the record holds no gear for each turn, so the one sound check covers part of the cases (the gear left holds a shield and no turn of „Załóż” stands in the encounter). It would guard no more than a line the player reads, and the load does not compare a creature's recorded damage with the shield either.
- Comparing the damage with the ranks times the damage of a rank: the load compares no recorded damage with its numbers, and a later change of that number would refuse documents of the current version.

Cost if wrong: a refusal too wide shows a player „Zapis był uszkodzony” and loses the game, so a later change that raises the level of a tier, or a threshold, past a rank a save may hold raises the version. An admission too wide lets a document written by hand show, on that player's own screen, a creature's health after an „Odskocz” that the rules would give none.

The paragraph of `guidelines/coding-saved-game.md` that lists what the load checks against the data names both new checks.

## Working copies (word for word from the cycle)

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
