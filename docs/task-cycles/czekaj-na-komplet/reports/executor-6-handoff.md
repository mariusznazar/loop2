# Handoff: executor of slice 6

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 6 — A waiting loop sets off in its minute

- **Goal:** In `passTogether` a character whose loop waits (an `EarningLoop` with `run: null` and `waiting: { mapId, seed, sinceMs }`, brought by Slice 5) lives the camp's minute, and its komplet is checked in its turn of that minute, in the team's order: between the landing of the action that ends in that minute and the pick of the next one, or in every minute where it does nothing. While an action goes on nothing is checked and nothing is remembered, so another character may take a thing and the first waits on. Where the komplet is ready the character takes the whole of it at once, leaves the camp as at the start of a loop (`leftCamp`), and its map run counts from the next minute, with full satiety, warmth, health and nature energy and the seed kept in `waiting`. The minute of the check still belongs to the camp. A loop that ends a map run earlier in the team's order of the same minute puts its loot down and takes its own things first. The backpack and the gear are those of that minute, so a rank bought or a change of gear changes the komplet. The start gives an event of its own, `loopSetOff` with the character's number, for the save of D-207, which Slice 19 hangs on it, and the pass keeps the chest before and after the start, which the report of Slice 7 counts. The check is skipped while neither the chest nor what the komplet is counted from has changed, so that long waiting stays cheap. The state after a catch-up, in one part or in many, is identical to that of the open game. The test written first, in `tests/sim/waiting-minutes.test.mjs`: the third thing reaches the chest and the character sets off with the whole komplet the next minute. The same file holds: two characters waiting for one thing that a third makes, and that a third brings; a komplet found during an action and whole to its end; one from which a thing is taken before the end; the same with the game saved in memory and passed on in the middle of that action. The walk of Slice 17 covers points 5 and 6 of the task.
- **Change:** `src/browser/sim/loop.ts` · `src/browser/sim/waiting-loop.ts` · `src/browser/sim/camp-minutes.ts` · `src/browser/sim/run.ts` · `tests/sim/waiting-minutes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · src/browser/sim/loop-state.ts, made by Slice 2 · `src/browser/sim/trip.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/types.ts:741-760` EarningLoop · `src/browser/sim/types.ts:920-972` Camp · `.runs/task-cycles/czekaj-na-komplet/task.md:31-41` To do · `.runs/task-cycles/czekaj-na-komplet/task.md:60-66` Acceptance criteria · Foundation entries, rows 1, 2, 10, 17, 19 and 21 · `foundations/decisions.md:10593-10615` D-239 · `foundations/decisions.md:10617-10641` D-240 · `foundations/decisions.md:10951-10995` D-247 · `foundations/decisions.md:11123-11134` D-1002 · `foundations/decisions.md:11149-11166` D-1004 · `foundations/decisions.md:7323-7334` D-1010 · `foundations/decisions.md:10571-10587` D-985 · `foundations/decisions.md:4137-4207` D-207 · `foundations/invariants.md:1178-1186` catch-up-state · `foundations/invariants.md:1188-1196` catch-up-minutes · `foundations/invariants.md:1008-1016` trip-transfer · `foundations/invariants.md:176-185` simulation-randomness · `foundations/glossary.md:99-103` at the camp · `tests/sim/camp-together.test.mjs` · `tests/sim/camp-fixture.mjs`
- **Model:** strongest — the order of one shared minute decides whether a closed game gives the same state as an open one
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/waiting-minutes.test.mjs tests/sim/waiting-loop.test.mjs tests/sim/camp-minutes.test.mjs tests/sim/camp-together.test.mjs tests/sim/camp-return.test.mjs tests/sim/loop.test.mjs tests/sim/catch-up.test.mjs tests/sim/chest-discard.test.mjs tests/sim/simulation-randomness.test.mjs tests/view/clock.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 1, 2, 10, 17, 19 and 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Czekająca postać kończy czynność w toku, a komplet sprawdza się od nowa w minucie jej końca; gra nie pamięta, że był gotowy. — D-239
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179
- Settlements to record, row 11 — Po czekaniu liczą się tylko przejścia od ostatniego wyjścia z obozu, a „Zatrzymaj” w czasie czekania nie zmienia stanu postaci. — D-1010

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 2 — D-239, the sentence on the next map run and a sentence on finishing the action under way — D-239
- Foundation entries, row 10 — D-1010, the map runs since the character last left the camp, and „Zatrzymaj” while waiting — D-1010
- Foundation entries, row 17 — D-200 and D-492, a rank bought or taken back acts at once at a waiting character — D-200
- Foundation entries, row 19 — D-985, a loop with „Czekaj na komplet” waits after a discard — D-985
- Foundation entries, row 21 — D-207, the save when a loop sets off after waiting — D-207

## Facts from earlier slices

- Slice 5 (b7d5a3fec) made the waiting loop, `src/browser/sim/waiting-loop.ts` included, and also
  changed `src/browser/sim/camp-minutes.ts` so that a character that began waiting after a completed
  map run lives at the camp with the right satiety and nature energy. Its report, which you may read:
  .runs/task-cycles/czekaj-na-komplet/reports/executor-5-report.md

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
- Name of your directory for working copies: .runs/executor-6/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-6-report.md - it is the input of the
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
