# Handoff to the reviewer `review-whole` (stage `review-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`. You are read-only: you change no file of the product.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` and follow it. You did not make this change.
- Range to review: `4ab88401..189f0ce6` (read the full diff of the range with git).
- Your report: `.runs/task-cycles/wiedza/reports/review-whole-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`). Required sections: **Unread material**, **Searches not found or unclear**. Where your tool refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-whole/`.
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
- `.runs/task-cycles/wiedza/reports/foundation-entries-report.md`
- `.runs/task-cycles/wiedza/reports/review-1-report.md`
- `.runs/task-cycles/wiedza/reports/review-1-fix-report.md`
- `.runs/task-cycles/wiedza/reports/review-2-report.md`
- `.runs/task-cycles/wiedza/reports/review-4-report.md`
- `.runs/task-cycles/wiedza/reports/review-4-fix-report.md`
- `.runs/task-cycles/wiedza/reports/executor-3-report.md`
- `.runs/task-cycles/wiedza/reports/executor-5-report.md`
- `.runs/task-cycles/wiedza/reports/executor-6-report.md`
- `.runs/task-cycles/wiedza/reports/executor-7-report.md`
- `.runs/task-cycles/wiedza/reports/executor-8-report.md`
- `.runs/task-cycles/wiedza/reports/executor-9-report.md`
- `.runs/task-cycles/wiedza/reports/executor-10-report.md`
- `.runs/task-cycles/wiedza/reports/executor-11-report.md`
- `.runs/task-cycles/wiedza/reports/executor-12-report.md`
- `.runs/task-cycles/wiedza/reports/executor-13-report.md`
- `.runs/task-cycles/wiedza/reports/executor-14-report.md`
- `.runs/task-cycles/wiedza/reports/executor-15-report.md`
- `.runs/task-cycles/wiedza/reports/executor-16-report.md`
- `.runs/task-cycles/wiedza/reports/executor-17-report.md`
- `.runs/task-cycles/wiedza/reports/executor-18-report.md`
- `.runs/task-cycles/wiedza/reports/executor-19-report.md`
- `.runs/task-cycles/wiedza/reports/executor-20-report.md`
- `.runs/task-cycles/wiedza/reports/executor-21-report.md`
- `.runs/task-cycles/wiedza/reports/executor-22-report.md`
- `.runs/task-cycles/wiedza/reports/executor-23-report.md`
- `.runs/task-cycles/wiedza/reports/executor-24-report.md`



## The whole change (planned route, 24 slices)

You review the whole change as the reviewer of the whole change, on the strongest class. Judge every slice that had no review of its own: slices 3 and 5-24 (judged by you); slices 1, 2 and 4 had a review of their own (reports listed above; slice 1 and 4 each had one fix). The plan's *Foundation entries* (commit `00b5a86b`, report `foundation-entries-report.md`) share slice 1's range and were not reviewed on their own: judge them too (D-416, D-531 to D-535, D-04, D-276, D-499, D-184, D-327, D-331, invariant `understanding-order`, and the later amendment of D-519 in slice 4's fix). Name for each blocking finding the slice it comes from or that it comes from none. The task moved no pin.

Slice heads (end of each slice, in order): 1 `2b7844ae`, 2 `466c6613`, 3 `382f7c99`, 4 `c86c5d04`, 5 `68c57eea`, 6 `2e595757`, 7 `13859697`, 8 `e1639645`, 9 `4d3a73ac`, 10 `17ed141c`, 11 `066b8e03`, 12 `eaa83785`, 13 `6d8bac8c`, 14 `2e92f085`, 15 `480bc656`, 16 `ed900c12`, 17 `2cece7d1`, 18 `18c0ef77`, 19 `a2fbc6de`, 20 `ab957611`, 21 `7f207b28`, 22 `ef0042d3`, 23 `e5d3a7cf`, 24 `189f0ce6` (the head of the range). The plan was amended by the orchestrator during the cycle at four places, recorded in the plan itself: slice 15's *Change* and *Goal* (ThingDetails widened to a thing-neutral form), slice 18's *Goal* (move the counts of the entering into the screen component's state), slice 23's *Goal* (the lines of the styleguide naming the dropped groups, the kitchen-sink rule and the kind list), slice 24 (added at the end: one constant for the word of the plaque, the dead selector `.screen.knowledge-areas`, the header comment of `over-screen.css`).

## Minor findings of the slice reviews (kept for you; fix list belongs to the orchestrator after your report)
- Review 1: a comment in `src/browser/sim/types.ts` says only `enterKnowledge` sets the counts, though `newGame` does too; the plural „kluczów” in `guidelines/testing.md`; a comment in `tests/sim/knowledge-seen.test.mjs` says each list grew „by one thing”, but trees and items grow by two.
- Review 2: the comment at `tests/sim/saved-game-pieces.test.mjs:279-283` lists every earlier version one by one.
- Review 4: the header comment of `tests/sim/tutorial.test.mjs:1-3` says the mark lasts „until it leaves that pause”; the doc comment of `pausedForTutorial` in `src/browser/sim/types.ts:538-541` says the mark is dropped only by „Wznów” and the first game minute; D-519's *Verification* now names a test file path and name (the template forbids that); the words „such a map run” in the new sentence of D-519 point back to the wrong map run.

## What the orchestrator wants you to check with special care (reports and concerns raised during the cycle, each to be judged by you, not taken as true)
1. D-503 agreement: the card of Wiedza (slice 14/15) puts a no-break space between a number and its unit in the facts, the chest's `itemFacts` does not (executor 15). Task item 5 requires the chest's details and the card to agree on origin and base values.
2. Slice 17 added a token `--knowledge-tile-min: 118px` in `src/browser/tokens.css` (outside its *Change*); the plan's *Choices* call 118 px a layout dimension and no token. Slice 19 reuses `--map-side-column-width` for the width of the card (380 px) and the tab resets the first-tile pick by the kind of its first tile.
3. Slice 18 changed four files outside its *Change* (`knowledge-trees.tsx`, `knowledge-view.tsx`, `knowledge-trees.test.mjs`, `account-screen.test.mjs`); the tree-row plaque was added there; the first-entering check at 360 px was not done in slice 18 (done in slice 19).
4. Slice 22: on the phone the first step of the restored queue scrolled the page from 0 to 645 (side observation in its report); is that new behaviour of the change?
5. Slice 14: the chip beside a heading in D-499 has no test (foundation report); D-276 lost three complies/violates items the log had and the projected wording lacks (foundation report).
6. Source fidelity of the mockup: the card, the tile, the plaque and the trees against `wiedza.html` (in the author's notes: `a note in the author's private notes`), the sentence under the title, the counters, the facts of each kind of card (task items 1-8 and the seven gaps of *Context*), the slice-4 amendment of D-519.
7. No screenshot of a UI state of Wiedza is kept in the repository; the executors of slices 18 and 20 pushed screenshots to the product's screenshots repository (branch `loop2/wiedza`, commits `626be5f7` and `3021ff52`), the route of `task-cycle/change/ui_check.md`.
8. Held-back checks: the full gate (`npm test` with no file) has not run on this change; `foundation_check.py --skip-test-citations` and `check_instructions.py` give 0 errors at the head of slice 23; the check of citations without `--skip-test-citations` has not been run by the cycle.
