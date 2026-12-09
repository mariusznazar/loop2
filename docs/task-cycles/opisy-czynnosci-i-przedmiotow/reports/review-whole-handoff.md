# Handoff — the reviewer of the whole change

## Delegation and place

The person who requested this cycle has delegated intermediate choices to the orchestrator; never take an answer of the orchestrator for that person's approval. You did not make this change. Work only in the task's worktree, `.runs/worktrees/opisy-czynnosci-i-przedmiotow` (branch `task/opisy-czynnosci-i-przedmiotow`), from its root. `.the-way` is initialised at the pinned commit `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`; `node_modules` is installed. Do not `cd` to the main checkout `the repository's main checkout`. The worktree is clean; you are read-only on the product's files (the review changes no file of the change).

## Stage, method and variant

Stage: the review of the whole change. Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`): read it whole, then `whole_change.md` beside it as it directs, and any other file it names only when the step that names it comes. Variant: the whole change. Range: base `519f2329ba9f81877cf3705cfd01233a73f53ef9` (the task's base, `origin/main` after the fetch) to head `af7e1457ab3b8ecd991101e40342ecff1d415b54` (eight commits `7db3c9d8`, `753404ee`, `5187456d`, `50fb797f`, `95ac82b5`, `e6013ebb`, `f2af9e78`, `af7e1457`; 34 files, +1612 −89). You select your own foundation and guidelines by "Reading the foundation" in `.the-way/elements/common/way_of_working.md` and `.the-way/product-guidelines/reading.md`, and read each guideline file whole.

`cycle.md` and the other files of the cycle's record directory (`.runs/task-cycles/opisy-czynnosci-i-przedmiotow/`) — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them. It names: `task.md` and `reports/author-report.md`.

## Inputs

- The frozen task, whole: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/task.md` (status `ready for cycle`; its *To do* 1–5 and 3a, *Acceptance criteria*, answers 1–8, *Settlements to record* rows 1–5, *Decisions in play* and *Out of scope* bind). There is no spec and no plan: the cycle judged no open design choice and the one-author route.
- The author's report: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/author-report.md` (the one author; class `strongest`, the model `claude-opus-5-5`). It is the author's account, not evidence: judge the diff, not the report.
- Answers of step 4: **Trust boundary: yes** — `src/browser/view/descriptions-setting.ts` (new) reads a setting from the browser's lasting storage and is added to the *Trust boundary* of `browser-view` in the part map; check crafted input at it: a stored value that is not the two values the file writes, a very long string, a storage whose `getItem` or `setItem` throws, a storage that is absent or blocked, and the page's reading of the value before it is used. **Irreversible operation: no** (check that the change prepares and performs none: no data migration, no deletion of saved data, no deployment change). Open design choice: none; the four *Questions carried to cycle* of the task were decided by the author and are in its report ("The four questions carried to the cycle"); judge each against the styleguide and the decisions, as choices of how to make what is settled.
- The gate: CI on the request is the final gate. Run no full `npm test` and no run of the whole gate. You may run the focused checks that your review needs (the tests of the change, `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` takes about 90 seconds, `npm run typecheck`, `npm run build`, ESLint and Prettier on changed files, `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, a mutation run of a changed module where the method asks) and report each with its command and exit code.
- Gaps the author's report names that bear on your reading (carry them into your own selection): it read the binding sentences only, not the fields, of D-18, D-306, D-288, D-289, D-293, D-328, D-44, D-396, D-121, D-131; it read the styleguide rules from "The scene of a map run" to "The list of accounts" by headings and by a search for the words of this change; it read none of the glossary terms of the change; it did not read `guidelines/coding-simulation-module.md` (it added no simulation module outside the data). Select and read these yourself where they bear on the change.
- Foundation entries the change writes, which you check against the task: D-486 (new), D-487 (new), D-416 and D-444 (changed), the invariant `descriptions-setting-reading` (new) with its row of the trust-boundary table in `guidelines/testing.md`, the part-map entry `browser-view`, and the styleguide rules ("States of shared controls", "The kitchen-sink page", "The screen Wiedza", "The window of a rule and of a rule group"). The author marked D-486, D-487, D-416 and the invariant as the cycle's own (pairs of examples or text the settlements do not give) — judge whether each is right to stand as an entry, and whether anything in them goes beyond the task's settlements.
- Points the orchestrator asks you to look at, without grading them for you: the acceptance criterion that a hand-written description gives no number or origin another field of the data holds (read the written descriptions, not only the test); the origin line's wording "Skąd: Wytwórz (3 jagody)" against the task's example "z 3 jagód"; whether `knowledge-facts.ts` computes every base value from the data and none from text; whether the description is on the phone layout read before a pick with no hover; whether a window given no setting drawing no switch is a gap or a deliberate boundary; the setting kept one per browser; the screenshots the author names (they lie in the screenshots repository at the commit its report gives; view them if you can, and name in your report if you could not).

## Working copies (first paragraph of the cycle's rule, word for word)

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

Your directory for working copies: `.runs/review-whole/` (your index of decisions, probes and mutation runs go there). Files you keep for your report go to `reports/` of the record directory.

## Report

Write your full report to `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/review-whole-report.md` as the method gives it; its first line is `PASS <sha>`, `FAIL <sha>` or `questions`, as `review-change` gives. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): a write of a file named so is the case a note of Claude Code's refusal of such names leaves open; where the harness refuses the write all the same, return the report whole as your answer. It holds your findings graded as the method gives (blocking, Minor, outside the task's scope, each with its place in the code, and for a blocking finding the mark of a contradiction with the settlements and, on this route, that it comes from no slice), the checks you ran with command and exit code, how many decisions of your index you read whole, **Unread material** (what you selected and left unread or read in part, or `none`), **Searches not found or unclear** (or `none`), and the working copies line. Return the report's first line, your status, a one-line check result naming what failed or did not run, and the report's path.
