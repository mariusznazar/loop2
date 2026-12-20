# Handoff to the executor of slice 4 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `382f7c99`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-4-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-4/`.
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

### Slice 4 — bringing the hints back takes the mark of the tutorial's pause off the map run

- **Goal:** As the plan's *Choices* give (copied): „`restoreHints` of `src/browser/sim/hints.ts` also takes the mark of the pause for the tutorial (`pausedForTutorial`) off a manual map run that carries it, leaving the pause itself as it is, so the map run started before the hints were brought back is no first map run after a reload (D-519, first paragraph); `src/browser/view/tutorial-tracker.ts` is not changed.” (the task's *To do*, item 14 (a)). The function changes nothing passed to it. `tests/sim/hints.test.mjs` gets the case of a first map run waiting in the tutorial's pause whose mark „Pokaż podpowiedzi od nowa” takes off, the pause staying, and of a map run with no mark left as it was, written first. It goes into the same change as the raise of the version of Slice 1, so saved games are refused once. The walk, which this slice takes since the product shows the change: at 1280 × 720, a new game's first map run waits on its pause with the window „Jak myśli {imię}”; the player skips it, brings the hints back from the menu „Konto” and reloads the page: the window does not stand on that map run, and the next map run the player starts brings it; the same at 360 px with touch.
- **Change:** `src/browser/sim/hints.ts` · `tests/sim/hints.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/view/tutorial-tracker.ts:246-262` leftByReload · `src/browser/view/tutorial-tracker.ts:587-602` the restore · `foundations/decisions.md:14622-14636` D-519 · `.runs/task-cycles/wiedza/task.md:46-46` To do, item 14 · `.claude/skills/loop2-play/SKILL.md:1-103` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:104-281` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:599-615` End the check
- **Model:** cheaper
- **Risk:** trust boundary — the mark of the pause for the tutorial that `src/browser/sim/saved-game.ts` keeps (D-519), changed in the same change as the raise of its version
- **Checks:** `npm test -- tests/sim/hints.test.mjs` (the case written first) · `npm test -- tests/sim/tutorial.test.mjs` · `npm test -- tests/view/tutorial-tracker.test.mjs` · `npm test -- tests/invariants/test_simulation_inputs.py`
- **Depends on:** Slice 1
