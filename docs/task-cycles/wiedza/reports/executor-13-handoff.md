# Handoff to the executor of slice 13 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `eaa83785`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-13-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-13/`.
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

### Slice 13 — the lines of the tabs of Wiedza and of what is new

- **Goal:** `src/browser/view/knowledge-lines.ts` gives, as pure functions, from the Understanding and the counts the game state held before the entering (the five counts keyed `trees`, `actions`, `conditions`, `items`, `creatures` that Slice 1 put into the game state as `knowledgeSeen`): the tabs in the order „Czynności”, „Przedmioty”, „Stworzenia”, „Umiejętności”, a tab with nothing to show left out; under each the counter — the number of its things, or for „Umiejętności” „{n} drzew” declined („1 drzewo”, „3 drzewa”, „8 drzew”), the number and the word joined by a plain space (the function `counted`); the things of a tab of a kind in the order of discovery, the newest last, the campfire among the items, each with its key, icon, name and whether it is new; whether a tab holds a thing new, „Umiejętności” for a new tree; and the tab that stands at the entering — the first, in the order of the bar, in which something new waits, else „Czynności” (task, Q3; Foundation entries, row 11). A thing, and a tree, is new where its place in the list of its kind lies beyond the count held for that kind (Foundation entries, row 2), whatever order the screen shows the trees in. The lines of the trees carry whether each tree is new. The functions the screen draws today stay until Slice 21 removes them. `tests/view/knowledge-lines.test.mjs` gets the cases of each of these, with their lines `decision:` of D-416 and of the decisions of Foundation entries, rows 2 and 11, written first. Nothing a player sees changes.
- **Change:** `src/browser/view/knowledge-lines.ts` · `tests/view/knowledge-lines.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/wiedza/task.md:28-29` To do, items 2 and 3 · `.runs/task-cycles/wiedza/task.md:32-32` To do, item 6 · `.runs/task-cycles/wiedza/task.md:68-73` Q8 · `.runs/task-cycles/wiedza/task.md:80-85` Q3 · `.runs/task-cycles/wiedza/task.md:188-193` Decisions in play, what is new on Wiedza · Foundation entries, rows 1, 2, 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/knowledge-lines.test.mjs` (the new cases written first) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 1, 2, 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
