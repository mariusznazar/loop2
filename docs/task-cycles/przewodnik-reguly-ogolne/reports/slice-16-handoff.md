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

Stage: the executor of slice 16 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-16/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-16-report.md`. Base of the slice: `23cb89e3`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 16 — Postać, Wiedza and the list of accounts: `character-screen` and the comments of three stylesheets

- **Goal:** Each line `decision:` of `tests/view/character-screen.test.mjs` that quotes a sentence
  *Foundation entries* or Slice 4 moved or changed quotes it where it now stands: the dot „●” in D-447;
  the bar of the practice of a tree in the new decision Slice 4 wrote for it; D-44's first sentence up
  to „are destructive buttons” the decision of destructive buttons (Foundation entries, row 1), and
  D-44's sentence of the kinds where the test holds the kinds. The comments of
  `src/browser/character-screen.css`, `src/browser/knowledge-screen.css` and
  `src/browser/accounts-screen.css` that cite „The screen Postać”, „The screen Wiedza” or „The list of
  accounts” for something that section no longer says name where it now stands, as the styleguide and
  the log give it; a comment whose cited rule still stands in the section stays. No test is removed or
  weakened: only comments change. At the plan's base the lines `decision:` are `:1362`, `:1408`,
  `:1564`.
- **Change:** `tests/view/character-screen.test.mjs` · `src/browser/character-screen.css` ·
  `src/browser/knowledge-screen.css` · `src/browser/accounts-screen.css`
- **Read:** `tests/view/character-screen.test.mjs:1355-1415` ·
  `tests/view/character-screen.test.mjs:1555-1570` ·
  `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:52-52` To do, item 7 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `foundations/decisions.md:5005-5031` D-447 · `foundations/decisions.md:5230-5252` D-44 ·
  Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `node --check tests/view/character-screen.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at a line of
  `tests/view/character-screen.test.mjs` · `npm ci` where `node_modules` is missing, then
  `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slice 15

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Lista przycisków niszczących widoku gry — „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”, „Zacznij od zera”, „Odrzuć” pytania „Zapisać, odrzucić, wrócić?”, „Usuń z regułami”, „Usuń warunek” i „Usuń nawias” — stoi cała w decyzji własnego pytania „Which buttons of the browser view are destructive?”, z częścią *Rationale* D-44 o przyciskach niszczących i przykładami z jej *Verification*, a D-44 zostaje przy rodzaju przycisku niszczącego i jego wyglądzie.


## Orchestrator's notes for this slice

- State of the branch: the decisions stage is done (new D-507 to D-514; sentences of D-39, D-40, D-44 moved to decisions of the places; commits up to `26e18f7d`), the styleguide is done (slices 6-11, head `039d2650`, then slices 12-15 (`cd394caa`, `8c4d53ed`, `c4685bb8`, `23cb89e3`) changed the lines `decision:` of `tests/view/account-screen.test.mjs`; the five guideline files measure 119 860 tokens, under the limit — so adding lines to the styleguide or to `guidelines/testing.md` would break it: this slice changes neither). This slice starts from base `23cb89e3`. Find a decision by its heading in `foundations/decisions.md` (`### D-<n>`), and where a sentence a test quotes stands now with `python -B .the-way/elements/common/decision_index.py` (or `rg` on the quotation's words).
- A line `decision:` of a test names a decision and quotes one of its binding sentences word for word. When a sentence moved, change the identifier and the quotation to the sentence's new place; the test's code and expectations stay as they are (`guidelines/testing.md`, "Changing an existing test": you move a comment, you weaken and remove nothing). Where a decision's *Verification* of the sentence's new place does not name the test yet, the foundation check says so: fix it in `foundations/decisions.md` only where your slice's *Change* names it.
- Check by `python -B .the-way/elements/common/foundation_check.py`: the errors it still lists must be only lines `decision:` of files of later slices; list them in your report by file and line.
- `node_modules` is absent in this worktree: run `npm ci` once only where your *Checks* name it.
