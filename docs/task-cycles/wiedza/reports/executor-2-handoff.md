# Handoff to the executor of slice 2 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `2b7844ae`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-2-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-2/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## Limits on running checks
The product's full gate (`npm test` with no file argument) is held back by the human's instruction: do not run it. Run the focused checks of your slice's *Checks*. Where your slice's *Change* alters what a user sees in the running product, walk through that change in the running product as `task-cycle/change/walkthrough.md` gives; this walk is NOT held back (the held-back gate does not hold back your browser). Read `.claude/skills/loop2-play/SKILL.md` to run the game.

## Answers of step 4
Trust boundary: yes (`src/browser/sim/saved-game.ts` — saved games read from the network). Irreversible operation: no. No open design choice, no reserved choice.

## Inputs
- Frozen task: `.runs/task-cycles/wiedza/task.md`; read the passages your slice's *Read* names (line ranges of the task file). Other documents of *Read* by their paths; the ranges of `foundations/decisions.md` and `foundations/invariants.md` in *Read* come from the base — a foundation commit (`00b5a86b`) has moved the entries since: find each entry again by its heading. The foundation entries the foundation step wrote (D-416, D-531 what is new, D-532 memories, D-533 bar of the phone, D-534 tree plaque and first tab, D-535 tile of a thing, invariant `understanding-order`) are in `foundations/decisions.md` and `foundations/invariants.md` by those identifiers.
- Guidelines: those your slice's *Read* names, each whole (read per `.the-way/product-guidelines/reading.md`).

## Your slice's section of the plan (word for word)

### Slice 2 — the other tests of saved games read version 24

- **Goal:** `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 24, 24 the current one, its document of version 24 holding the counts of Wiedza that Slice 1 put into the game state (the field `knowledgeSeen`, five whole numbers keyed `trees`, `actions`, `conditions`, `items`, `creatures`); `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` hold 24 where they hold the current version, with no second raise. The entry of `src/browser/sim/previous-programs.ts` of the rule „Trust boundaries” of `guidelines/testing.md` names the versions 1 to 24, 24 the current one, through the project skill `the-way-maintain-testing-guidelines`, with the four guideline files of `browser-view` staying together at 127 000 tokens or fewer. It makes pass the three test files Slice 1 left failing.
- **Change:** `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `foundations/invariants.md:1048-1057` save-version
- **Model:** cheaper
- **Risk:** trust boundary — the tests that hold the refusals of `src/browser/sim/saved-game.ts` (save-version) and of `src/browser/sim/previous-programs.ts` (previous-save-programs-reader)
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `python -B -c "import math,pathlib;print(math.ceil(sum(len(pathlib.Path('guidelines/'+f).read_text(encoding='utf-8')) for f in ['styleguide-browser-view.md','testing.md','coding.md','coding-browser-module.md'])/2.5))"` (prints 127000 or less)
- **Depends on:** Slice 1
