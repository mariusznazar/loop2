# Handoff: executor of slice 14

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 14 — „Puść w pętlę”, the tile and the judging of a waiting program

- **Goal:** On the card, with „Czekaj na komplet” and a komplet not ready, „Puść w pętlę” works and beside it stands „Komplet nie jest gotowy: postać zacznie od czekania w obozie.”. The tile of a character whose loop waits stands muted with „Pętla: {mapa} · czeka na komplet” and takes no pick, as any character in a loop. Under the result of a judging made with the whole komplet (`wholeTake` of `Judging`, brought by Slice 10), also one of „Puść w pętlę”, stands „Oceniono z pełnym kompletem, bo postać na niego czeka.”, and where the chest lacks something of the komplet now, after it „Dziś brakuje: krzesiwo 1.”, counted from the chest at each drawing and not kept with the result. Beside the mark „szczelny” the note „oceniono z zapasem, którego dziś nie ma w skrzynce” does not stand for such a program, and the mark stays; this comes from the mark of Slice 10. Without the switch all of it is as today. What is missing comes from `src/browser/sim/trip.ts`, and its words from `src/browser/view/waiting-lines.ts`, brought by Slice 13. The rule „The screen Mapy” of the styleguide says it. The slice also makes the main button „Wejdź jako {imię} →” seen whole in a window of 1280 × 720 with three characters and a list of rules the character will not carry out: its bottom edge stands at about 878 px today and has to stand at or above 720 px. It tries only smaller tiles and smaller gaps, by roles of design tokens, with the touch target kept in the phone layout. Where only a rebuild of the card would do it, the look stays as it is, and the report of the slice gives the measured height and says so, for the request. The test written first, in `tests/view/send-card-loop-waiting.test.mjs`: the sentence beside „Puść w pętlę” stands with a thing missing and not with the komplet ready. The walk, in both layouts, covers the button „Puść w pętlę” of point 4, the tile of point 11, and points 12 and 15 of the task, of which Slice 10 left point 12 to it.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/judging-lines.ts` · `src/browser/view/judging-result.tsx` · `src/browser/view/waiting-lines.ts` · `src/browser/maps-screen.css` · `guidelines/styleguide-browser-view.md` · `tests/view/send-card-loop-waiting.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `src/browser/maps-screen.css:560-760` the card · `src/browser/sim/trip.ts` · `src/browser/view/send-lines.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:30-30` To do · `.runs/task-cycles/czekaj-na-komplet/task.md:51-58` To do · Foundation entries, rows 5-7, 11 and 14 · `foundations/decisions.md:10737-10787` D-243 · `foundations/decisions.md:15198-15247` D-440 · `foundations/decisions.md:12515-12526` D-505 · `foundations/decisions.md:12634-12646` D-1015
- **Model:** same — several lines of one card have to agree, and the height is found by measuring, not by a pattern
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/send-card-loop-waiting.test.mjs tests/view/send-card-waiting.test.mjs tests/view/send-card.test.mjs tests/view/send-lines.test.mjs tests/view/judging-lines.test.mjs tests/view/unusable-rules-card.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser with the measured height of the button
- **Depends on:** Slice 6 · Slice 10 · Slice 13 · Foundation entries, rows 5-7, 11 and 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — „Puść w pętlę” bez kompletu zaczyna pętlę od czekania. — D-243
- Settlements to record, row 6 — Ocena liczy z pełnym kompletem, a brakująca sztuka ma zwykłe liczby swojego rodzaju. — D-439
- Settlements to record, row 7 — Znak „szczelny” nie gaśnie, gdy w skrzynce brakuje rzeczy z kompletu. — D-440

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-243, „Puść w pętlę” starting with waiting, and what its judging takes — D-243
- Foundation entries, row 6 — D-439, the sentence worded in Decisions in play, its Rationale and its rejected way — D-439
- Foundation entries, row 7 — D-440, the sentence worded in Decisions in play — D-440
- Foundation entries, row 11 — D-329, what is missing in place of „Wejdzie: …” and the main button standing off — D-329
- Foundation entries, row 14 — D-505, the tile of a waiting character — D-505

## Notes

- Browser walk: one browser at a time, headless, at least 6 GB free, close it and the local start
  afterwards; use a free port.
- The card decision added by the foundation step is D-1022 (narrows D-329); slice 13 (13442fb01) built
  the missing-things sentence in `src/browser/view/waiting-lines.ts`.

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
- Name of your directory for working copies: .runs/executor-14/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-14-report.md - it is the input of the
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
