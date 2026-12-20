# Handoff to the executor of slice 20 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `a2fbc6de`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-20-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-20/`.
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

### Slice 20 — the trees of „Umiejętności” in the look of the mockup

- **Goal:** The tab „Umiejętności” (`src/browser/view/knowledge-trees.tsx`, made by Slice 12) takes the look of the mockup (the task's *To do*, item 7; D-416, third to sixth paragraph; Foundation entries, row 11): the known trees in the order of the data, each a folded line across the width of the area with its collapser, its name in `text-strong` and „{n} gałęzi” in `text-label`, the plaque „nowe” beside the name of a tree new since the last visit (the element of the class `plaque-new` of Slice 9, a pill filled with `discovery` with its words in `page`), opened and folded by a click anywhere on the line and from the keyboard by the collapser (D-500); each entering starting with the trees folded and a change of tab keeping them; an open tree showing each branch with its name in `text-strong`, „· {n} stopni” in `text-label`, „od poziomu {n}” for a branch of a tier above the first (D-496), its description under its name and the prices of all its steps in `text-secondary` drobnym pismem, and under the description, in both layouts, its steps as step tiles — first „bez gałęzi” with the value with no step bought, then each step with „I · 1 pkt” over its value — on `highlight` with a line in `divider`, no control, from the tokens of Slice 8; a branch whose data give no number with its description and prices and no step tiles; the unit of each value declined as on Postać and „do ” before each value above 0 of „Szybki posiłek” (D-199); the line `divider` between trees and the indent of the branches in the computer layout, none in the phone layout. Rules 31 to 35, which task 8 took off the styleguide, come back in no old wording (task, *Context*). Rules of `src/browser/knowledge-screen.css`. `tests/view/knowledge-trees.test.mjs` holds the step tiles where the line of steps stood, the counters' roles, the plaque on a new tree and on no other, with their lines `decision:` re-pointed to D-416 and the decision of Foundation entries, row 11, written first. The walk, which this slice takes since the product shows the trees: at 1280 × 720 and at 360 px with touch, the trees folded at an entering, a tree opened by a touch on its line and by Enter on its collapser, the step tiles under each branch with a number and none under one without, the plaque on a new tree.
- **Change:** `src/browser/view/knowledge-trees.tsx` · `src/browser/knowledge-screen.css` · `tests/view/knowledge-trees.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/wiedza/task.md:32-33` To do, items 6 and 7 · `.runs/task-cycles/wiedza/task.md:147-147` Context, the rules 31 to 35 · `foundations/decisions.md:5773-5787` D-500 · `.claude/skills/loop2-play/SKILL.md:1-103` loop2-play, start and operate · `.claude/skills/loop2-play/SKILL.md:104-281` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:599-615` End the check · Foundation entries, rows 1, 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-trees.test.mjs` (the new cases written first) · `npm test -- tests/view/knowledge-view.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 8, 12, 13, 18, 19 · Foundation entries, rows 1, 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
