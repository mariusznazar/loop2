# Handoff to the agent of the fix of the whole-change review (`make-change`, "the fix of a review's findings")

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`, head `189f0ce6` (the reviewed head). Commits by path (`git add <path>`, never `-A`), messages in English as the log does; make one commit per finding or per small group, so the fix's range can be reviewed.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "the fix of a review's findings". Foundation entries (D-421, D-499, D-535, D-519...) are edited only through the method of their element, as `.the-way/task-cycle/skill/foundation_step.md` gives: read it whole and the `SKILL.md` of the element at the path it names.
- Findings file (word for word the reviewer's blocking findings B1-B6 with their marks of contradiction, then the Minor findings within the task, 1-22): `.runs/task-cycles/wiedza/reports/whole-fix-findings.md`. Fix every blocking finding and every Minor finding of it; where you hold a finding wrong, answer with evidence in the report instead of changing code. The full review report, if you need context: `.runs/task-cycles/wiedza/reports/review-whole-report.md`.
- Task and plan: `.runs/task-cycles/wiedza/task.md`, `.runs/task-cycles/wiedza/plan.md` (the plan's *Choices* bind).
- Report: `.runs/task-cycles/wiedza/reports/executor-fix-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole). Required sections: Unread material, Searches not found or unclear, Defects left uncorrected, Other places that state what changed, own-work check.
- Your directory for working copies: `.runs/executor-fix/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## Limits on running checks
The product's full gate (`npm test` with no file) is held back by the human's instruction: do not run it. Run the focused checks that your fixes touch: the test files of the code you change, `npm test -- tests/quality/test_mutation_test_selection.py` (B1), `python -B .the-way/elements/common/foundation_check.py` (with test citations; it must give 0 errors), `python -B .the-way/instruction-files/check_instructions.py`, the size of the four view guideline files (at most 127 000 estimated tokens, as `.the-way/task-cycle/slice_size.py` counts, characters / 2.5), typecheck. Where a fix changes what a user sees (B2: the creature card's maps; B4: the tile's padding and gap; Minor 16: the step tile), walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives (the walk is not held back); put any screenshot where `.the-way/task-cycle/change/ui_check.md` says.

## Step 4 answers
Trust boundary: yes (the saved game load; this fix does not touch `src/browser/sim/saved-game.ts` unless a finding says so). Irreversible operation: no.

## Notes of the orchestrator on the findings
- B2: D-416 says „the open maps it attacks on”; read how the game knows a map is open (the Understanding's conditions and the maps' opening conditions) and rewrite the test that asserts the wrong behaviour. Make no claim about the wolf's maps from memory: read the data.
- B3: one `itemFacts` for the chest and the card, the same words for the same item (D-503); `tests/view/chest-lines.test.mjs`, `tests/view/item-details.test.mjs`, `tests/view/knowledge-card-facts.test.mjs` and the headquarters tests keep passing with their quotations still true; where a test of the chest quotes the old words, re-point it and name the changed sentence.
- B6 and Minors 7, 8, 19, 20: foundation edits through the decision element; keep each entry within the element's limits; a `tests:` clause names only tests that exist.
- Minor 22 and Minor 10/11 may be held wrong or too large to change with evidence; say so in the report.
