# Handoff: executor of slice 13

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 13 — The card and the phone bar say what is missing

- **Goal:** On the card „Wyślij na wyprawę”, with „Czekaj na komplet” and a komplet not ready, the main button „Wejdź jako {imię} →” stands off, and right under it, before the note on a run, stands „Brakuje do kompletu: krzesiwo 1, jagoda 6.” in `text-secondary`, tied to the button for a reader of the screen by `aria-describedby`; „Wejdzie: …” above does not stand then. The numbers are how many the chest is short of, in the order of the list. In the phone bar „Wejdź →” stands off too, and the same sentence stands in the bar as a line of its own, tied to that button, beside the note „nie wykona n z m reguł”, which stays. With the komplet ready, or without the switch, both are as today. The warnings of a clipped plan stay. Nothing is queued: the character does not enter by itself once the things are there; the button works again. What is missing comes from `src/browser/sim/trip.ts`, brought by Slice 4. The sentence stands in the new file `src/browser/view/waiting-lines.ts`, listed in the table of files of `guidelines/coding-browser-module.md`, so that Slice 15 can use it. The shared button takes the identity of the element that describes it. The rule „The screen Mapy” of the styleguide says it. The test written first, in `tests/view/send-card-waiting.test.mjs`: with one thing missing the button is off, and the element its `aria-describedby` names holds the sentence. The walk, in both layouts, covers the card and the bar of point 3 of the task, which Slice 4 left to it.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/maps-phone-bar.tsx` · `src/browser/view/controls/react-button.tsx` · `src/browser/view/waiting-lines.ts` · `src/browser/maps-screen.css` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `tests/view/send-card-waiting.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `.claude/skills/loop2-play/SKILL.md:31-141` Start the game, Operate the game, Check the phone layout · `src/browser/maps-screen.css:560-760` the card · `src/browser/maps-screen.css:820-940` the phone bar · `src/browser/sim/trip.ts` · `src/browser/view/trip-lines.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:29-29` To do · Foundation entries, rows 1 and 11 · `foundations/decisions.md:12269-12291` D-329 · `foundations/decisions.md:12647-12665` D-1020
- **Model:** same — the shared button gets a new property, and the sentence has to hold in two layouts and for a reader of the screen
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/send-card-waiting.test.mjs tests/view/send-card.test.mjs tests/view/unusable-rules-card.test.mjs tests/view/entry-warnings.test.mjs tests/view/shared-controls.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk in the browser
- **Depends on:** Slice 4 · Slice 12 · Foundation entries, rows 1 and 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 11 — D-329, what is missing in place of „Wejdzie: …” and the main button standing off — D-329

## Notes

- Browser walk: one browser at a time, headless, at least 6 GB free, close it and the local start
  afterwards; use a free port.
- The entry of the card decision the foundation step added is D-1022 (narrows D-329); read it too.
  Find it by its heading in foundations/decisions.md.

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
- Name of your directory for working copies: .runs/executor-13/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-13-report.md - it is the input of the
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
