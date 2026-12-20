# Handoff to the executor of slice 6 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `68c57eea`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-6-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-6/`.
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

### Slice 6 — the tile of a thing, a kind of the shared button

- **Goal:** The shared button has the kind of the tile of a thing (Foundation entries, row 12; the task's *To do*, item 3), as the plan's *Choices* give (copied): „The tile of a thing is the kind `thing-tile` of `ReactButton` (class `thing-tile`): the icon of the thing as a mask over its name, the plaque „nowe” in its upper right corner where the screen marks the thing new, `aria-expanded` telling whether its card stands open; the plaque is an element of the class `plaque-new`, whose rule stands in `src/browser/styles.css` beside the tile's, and the card and the tree of Wiedza draw the same element.” The name under the icon is the tile's text, read by a reader of the screen with the plaque's word after it; the tile carries no count. `tests/view/shared-controls.test.mjs` draws the React form of the kind with and without the plaque, with its card open and shut, and checks the element, the classes, `aria-expanded`, the mask of the icon, the text and the answer to a click, written first. Its look comes in Slice 9 and its samples in Slice 10; nothing a player sees changes, since no screen draws it yet; the walk is left to Slice 18, which shows it, with the requirements of the task's *To do*, item 3.
- **Change:** `src/browser/view/controls/react-button.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/shared-controls.test.mjs:1-74` its imports and helpers · `tests/view/shared-controls.test.mjs:4352-4405` the cases of the item tile · `foundations/decisions.md:5246-5266` D-44 · `.runs/task-cycles/wiedza/task.md:29-29` To do, item 3 · `.runs/task-cycles/wiedza/task.md:86-92` Q4 · Foundation entries, row 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` (the cases written first) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 12

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Kafel rzeczy Wiedzy to nowy rodzaj wspólnego przycisku — ikona nad nazwą, szerokość z siatki, plakietka „nowe” w rogu, stale na `highlight` z ramką w `control-border`, w ramce `accent`, dopóki stoi jego karta — zapisany w decyzji dla całego widoku z relacją `derives from D-44`, jak zwijak (D-500), z rolami plakietki na kaflu.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
