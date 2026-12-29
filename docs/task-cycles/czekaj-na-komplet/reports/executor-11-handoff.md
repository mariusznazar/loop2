# Handoff: executor of slice 11

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 11 — Who makes or brings a missing thing, and whether the camp uses it

- **Goal:** A new file `src/browser/sim/waited-things.ts` answers, for a character whose loop waits, one entry for each thing missing from its komplet, in the order of the list „Zabierz”: the item, how many the chest has, how many the komplet needs, who makes it, who brings it and whether the camp uses it; none where the komplet is ready. It reads programs, never what a character does at that moment. Makes: a character at the camp, the waiting one included, whose camp program holds a rule „Wytwórz” of that item that the character can carry out, with whether its work stands (a stop in the camp's entry). Brings: another character in a loop whose program has the item on its list „Wynieś”, with whether that loop waits too. Both in the team's order; a character that makes and brings stands only among those who make. The camp uses the thing where a character at the camp has a rule that takes it from the chest or wears it — eats it, burns it, takes it as an ingredient, or lights with it, the flint, the lantern and the sticks of a lighting included — or, for food, where a character with no camp program is at the camp; it is said only where „zostaw co najmniej N” of the item is below the number in the komplet, and with that number. The file is listed in the table of files of `guidelines/coding-simulation-module.md`. The test written first, in `tests/sim/waited-things.test.mjs`: a flint nobody makes, one a character makes, and berries another loop brings. The view shows it from Slice 17, whose walk covers points 7 and 10 of the task.
- **Change:** `src/browser/sim/waited-things.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/waited-things.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · src/browser/sim/loop-state.ts, made by Slice 2 · `src/browser/sim/trip.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/chest-leave.ts` · `src/browser/sim/types.ts:84-175` Action · `src/browser/sim/types.ts:920-972` Camp · `.runs/task-cycles/czekaj-na-komplet/task.md:39-50` To do · Foundation entries, rows 1 and 8 · `foundations/decisions.md:10789-10809` D-244 · `foundations/decisions.md:11149-11166` D-1004 · `foundations/decisions.md:11168-11181` D-1007 · `foundations/decisions.md:11183-11194` D-1008 · `foundations/decisions.md:7611-7625` D-1016 · `foundations/glossary.md:99-103` at the camp · `tests/sim/camp-fixture.mjs` · `tests/sim/camp-pick.test.mjs`
- **Model:** same — every action of the camp has to be sorted by what it takes, the lightings included
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/waited-things.test.mjs tests/sim/camp-pick.test.mjs tests/sim/camp-programs.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries, rows 1 and 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179
- Settlements to record, row 8 — Karta czekającej postaci ma wiersz na każdą brakującą rzecz; kto ją robi albo przynosi, gra bierze z programów, nie z bieżącej czynności. — D-244
- Settlements to record, row 9 — Gdy obóz używa brakującej rzeczy, karta podpowiada „zostaw co najmniej N”; gra sama nic nie odkłada. — D-244

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 8 — D-244, the line of a waiting loop, a line for each missing thing, who makes or brings it, the hint on the camp's use — D-244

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
- Name of your directory for working copies: .runs/executor-11/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-11-report.md - it is the input of the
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
