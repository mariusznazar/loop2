# Handoff — correction 1, part 1: the Polish plural of the units after a number, at the source (task `czary-maga`)

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`).

## What you make
- A correction after the human's remarks on the open request https://github.com/mariusznazar/loop2/pull/191: `make-change`, variant "a correction for the human's remarks": read `.the-way/task-cycle/change/SKILL.md` whole (its row for a correction: the human's remarks bind; the report holds each remark as made, and how). The remarks, word for word (also in `.runs/task-cycles/czary-maga/reports/correction-1-remarks.md`; the full path `.runs/task-cycles/czary-maga/reports/correction-1-remarks.md`):

```text
Uwagi doradcy dnia w imieniu Mariusza

Fix or let through — rozstrzygnięcia (jedna runda poprawek):

1. **Item 1 (parts checked only on composed states, one browser): let through, no task.** The whole road of the club from making to mending was walked on the built game at two widths and the rules are held by tests; nothing is known to be wrong.

2. **Item 2:**
   - **(a) „teraz 4 ciosów" — fix in this request.** A wrong Polish plural is a visible defect; fix it at its source — the display of the unit after a number for every branch (Polish plural forms: 1 cios, 2–4 ciosy, 5+ ciosów, and the same for the other units), with a test.
   - **(b) the two opacities of the glow with no source — fix in this request, at the source.** The values chosen by looking at the built game stand (a detail of look in an accepted direction). Add to the styleguide rule about sources the kind „chosen by looking at the built game", naming the screenshots, and give the two values that source.
   - **(c) the thin margin of Las against Skraj lasu — let through.** Nothing is wrong today; if a later change flips the order, the measurement of that cycle shows it.
   - **(d) the two oddities outside the task — fix in this request:**
     - in combat „Załóż — Tłuk" reads „już założone" while the other rows read „trwa walka": make the reason agree with the other rows (the combat reason first);
     - after „Zakończ" on an unfinished run the chest stayed empty although the backpack held a club and a rope: check against the decisions what should happen to the backpack after „Zakończ" on an unfinished run. If a decision says the backpack is lost, leave it and name that decision in the description; if not, it is a defect — fix it with a test.

3. **Minor findings M-1 and M-2 (Verification of D-150 and the `tests:` clause of D-145 claim tests that do not hold them) — fix in this request:** give the test the `decision: D-150` line, and for D-145 either add the tests of „Odnów — Tłuk" with an empty hand and with another item in the hand, or correct the clause to what the tests hold (prefer the tests).

You accept by merging (3–11): accepted.


```

- **Your part is only part 1 below**; two other agents make the other parts one after another on this branch (never at the same time as you).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of your part: `1a21bc9aaad7f34541f1293502fb78ae4f8cb15d`** (confirm with `git rev-parse HEAD`). Pinned the-way: its `.the-way` (`45802dc2`). The worktree's `node_modules` is a directory junction to the main checkout's; never remove it recursively. Do not push (the orchestrator pushes after the human's signal).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own. Commit before you return. Do the work yourself; dispatch no subagent.
- Report: `.runs/task-cycles/czary-maga/reports/correction-1a-report.md` (its name begins with the role; what `SKILL.md` section 6 gives, each remark of your part as made and how it was met, with **Unread material:** and **Searches not found or unclear:**, each or `none`). Return the status, the commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/corr-1a/`. `cycle.md` and the other files of the record directory are not yours to read, except those this handoff names.
- **Never run the product's full gate** (`npm test`, `python -B scripts/test.py` with no file argument): the human asked that none starts before a signal; the final gate is the CI run on the request. Run focused checks: `npm run build` then `node scripts/test-node-file.mjs <file>`; `python -B scripts/test.py <file>` (one file); the foundation check `python -B .the-way/elements/common/foundation_check.py`; the instruction-files check `python -B .the-way/instruction-files/check_instructions.py` (0 errors, 0 warnings must stay); the test of the rule of size `python -B scripts/test.py tests/quality/test_function_and_file_size.py` where you add to large code; every new test file under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical) and `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` must pass. A command that may run longer than four minutes runs in the background.
- When you write a handoff text or run a shell command, never put backticks inside a double-quoted or unquoted shell string or heredoc (the shell would run them as commands).

## Working copies (word for word from the process)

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

## Your part (1): remark 2(a)
Fix the wrong Polish plural of the unit shown after a number — „teraz 4 ciosów” — **at its source**: the display of the unit after a number **for every branch** of the character skills (Polish plural forms: 1 cios, 2–4 ciosy, 5 and more ciosów, and the same for the other units), **with a test**, on the screens „Postać” and „Wiedza”.
- Find every unit the data of the branches carry (`src/browser/sim/data/skills.ts`: the `unit` of each branch preview, the existing branches and the nine new ones), and how the views make the text (`src/browser/view/character-skills.ts`, `src/browser/view/knowledge-lines.ts`, and any shared helper). Today a unit is one constant per branch (the task's Q8 point 3). Units that do not inflect (an abbreviation such as „min”, „szt.”, the genitive „energii natury”) stay as they are; the inflecting ones (cios, obrażenie, krok…) get their three Polish forms (one, few, many) in the data (D-18: the game's content and numbers stand in data files) and the view picks the form by the number by the Polish rule (1 → the singular; 2, 3, 4 except 12, 13, 14 and their kin 22–24… → the plural few; the rest → the plural many; read the rule carefully and test the edges: 0, 1, 2, 4, 5, 11, 12, 14, 21, 22, 25 as the values reach the screens). Choose the shape of the data and of the helper by the guidelines (`coding-content-data.md`, `coding-browser-module.md`); name the shape and the way rejected in the report.
- Tests: a test of the helper by the rule (the edges above) and a case on each screen (the new branches: „Dłuższa otulina” 60 → 80 → 100 min, „Tańsza otulina” 25 → 20 → 15 energii natury, „Mocniejsza iskra” 6 → 8 → 10 → 12 obrażeń/obrażenia…, „Dalsze wyczucie” 2 → 3 → 4 kroki/kroków, „Szersze wyczucie” 1 → 2 → 3 szt., „Głębsza odnowa” 4 → 6 → 8 → 10 ciosów/ciosy; and the branches that stood before); `tests/view/spell-trees.test.mjs` and the existing tests of the screens that pin a unit text follow (change their expectations only where the plural form changes the text, naming the cause in the remark).
- The foundation: the rule of the unit is stated in the decisions of the screens (read D-199 and D-416 whole in `foundations/decisions.md`, and D-379 where it names the unit): do NOT write or change decisions yourself (the cycle's return step repeated after the correction writes them); name in your report each sentence of a decision this change makes untrue or incomplete, so that the return step can correct it.
- Read: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (the screens Postać and Wiedza; whole), `src/browser/AGENTS.md`; the task passage on units: `.runs/task-cycles/czary-maga/task.md` lines 133-141 (Q8, points 2 and 3); every file you change, whole, before you change it.

## What you return
The report as above. A remark you cannot meet (a decision forbids it, or its meaning is unclear) is returned as `questions` with the question, the decision's words and your recommendation. Where a change alters what a screen shows, read `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` and check the screen in the running game (screenshots shown to the human go where `ui_check.md` says).
