# Handoff — the executor of slice 5 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 5** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `5acc081f096cefa3bdf723b574557942a7650b70`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-5-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-5/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 5 — the state of the spells and the saved game of version 15

- **Goal:** The game state holds what the spells leave in it, in a form this slice chooses and names in its report (spec, *Left to the maker*): the map run holds its Otulina — none, the whole game minutes left, or with „Druga skóra” the blows left — and a new map run, a restart included, starts with none (row 5); the record of an encounter holds a result of its own for an encounter that „Podmuch” ended, other than the creature that departs at the turn limit (D-146, D-147), and a turn of the creature lost to „Zawierucha” as an entry of its own among the turns (*To do* 5); the result of an encounter holds the nature energy and the Otulina as its turns left them (spec, *Units*: the result of the turns), which `resolveCombat` for now returns as the map run held them; and the map run holds whatever the half cooldown after a flight needs, or reads it from the result of its last encounter. `src/browser/sim/saved-game.ts` writes each and reads it strictly as its guidelines give — each key present and none foreign, the minutes and blows of Otulina whole numbers in their ranges, the result of the flight and the lost turn from closed lists, the energy of a result from 0 to the cap of the data — and `SAVED_GAME_VERSION` rises to 15 (*To do* 12, D-206: the new state, the new kinds of `minutesByAction` from slice 1, and a document with an action discovered whose tree it would never get). `tests/sim/saved-game.test.mjs` holds the document of version 15 with every new optional branch filled and keeps version 14 among the documents refused as version; `tests/sim/saved-game-pieces.test.mjs` moves its documents to version 15; both pass again after slice 1. A new `tests/sim/saved-game-spells.test.mjs` holds the refusals as shape of each new field crafted wrong and that no such value throws. Nothing but the start of a map run sets the new fields yet (slices 8 and 10). This slice leaves `tests/sim/previous-programs.test.mjs` failing where it holds version 14 as the current one; slice 6 makes it pass. The new engine code goes into no function and no file near the threshold of D-425 beyond what the start of a map run needs (`run.ts` stands at 768 of 800 lines of code).
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/run.ts` · `src/browser/sim/combat.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `tests/sim/saved-game.test.mjs:1142-1240` · `tests/sim/saved-game.test.mjs:1359-1380` · `tests/sim/saved-game.test.mjs:1500-1660` · `tests/sim/saved-game.test.mjs:2110-2160` · `tests/sim/saved-game.test.mjs:2256-2330` · `.runs/task-cycles/czary-maga/task.md:39-39` To do · `.runs/task-cycles/czary-maga/spec.md:229-243` Units and their interfaces · `.runs/task-cycles/czary-maga/spec.md:358-374` Left to the maker · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:7043-7085` D-141 · D-142 · `foundations/decisions.md:7194-7245` D-146 · D-147 · `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-58, D-141, D-146, D-142 · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** strongest — it sets the form of Otulina, of the flight and of the lost turns in the game state at the trust boundary, which slices 8 to 10 fill
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` written first and failing (a document of version 15 with an Otulina of minutes, one of blows, a flight and a lost turn in its last encounter loads into the same state; version 14 refused as version; minutes and blows of Otulina below their range, fractional, beyond the safe integers or no number, an unknown result, a lost turn with a key missing or one foreign, an energy of a result above the cap, each refused as shape; no such value throws) · `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` · `node scripts/test-node-file.mjs tests/sim/loop-record.test.mjs` · `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Póki trwa Otulina, ciało postaci zyskuje 0,1 °C na minutę gry, gdziekolwiek postać stoi; „Otul” daje 60 minut Otuliny, która ginie z końcem przejścia, a z „Drugą skórą” nie mija z czasem, tylko pęka po 3 ciosach. — D-58


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:39-39` To do

```text
12. Wersja kształtu zapisanego stanu gry rośnie o jeden, gdy zmiana dokłada do stanu gry coś, co trzeba zapisać, na przykład Otulinę z jej minutami albo ciosami „Drugiej skóry”, ucieczkę Podmuchem, po której karencja jest połowiczna, stracone tury i nowy wynik w zapisie ostatniego starcia, albo gdy zapis z odkrytą już czynnością nie dostałby nowego drzewa (D-195, D-206; `guidelines/coding-saved-game.md`), tak jak w zadaniu 6.
```

### `.runs/task-cycles/czary-maga/spec.md:229-243` Units and their interfaces

```text
### Units and their interfaces (where this spec adds them)

- **The query of Otulina** (simulation): given a map run, says whether Otulina lasts and what is left
  of it — whole minutes, or blows with „Druga skóra” — and nothing where none lasts. The body's step
  (which also spends Otulina's minute, D5),
  the note under the temperature, the frame and the scene read Otulina through it, not through the
  fields of the state; it depends on the map run's state alone.
- **The frame** (`temperatureFrame`, view, pure): warming where something burns on the character's
  tile or the query of Otulina gives an Otulina; otherwise cooling or plain as now. Depends on
  `warmthAt`, the query of Otulina and the body's step.
- **The note under the temperature** (`needNotes` and `temperatureNoteText`): one new case for Otulina,
  carrying its minutes or its blows, in the place D4 gives, and its words as row 6 gives them.
- **The result of the turns** (`resolveCombat`, simulation, pure): besides what it returns now, the
  nature energy and the Otulina as the turns leave them; each turn reads the energy the turns before
  it left. `finishMinute` writes both to the map run in the minute of the turns, together with health.
```

### `.runs/task-cycles/czary-maga/spec.md:358-374` Left to the maker

```text
## Left to the maker

- The wording of every entry above, in the foundation step, and the words of the styleguide changes.
- How Otulina's lasting effect in the scene looks — a picture from a pack or a CSS layer — and its
  place in the scene's order of layers, with the three checks of `.claude/skills/loop2-scene-art/SKILL.md`
  and the row it adds to the styleguide's rule „The scene of a map run” (task, *Questions carried to
  cycle*).
- The shape of Otulina in the game state (minutes left, blows left), the new combat outcome, the lost
  turns and the half cooldown, and the rise of the saved game's version with its refusal case in the
  trust-boundary table of `guidelines/testing.md` and the lines of `guidelines/coding-saved-game.md`
  (*To do* 12).
- Where the new engine code stands — a module of its own for the spells, helpers to `resolveCombat`
  and `Scene` — within the size rule (planner's report §2.2).
- The tests, each with its expectation from the entries above (D-82), and whether D-59's or D-175's
  *Verification* gains an Otulina or a combat-spell case.
- The two reference programs, the measurement and its tables, the browser check of the club's path,
  and *To do* 16 if task 22's hints stand in the game by then (*To do* 13, 14, 16, 17).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-213 — `foundations/decisions.md:688-732`
- D-206 — `foundations/decisions.md:3918-3970`
- D-386 — `foundations/decisions.md:4269-4287`
- D-141 — `foundations/decisions.md:7063-7089`
- D-142 — `foundations/decisions.md:7090-7120`
- D-146 — `foundations/decisions.md:7244-7268`
- D-147 — `foundations/decisions.md:7269-7302`
- D-58 — `foundations/decisions.md:6443-6466`

Invariants (`foundations/invariants.md`):

- `save-version` — `foundations/invariants.md:1048-1057`

Other ranges:

- `tests/sim/saved-game.test.mjs:1142-1240`
- `tests/sim/saved-game.test.mjs:1359-1380`
- `tests/sim/saved-game.test.mjs:1500-1660`
- `tests/sim/saved-game.test.mjs:2110-2160`
- `tests/sim/saved-game.test.mjs:2256-2330`
- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-58, D-141, D-146, D-142

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-saved-game.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `tests/sim/saved-game.test.mjs:1142-1240`
- `tests/sim/saved-game.test.mjs:1359-1380`
- `tests/sim/saved-game.test.mjs:1500-1660`
- `tests/sim/saved-game.test.mjs:2110-2160`
- `tests/sim/saved-game.test.mjs:2256-2330`

## Every file you change — read it whole before you change it

- `src/browser/sim/types.ts`
- `src/browser/sim/saved-game.ts`
- `src/browser/sim/run.ts`
- `src/browser/sim/combat.ts`
- `tests/sim/saved-game.test.mjs`
- `tests/sim/saved-game-pieces.test.mjs`
- `tests/sim/saved-game-spells.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
