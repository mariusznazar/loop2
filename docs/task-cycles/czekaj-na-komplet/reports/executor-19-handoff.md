# Handoff: executor of slice 19

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 19 — The report after an absence, and the save when a loop sets off

- **Goal:** The line of a loop in the report reads, where its `waited` of Slice 7 stands, „480 min · czekała na komplet 3 godz., brakuje: krzesiwo 1 · skrzynka: …”, without „, brakuje: …” where the loop did not wait at the end of the absence; the time in minutes below an hour and in whole hours, rounded down, by the function `src/browser/view/waiting-lines.ts` has since Slice 17. The rest of the line stays, and the line of the work at the camp stays under it. The sentence over the tabs counts apart the loops that waited the whole absence (`waited.minutes` equal to the line's minutes): „Bez ciebie 1 pętla czekała na komplet, 2 chodziły bez przeszkód.”, in the order: the loops that stopped, that waited, that went; each count declined, a part of zero left out, the noun „pętla” only at the first part, and the colours of the sentence as today. `src/browser/view/state-store.ts` saves the game also at the event `loopSetOff`, by which the simulation says since Slice 6 that a loop set off after waiting. The rule „The screen Siedziba” of the styleguide says it where it names the report. The test written first, in `tests/view/waiting-report.test.mjs`: the line and the sentence of the examples above. The walk, in both layouts, with a composed game state whose save is hours old, covers point 13 of the task, which Slice 7 left to it, and the reload of a waiting loop of point 14.
- **Change:** `src/browser/view/away-report.ts` · `src/browser/view/state-store.ts` · `src/browser/view/waiting-lines.ts` · `guidelines/styleguide-browser-view.md` · `tests/view/waiting-report.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/sim/types.ts:760-790` AwayReportLine · `tests/view/camp-saving.test.mjs` · `.runs/task-cycles/czekaj-na-komplet/task.md:56-57` To do · Foundation entries, rows 9 and 21 · `foundations/decisions.md:10849-10949` D-246 · `foundations/decisions.md:11196-11209` D-1009
- **Model:** same — the declined counts have three parts in every combination, and the save has a trigger of its own
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/waiting-report.test.mjs tests/view/away-report.test.mjs tests/view/camp-report.test.mjs tests/view/page-headquarters-report.test.mjs tests/view/state-store.test.mjs tests/view/camp-saving.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser
- **Depends on:** Slice 7 · Slice 9 · Slice 18 · Foundation entries, rows 9 and 21

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Raport podaje czas czekania i liczy osobno pętle, które czekały całą nieobecność. — D-246

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-246, the time waited, what is missing, the loops that waited counted apart — D-246
- Foundation entries, row 21 — D-207, the save when a loop sets off after waiting — D-207

## Facts from earlier slices

- Slice 9 bound `waited.missing` as possibly an empty list (the loop waits only for its character's
  action to end): leave „brakuje” out then.
- Slice 6 and 7: the report's chest change already counts what was taken at a setting off.
- Browser walk: one browser at a time, headless, at least 6 GB free, close it and the local start
  afterwards; use a free port. A composed chest needs a `chestPieces` entry for a piece-by-piece item.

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
- Name of your directory for working copies: .runs/executor-19/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-19-report.md - it is the input of the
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
