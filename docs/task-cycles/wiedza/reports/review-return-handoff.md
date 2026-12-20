# Handoff to the reviewer `review-return` (stage `review-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`. You are read-only: you change no file of the product.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` and follow it. You did not make this change.
- Range to review: `ff5ecc5d..bbe2bb7b` (read the full diff of the range with git).
- Your report: `.runs/task-cycles/wiedza/reports/review-return-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`). Required sections: **Unread material**, **Searches not found or unclear**. Where your tool refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-return/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## Limits on running checks
The product's full gate (`npm test` with no file) is held back by the human's instruction: do not run it; run focused checks you need (`npm test -- <file>`).

## Answers of step 4
Trust boundary: YES — `src/browser/sim/saved-game.ts` takes in a saved game from the network: check crafted input at that boundary (wrong types, negative, fractional, huge, missing and extra keys, `__proto__`, a document of the previous version). Irreversible operation: no.

## Inputs
- Frozen task: `.runs/task-cycles/wiedza/task.md` (read whole); the plan: `.runs/task-cycles/wiedza/plan.md` (the slice's section is below; the *Foundation entries* and *Choices* sections bind). The foundation entries the foundation step wrote at commit `00b5a86b`: D-416, D-531, D-532, D-533, D-534, D-535, invariant `understanding-order` in `foundations/`.
- Select your own foundation entries and guideline files by the parts the range touches (`.the-way/product-guidelines/reading.md`).
- Reports of the author/executor under review:
- `.runs/task-cycles/wiedza/reports/executor-return-report.md`



## What this review is
The review of the return step (`return_step.md` of `.the-way/task-cycle/skill/`, read it to see what the step owes): range `ff5ecc5d..bbe2bb7b`, against the task (`task.md`, whole) and the entries the cycle wrote or corrected (D-416, D-531 to D-535, D-04, D-276, D-499, D-519, D-421, D-184, D-327, D-331, invariant `understanding-order`). The return step wrote no entry and says every entry matched the code at `ff5ecc5d`; judge that claim by your own search: compare the entries with the code, the part map of `browser-view` and `simulation` with the files the whole change added (`git diff --stat 4ab88401..bbe2bb7b`), and the places that state as what holds today what the change altered. The agent reports that it did not read task lines 60-136 (the answers Q2-Q10), the plan's slice goals and most test files; decide whether that gap hides a mismatch. Minor findings of this review are not fixed; they go to the request's list.
