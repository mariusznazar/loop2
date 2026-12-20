# Handoff to the reviewer `review-correction-1` (stage `review-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`. You are read-only: you change no file of the product.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` and follow it. You did not make this change.
- Range to review: `049c416c..HEAD` (read the full diff of the range with git).
- Your report: `.runs/task-cycles/wiedza/reports/review-correction-1-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`). Required sections: **Unread material**, **Searches not found or unclear**. Where your tool refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-correction-1/`.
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
- `.runs/task-cycles/wiedza/reports/executor-correction-1-report.md`



## What this review is
The review of a correction after the human's remarks. The remarks stand in the place of a findings file: `.runs/task-cycles/wiedza/reports/correction-1-remarks.md` (word for word, they bind). Range: `049c416c..HEAD` (the four commits of part A; part B, the walk of the unchecked parts, made no commit). The whole-change review and its fix, and the return step, were judged earlier (reports `review-whole-fix-report.md`, `review-return-fix-report.md` in the same directory, named only for context). Judge: (1) each remark of „Fix or let through 2” done as asked (Minor 2 an explicit kind from the source list; Minor 1 the removal of `createKnowledgeKindTab` with its test, and where the moved test case now stands; Minors 3, 4, 5 the two comments and the sentence of D-291 against the code and the tests, the foundation edit through the decision element's limits); (2) that the explicit kind changes nothing the tab draws (the executor reasons that the lists share no key; check the tests of each kind and the key of the view); (3) the report's „Walk results” for „Fix or let through 1” against the product: parts 1-4 were walked with no fault found and no code changed; read the report's evidence and judge whether it shows what it says (computed styles, aria-expanded, the screenshot's place), run what you can focused; (4) the observation of the walk that while the tutorial window stands the Konto menu does not open under it — say whether it is new behaviour of this change or older. Minor findings of a correction's review are not fixed; they go to the request's list.
