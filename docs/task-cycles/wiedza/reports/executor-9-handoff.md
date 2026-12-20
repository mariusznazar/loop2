# Handoff to the executor of slice 9 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `e1639645`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-9-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-9/`.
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

### Slice 9 — the look of the tile of a thing, of the plaque „nowe” and of the dot of a tab

- **Goal:** `src/browser/styles.css` draws the three parts Slices 6 and 7 made (the kind `thing-tile` of `ReactButton` with its plaque, an element of the class `plaque-new`, and the dot of a tab, an element of the class `tab-dot`), from the tokens of Slice 8: the tile with its icon over its name, which breaks between words and is never cut, its width taken from its grid, always on `highlight` with its frame in `control-border`, unchanged under the pointer, framed 2 px in `accent` while `aria-expanded` is true, its plaque in its upper right corner; the plaque a pill filled with `discovery` with its words in `page`; the dot in `discovery` beside the name of the tab; in the phone layout the tile holds the touch target and, on a device with no pointer that hovers, takes no background under the pointer (Foundation entries, rows 5, 11 and 12; the task's *To do*, items 3 and 6). A new test `tests/view/knowledge-controls-look.test.mjs`, through the real stylesheet (`tests/view/game-stylesheets.mjs`), holds the tile on `highlight` framed in `control-border`, the frame in `accent` while its card stands open and the same frame under the pointer as at rest, the plaque filled with `discovery` with its words in `page`, and the dot in `discovery`, each case with its line `decision:` of the decisions of Foundation entries, rows 11 and 12 and D-499, written first. Nothing a player sees changes, since no screen draws them yet; the walk is left to Slice 18, with the requirements of the task's *To do*, items 3 and 6.
- **Change:** `src/browser/styles.css` · `tests/view/knowledge-controls-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:560-730` the tabs and the bar of tabs · `src/browser/styles.css:835-960` the tiles, the item tile and the explanation button · `src/browser/styles.css:1675-1700` the item tile in the phone layout · `src/browser/styles.css:1775-1795` the tiles on a device that does not hover · `tests/view/game-stylesheets.mjs` · `tests/view/stylesheet-rules.mjs` · `.runs/task-cycles/wiedza/task.md:29-29` To do, item 3 · `.runs/task-cycles/wiedza/task.md:32-32` To do, item 6 · Foundation entries, rows 5, 11, 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-controls-look.test.mjs` (written first) · `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 6, 7, 8 · Foundation entries, rows 5, 11, 12

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 4 — Kafel rzeczy Wiedzy to nowy rodzaj wspólnego przycisku — ikona nad nazwą, szerokość z siatki, plakietka „nowe” w rogu, stale na `highlight` z ramką w `control-border`, w ramce `accent`, dopóki stoi jego karta — zapisany w decyzji dla całego widoku z relacją `derives from D-44`, jak zwijak (D-500), z rolami plakietki na kaflu.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
