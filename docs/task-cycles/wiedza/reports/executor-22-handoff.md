# Handoff to the executor of slice 22 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `7f207b28`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-22-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-22/`.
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

### Slice 22 — a step of a later moment scrolls to an element mostly out of the window

- **Goal:** A step of a later moment of the tutorial scrolls the page when its element stands in the window only in a small part, though its frame fits (the task's *To do*, item 14 (b)): in `src/browser/view/controls/react-tutorial-step.tsx` the scroll of a step of a later moment (`standingScroll` with `nearest`, used where the element or the frame stands out of the window) also scrolls where most of the element lies outside the window, as little as brings it in, so that after „Pokaż podpowiedzi od nowa” from the top of the page on the phone the band of a discovery, of which 21 of 187 px stood in the window, comes into it with its step. A step of a first visit keeps its scroll to the middle. `tests/view/tutorial-step-place.test.mjs` gets the case of an element mostly below the window whose frame fits, scrolled, and of an element wholly in the window, not scrolled, written first. The walk, which this slice takes: at 360 px with touch, the hints brought back with the page at its top and a map run whose band of a discovery stands at the bottom: the page scrolls the band and its step into the window; at 1280 × 720 the same moment moves the page no more than before.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `tests/view/tutorial-step-place.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/wiedza/task.md:46-46` To do, item 14 · `.claude/skills/loop2-play/SKILL.md:1-103` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:104-281` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:599-615` End the check
- **Model:** same — it changes when the placement of the step scrolls, which every later moment of the tutorial uses
- **Risk:** none
- **Checks:** `npm test -- tests/view/tutorial-step-place.test.mjs` (the cases written first) · `npm test -- tests/view/tutorial-step.test.mjs` · `npm test -- tests/view/tutorial-step-reach.test.mjs`
- **Depends on:** none
