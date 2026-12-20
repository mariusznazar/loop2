# Handoff to the executor of slice 17 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `ed900c12`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-17-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-17/`.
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

### Slice 17 — the new view of Wiedza with its tabs and grids, not yet drawn by the screen

- **Goal:** Two new components, which the screen does not draw until Slice 18: `src/browser/view/knowledge-view.tsx`, the frame — the title „Wiedza” in the size of a title and under it the sentence „Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.” in `text-secondary` (Foundation entries, row 14), then the shared bar of tabs (`ReactTabBar`) with the tabs and counters of Slice 13 and the dot of Slice 7 (the field `fresh` of a tab, a dot in `discovery` with „Coś nowego”) where a tab holds something new, sticking to the top of the window and scrolling sideways where the tabs do not fit, the tab of Slice 13 standing at the entering, and under it the content of the tab picked, the trees of Slice 12 (`knowledge-trees.tsx`) under „Umiejętności”; and `src/browser/view/knowledge-kind-tab.tsx`, the tab of a kind — the grid of its things as tiles of a thing (`ReactButton` of the kind `thing-tile`, Slice 6), each with its icon, its name and the plaque „nowe” where new, in the order of discovery, in the computer layout as many columns of at least 118 px as the width holds and in the phone layout three columns (Foundation entries, rows 1, 2 and 11; the task's *To do*, items 1, 2, 3, 6 and 8). The frame takes the Understanding, the solved maps and the counts held before the entering, and keeps those counts and which trees stand open in the state of its own component; a change of tab keeps them. A click on a tile does nothing yet: Slice 19 brings the card. No level of a character, practice, points or „Kup” stands, and the view changes nothing of the game state. Rules of `src/browser/knowledge-screen.css` for the title's sentence and the grid, each in both layouts (the rule „Two layouts and one threshold between them”). A new test `tests/view/knowledge-view.test.mjs` holds the title and its sentence, the four tabs with their counters in `text-label`, a tab with nothing to show standing nowhere, a new game with the one tab „Czynności” counting „1” and its bar standing, the dot on a tab with a thing new and on no other, the tab of the entering, the plaques of the tiles for each thing beyond the counts and no other, a thing gained while the view stands new, the trees' state kept through a change of tab, and no level, practice, points, „Kup” or change of the game state, with their lines `decision:` of D-416 and of the decisions of Foundation entries, rows 2 and 11, written first; and `tests/view/knowledge-kind-tab.test.mjs` the grid of tiles in their order with their plaques. Nothing a player sees changes; the walk is left to Slice 18, with the requirements of the task's *To do*, items 1, 2, 3, 6 and 8.
- **Change:** `src/browser/view/knowledge-view.tsx` · `src/browser/view/knowledge-kind-tab.tsx` · `src/browser/knowledge-screen.css` · `tests/view/knowledge-view.test.mjs` · `tests/view/knowledge-kind-tab.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/controls/react-tab-bar.tsx:1-77` the bar of tabs · `.runs/task-cycles/wiedza/task.md:27-29` To do, items 1 to 3 · `.runs/task-cycles/wiedza/task.md:32-32` To do, item 6 · `.runs/task-cycles/wiedza/task.md:34-34` To do, item 8 · `.runs/task-cycles/wiedza/task.md:174-187` Decisions in play, D-416 · `.runs/task-cycles/wiedza/task.md:188-193` Decisions in play, what is new on Wiedza · Foundation entries, rows 1, 2, 6, 11, 12, 14
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-view.test.mjs` (written first) · `npm test -- tests/view/knowledge-kind-tab.test.mjs` (written first) · `npm test -- tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 7, 9, 12, 13 · Foundation entries, rows 1, 2, 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 3 — Pod tytułem „Wiedza” stoi zdanie „Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.”
- row 4 — Kafel rzeczy Wiedzy to nowy rodzaj wspólnego przycisku — ikona nad nazwą, szerokość z siatki, plakietka „nowe” w rogu, stale na `highlight` z ramką w `control-border`, w ramce `accent`, dopóki stoi jego karta — zapisany w decyzji dla całego widoku z relacją `derives from D-44`, jak zwijak (D-500), z rolami plakietki na kaflu.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
