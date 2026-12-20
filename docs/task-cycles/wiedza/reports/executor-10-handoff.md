# Handoff to the executor of slice 10 (stage `make-change`)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions` in your report.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`. Slice base: `4d3a73ac`. Make your commits on this branch, by path (`git add <path>`, never `-A`), messages in English as the log does.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice". Read a file it names (`task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`...) only when the step that names it comes.
- Report: `.runs/task-cycles/wiedza/reports/executor-10-report.md` (the input of the cycle's scripts; where your tool refuses the write, return the report whole as your answer). Required sections: **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, the own-work check; `none` is an answer.
- Your directory for working copies: `.runs/executor-10/`.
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

### Slice 10 — the tile of a thing and the tab with its dot on the kitchen-sink page

- **Goal:** The kitchen-sink page shows the tile of a thing (`ReactButton` of the kind `thing-tile`, made by Slice 6 and drawn by Slice 9) in each of its states, one sample to a state — at rest, open, with the plaque „nowe” and open with the plaque — as „Kafel przedmiotu” and „Kafel przedmiotu otwarty” stand (the task's *To do*, item 13; D-44: „shown on the kitchen-sink page in each of their states”), in `src/browser/kitchen-sink/tile-kind-samples.tsx`, the file Slice 5 made for the tiles' samples; hover and focus forced as the page forces them, disabled where the screen can disable it, and error, empty and loading each with its reason. Beside the tabs of `src/browser/kitchen-sink/control-samples.tsx` it shows a tab with the dot of Slice 7 (the field `fresh`), chosen and not. Made-up names, no game state (D-45). The check in a browser of the kitchen-sink page at 1280 × 720 and at 360 px is this slice's; the page is not the running product.
- **Change:** `src/browser/kitchen-sink/tile-kind-samples.tsx` · `src/browser/kitchen-sink/control-samples.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/kitchen-sink/sample-parts.tsx` · `.runs/task-cycles/wiedza/task.md:45-45` To do, item 13 · Foundation entries, rows 11, 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run kitchen-sink` opened at 1280 × 720 and at 360 px
- **Depends on:** Slices 5, 9

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo umiejętności zyskane od ostatniej wizyty nosi plakietkę „nowe” obok nazwy w swoim wierszu, tę samą co na kaflu, a zakładka „Umiejętności” kropkę; zdania o rolach tej plakietki stoją w tej samej decyzji.
- row 2 — Przy wejściu na ekran Wiedza stoi pierwsza zakładka, w której czeka coś nowego, a gdy nic nowego nie czeka — „Czynności”.
- row 4 — Kafel rzeczy Wiedzy to nowy rodzaj wspólnego przycisku — ikona nad nazwą, szerokość z siatki, plakietka „nowe” w rogu, stale na `highlight` z ramką w `control-border`, w ramce `accent`, dopóki stoi jego karta — zapisany w decyzji dla całego widoku z relacją `derives from D-44`, jak zwijak (D-500), z rolami plakietki na kaflu.
- row 5 — Plakietka „nowe” to pigułka wypełniona `discovery` z napisem w `page`, a zdania o tym wypełnieniu i napisie stoją w decyzjach miejsc plakietki — kafla z wiersza 4 oraz karty i wiersza drzewa w decyzji z wierszy 1–2 — z relacjami `narrows D-39 · narrows D-40`.
