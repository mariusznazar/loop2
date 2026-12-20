# Handoff to the executor of slice 15 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `2e92f085`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-15-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-15/`.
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

### Slice 15 — the card of a thing of Wiedza

- **Goal:** (Amended by the orchestrator after the executor's question: `ThingDetails` of Slice 11 takes an `ItemId`; it is widened in this slice to a thing-neutral form — it takes the values it draws: the icon, the name, the description, the piece, the facts, the count in the chest or `null`, `isNew` and the closing sentence — and `ItemDetails` of the chest keeps its signature and its output, which `tests/view/item-details.test.mjs` and `tests/view/chest-pieces.test.mjs` keep checking; the card of an action, a creature and the campfire then reach the shared content through it.) A new component `src/browser/view/knowledge-card.tsx` draws the card of one thing of Wiedza from the shared content `ThingDetails` of Slice 11 (the icon in its square on `highlight` framed in `divider`, the name, the plaque „nowe” where given, the description, the pairs of the facts and a closing sentence in `text-secondary` where given): the icon, the name and the description from the game's data, the plaque where the thing is new, the facts and the closing sentence „Liczby bazowe, bez wprawy i umiejętności.” as the module `knowledge-card-facts.ts` of Slice 14 gives them; no „w skrzynce: {n}” and no numbers of a piece (the task's *To do*, items 5 and 6; Foundation entries, rows 11, 14 and 15). A new test `tests/view/knowledge-card.test.mjs` draws the card of an action, of an item, of the campfire and of a creature, new and not, and holds what each shows and what none shows, its lines `decision:` of D-416 and of the decision of Foundation entries, row 11, written first. Nothing a player sees changes, since no screen draws the card yet; the walk is left to Slice 19, with the requirements of the task's *To do*, items 5 and 6.
- **Change:** `src/browser/view/knowledge-card.tsx` · `tests/view/knowledge-card.test.mjs` · `src/browser/view/item-details.tsx` · `tests/view/item-details.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/item-details.tsx` · `.runs/task-cycles/wiedza/task.md:31-32` To do, items 5 and 6 · Foundation entries, rows 1, 11, 14, 15
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-card.test.mjs` (written first) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 11, 14 · Foundation entries, rows 1, 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 3 — Pod tytułem „Wiedza” stoi zdanie „Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.”
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
- row 8 — Karta czynności i karta stworzenia, w której fakty mają liczbę, ma pod faktami jedno zdanie w `text-secondary`: „Liczby bazowe, bez wprawy i umiejętności.”; karta przedmiotu i ogniska zostaje przy linii „Bazowo, bez wprawy i umiejętności: …”.
