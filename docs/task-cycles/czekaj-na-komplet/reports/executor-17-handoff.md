# Handoff: executor of slice 17

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 17 — The card in Siedziba says what a character waits for

- **Goal:** The card of a waiting character in Siedziba holds, in this order: „Pętla: {mapa} · czeka na komplet od 2 godz. · domknięte {k}” with „Zatrzymaj”; a line for each missing thing in the order of the list „Zabierz”; the camp line „W obozie · robi: sznury” or why its work stands. The time waited counts from `sinceMs` of the loop to the moment Siedziba is drawn for (`nowMs`), in minutes below an hour and in whole hours, rounded down, from an hour on. A missing thing reads „krzesiwo 0 z 1 — robi Bartek”, „jagoda 4 z 10 — przynosi Celina”, or in `warning` „skóra wilka 0 z 1 — nikt tego nie robi ani nie przynosi”; the waiting character itself reads „robi sama”; „(praca stoi)” follows a name whose work stands and „(też czeka)” one whose loop waits; several read „robi Bartek, Dorota, przynosi Celina”. Where the camp uses the thing, a sentence stands at it: „obóz też tego używa — możesz ustawić „zostaw co najmniej 10””, or with none in the chest „obóz też tego używa — gdy rzecz będzie w skrzynce, ustaw „zostaw co najmniej 10””, with the number the komplet needs. Where the komplet is ready and the character ends its action, „komplet gotowy, kończy pracę” stands in place of the things. The data comes from `src/browser/sim/waited-things.ts`, brought by Slice 11; the words stand in `src/browser/view/waiting-lines.ts`, so that Slice 18 can use them, and the words of a time in one function that Slice 19 can use. Siedziba draws again when any of these lines changes, the hour of the time and a stop of another character's work included (`drawnOf` in `src/browser/view/headquarters.tsx`), and not otherwise. No line crosses its frame on a phone. The rule „The screen Siedziba” of the styleguide says it. The test written first, in `tests/view/waiting-card.test.mjs`: the lines of a character that waits for a flint and berries. The walk, in both layouts, with a composed game state, covers points 4 to 7, 9 and 10 of the task on the card, which Slices 5, 6 and 11 left to it: a loop that starts with waiting, waits after a run, is stopped while waiting, and sets off once the thing is there. The header comment of `src/browser/view/headquarters.tsx` (about lines 16-21) says that „Wybierz mapę →” stands on the card of a character in the camp; since Slice 16 a waiting character is at the camp and has none, so it says a character that can be sent.
- **Change:** `src/browser/view/waiting-lines.ts` · `src/browser/view/team-lines.ts` · `src/browser/view/team-cards.tsx` · `src/browser/view/headquarters.tsx` · `src/browser/headquarters.css` · `guidelines/styleguide-browser-view.md` · `tests/view/waiting-card.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `src/browser/headquarters.css:285-475` the cards of the team · src/browser/sim/waited-things.ts, made by Slice 11 · src/browser/sim/loop-state.ts, made by Slice 2 · `src/browser/view/character-status.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:30-50` To do · Foundation entries, rows 8 and 12 · `foundations/decisions.md:10789-10809` D-244
- **Model:** same — many wordings, and a screen that has to draw again exactly when one of them changes
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/waiting-card.test.mjs tests/view/team-lines.test.mjs tests/view/headquarters-screen.test.mjs tests/view/camp-lines.test.mjs tests/view/page-earning-loops.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser
- **Depends on:** Slice 11 · Slice 15 · Slice 16 · Foundation entries, rows 8 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Karta czekającej postaci ma wiersz na każdą brakującą rzecz; kto ją robi albo przynosi, gra bierze z programów, nie z bieżącej czynności. — D-244
- Settlements to record, row 9 — Gdy obóz używa brakującej rzeczy, karta podpowiada „zostaw co najmniej N”; gra sama nic nie odkłada. — D-244

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-244, the line of a waiting loop, a line for each missing thing, who makes or brings it, the hint on the camp's use — D-244
- Foundation entries, row 12 — D-447, a waiting character looks as one at the camp, with a line and „Zatrzymaj” of its own and no „Wybierz mapę →” — D-447

## Facts from earlier slices

- Slice 16 (50a6cf632) made `inCamp` count a waiting character; `takesPick` and the foot of the card
  ask separately whether it can be sent.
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
- Name of your directory for working copies: .runs/executor-17/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-17-report.md - it is the input of the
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
