# Handoff — executor of slice 12, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `91726531d94da143181983ccd650a46b7f2484e3`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 12 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 12 — The programs that hold the thing besides the thing program

- **Goal:** as the spec's decision 2 gives, `measureProgression` takes beside `thingProgramId` a list of identifiers of reference programs that also hold the thing (empty by default), and the command `progression` takes a flag with a list in the style of `--programs`, with its line in the help. Those programs stay among the programs of the check and of every measurement of a candidate and are left out only of the pool from which `comparisonOf` picks the row without the thing; the row with the thing stays the thing program alone. Refused before any measurement, by the measurement and by the command with a sentence like the existing ones (`UsageError` in the command): the list given without a thing program; an identifier that is no reference program; one not among the programs measured; the thing program itself in the list; a list that, with the thing program, leaves no program for the row without the thing. The sentence under the comparison table says that the first row is the best of the programs other than the thing program and the ones named with it, by their labels only (D-428). Also, `tests/invariants/test_cross_part_imports.py` fails since slice 10: `tests/sim/dead-zone-program.test.mjs`, a test of the part simulation, imports `balance/engine.mjs` of the part balance-tools, which the part map does not allow; the test runs its map runs through the game's own functions of the simulation instead (as slice 10's *Goal* says, „through the game's own functions”), with its two cases and their expectations kept, so the import goes. The failing tests come first: in `tests/balance/progression.test.mjs`, a holder left out of the row without the thing and kept in the check, and each refusal of the measurement; in `tests/balance/cli.test.mjs`, the flag and each refusal of the command.
- **Change:** `balance/progression.mjs` · `balance/cli.mjs` · `tests/balance/progression.test.mjs` · `tests/balance/cli.test.mjs` · `tests/sim/dead-zone-program.test.mjs`
- **Read:** `.runs/task-cycles/mapy-maga/spec.md:202-237` Decisions, 2 · `.runs/task-cycles/mapy-maga/spec.md:295-314` Units and interfaces · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `foundations/decisions.md:12961-12973` D-468 · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:12946-12960` D-429 · `tests/sim/dead-zone-program.test.mjs` · `tests/sim/suppression.test.mjs:1-60` · `guidelines/coding.md` · Foundation entries row D-468
- **Model:** same — beside the flag, it rewrites a test of the simulation to drive map runs through the game's own functions.
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs` (the new cases written first, failing on the base of the slice) · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/invariants/test_cross_part_imports.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries row D-468

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/spec.md:202-237` Decisions, 2:

### 2. The programs that hold the thing besides the thing program

The caller of `progression` may name, beside `--thing-program`, the reference programs that also hold
the thing the walls of `--maps` ask for. They stay among the programs of the check and of every
measurement of a candidate, and are left out only of the pool from which the row without the thing is
picked; the row with the thing stays the thing program alone.

- `measureProgression` takes a list of identifiers (default empty) beside `thingProgramId`; the command
  `progression` takes a flag with a list, in the style of `--programs`.
- Refused before any measurement, by the measurement and by the command with a sentence like the
  existing ones: the list given without a thing program; an identifier that is no reference program;
  one not among the programs measured; the thing program itself in the list; a list that, with the
  thing program, leaves no program for the row without the thing.
- The sentence under the comparison table says that the first row is the best of the programs other
  than the thing program and the ones named with it, by their labels only (D-428).

The commands of this task, one per thing program: Pustkowie with the program of Otul and no other
holder; Martwa strefa with its new program and, as holders, the club program of Las — jar and the
bandage program of Las — wataha; Las — jar, measured again, with its club program and, as holder, the
new program of Martwa strefa (it holds a club). Programs with spells stay in the row without the thing
on Martwa strefa, since the map suppresses their spells (orchestrator's answer 2).

Ways rejected:

- *Detecting the holders from a program's rules or take list* (a rule that strikes with the club, tends
  a bandage or casts Otul) — the content of a program states no property of holding a thing; a program
  that takes a stone but never makes a club, or crafts a bandage it never uses, reads wrongly, and every
  new thing needs a new rule of detection.
- *A list of the programs allowed into the row without the thing* — the same effect with a longer list
  to give and to keep up as programs are added.
- *Narrowing with `--programs`* — it narrows the check too, so the best programs of the chain and the
  wall's character change, against D-468.

Cost if wrong: one flag and one parameter of the instrument and their refusals; undoing is dropping
them. Weak point: the caller must know which programs hold the thing; a holder left out of the list
puts the thing into the row without it, which the sentence under the table makes visible by its labels.

`.runs/task-cycles/mapy-maga/spec.md:295-314` Units and interfaces:

## Units and interfaces

- **The stock function** (`stockFor`): takes `{ take, candidates, practice, gear, maxRuns }` as today,
  each candidate now `{ mapId, program, feed }`, where `feed` is `{ mapId, program, target }` (the
  feeder's map and best program and the fill target) or none. Gives
  `{ runs, complete, chest, chestPieces, mapId }` and the feeder's map identifier where the stock came
  from a fed attempt. Depends on the game's `send`, `advanceMinutes`, `end`, `setProgram`, `buyBranch`
  and `MAPS[id].resources`.
- **The one-map attempt** (`stockOnMap`): unchanged.
- **The fed attempt**: one candidate with its feed, its own items, the take list, the practice, gear and
  bound; runs the two phases; gives an attempt of the same shape. Used only by the stock function.
- **The candidates of a measurement** (`candidatesOf`): builds each candidate with its feed from the
  summaries of the maps measured. A map's summary therefore carries, beside its best program, the map
  its best program's stock came from and what that stock held.
- **The comparison of a wall** (`comparisonOf`): takes the list of holders beside `thingProgramId`;
  picks the row without the thing among the programs measured other than the thing program and the
  holders.
- **The command** (`balance/cli.mjs`): the new flag, its refusals and its line in the help.
- **The new reference program of Martwa strefa** (`tests/sim/reference-programs.mjs`, last on the
  list): its making of bandages and its list „Zabierz” as decision 3 gives.

## Foundation entries to read, each whole, with their current ranges

- D-468: `foundations/decisions.md:13012-13028`
- D-428: `foundations/decisions.md:12980-12996`
- D-429: `foundations/decisions.md:12997-13011`
- D-468, as the foundation step wrote it: `foundations/decisions.md:13012-13028`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`
- `tests/sim/dead-zone-program.test.mjs`
- `tests/sim/suppression.test.mjs:1-60`
- `guidelines/coding.md`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-12/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-12-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

## Working copies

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
