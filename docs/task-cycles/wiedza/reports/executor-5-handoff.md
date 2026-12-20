# Handoff to the executor of slice 5 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `c86c5d04`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-5-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-5/`.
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

### Slice 5 — the samples of the tiles of the kitchen-sink page in a file of their own

- **Goal:** With no change of what the kitchen-sink page shows, as the plan's *Choices* give (copied): „The samples of the kinds of the shared button that stand on `highlight` as a thing set apart — the tile of a slot, the item tile and the explanation button: `TILE_NOT_APPLYING`, `TILE_ICON`, `tileSample`, `ITEM_TILE_NOT_APPLYING`, `itemTileSample`, `explainSample`, `ITEM_NAME`, `ITEM_TILE` and `SLOT_TILE`, with their entries of the table `CONTROLS` — move from `src/browser/kitchen-sink/control-samples.tsx` (784 lines of code, D-425 allows 800) to a new `src/browser/kitchen-sink/tile-kind-samples.tsx`, which exports their entries as one list that `CONTROLS` spreads at the same place; the reasons both files use move to `src/browser/kitchen-sink/sample-parts.tsx`; the page shows the same samples in the same order.” Neither file re-exports what the other defines, and `tile-kind-samples.tsx` imports nothing from `control-samples.tsx`. Behaviour does not change: the page shows the same table of samples. Nothing a player sees changes, and the page is not the running product.
- **Change:** `src/browser/kitchen-sink/control-samples.tsx` · `src/browser/kitchen-sink/tile-kind-samples.tsx` · `src/browser/kitchen-sink/sample-parts.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:865-883` D-425
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run kitchen-sink` opened at 1280 × 720: the same samples in the same order as before
- **Depends on:** none
