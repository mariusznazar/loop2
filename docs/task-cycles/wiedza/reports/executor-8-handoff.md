# Handoff to the executor of slice 8 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `13859697`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-8-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-8/`.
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

### Slice 8 — the tokens of the tile, the plaque, the dot and the step tiles

- **Goal:** `src/browser/tokens.css` holds the values of the plan's *Choices* (copied): „New tokens, each with its `Source:` as the rule „Every value with its source” gives for a value of the mockups of the review of 2026-12-11 (`makiety_interfejsu/wiedza.html` and its line), where no token of the file holds the same value with the same meaning: the icon of the tile of a thing, 34 px (line 71); the name of the tile, 14 px, with a line height of 1.25 (line 72); the corner of the tile, 8 px (line 68); the plaque „nowe”, 11 px, with a padding of 0 and 7 px (line 61), and its distance from the upper and the right edge of the tile, 6 px (line 73); the dot of a tab, 7 px, standing 5 px from the name (line 44); the step tile of a branch, its corner 6 px, its padding 5 px and 10 px, a gap of 6 px between step tiles and its numeral 12 px (lines 118–120). The padding of the tile, 12 px and 8 px, its gap of 8 px and the gaps of the grid and beside the card take the steps of the spacing scale; the minimum column of 118 px, the three columns of the phone, the card's 380 px and the step tile's least width of 80 px are dimensions of the layout and no token (rule „No value in place of a design token”).” Nothing reads them yet; nothing a player sees changes.
- **Change:** `src/browser/tokens.css`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:1-11` its head · `src/browser/tokens.css:66-82` the type · `src/browser/tokens.css:105-126` the tabs and the tiles · `src/browser/tokens.css:141-161` the corners · `src/browser/tokens.css:310-326` the plaques of rules and badges
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py`
- **Depends on:** none
