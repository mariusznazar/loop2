# Handoff: ci-fix-1 (failing tests of a run of all the tests)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`; your variant: the fix of a review's findings. In place of a findings file you get the failing tests below
- Task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (frozen, two descriptions, its head says which binds); plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (search it, do not read it whole)
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/ci-fix-1-report.md`
- Your directory for working copies: `.runs/ci-fix-1/`

## The failing tests

A run of all tests at commit `46fc23b96` failed in many files; all but these two are announced by a slice of the plan that is not made yet, and you leave those. No unmade slice names these two. Find for each the cause (the change of the branch or the merge of `main`), and fix it: the test where it expects the old rules, the code where the code is wrong. Run each file on the head, and the checks its fix touches; commit by paths.

```
test at tests/sim/gone-parts.test.mjs:128:1
✖ a combat turn passes over a rule with a gone part (3.101241ms)
  TypeError [Error]: Cannot read properties of null (reading 'id')
      at TestContext.<anonymous> (file://tests/sim/gone-parts.test.mjs:136:55)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7)

test at tests/sim/joined-program.test.mjs:163:1
✖ in a combat turn the character takes a rule only where its whole condition holds, reading its own health and the opponent's (2.539836ms)
  AssertionError [ERR_ASSERTION]: the foe weak alone
  
  undefined !== 12
  
      at TestContext.<anonymous> (file://tests/sim/joined-program.test.mjs:180:12)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)

test at tests/view/knowledge-lines.test.mjs:132:1
✖ a branch with a number gives its value with no step bought and each step in turn with its value and price, and a branch without one gives none (2.570554ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
  + null
  - {
  -   steps: [
  -     {
  -       numeral: 'I',
  -       price: '3 pkt',
  -       value: '2 tury'
  -     }
  -   ],
  -   without: '1 tura'
  - }
  
      at TestContext.<anonymous> (file://tests/view/knowledge-lines.test.mjs:191:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
```

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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
