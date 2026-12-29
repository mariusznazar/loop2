# Handoff: executor of slice 15

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 15 — „Restart” says what is missing

- **Goal:** Where the program of the map run's copy holds „Czekaj na komplet” and the komplet is not ready, „Restart” stands off in all three places, and what is missing is said as „Brakuje do kompletu: krzesiwo 1, jagoda 6.”: in the header of the map run and in the window of its end the sentence stands under the button in `text-secondary`, tied to it by `aria-describedby`; in the menu „⋯” of the phone the action stands off and the sentence is the line of text right after it, tied to the action the same way. The things in the map run under way are not in the chest and do not count; the switch and the list are those of the copy, so an edit of the copy counts at once. With the komplet ready or without the switch all three are as today, the warnings of an entry included. What is missing comes from `src/browser/sim/trip.ts`, brought by Slice 4, and its words from `src/browser/view/waiting-lines.ts`, brought by Slice 13 with the property of the shared button that names the describing element. A focus given to „Restart” after the window closes does not fall to the page where „Restart” stands off. The rule „The screen of a map run” of the styleguide says it. The test written first, in `tests/view/restart-waiting.test.mjs`: „Restart” of the header is off with its sentence, and works once the thing is in the chest. The walk, in both layouts, covers „Restart” of point 3 of the task, which Slice 4 left to it.
- **Change:** `src/browser/view/run-header.tsx` · `src/browser/view/end-window.tsx` · `src/browser/view/run-screen.tsx` · `src/browser/view/controls/react-more-menu.tsx` · `src/browser/run-screen.css` · `guidelines/styleguide-browser-view.md` · `tests/view/restart-waiting.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `src/browser/run-screen.css:228-300` the header · `src/browser/run-screen.css:675-700` the buttons of the window · src/browser/view/waiting-lines.ts, made by Slice 13 · `src/browser/sim/trip.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:29-29` To do · Foundation entries, row 1 · `foundations/decisions.md:10300-10320` D-179 · `foundations/decisions.md:10483-10504` D-188
- **Model:** same — three places with two layouts, and the focus of a button that can stand off
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/restart-waiting.test.mjs tests/view/run-header.test.mjs tests/view/run-header-phone.test.mjs tests/view/end-window.test.mjs tests/view/end-window-game.test.mjs tests/view/run-screen.test.mjs tests/view/shared-controls.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser
- **Depends on:** Slice 14 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179

## Notes

- Browser walk: one browser at a time, headless, at least 6 GB free, close it and the local start
  afterwards; use a free port.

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
- Name of your directory for working copies: .runs/executor-15/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-15-report.md - it is the input of the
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
