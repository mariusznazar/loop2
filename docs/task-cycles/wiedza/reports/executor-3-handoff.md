# Handoff to the executor of slice 3 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `466c6613`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-3-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-3/`.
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

### Slice 3 — the test of the order of the five lists of the Understanding

- **Goal:** A new test `tests/sim/understanding-order.test.mjs`, marked with the line `invariant:` of the invariant of Foundation entries, row 13 and the line `decision:` of the decision of Foundation entries, row 2 („A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there”), shows that each of the five lists — trees, actions, conditions, items, creatures — changes only by a discovery, which adds things after the last thing of its kind and keeps the order of those before: through `discover` and through the game minutes of a manual map run that discover several kinds in one minute (`src/browser/sim/game.ts`, where `found` and `together` both write the Understanding), and against every other function of the simulation that returns a game state, which leaves each list as it found it, an earning loop's map run among them (invariant `loop-run-knowledge`). The test catches a change that sorts a list, puts a thing before the last of its kind, or drops one; seen once with a failure (a list reordered by hand in the test's setup or a stand-in) before it passes. Nothing a player sees changes.
- **Change:** `tests/sim/understanding-order.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/sim/understanding.ts:640-670` discover · `src/browser/sim/game.ts:880-940` the minute of a discovery · `foundations/decisions.md:7980-8000` D-195 · `foundations/invariants.md:1178-1187` loop-run-knowledge · `.runs/task-cycles/wiedza/task.md:188-193` Decisions in play, what is new on Wiedza · `.runs/task-cycles/wiedza/task.md:254-254` Settlements to record, the sixth · Foundation entries, rows 2, 13
- **Model:** same — the test has to catch every way a later change could reorder a list, which needs a design of what it plays and compares
- **Risk:** none
- **Checks:** `npm test -- tests/sim/understanding-order.test.mjs` (written first, seen failing once) · `npm test -- tests/sim/discovery.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 2, 13

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Każda z pięciu list Zrozumienia zmienia się tylko przez odkrycie, które dokłada rzeczy po ostatniej rzeczy jej rodzaju.
