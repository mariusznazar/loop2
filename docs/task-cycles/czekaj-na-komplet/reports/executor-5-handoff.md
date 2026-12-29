# Handoff: executor of slice 5

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 5 — An earning loop that waits: its shape, its start, its stop and its closing

- **Goal:** `EarningLoop` is a union: with a run, exactly the shape of today; or `run: null` with `waiting: { mapId, seed, sinceMs }`, the map, the seed of the next map run and the real moment from which it waits, `runNumber` being then the number of the next map run. `runOfLoop` and `mapOfLoop` of `src/browser/sim/loop-state.ts` read both. „Puść w pętlę” with „Czekaj na komplet” and a komplet not ready begins a loop that waits from that moment with `runNumber` 1: the character stays at the camp with its satiety, nature energy and action under way, takes nothing, and the program is assigned as at any start. At the end of a map run that does not stop the loop, a death that does not stop it included, the loot goes to the chest first; then the next map run begins at once as today, or the loop waits from the moment of that minute, with the seed the next run would have had, and the character is at the camp from the next minute, in the satiety and nature energy the camp's entry gives by today's rules. The count of map runs one after another without a death is not touched by waiting. A waiting loop works at the camp in each minute as any character at the camp (in `passTogether` its place is the camp); that it sets off once the komplet is found comes with Slice 6, so until then it waits on. „Zatrzymaj” while waiting works at once and pays the practice gathered, „Odbierz” likewise, with the camp's entry, gear and backpack untouched. In `src/browser/sim/gear.ts` a waiting character is at the camp: a change of gear acts at once, marks no changed slot, and what it takes off goes to the chest. A reset of „Mapy” closes a waiting loop with its practice alone and returns no gear and no backpack. The komplet is what `src/browser/sim/trip.ts` from Slice 4 gives; without the switch nothing differs from today. The test written first, in `tests/sim/waiting-loop.test.mjs`: a loop with one of three things missing does not begin a map run and leaves the other two in the chest. New code may stand in the new file `src/browser/sim/waiting-loop.ts`, listed in the table of files of `guidelines/coding-simulation-module.md`; `loop.ts` stays under 800 code lines and each function under 200. Until Slice 9 the strict load refuses a document with a waiting loop. The view shows waiting from Slices 16 and 17 on; the walk of Slice 17 covers point 4 and point 5 of the task.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/loop-state.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/waiting-loop.ts` · `src/browser/sim/gear.ts` · `src/browser/sim/closed-outings.ts` · `src/browser/sim/saved-game.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/waiting-loop.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts:1775-1845` earningLoop, earningLoops · `src/browser/sim/trip.ts` · `src/browser/sim/camp-state.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:30-41` To do · Foundation entries, rows 1-5 · Foundation entries, rows 10, 15, 17 and 18 · `foundations/decisions.md:10593-10615` D-239 · `foundations/decisions.md:10643-10686` D-241 · `foundations/decisions.md:10737-10787` D-243 · `foundations/decisions.md:10811-10847` D-245 · `foundations/decisions.md:10506-10523` D-189 · `foundations/decisions.md:4597-4613` D-546 · `foundations/decisions.md:7323-7334` D-1010 · `foundations/decisions.md:15343-15354` D-453 · `foundations/decisions.md:15476-15489` D-460 · `foundations/invariants.md:1378-1386` loop-practice-payment · `foundations/invariants.md:1008-1016` trip-transfer · `foundations/glossary.md:99-103` at the camp · `foundations/glossary.md:230-234` earning loop · `foundations/decisions.md:4551-4563` D-1011
- **Model:** strongest — it gives the loop a second state that every function of the loop, the gear and the closing has to treat rightly
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/waiting-loop.test.mjs tests/sim/loop.test.mjs tests/sim/loop-record.test.mjs tests/sim/gear-acts.test.mjs tests/sim/gear-transfer.test.mjs tests/sim/closed-outings.test.mjs tests/sim/reset-scope.test.mjs tests/sim/camp-return.test.mjs tests/sim/catch-up.test.mjs tests/sim/saved-game.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 1-5 · Foundation entries, rows 10, 15, 17 and 18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Czekająca postać kończy czynność w toku, a komplet sprawdza się od nowa w minucie jej końca; gra nie pamięta, że był gotowy. — D-239
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 4 — „Puść w pętlę” bez kompletu zaczyna pętlę od czekania. — D-243
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179
- Settlements to record, row 11 — Po czekaniu liczą się tylko przejścia od ostatniego wyjścia z obozu, a „Zatrzymaj” w czasie czekania nie zmienia stanu postaci. — D-1010

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 2 — D-239, the sentence on the next map run and a sentence on finishing the action under way — D-239
- Foundation entries, row 3 — D-241, the first sentence and the sentence on every game state — D-241
- Foundation entries, row 4 — glossary „at the camp”
- Foundation entries, row 5 — D-243, „Puść w pętlę” starting with waiting, and what its judging takes — D-243
- Foundation entries, row 10 — D-1010, the map runs since the character last left the camp, and „Zatrzymaj” while waiting — D-1010
- Foundation entries, row 15 — D-453 and D-460, a change of gear of a waiting character acts at once — D-453
- Foundation entries, row 17 — D-200 and D-492, a rank bought or taken back acts at once at a waiting character — D-200
- Foundation entries, row 18 — D-546, a waiting loop closes with its practice alone — D-546

## Facts from earlier slices

- Slice 2 made `src/browser/sim/loop-state.ts`; its `mapOfLoop` reads `loop.run.mapId`, so it has to
  read `waiting.mapId` for a waiting loop. The „czeka na komplet” branch of `loopLine` and
  `stateOutsideCamp` is untested until a waiting loop exists; test it where your files reach it.
- Slice 4 changed `src/browser/sim/tutorial.ts` too: a send that starts no run changes nothing.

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
- Name of your directory for working copies: .runs/executor-5/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-5-report.md - it is the input of the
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
