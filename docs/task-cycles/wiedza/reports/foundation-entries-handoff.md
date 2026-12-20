# Handoff to the agent of the plan's Foundation entries (stage `make-change`, the foundation step)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`, slice base `4ab88401372d6468512baf19ef8522147f0374bc`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice" (the slice is the plan's *Foundation entries*; no code). Read `.the-way/task-cycle/skill/foundation_step.md` whole, and the `SKILL.md` of each element (decision, invariant, glossary, part map, environment fact) when you write an entry of that element, at the path that file gives. Write foundation entries only through those the-way skills' methods.
- Your report: `.runs/task-cycles/wiedza/reports/foundation-entries-report.md` (this file is the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Sections **Unread material**, **Searches not found or unclear** and the own-work check are required (`none` is an answer).
- Your directory for working copies: `.runs/foundation-entries/`.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## No gate
Run no full gate (`npm test` as a whole): it is held back and run by the orchestrator. Run the focused checks the method and `foundation_step.md` give (e.g. `python -B .the-way/elements/common/foundation_check.py`); where a check cannot pass until a later slice's test exists, say so. Commit by path (`git add <path>`, never `-A`), messages in English as the repository's log does.

## Inputs
- Frozen task, read whole: `.runs/task-cycles/wiedza/task.md`. The projected wordings are in its *Decisions in play* ("Zapisuje zadanie 7 — cały wpis" and the rows under it) and in the definition it names (`definicja_projektu_4_loop2.md`, in the author's notes: `a note in the author's private notes`, sha256 e83954b4781d, fingerprint ad7c9e91) — read each projected entry whole there, after its heading.
- Plan: `.runs/task-cycles/wiedza/plan.md` — your section is *Foundation entries*, copied below word for word. Its *Choices* are read from the same file where an entry row names them.
- Task items you serve: 12 (the foundation), 4 and 6 (the roles of the plaque), 10 (guidelines are NOT yours: slice 23), and the *Context* paragraphs on D-276 additions, on F4 and on the readings of the chronicle member and the switch member. Settlements to record: rows 1, 2, 4, 5, 6 (rows 3, 8, 9 are code, no entry; row 7 rejected).
- Step 4 answers: trust boundary yes (saved game); irreversible operation no.

## The plan's Foundation entries (word for word)

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-416 — What does the screen Wiedza show? (replaced whole by its projected wording) | decision | projected D-416 (task, *Decisions in play*, „Zapisuje zadanie 7”) | Slices 12, 13, 14, 15, 17, 18, 19, 20, 21, 23 |
| (new) How does the game tell what is new on the screen Wiedza? — its *Rejected* with the number of the decision of Foundation entries, row 4 in place of that decision's question (finding F4) | decision | projected entry of that heading | Slices 1, 3, 13, 16, 17, 18, 20 |
| D-04 — What is the game built with? (whole, projected wording; the number of the decision of Foundation entries, row 4 in place of its question in the second paragraph; the new member of the third paragraph) | decision | projected D-04 (plan of the project: realized by 2, 3, 4, 7, written by 7) | Slices 1, 16 |
| (new) Which memories outside the game state does the browser view draw the game from? — *Relations* `derives from D-04`; its lines `decision:` go to the cases of `tests/view/judging-cache-page.test.mjs` and `tests/view/descriptions-setting.test.mjs` that finding F4 names; the member of the chronicle read as the task's *Context* gives, the member of the switch compared with the code as merged | decision | projected entry of that heading (plan of the project: „3, 7 / 7”) | none |
| D-499 — What does the accent of the browser view mean? (whole, projected; the part on the step and the window of the tutorial that task 6 wrote kept) | decision | projected D-499 | Slices 6, 9, 19 |
| D-276 — What is a tab …? (whole, projected, keeping every addition of task 4 the task's *Decisions in play* lists; „or in `accent` while the counter invites” not brought back) | decision | projected D-276 | Slices 7, 17 |
| D-184 — relation `narrows D-499` added | decision | projected D-184 | none |
| D-327 — relation `narrows D-499` added | decision | projected D-327 | none |
| D-331 — relation `narrows D-499` added | decision | projected D-331 | none |
| (new) What takes the accent in the bar of the phone on the page of a map? — *Verification* names the existing case of `tests/view/send-card.test.mjs` (plan's *Choices*) | decision | projected entry of that heading | none |
| A new decision of the screen Wiedza: the plaque „nowe” beside the name of a tree gained since the last visit and the dot at „Umiejętności”; the first tab in which something new waits, else „Czynności”, at each entering of the screen; the plaque in the card and beside a tree filled with `discovery` with its words in `page` (`narrows D-39 · narrows D-40`) | decision | Settlements to record, rows 1, 2 and 5 (D-416 holds 599 of 600 words) | Slices 13, 17, 18, 19, 20 |
| A new decision for the whole browser view: the tile of a thing, a kind of the shared button (`derives from D-44`) — icon over its name, width from its grid, the plaque „nowe” in its corner filled with `discovery` with its words in `page`, always on `highlight` framed in `control-border`, unchanged under the pointer, framed in `accent` while its card stands open, saying so by `aria-expanded` (`narrows D-39 · narrows D-40`) | decision | Settlements to record, rows 4 and 5 | Slices 6, 9, 10, 17 |
| An invariant of the part `simulation`: each of the five lists of the Understanding changes only by a discovery, which adds things after the last thing of its kind; *Derives from* the decision of Foundation entries, row 2; *Method* test; check: `tests/sim/understanding-order.test.mjs`, which Slice 3 writes (the foundation step runs its check with `--skip-test-citations`, WAY-321) | invariant | Settlements to record, row 6 | Slices 1, 3 |
| Settlements to record, row 3 — the sentence under the title is text of the screen; no entry | code | Settlements to record, row 3 | Slice 17 |
| Settlements to record, row 8 — the sentence under the facts is text of the card; no entry | code | Settlements to record, row 8 | Slices 14, 15 |
| Settlements to record, row 9 — „Zużywa” as the price of the data in the form of D-363; no entry | code | Settlements to record, row 9 | Slice 14 |

Settlements to record, row 7 was rejected and has no entry. The agent of these entries replaces each „TODO” of the *Verification* and *Relations* of these entries with the name of the test that holds the sentence or with the relation, where that test stands already (the plan's *Choices*: the line in `accent` of the bar of the phone and the dot of the round mark), and names for the rest the tests the slices of this plan write, by the files the slices name. It also re-points every line `decision:` of a test that quotes a sentence these entries move or change — the decision lines of D-416 in `tests/view/knowledge-screen.test.mjs` whose sentences stay in another wording (the trees), in `tests/view/knowledge-lines.test.mjs` and in `tests/view/knowledge-facts.test.mjs`, and the lines of D-499 that quote a use moving to D-184, D-327, D-331 or the decision of Foundation entries, row 10 — and adds the lines `decision:` of the decision of Foundation entries, row 4 that finding F4 gives; every line `decision: D-04` stays as it stands. Quotations of sentences that D-416 drops — the left area, its groups and „{n} poznanych rzeczy” — stand in cases that Slice 18 deletes with `tests/view/knowledge-screen.test.mjs` and Slice 21 deletes from `tests/view/knowledge-lines.test.mjs`; they keep their quotations until then, and the check of the foundation reports them until those slices.
