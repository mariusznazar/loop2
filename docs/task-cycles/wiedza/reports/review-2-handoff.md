# Handoff to the reviewer `review-2` (stage `review-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`. You are read-only: you change no file of the product.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` and follow it. You did not make this change.
- Range to review: `2b7844ae..466c6613` (read the full diff of the range with git).
- Your report: `.runs/task-cycles/wiedza/reports/review-2-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`). Required sections: **Unread material**, **Searches not found or unclear**. Where your tool refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-2/`.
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
- `.runs/task-cycles/wiedza/reports/executor-2-report.md`

## The slice under review (section of the plan, word for word)

### Slice 2 — the other tests of saved games read version 24

- **Goal:** `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 24, 24 the current one, its document of version 24 holding the counts of Wiedza that Slice 1 put into the game state (the field `knowledgeSeen`, five whole numbers keyed `trees`, `actions`, `conditions`, `items`, `creatures`); `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` hold 24 where they hold the current version, with no second raise. The entry of `src/browser/sim/previous-programs.ts` of the rule „Trust boundaries” of `guidelines/testing.md` names the versions 1 to 24, 24 the current one, through the project skill `the-way-maintain-testing-guidelines`, with the four guideline files of `browser-view` staying together at 127 000 tokens or fewer. It makes pass the three test files Slice 1 left failing.
- **Change:** `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `foundations/invariants.md:1048-1057` save-version
- **Model:** cheaper
- **Risk:** trust boundary — the tests that hold the refusals of `src/browser/sim/saved-game.ts` (save-version) and of `src/browser/sim/previous-programs.ts` (previous-save-programs-reader)
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `python -B -c "import math,pathlib;print(math.ceil(sum(len(pathlib.Path('guidelines/'+f).read_text(encoding='utf-8')) for f in ['styleguide-browser-view.md','testing.md','coding.md','coding-browser-module.md'])/2.5))"` (prints 127000 or less)
- **Depends on:** Slice 1

