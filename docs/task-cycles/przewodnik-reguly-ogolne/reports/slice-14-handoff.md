# Handoff

The person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. You ask questions of the orchestrator only through your report (status `questions`); you do not ask the human.

- Worktree (work only here): ``, branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`. Run the-way's scripts from that root as `.the-way/<path>`.
- Method: read `.the-way/task-cycle/change/SKILL.md` (`make-change`) whole, in the variant named below, and a file it names only when the step or variant that names the file comes. The product's `AGENTS.md` (loaded in your context) rules apply: read `guidelines/coding.md` before changing product code, `guidelines/testing.md` before changing a test, `guidelines/styleguide-browser-view.md` before changing a file of `browser-view` (a slice's *Read* says in which ranges), `src/browser/AGENTS.md` for `src/browser/`.
- Frozen task: `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (Polish; sha256 86445e30426f). Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`. No spec. Read of the task and plan: only what your *Read* names.
- Answers of step 4: trust boundary: no; irreversible operation: no. No screen changes look or behaviour; no walk through the running product is needed.
- **Held back by the human's launch message: the full gate.** Run no `npm test` without a file and no other full gate until the orchestrator tells you the start signal has come. Focused checks named in your *Checks* are yours to run. A check that needs `npm ci` — run it once in the worktree, as the product's rules give, only where your *Checks* name it.
- Commit your work in the worktree, by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), messages in English in the style of the repository's history (`git log --oneline -10`). Never force-push; do not push.
- `cycle.md` and the other files of `.runs/task-cycles/przewodnik-reguly-ogolne/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository.

Remove each copy before you return (`git worktree remove --force`, then `git worktree prune`, for a worktree; a directory by its full path written out, never through a shell variable), keep in `reports/` beside your report what it needs, and state in the report where each copy stood and that it was removed; name any remainder with its full path and reason.

The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it in full to the path below. Its sections include **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), and, under `make-change`, your own-work check, **Other places that state what changed** and, for a fix, **Defects left uncorrected**. Return: status, commits, a one-line check result naming what failed or did not run, and the report's path.

## This dispatch

Stage: the executor of slice 14 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-14/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-14-report.md`. Base of the slice: `8c4d53ed`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 14 — Siedziba: `tests/view/headquarters-screen.test.mjs` and the comments of its stylesheets

- **Goal:** Each line `decision:` of `tests/view/headquarters-screen.test.mjs` that quotes a sentence
  *Foundation entries* or Slice 4 changed or moved quotes it where it now stands: D-44's first sentence
  up to „are destructive buttons” the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds; D-44's paragraph on the tile of a slot
  and the buttons of kinds of their own in its new wording; the frame of the card and the dot „●” in
  D-447; D-502's sentence on „Drużyna” in its new wording. The test at `:2210` loses its line
  `decision: D-39` on „Odbierz” and gets a line `decision: D-246` that quotes, from the start of its
  sentence, D-246's words „with „Odbierz” in `positive` where practice waits”, and its line at `:2209`
  quotes D-44's sentence of the kind „the button in `positive` has its text in `positive` at rest and
  under the pointer (D-39)” in the wording Slice 4 gave it. The comments that cite the styleguide's
  sections „The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” — at the
  plan's base `tests/view/headquarters-screen.test.mjs:1744-1745` and `:1800-1801`,
  `src/browser/headquarters.css:239`, `src/browser/credits.css:58` and `src/browser/over-screen.css:2-4`
  — name the place where the cited rule now stands: „The screen Siedziba”, a general rule or a
  decision, as the styleguide now gives it. No test is removed or weakened: only comments change.
  At the plan's base the lines `decision:` are `:726`, `:1584`, `:1747`, `:2209`, `:2210`, `:2364`,
  `:2366`.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `src/browser/headquarters.css` ·
  `src/browser/credits.css` · `src/browser/over-screen.css`
- **Read:** `tests/view/headquarters-screen.test.mjs:715-735` ·
  `tests/view/headquarters-screen.test.mjs:1575-1590` ·
  `tests/view/headquarters-screen.test.mjs:1735-1810` ·
  `tests/view/headquarters-screen.test.mjs:2195-2220` ·
  `tests/view/headquarters-screen.test.mjs:2355-2375` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:49-49` To do, item 6, the button
  in positive · `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5230-5252` D-44 · `foundations/decisions.md:5005-5031` D-447 ·
  `foundations/decisions.md:11765-11785` D-502 · `foundations/decisions.md:10215-10338` D-246 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/headquarters-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/headquarters-screen.test.mjs` · `npm ci` (once; the worktree has no `node_modules`), then
  `npm test -- tests/view/headquarters-screen.test.mjs`, which builds and runs this one file through
  the real stylesheets
- **Depends on:** Slice 13

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Lista przycisków niszczących widoku gry — „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Zacznij od zera”, „Odrzuć” pytania „Zapisać, odrzucić, wrócić?”, „Usuń z regułami”, „Usuń warunek” i „Usuń nawias” — stoi cała w decyzji własnego pytania „Which buttons of the browser view are destructive?”, z częścią *Rationale* D-44 o przyciskach niszczących i przykładami z jej *Verification*, a D-44 zostaje przy rodzaju przycisku niszczącego i jego wyglądzie.


## Orchestrator's notes for this slice

- State of the branch: the decisions stage is done (new D-507 to D-514; sentences of D-39, D-40, D-44 moved to decisions of the places; commits up to `26e18f7d`), the styleguide is done (slices 6-11, head `039d2650`, then slices 12-13 (`cd394caa`, `8c4d53ed`) changed the lines `decision:` of `tests/view/account-screen.test.mjs`; the five guideline files measure 119 860 tokens, under the limit — so adding lines to the styleguide or to `guidelines/testing.md` would break it: this slice changes neither). This slice starts from base `8c4d53ed`. Find a decision by its heading in `foundations/decisions.md` (`### D-<n>`), and where a sentence a test quotes stands now with `python -B .the-way/elements/common/decision_index.py` (or `rg` on the quotation's words).
- A line `decision:` of a test names a decision and quotes one of its binding sentences word for word. When a sentence moved, change the identifier and the quotation to the sentence's new place; the test's code and expectations stay as they are (`guidelines/testing.md`, "Changing an existing test": you move a comment, you weaken and remove nothing). Where a decision's *Verification* of the sentence's new place does not name the test yet, the foundation check says so: fix it in `foundations/decisions.md` only where your slice's *Change* names it.
- Check by `python -B .the-way/elements/common/foundation_check.py`: the errors it still lists must be only lines `decision:` of files of later slices; list them in your report by file and line.
- `node_modules` is absent in this worktree: run `npm ci` once only where your *Checks* name it.
