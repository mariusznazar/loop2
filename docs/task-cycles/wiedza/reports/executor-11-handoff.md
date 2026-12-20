# Handoff to the executor of slice 11 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `17ed141c`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-11-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-11/`.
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

### Slice 11 — the shared content of the details of a thing

- **Goal:** As the plan's *Choices* give (copied): „The content of a card is one shared part, `ThingDetails`, in `src/browser/view/item-details.tsx`: the icon in its square, the name, the plaque „nowe” where it is given, a line under the name where it is given („w skrzynce: {n}” of the chest), the description, a line of a piece's numbers where it is given, the pairs of the facts and a closing sentence in `text-secondary` where it is given; `ItemDetails` of the chest draws it with its count and draws as before; the card of Wiedza draws it with no count, in the look of the chest's details (the square of 40 px, `--item-details-icon-square`, and the name in the size of a heading).” This answers the task's *Questions carried to cycle*, the second. The plaque is the element of the class `plaque-new` that Slice 9 draws (a pill filled with `discovery` with its words in `page`); the description and the facts break between words; a number joined to its unit or noun keeps its no-break space (the task's *To do*, item 5). `tests/view/item-details.test.mjs` keeps every case of the chest's details passing unchanged and gets cases of the shared part with no count, with the plaque and with the closing sentence, written first. Nothing a player sees changes: the details of the chest stand as before.
- **Change:** `src/browser/view/item-details.tsx` · `src/browser/item-details.css` · `tests/view/item-details.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:11686-11716` D-503 · `.runs/task-cycles/wiedza/task.md:31-31` To do, item 5 · `.runs/task-cycles/wiedza/task.md:159-159` Questions carried to cycle, the second · Foundation entries, row 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/item-details.test.mjs` (the new cases written first) · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** Slice 9 · Foundation entries, row 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
