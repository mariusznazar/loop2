# Handoff to the executor of slice 12 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `066b8e03`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-12-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-12/`.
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

### Slice 12 — the trees of Wiedza in a module of their own

- **Goal:** With no change of behaviour, the trees of the right area — the components `Tree` and `Branch` of `src/browser/view/knowledge-screen.tsx` and what only they use — move to a new module `src/browser/view/knowledge-trees.tsx`, which gives the list of the known trees as one component taking the Understanding, which trees stand open and the toggle; the screen keeps which trees stand open in its own state and draws the moved component in the same place. The cases of the trees in `tests/view/knowledge-screen.test.mjs` — from „the right area lists the known trees in the order of the data …” to „an open tree stays open when the game state is drawn again …”, with the helpers only they use — move to a new `tests/view/knowledge-trees.test.mjs`, unchanged but for their imports, each keeping its lines `decision:`; the other cases stay. Neither module re-exports what the other defines. The screen draws as before; nothing a player sees changes.
- **Change:** `src/browser/view/knowledge-screen.tsx` · `src/browser/view/knowledge-trees.tsx` · `tests/view/knowledge-screen.test.mjs` · `tests/view/knowledge-trees.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/knowledge-screen.test.mjs:1-92` its imports and helpers · `tests/view/knowledge-screen.test.mjs:297-544` the cases of the trees
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-trees.test.mjs` · `npm test -- tests/view/knowledge-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none
