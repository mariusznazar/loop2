# Handoff: executor of slice 16

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 16 — A waiting character looks as one at the camp

- **Goal:** In the view a character whose loop waits (`runOfLoop` of `src/browser/sim/loop-state.ts` gives no run) is at the camp: `inCamp` in `src/browser/view/character-status.ts` says so and `statusLine` gives its line „W obozie · robi: …” or why its work stands; it sits by the campfire on the picture of Siedziba; its card there has no green frame, and neither the card nor the screen Postać has the green dot. It still has a loop: it takes no pick on the card „Wyślij na wyprawę” and is not the first pick there, it has no „Wybierz mapę →” in Siedziba or on the screen Postać, and the tutorial does not take it for a character that can be sent, so the users of `inCamp` that mean „can be sent” (`takesPick`, `visitLets` of the tutorial, the foot of the card) ask that too. The lines on what it waits for come with Slices 17 and 18; until then its loop line reads „Pętla: {mapa} · czeka na komplet”. The test written first, in `tests/view/waiting-character.test.mjs`: a waiting character is at the camp and takes no pick. The walk, in both layouts, covers the picture, the frame and the dot of point 11 of the task.
- **Change:** `src/browser/view/character-status.ts` · `src/browser/view/camp-picture.ts` · `src/browser/view/send-lines.ts` · `src/browser/view/team-cards.tsx` · `src/browser/view/tutorial-tracker.ts` · `src/browser/view/character-screen.tsx` · `tests/view/waiting-character.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `src/browser/view/tutorial-tracker.ts:270-310` visitLets · src/browser/sim/loop-state.ts, made by Slice 2 · `src/browser/view/camp-lines.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:51-54` To do · Foundation entries, rows 4, 12 and 13 · `foundations/decisions.md:12634-12646` D-1015
- **Model:** same — each user of the one question has to be told apart into being at the camp and being free to go
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/waiting-character.test.mjs tests/view/camp-picture.test.mjs tests/view/send-lines.test.mjs tests/view/headquarters-screen.test.mjs tests/view/character-screen.test.mjs tests/view/tutorial-tracker.test.mjs tests/view/tutorial-headquarters.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser
- **Depends on:** Slice 6 · Slice 14 · Foundation entries, rows 4, 12 and 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — glossary „at the camp”
- Foundation entries, row 12 — D-447, a waiting character looks as one at the camp, with a line and „Zatrzymaj” of its own and no „Wybierz mapę →” — D-447
- Foundation entries, row 13 — D-389, the picture of the camp holds a waiting character — D-389

## Facts from earlier slices

- D-447 says that the tutorial steps of D-520 do not stand at a waiting character and, in its
  *Verification*, that no test holds it. Your test should hold it; leave the *Verification* field, the
  return step corrects it.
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
- Name of your directory for working copies: .runs/executor-16/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-16-report.md - it is the input of the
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
