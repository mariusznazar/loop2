# Handoff: review of slice 1

- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review slice 1 of a plan; you made
  none of it. Read-only.
- Range to review: b36ae9aa2..12b1d46cb. It holds the plan's *Foundation entries* (commit 9e65fe75c)
  and slice 1 (4ba9f6974, 12b1d46cb).
- The slice has a trust boundary: the reader of older saved games. Check crafted input there.
- Reports: .runs/task-cycles/czekaj-na-komplet/reports/executor-1-report.md and
  .runs/task-cycles/czekaj-na-komplet/reports/foundation-report.md
- The executor's selection is what the slice's *Read* below names. For the foundation entries, check
  them against task.md and the project definition's projected entries (D-179, D-239, D-241,
  „at the camp”) in "a note in the author's private notes) Loop/definicja_projektu_6_loop2.md".

## The slice, from plan.md

### Slice 1 — Move the closing of outings out of the carried-save reader

- **Goal:** `src/browser/sim/carried-save.ts`, which stands at about 795 of the 800 code lines a file may hold, gets room: the part that reads the outings of an older saved game and closes them (from `RunFate` and `runFate` through `holdsSlot`, `carriedUnread`, `outingCharacter`, `ownerPlace`, `withoutHeldGear`, `teamBesideOutings`, `withProgramName`, `ReadOutings`, `readOutings`, `goodsOf`, `heldByOuting` to `closed`) stands in the new file `src/browser/sim/carried-closing.ts`. Behaviour does not change. Neither file re-exports or uses a definition of the other in both directions: `carried-save.ts` imports from the new file and the new file imports nothing from `carried-save.ts`; what both use (such as `textKeys` and the type `Part`) stands in the new file or in a file both already import. The new file is listed in the tables of files of `guidelines/coding-simulation-module.md` and `guidelines/coding-saved-game.md`, as `carried-outings.ts` has, and stands in the trust boundary of the part simulation in the part map, beside the other files of the reader.
- **Change:** `src/browser/sim/carried-save.ts` · `src/browser/sim/carried-closing.ts` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `foundations/decisions.md:898-915` D-425 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:4597-4613` D-546 · `foundations/invariants.md:1488-1496` function-and-file-size · `foundations/invariants.md:1428-1436` saved-game-reader
- **Model:** cheaper
- **Risk:** trust boundary — the reader of older saved games
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-save.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs tests/sim/closed-outings.test.mjs tests/view/page-carried-save.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

## Foundation entries, from plan.md

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) | decision, changed | projected entry D-179; Settlements to record, rows 2, 3 and 5 | Slices 3, 4, 5, 6, 11, 12, 13, 15 |
| D-239, the sentence on the next map run and a sentence on finishing the action under way | decision, changed | projected entry D-239; Settlements to record, row 1 | Slices 5, 6 |
| D-241, the first sentence and the sentence on every game state | decision, changed | projected entry D-241 | Slices 5, 8, 9 |
| glossary „at the camp” | glossary term, changed | projected entry | Slices 5, 6, 16 |
| D-243, „Puść w pętlę” starting with waiting, and what its judging takes | decision, changed | Settlements to record, row 4; Decisions in play | Slices 5, 10, 14 |
| D-439, the sentence worded in Decisions in play, its Rationale and its rejected way | decision, changed | Settlements to record, row 6; Decisions in play | Slices 10, 14 |
| D-440, the sentence worded in Decisions in play | decision, changed | Settlements to record, row 7; Decisions in play | Slices 10, 14 |
| D-244, the line of a waiting loop, a line for each missing thing, who makes or brings it, the hint on the camp's use | decision, changed | Settlements to record, rows 8 and 9; Decisions in play | Slices 11, 17, 18 |
| D-246, the time waited, what is missing, the loops that waited counted apart | decision, changed | Settlements to record, row 10; Decisions in play | Slices 7, 19 |
| D-1010, the map runs since the character last left the camp, and „Zatrzymaj” while waiting | decision, changed | Settlements to record, row 11 (the reconcile report names D-1010 as the entry) | Slices 5, 6 |
| D-329, what is missing in place of „Wejdzie: …” and the main button standing off | decision, changed | Decisions in play | Slices 4, 13, 14 |
| D-447, a waiting character looks as one at the camp, with a line and „Zatrzymaj” of its own and no „Wybierz mapę →” | decision, changed | Decisions in play | Slices 16, 17, 18 |
| D-389, the picture of the camp holds a waiting character | decision, changed | Decisions in play | Slice 16 |
| D-505, the tile of a waiting character | decision, changed | Decisions in play | Slice 14 |
| D-453 and D-460, a change of gear of a waiting character acts at once | decisions, changed | Decisions in play | Slices 5, 18 |
| D-462, the sentence of the loop does not stand at a waiting character | decision, changed | Decisions in play | Slice 18 |
| D-200 and D-492, a rank bought or taken back acts at once at a waiting character | decisions, changed | Decisions in play | Slices 5, 6 |
| D-546, a waiting loop closes with its practice alone | decision, changed | Decisions in play | Slices 5, 8 |
| D-985, a loop with „Czekaj na komplet” waits after a discard | decision, changed | Decisions in play | Slice 6 |
| D-180 and D-182, the switch in the section and in the plan of a new program | decisions, changed | Decisions in play | Slices 3, 12 |
| D-207, the save when a loop sets off after waiting | decision, changed | Decisions in play | Slices 6, 19 |

No invariant changes: each of those the task names still holds as written. An entry whose sentence a
test quotes on a line `decision:` takes that line with it in the step that writes the entry; the
sentences that change here and are quoted today are those of D-239 and D-241.

## Common to every stage of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator; send
  questions back to it, never to the human, and never start the next stage.
- Worktree, work from its root and in no other checkout: the task's worktree
- Branch: task/czekaj-na-komplet; task base: b36ae9aa2; product git rules: commit explicit paths
  (never `git add -A`), English messages in the style of the existing commits
  (`type(scope): :gitmoji: text`), do not push. Never use `git stash`.
- Frozen task: .runs/task-cycles/czekaj-na-komplet/task.md ; plan: .runs/task-cycles/czekaj-na-komplet/plan.md
  (read only the sections and passages this handoff names, unless your method says to read whole).
- A trust boundary is touched by this task (the saved game read from outside); no operation that
  cannot be undone.
- Do not read cycle.md or other files of the record directory unless this handoff names them.
- Name of your directory for working copies: .runs/review-slice1/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/review-slice1-report.md - it is the input of the
  cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.

## This computer (three sessions work on it at once)

- Never run the full gate or `npm test`; only the focused checks named for you.
- Every test run uses at most 2 test processes (`--test-concurrency=2`; never `--free 10` with 6).
  Before any test run or build at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and any larger batch of tests run through the shared queue, in the
  background: `python the shared queue script of this computer -- <command>` (a build or a small
  focused run may go through it too). Wait for a result with a loop on the output, not a fixed sleep.
- A browser: one at a time, only with at least 6 GB free, headless (no window). Close it after.
- node_modules is installed in the worktree.

## Working copies (word for word from the cycle's skill)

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
