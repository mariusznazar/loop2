# Report of the return step: krainy-na-mapach

**Status:** done

Change compared: `41339c38b..715d0a68f`. Commit of this step: `57545e4a9`, not pushed: `foundations/decisions.md`, `tests/view/map-catalog.test.mjs`, `tests/view/catalog-lines.test.mjs`. No code, no assertion and no binding sentence changed.

## Corrected

1. **D-271, *Verification*:** it now also names as unchecked that the picture of Pustkowie stands on dry ground (a part of a sentence the change rewords, which nothing checked and nothing named), that the picture of Martwa strefa is the one the human chose, and that one chosen later takes its place.
2. **D-271, *Rejected*:** the version without the sky said "no cost to the product known". The message the human chose from did give one, so it now reads "its slabs of earth look a little like paving".
3. **Two headers of tests**, `map-catalog.test.mjs:8` and `catalog-lines.test.mjs:2`: they named "the data of Las and its maps" as the source of the expected values; they now name the data of the regions and their maps. These are the two defects the fix's report left uncorrected; the change had added values of Martwa strefa to both files.

## Settlements and where they went

| Row | Place |
|---|---|
| 1 fourth region | data: `REGIONS` in `src/browser/sim/data/map-defs.ts` and `deadZone.region` in `src/browser/sim/data/maps.ts`; no entry |
| 2 own drawing | D-271, its paragraph on the region Martwa strefa, first sentence |
| 3 the merge does not wait | D-271, the same paragraph, second sentence |

The human's choice of the drawing stands in D-271 as made. D-271 stays marked `the cycle's` for the added examples, unchanged by this step. The pair of examples stays: no test holds what the picture shows or when it merges; the test of the own drawing reads a table of origins written by hand and not the pixels.

Meaning of D-271 as altered: the picture of the region Martwa strefa is the game's own drawing, the one the human chose; the merge of a drawing of this region does not wait for that choice. / Obraz regionu Martwa strefa jest własnym rysunkiem gry, tym, który wybrał Mariusz; scalenie rysunku tego regionu nie czeka na jego wybór.

**Parts and their checks:**

| Part of a sentence of D-271 the change writes or alters | Held by |
|---|---|
| Las, Zbocze and Pustkowie have pictures of Pixel Crawler | `tests/view/icons.test.mjs`, the case on the picture files of the regions, by the table of origins; where the pixels come from: unchecked, named |
| the picture stands on the strip and at the top of the page of a map | `tests/view/region-strips.test.mjs` and `tests/view/map-page.test.mjs` |
| the regions differ by their pictures | `tests/view/icons.test.mjs`, a file of its own for each region |
| Pustkowie on dry ground | unchecked, named by this step |
| the clearing with its chest is one still picture whatever it holds | `tests/view/camp-picture.test.mjs` |
| clearing and login picture composed of the pack | unchecked, named (where the pixels come from) |
| the campfire behind the login card, dimmed | unchecked, named |
| Martwa strefa is the game's own drawing | `tests/view/icons.test.mjs`, by the table of origins; the pixels: unchecked, named |
| what that drawing shows | unchecked, named |
| it is the one the human chose | unchecked, named by this step |
| the merge does not wait | unchecked, named |
| one chosen later takes its place | unchecked, named by this step |

## Compared and found matching

- D-24, D-149, D-272, D-325, D-327, D-331, D-466, D-1161: each speaks of the regions of the data without a count or a list. D-1029, found by my search ("maps of one region have close temperatures"), holds better than before: the maps at 37 °C no longer share a region with the frost of Pustkowie.
- Invariants `sprite-file-content`, `loop2-container-sprites` (its test takes every PNG of the directory, so the new file too) and `sprite-credits`.
- Glossary: `land`, whose *Not* line uses "region" as the change does, and `page of a map`. No new word needs an entry.
- Part map: the new file and the changed ones fall under the paths of `browser-view` and `simulation`; no part changes.
- README's paragraph on the graphics, the comments of `map-defs.ts` and `maps.ts`, the styleguide on regions, the skills of balance, play and scene art.
- Environment facts: none needed; the change rests on no new outside source.

## Not written

- "Every game map of a land of the journeys names that land to the player by the word this condition uses." The code makes it true, but the task gives the whole entry to plan task 7.
- No new decision: no choice of the change binds after the merge beyond the rows.

## Other places that state what changed

Searched every tracked file but `.the-way` for: "Martwa strefa" in its cases, `deadZone`, `REGIONS`, `REGION_PICTURES`, "region" with three or four; and "region" in the foundation, the guidelines and the skills. Changed: the places above. Named only: `foundations/decisions.md:14858`, a rejected way that speaks of the three regions of its time, which stays as *Rejected* does.

**Searches not found or unclear:**

- none

## Checks

On the text of commit `57545e4a9`; 11.8 GB of memory free before them.

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/land-bounds.test.mjs tests/view/icons.test.mjs tests/view/camp-picture.test.mjs tests/view/map-catalog.test.mjs tests/view/catalog-lines.test.mjs tests/view/region-strips.test.mjs tests/view/map-page.test.mjs` | 0 | 234 pass, 0 fail |
| `npx prettier --check tests/view/map-catalog.test.mjs tests/view/catalog-lines.test.mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run: the full gate, by the handoff's rule; CI on the request is the full run. `tests/invariants/test_loop2_container_sprites.py` needs a container and was not run by me.

**Reaches beyond the dispatch:** none.

**Unread material:**

- `.the-way/task-cycle/skill/return_step.md` and `foundation_step.md`: read whole.
- `.the-way/elements/decisions/template.md`: its last 1.6 of 30.6 KB and the separate examples not read; the rest read.
- The skills of the glossary, invariants, part map and environment facts, which `foundation_step.md` names: not read, since no such entry was written.
- `guidelines/styleguide-browser-view.md`: read in parts (its headings, "Every value with its source", "The screen Mapy", part of the section on headings, "A screen is entered…").
- `guidelines/testing.md`: read, with its longest lines from line 158 on cut short.
- `guidelines/coding-browser-module.md`: not read, since no module of the view changed.
- `foundations/part_map.md`: the purpose and the paths of `browser-view` and the purpose of `simulation` read, the rest searched; `foundations/invariants.md`: only the three entries on sprites read whole.

**Working copies:** `.runs\author\` (a log) and the script `.runs\ret.py` beside it, both removed.
