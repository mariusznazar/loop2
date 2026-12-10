# Handoff: reviewer of the whole change

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. You made none of this change.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Your directory for working copies: `.runs/review-whole/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/review-whole-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it yourself. If the write is refused, return the whole report as your answer.

## Your stage

Review the whole change. Method: `.the-way/task-cycle/review/SKILL.md`, read whole, with `whole_change.md` it names; any other file only when the step that names it comes. Range: base `aaa97ac4dc55055b55715789c4908a9637142e31`, head `8c35e6700a791663526516012b50234010e0d0bc`. Read-only on the worktree: you change no file but your report. Questions go to the orchestrator, never to the human. For each blocking finding name the slice it comes from, or that it comes from none.

## Inputs (all under `.runs/task-cycles/specjalizacja-w-drzewach/`)

- `task.md` — the frozen task, read whole.
- `spec.md` — the reviewed spec. `plan.md` — the plan of 16 slices.
- The reports named in the table below. `cycle.md` and the other files of the record directory are not yours to read.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts` and the judging cache of the browser view (`src/browser/view/judging-cache.ts`): check crafted input at that boundary.
- Irreversible operation: no.

## Slices

| Slice | Range | Review of its own | Executor's report | What the mechanical check passed on |
|---|---|---|---|---|
| Foundation entries | aaa97ac4..732880e0 | none (judged with slice 1) | `reports/foundation-report.md` | four files outside `foundations/` changed on being sent back (quotations, comments) |
| 1 | 732880e0..1bc8455a | none | `reports/executor-1-report.md` | `tests/sim/pressure.test.mjs` changed outside *Change*; walk of the screen unchecked; its `tiers.test.mjs` quotations broken, mended in slice 3 |
| 2 | 1bc8455a..42c51cdf | none | `reports/executor-2-report.md` | `tiers.test.mjs` changed outside *Change*; report file written by the orchestrator from the agent's answer |
| 3 | 42c51cdf..4addb7e3 | none | `reports/executor-3-report.md` | — |
| 4 | 4addb7e3..85e488d9 | none | `reports/executor-4-report.md` | the fight with a weakened blow not walked |
| 5 | 85e488d9..aafe7184 | none | `reports/executor-5-report.md` (computation: `reports/executor-5-computation.txt`) | `spells-data.test.mjs` left failing, mended in slice 6 |
| 6 | aafe7184..7bdad273 | none | `reports/executor-6-report.md` | no walk in the browser (taken by slice 14); guidelines read in part |
| 7 | 7bdad273..981274fc | yes, `PASS` | `reports/executor-7-report.md` | — |
| 8 | 981274fc..39bb8013 | none | `reports/executor-8-report.md` | own-work check stated inside the reaches; D-206, `save-version` and the part map unread |
| 9 | 39bb8013..262253f9 | yes, `FAIL` fixed, fix `PASS` | `reports/executor-9-report.md` | — |
| 10 | 262253f9..2711b13d | yes, `FAIL` fixed, fix `PASS` | `reports/executor-10-report.md` | — |
| 11 | 2711b13d..60801d3a | none | `reports/executor-11-report.md` (took the walk of slice 1) | — |
| 12 | 60801d3a..68b210ac | none | `reports/executor-12-report.md` | screenshots of its walk not published |
| 13 | 68b210ac..8c7ddb2a | none | `reports/executor-13-report.md` | — |
| 14 | 8c7ddb2a..99fc80b7 | none | `reports/executor-14-report.md` (took the walk of slice 6) | `character-skills.test.mjs`, `spell-trees.test.mjs`, `branch-words.mjs` and `guidelines/coding-browser-module.md` changed outside *Change*; keyboard focus drops to the page when „Kup”/„Cofnij” disable themselves |
| 15 | 99fc80b7..05ab1461 | none | `reports/executor-15-report.md` | the styleguide's roles range and Q7 not read |
| 16 | 05ab1461..8c35e670 | none | `reports/executor-16-report.md` (measurement: `reports/executor-16-progression.md`) | — |

## Minor findings of the slice reviews (their words)

### Review of slice 7 (`reports/review-slice-7-report.md`)

1. `guidelines/testing.md:177` (row `src/browser/sim/previous-programs.ts`) says „po dokumencie każdej wersji od 1 do 21, a 21 jest bieżącą”. This change makes 22 the current version, so the sentence is now false.
   - Why it matters: the table is what a reviewer reads to find the refusal cases of the trust boundary. Row 176 of the same table lists one refusal case per earlier version („od wersji 21 także przypadek … version 20 …”) and will need the case for version 21 when it is written.
   - Evidence: `grep -o "po dokumencie każdej wersji od 1 do 21, a 21 jest bieżącą" guidelines/testing.md` matches on the head. The executor's report says no other tracked file states version 21; its search was for the English words `version 21`, which a Polish sentence does not match.
   - Suggested home: the slice that mends `previous-programs.test.mjs` and `saved-game.test.mjs` (Slice 8). I did not read the plan, so I do not know whether it already holds this.

### Review of slice 9 (`reports/review-slice-9-report.md`)

- **M-1. Restart and the next map run after a take-back are untested** (task, *To do* 5; D-492 second sentence; the slice's *Goal*; D-200). `tests/sim/take-back.test.mjs` only checks that the paused run keeps the rank. The behaviour is correct in my probe:
  - paused manual run: team rank 0, run rank 1;
  - `restart`: run rank 1;
  - `end` then `send`: run rank 0;
  - earning loop: the run going on keeps rank 1, and the run after `endLoopRun` has rank 0;
  - each of these states loads again through `loadSavedGame`.
  The code that does this (`startRun`, `loop.ts`) is unchanged, so this is coverage only.
- **M-2. Two comments still say the stored form is version 3.** `tests/view/judging-cache.test.mjs:4` ("the stored form of version 3 of the cache") and `tests/view/judging-cache-gear.test.mjs:257` ("put under the key of version 3", while `ALA_KEY` is now the version-4 key).
- **M-3. A stray assertion.** `tests/sim/take-back.test.mjs:128` asserts `BRANCHES.keenEye.costs[0]` after the actions, in a case about the count. It guards nothing there. `guidelines/testing.md`, "Behaviour, not implementation", asks for a precondition before the action, labelled as one.
- **M-4. The testing guideline row does not name the new version.** The row of `src/browser/view/judging-cache.ts` in `guidelines/testing.md` names the new count and the new case, and the old version 3. It never says the version is now 4, which the slice's *Goal* asks for ("names the new count, the new version and the new cases").
- **M-5 (out of scope: foundation text, not in the slice's *Change*).** *Verification* of D-492, D-463 and D-440 says that no test holds the take-back yet. After this slice, tests do. The return step should correct it.

### Review of slice 10 (`reports/review-slice-10-report.md`)

### M1. The header of the new test states the wrong rank count of „Kontra”

`tests/sim/saved-game-tiers.test.mjs:7-8` says „Kontra” „costs 2 for its one rank (D-496, D-498)”. It has two ranks at prices 2, 2 (D-498; `costs: [2, 2]` in `src/browser/sim/data/skills.ts`). The one-rank branch of that tree is „Zwinny odskok”. A reader would take the sentence as fact about the data.

### M2. A test comment names the bug backwards

`tests/sim/saved-game-tiers.test.mjs:190-191` says „Catches a load that admits the map run's character's ranks the team's character lacks”. The case asserts that the load admits them, so what it catches is a load that **refuses** them.

### M3. `decision:` lines on admission cases that hold nothing of the quoted sentence

The clearest is line 243, on „a dodge's damage is admitted … with a shield or without”. It quotes D-144's „only while the character holds no shield in the second hand”, while the case pins that the load admits damage with a shield. Code that goes against that clause (a „Kontra” that hurts with a shield) does not fail this case. A later search of the tests for D-144 would read the shield clause as held here. Lines 193 (D-494) and 229 (D-144) are of the same kind: their cases guard against over-refusal, which the quoted sentences do not speak of. `.the-way/task-cycle/change/SKILL.md` gives the line only to a test whose break is code going against the sentence.

### Review of the fix of slice 9

- **F-1.** `tests/sim/take-back.test.mjs`, the case "a take-back names its character": `assert.equal(character(taken, 1), character(bought, 1))` asks for the same object, not the same content. A correct take-back that copied every team entry would fail it. `guidelines/testing.md`, "Behaviour, not implementation", calls that an implementation detail; `assert.deepEqual` would say what is required.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. Focused checks only.
- Never `npm ci` in the task's worktree or in a directory under it that holds no `package.json` of its own: an earlier reviewer reinstalled the worktree's dependencies that way.
- Any copy you need stands in your directory; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's.
- Your report starts with the verdict line your method gives, holds each check with its command and exit code, **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return the report's first line and its path.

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
