# Report — designer of the spec

Status: done. Spec: `docs/task-cycles/mechanizm-zamowien/spec.md`

## Revision after the review

Finding 1 of `reports/spec-findings.md` is right and is taken. The code confirms it: `resetByScope` with „Mapy” and without „Postacie” calls `closedOutings` on the live state, which puts the whole backpack of an unfinished manual run and of each loop into the chest through `depositTrip`.

- Decision 8 now puts the rule in the two functions every piece passes from a run to the team, `movedToChest` and `teamAtRunEnd`, and names the reset among the deposits. It also rejects unmarking at the completion, with the reason.
- *Left to the maker* gets the test of that reset: no mark in the chest or on a character, the saved document loading, the next run at zero.
- A search of every place in `src/browser/sim/` that writes `chestPieces` showed no third way from a live run to the chest. The others move pieces of the chest or of a character's gear, which hold no mark, or build them in the reader from the reader's own fields.
- A reset with „Programy” alone leaves the run and the rules of its copy as they are, so the streak and the count stay; the spec needs no sentence for it.

The four checks were done again on the changed parts, with the same result.

## Questions and answers

None sent.

## Ways weighed

| Choice | Settled | Rejected, and why it lost |
| --- | --- | --- |
| Requirement in the map's data | one field `madeHere` with items, and a kit exactly with several items | a mark on `backpackItem` counts the backpack alone; a list of requirements rewrites every map |
| Items a counted order may ask for | a type in the items' data | a mark in each row: a second place to keep for one exception |
| List of items that do not go in | `keepsOut`, filtered in `sendTake` and `tripEntryCut` | a filter in each caller: a forgotten one makes the judging differ from the loop |
| Mark on a piece | optional key on the piece, only on an order | a required boolean grows every chest and save; a list of indices must be renumbered at each wear and move |
| Uncounted cords first | the number lowered to what is left, once at the end of an action | a count of cords brought in must follow every source; a rule in each action is forgotten by a later one |
| End of the mark | in the two functions a piece passes on its way from a run to the team | at the completion alone: a reset of the maps ends a live run without one; at the start of the next run: the chest would hold marks and the load accept them |
| Requirement for the view | one, with parts | one for each item: the header and the lists would join them again |
| Cannot make | predispositions less the suppressed skills, the game's own reading of D-120 | the repertoire: an undiscovered action would give the sentence |
| Warnings of an entry | a list of sentences | one joined sentence: breaks badly on a phone |
| Maps in tests | one helper that replaces a map and restores it | a parameter through the simulation: a seam in the product for tests alone |

None of these rebuilds a shape that a commit argued for; all are additions, so no commit reason is quoted.

## The four checks

1. Placeholders, empty sections: none.
2. Contradictions, inside or with the task and foundation: none found. The task leaves open whether the reader passes over the run whole. It does not, because it carries the run's pieces, so the mark and the count need rows among the fields passed over (decision 10).
3. Several independent changes: the test of the judging of a craftsman without nature energy (*To do* 7) is independent of the mechanism; the task asks for it here, and it can be a slice of its own. The list of items that do not go in can also be built apart from the count.
4. Readings picked where two were possible:
   - A „Wytwórz” under way at a change of the program counts when it finishes after the change.
   - A kit warns when any part is out of reach, in the kit's words.
   - The sentence of the list stands at the send whenever the take list names a listed item, whatever the chest holds.
   - On a map that asks both for pieces in the backpack and for made ones, „w tej samej minucie, …” stands once, at the row of the pieces in the backpack.

## For the orchestrator

- `balance/engine.mjs` passes the pieces of one run to the next by itself and would carry marks on an order. No map is one yet; task 9 has to end the marks there.
- The spec rests on no action of combat taking the cord. The branch „czary” adds verbs of combat; the check is worth repeating after its merge.
- No test and no check of the repository was run; the stage writes a spec only.

## Reaches beyond the dispatch

- Simulation, to see how pieces, runs and entries are copied: `src/browser/sim/` — `solving.ts`, `pieces.ts`, `character.ts`, `wear.ts`, `worn.ts`, `mending.ts`, `spells.ts`, `gathering.ts`, `landing.ts`, `run.ts`, `programs.ts`, `trip.ts`, `judging.ts`, `gear.ts`, `closed-outings.ts`, `reset-scope.ts`, `loop.ts`, `game.ts`, `understanding.ts`, `skills.ts`, `saved-game.ts`, `carried-team.ts`, `data/maps.ts`, `data/items.ts`, `data/archetypes.ts`.
- View, to see where the texts stand: `src/browser/view/` — `status-row.ts`, `map-lines.ts`, `map-page.tsx`, `catalog-lines.ts`, `trip-lines.ts`, `send-card.tsx`, `run-header.tsx`, `end-window.tsx`, `end-window-lines.ts`, `rule-editing.tsx`, `rule-panel.tsx`, `program-panel.tsx`, `scene-picture.ts`, `archetype-words.ts`.
- `balance/engine.mjs`, `balance/stock.mjs` — whether a run's pieces live on there.
- Tests, for the ways a map is laid and a field is named as passed over: `tests/sim/trip.test.mjs`, `tests/sim/held-items.test.mjs`, `tests/sim/carried-fields.test.mjs`, `tests/view/held-items-bar.test.mjs`, `tests/view/map-page.test.mjs`.
- Invariants `simulation-inputs`, `content-identifiers`, `save-version`, `saved-game-reader`, `function-and-file-size`; `foundations/glossary.md` for the term „zamówienie”; `.the-way/task-cycle/spec/design.md`, which the method names.

**Unread material:**

- `guidelines/testing.md` — read: *When to read*, *Levels*, the rules up to the head of the table of trust boundaries. Not read: that table and the recipes.
- `guidelines/styleguide-browser-view.md` — read: the screen Mapy, the screen of a map run, the line on the sentence of the rule panel. Not read: the rest, among it the rest of the editing of a program.
- `guidelines/coding-browser-module.md` — read nearly whole; a stretch before its last part was cut in the output.

**Searches not found or unclear:** „zamówien” in `foundations/` gave no entry, so the glossary term is new. Otherwise none.

## Working copies

`.runs/designer` held one script and six text extracts of the foundation. It was removed before the first return. The revision made no working copy.
