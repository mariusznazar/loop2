# Handoff: executor of slice 8

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-8/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-8-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 8 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-7 (head `981274fc`): the field `judgingResets` and saved-game version 22 are in the code; the tests your section names fail on your base from them.
- The review of slice 7 found: the rows of the table of trust boundaries in `guidelines/testing.md` for `saved-game.ts` and for `previous-programs.ts` still name version 21 as current (about lines 176 and 177). Both are in your Change.
- With the fixtures renamed and the literals of the current version raised, one case of `previous-programs.test.mjs` still fails (the case of each readable version): it needs the document of the version your section names.
- Tests only, and one guideline file: no product code changes, so no walk.

## Your section of the plan (word for word)

### Slice 8 — the tests of the simulation take version 22 and the new count

- **Goal:** Tests only, after Slice 7, which renamed the count of gear changes at a character to
  `judgingResets` and raised the saved-game version to 22. `tests/sim/saved-game.test.mjs` holds the
  document of the current version as version 22, a test that refuses the document of version 21 as
  another version, and its cases on the count under the new name; `tests/sim/previous-programs.test.mjs`
  reads a document of version 22 with the others; `tests/sim/team.test.mjs` and
  `tests/sim/saved-game-spells.test.mjs` take the name and the version. Earlier documents stay in the
  tests (`guidelines/coding-saved-game.md`). The table of trust boundaries of `guidelines/testing.md`,
  which names the cases of `saved-game.ts` and `previous-programs.ts` by version, names the new case and
  version 22. Every document of the current version in these files holds
  no rank above the tier of its branch, since Slice 10 makes the load refuse one: „Rozbłysk” needs 130
  practice of Iskra and „Zawierucha” 55 of Podmuch. No walk: no product code changes.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/previous-programs.test.mjs` ·
  `tests/sim/team.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/testing.md`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/spec.md:55-81` The saved game state ·
  `foundations/decisions.md:3896-3948` D-206 · `foundations/invariants.md:1048-1057` save-version ·
  `foundations/part_map.md:35-66` simulation · `guidelines/coding.md` · `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:1-60` · `tests/sim/saved-game.test.mjs:338-366` ·
  `tests/sim/saved-game.test.mjs:1060-1078` · `tests/sim/saved-game.test.mjs:1695-1745` ·
  `tests/sim/saved-game.test.mjs:2005-2030` · `tests/sim/saved-game.test.mjs:2155-2310` ·
  `tests/sim/saved-game.test.mjs:2930-2965` · `tests/sim/saved-game.test.mjs:3075-3110` ·
  `tests/sim/saved-game.test.mjs:4755-4825` · `tests/sim/saved-game.test.mjs:5640-5662`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` ·
  `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` ·
  `npm test -- tests/sim/loop-record.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-206: `foundations/decisions.md:3896-3948`

The rows of the plan's *Foundation entries* your section names:

none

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
