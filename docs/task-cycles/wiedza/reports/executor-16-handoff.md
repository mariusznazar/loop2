# Handoff to the executor of slice 16 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `480bc656`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-16-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-16/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## Limits on running checks
The product's full gate (`npm test` with no file argument) is held back by the human's instruction: do not run it. Run the focused checks of your slice's *Checks*. Where your slice's *Change* alters what a user sees in the running product, walk through that change in the running product as `task-cycle/change/walkthrough.md` gives; this walk is NOT held back (the held-back gate does not hold back your browser). Read `.claude/skills/loop2-play/SKILL.md` to run the game.

## Foundation check
Before you return run `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and read every error: the six errors "the quotation stands in no binding sentence of `D-416`" in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs` are expected until Slices 18 and 21; any other error — above all a `decision:` or `invariant:` line of a test you wrote or changed that quotes no binding sentence — is yours to fix before you return. Each such line quotes, in the entry's exact words, the sentence the case holds.

## Answers of step 4
Trust boundary: yes (`src/browser/sim/saved-game.ts` — saved games read from the network). Irreversible operation: no. No open design choice, no reserved choice.

## Inputs
- Frozen task: `.runs/task-cycles/wiedza/task.md`; read the passages your slice's *Read* names (line ranges of the task file). Other documents of *Read* by their paths; the ranges of `foundations/decisions.md` and `foundations/invariants.md` in *Read* come from the base — a foundation commit (`00b5a86b`) has moved the entries since: find each entry again by its heading. The foundation entries the foundation step wrote (D-416, D-531 what is new, D-532 memories, D-533 bar of the phone, D-534 tree plaque and first tab, D-535 tile of a thing, invariant `understanding-order`) are in `foundations/decisions.md` and `foundations/invariants.md` by those identifiers.
- Guidelines: those your slice's *Read* names, each whole (read per `.the-way/product-guidelines/reading.md`).

## Your slice's section of the plan (word for word)

### Slice 16 — the entering of Wiedza sets the counts and saves

- **Goal:** As the plan's *Choices* give (copied): „The entry of Wiedza, at each entering, reads the counts the game state holds, then passes the entering to `enterKnowledge` through `store.act`, which reads the clock first as every act of the player does, and gives the screen the counts read before it; the screen keeps them in the state of its own component for the visit.” `enterKnowledge` is the function of Slice 1 in `src/browser/sim/knowledge-seen.ts`, which returns the very state given where no list grew, so the store takes nothing and no save goes, and otherwise sets each count, a change the store saves at once (D-207). The entry's store widens from `get` to what the act needs; `createKnowledgeScreen` takes the counts before the entering as an option, which the view of today does not draw yet. An entering is what the rule „A screen is entered by a change of its address” of the styleguide names (task, *Context*); a drawing again, a change of tab or a click of „Wiedza” on Wiedza itself is none. A new test `tests/view/knowledge-entering.test.mjs`, with the store and a stand-in client that counts saves, holds an entering that sets each count saved once, an entering that finds no list grown leaving the game state as it was and sending no save, the counts the screen is given being those held before the entering, a drawing again setting nothing, and a thing gained during a visit standing beyond the counts at the next entering, with its lines `decision:` of the decision of Foundation entries, row 2 and of D-04, written first. Nothing a player sees changes; the walk of what this brings is left to Slice 18, with the requirements of the task's *To do*, items 6 and 9.
- **Change:** `src/browser/view/knowledge-entry.ts` · `src/browser/view/knowledge-screen.tsx` · `tests/view/knowledge-entering.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/state-store.ts:119-200` the store and its acts · `src/browser/view/screen-registry.ts:65-121` an entry of a screen · `src/browser/view/character-entry.ts` an entry that acts · `foundations/decisions.md:3964-4051` D-207 · `foundations/decisions.md:4835-4851` D-407 · `.runs/task-cycles/wiedza/task.md:35-35` To do, item 9 · `.runs/task-cycles/wiedza/task.md:144-144` Context, the entering of a screen · `.runs/task-cycles/wiedza/task.md:188-199` Decisions in play, what is new on Wiedza and D-04 · Foundation entries, rows 2, 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-entering.test.mjs` (written first) · `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/view/screen-registry.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1, 12 · Foundation entries, rows 2, 3
