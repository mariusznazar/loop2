# Return step, phase 2

**Status:** done with concerns. No foundation entry written or changed, no file changed, no commit.

- Head: `71d89cc7`, unchanged. Compared: `git diff origin/main...71d89cc7` (`origin/main` at `1e83181b`).

The concern is one repeat that the method gives this step to merge and that I left, see "Repeats named, not merged".

## Settlements written and where each went

This step wrote none. The five rows of *Settlements to record* already stand, from slices 2.1 and 2.3, and match the code:

| Row | Where it stands |
|---|---|
| 1 | D-539 |
| 2 | D-271, the two withdrawn facts, `sprite-credits`, *External context* of the part map |
| 3 | `guidelines/styleguide-browser-view.md`, the style of the mage and of the wolf |
| 4 | D-640 |
| 5 | D-415 |

- Glossary terms: none. "kaftan", "materials" and "parts" are used in no meaning that needs an entry.
- Environment facts: none. The change rests on no new source outside the product.
- Projected entries: none.
- Choices that bind after the merge: none beyond the rows. The exchange of the places of the mushroom and the herb (fix 2) and the reach of the glow boxes are scene data (D-18) and stay rows of the questions tables.
- Invariants: none.
- To do 9 (a beaten creature on the last image): no entry, as the handoff says.

## Compared with the code and left as it is

- D-271, D-415, D-539, D-640: hold for the code at head (the diff of each read; the join of the craftsman, the kaftan in its materials, the two packs, the ready frames of bear and fox).
- D-447, the pair "the picture of the craftsman cut from the frames of its own figure once that archetype has them": holds.
- `sprite-credits`: the list of `README.md` names two packs, `PACK_CREDITS` holds the dust's line.
- Part map: `build-tools` names the join of the craftsman of parts and lists `tests/craftsman-sprites.test.mjs`, the variants test is gone; `browser-view` covers `assets/sprite-sources/**` and `assets/sprite-variants/**`, the latter now holding its `README.md` alone.
- `src/browser/sim/data/scene.ts`: the comment over `CHARACTER_FIGURE` (craftsman within columns 21 to 42 and rows 30 to 63) holds against the measure of executor 2.5.

## Other places that state what changed

Searched, without `.the-way`:

- outside `foundations/` and `assets/`, across line breaks: `three packs`, `trzy paczki`, `bears, deer`, `lpc-bears`, `cc-by-4`, `craftsman-variants`, `craftsman-<`, `sprite-sources/craftsman-`, the removed variant directories, `body-{idle,run,bend,death}`, `outfit`, `base character`, `frames of the/its/their pack`, `upside down`, `do góry nogami`, `pack's bear/fox/base`, `z paczki`;
- in `foundations/`: `craftsman`, `bear`, `fox`, `mushroom`, `herb`, `kaftan`, `sprite-sources`, `sprite-variants`, `props`;
- in `guidelines`, `.claude`, `.agents`, `README.md`, `AGENTS.md`, `src`, `scripts`: the names of the figures beside words of pictures, frames and packs.

Found no place that still states the old thing. The hits left are true (made-up fixtures in `tests/drawing-variants.test.mjs`, test cases of `body-row-clothing` that use "outfit" for worn items, a licence in `package-lock.json`).

## Repeats named, not merged

- `makeSprites` in `scripts/craftsman-sprites.mjs` and `scripts/mage-sprites.mjs`, about ten lines that differ in the name of the figure. It is code taken over, `guidelines/coding-node-script.md` does not list it as repeated on purpose, and section 1 of `change/SKILL.md` gives the return step the merge. I left it because it is finding 7 of the review of the whole change, which you decided waits for the next change of the two scripts (`fix-2-handoff.md`, `cycle.md`). If that decision was meant for the fix only, the merge is one exported function in `scripts/mage-sprites.mjs` taking the figure's name.
- The test of the committed sheets and the writer of made-up materials in `tests/craftsman-sprites.test.mjs` and `tests/mage-sprites.test.mjs`: named by executor 2.2, not opened by me beyond the craftsman's side.
- The command frame (`readArguments`, the closing block): listed as repeated on purpose.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: any test (nothing changed); the full `npm test`, which is the cycle's.

- **Walk:** the step alters no behaviour a user sees.
- **Own-work check:** the requirement most likely unmet for this step was that no place still states the old pictures; the searches above showed none.
- **Reaches beyond the dispatch:** `reports/fix-2-handoff.md`, finding 7 of `reports/reviewer-whole-2-report.md`, lines of `cycle.md` on that finding, the two `makeSprites`.
- **Working copies:** none made.
- **Unread material:** `guidelines/testing.md`, `foundations/part_map.md` and the decisions were read in the passages of the diff and of the searches, not whole; of the diff, the removed lines of `tests/` and `README.md` were not printed; `reports/executor-2.1` to `2.5` and `fix-2` read whole, the other reviewers' reports only as said above.
- **Searches not found or unclear:** whether "finding 7 is left" binds this step too.
