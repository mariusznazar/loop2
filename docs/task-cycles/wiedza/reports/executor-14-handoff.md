# Handoff to the executor of slice 14 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `6d8bac8c`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-14-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-14/`.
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

### Slice 14 — the facts of the card of each kind

- **Goal:** As the plan's *Choices* give (copied): „The facts of a card come from a new pure module `src/browser/view/knowledge-card-facts.ts`, from the game's data and the solved maps alone, with no character and no skill; the sentence „Liczby bazowe, bez wprawy i umiejętności.” stands as a constant in `src/browser/view/knowledge-facts.ts` beside `BASE_VALUES_LEAD`.” The module gives for each thing the pairs of name and value and whether the closing sentence stands, as the task's *To do*, item 5 gives them: for an action „Czas” — „{n} min” for fixed minutes („Załóż” and „Opatrz” too), „tura” for the seven actions of combat, „zależy od rzeczy” for „Zjedz” and „Wytwórz”, none for the three movements — and „Zużywa”, the price of the data in the form of D-363, the pieces and then the nature energy by its full name („Zużywa: 2 patyki, 10 energii natury” at „Zapal — ognisko”, „Zużywa: 25 energii natury” at „Otul”, „Zużywa: 15 energii natury” at „Odnów”), none for the eight actions whose target gives their price; for an item and for the campfire the pairs split at the first colon from the lines of where it comes from and of its base values (`knowledge-facts.ts`), the latter leading with „Bazowo, bez wprawy i umiejętności”, parts joined by „ · ”, with no closing sentence; for a creature „Skąd”, the open maps (`sendMaps` of `map-lines.ts`) whose attackers name it, joined by commas, and „Łup”, its loot in the forms of the counts; a fact the data do not have stands nowhere; the closing sentence stands at an action's and a creature's card whose facts hold a number, and at no other (Foundation entries, rows 14 and 15). A number joined to its unit or noun by a no-break space. A new test `tests/view/knowledge-card-facts.test.mjs` holds each of these by identifiers of the data, its lines `decision:` of D-416, D-293 and D-363, written first. Nothing a player sees changes.
- **Change:** `src/browser/view/knowledge-card-facts.ts` · `src/browser/view/knowledge-facts.ts` · `tests/view/knowledge-card-facts.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/program-editor.ts:294-343` actionTime and actionPriceText · `src/browser/sim/program.ts:120-197` actionPrice · `src/browser/sim/data/actions.ts:1-90` the shape of an action · `src/browser/view/map-lines.ts:15-28` sendMaps · `src/browser/sim/data/maps.ts:51-80` the attackers of a map · `src/browser/sim/data/creatures.ts:1-30` the shape of a creature · `foundations/decisions.md:10688-10719` D-293 · `.runs/task-cycles/wiedza/task.md:31-31` To do, item 5 · `.runs/task-cycles/wiedza/task.md:126-136` Q9 and Q10 · Foundation entries, rows 1, 14, 15
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-card-facts.test.mjs` (written first) · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 1, 14, 15

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Pod tytułem „Wiedza” stoi zdanie „Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.”
- row 8 — Karta czynności i karta stworzenia, w której fakty mają liczbę, ma pod faktami jedno zdanie w `text-secondary`: „Liczby bazowe, bez wprawy i umiejętności.”; karta przedmiotu i ogniska zostaje przy linii „Bazowo, bez wprawy i umiejętności: …”.
