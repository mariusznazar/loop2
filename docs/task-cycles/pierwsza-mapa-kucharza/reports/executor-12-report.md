# Executor report — slice 12

**Status:** done with concerns (two wordings and one placement chosen by me, see Choices; the screens could not be looked at).

## Commit and files

Commit `0fe686a27` on `task/pierwsza-mapa-kucharza` (base `4847643df`), 424 lines added, 44 removed:

- `src/browser/view/map-lines.ts` — the bar of those fed after the streak, the row in „Teren”, `fedCountLine`, `rewardLine`, the corrected comment on the order of the header's requirements
- `src/browser/view/catalog-lines.ts` — „{n} min najedzeni wędrowcy” after the streak
- `src/browser/view/map-page.tsx` — the two new lines in „Cel”, new prop `knownItems`
- `src/browser/view/maps-screen.tsx` — passes `knownItems` (outside the slice's *Change*)
- `src/browser/sim/data/fed-people.ts` — `FED_GROUP.counted`, the forms of the noun after a count (outside the slice's *Change*)
- `src/browser/view/end-window-lines.ts` — `longestFedLine`, `walkToWanderers` in `ON_THE_WAY`
- `src/browser/view/end-window.tsx` — the second bar, the bar made a component used twice, file comment
- `src/browser/view/status-row.ts` — „Poznano przepis: …” apart from „Odkryto: …”
- `tests/view/fed-map-lines.test.mjs`, `tests/view/fed-end-window.test.mjs` — new

`discovery-band-text.ts` (in *Change*) needed no edit: it takes its words from `discoveryText`, so the window, the band and the chronicle all follow. Nothing on the send card needed a change (no line about a cook exists).

## Checks

- Failing run of the tests written first (with empty functions in place): `node --test --test-concurrency=2 tests/view/fed-map-lines.test.mjs tests/view/fed-end-window.test.mjs` — exit 1, 10 of 10 failed on assertions.
- `npm run build` — exit 0.
- `node --test --test-concurrency=2` on the two new files, the ten files of *Checks* and `tests/view/chronicle.test.mjs` — exit 0, 207 pass, 0 fail.
- `node --test --test-concurrency=2 tests/sim/content-identifiers.test.mjs` — 7 pass, 0 fail.
- `npx prettier --check` and `npx eslint` on the changed files — exit 0 (one layout warning in `map-lines.ts` was fixed with `prettier --write` before the last run).
- `node tests/quality/eslint-size-rules.mjs` — exit 0, nothing over a threshold.
- `python -B .the-way/elements/common/foundation_check.py` — **exit 1, 2 errors, both on the slice's base too** (run in a worktree of `4847643df`, same two lines): `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, quotations that stand in no binding sentence of D-466. Not mine; not changed. Two errors of my own new tests (quotations of D-368 and D-1094 not starting a sentence) were fixed before the commit.
- Not run: `npm test` (forbidden here), the rest of `tests/view` and `tests/sim`.

## Own-work check

Requirement most likely to be missed: the recipe sentence at the first completion by hand and not at the second, through the real simulation and not a hand-made discovery. Probe (scratch script): `MAPS.forest` given `teaches: "mushroomsWithBerries"` and a streak of 3, the dish taken out of the Understanding, one completion, `restart`, a second completion, printing `discoveryBandText`. Result: first `"Poznano przepis: grzyby z jagodami."`, second `null`.

## Walk and screenshot

No walk here: the slice's *Goal* leaves it to slice 26. Left to slice 26: the bar, the catalogue row, „Do nakarmienia”, „Teren”, the reward with and without „poznany”, the second bar of the end window, the sentence of the recipe in the window, band and chronicle, and „Idź — wędrowcy” in „W drodze”.

Screenshot and look in both layouts: **unchecked**. No map of the data has those fed or a recipe before slice 19, so the running product shows none of this. No stylesheet was changed; the two new lines of „Cel” use the existing class `map-page-condition` (secondary detail text with its top margin), and the second bar uses the classes of the first. Slice 26 should look at the gap between the two bars of the end window.

## Choices (way rejected, cost if wrong)

1. **Words of the second bar:** „najdłużej najedzeni wędrowcy 60/240”. Rejected: the literal form of the first bar, „najdłuższa najedzeni wędrowcy”, which is not Polish. No decision gives the words. Cost: one string and two test expectations. Worth showing to the human.
2. **The mark of a known recipe:** „Nagroda: przepis na grzyby z jagodami · poznany”. D-1094 says the page adds „poznany” but not the separator. Cost: one string.
3. **Place of „Do nakarmienia” and „Nagroda” on the page:** the end of „Cel”, under the solving sentence. Rejected: a part of their own, or „Teren”. D-1094 names no part. Cost: moving two lines.
4. **The recipe sentence is made in `discoveryText`,** keyed on the dish's revelation `recipeGiven`, so the window, the band and the chronicle entry say the same, and a chronicle entry of a completion that revealed only the dish is not empty. Rejected: a separate line in the end window only, which would have left the band and the chronicle to filter the dish on their own.
5. **The count's noun for one person:** „1 wędrowiec” (no map has one).

## Adaptations

- `maps-screen.tsx` had to pass the Understanding's items to `MapPage`; the plan did not list it.
- The forms of „wędrowiec” went into `FED_GROUP` in the data rather than into the view, since the view writes no names of content (D-18).

## Other places that state what changed

Searched the tracked files (without `.the-way`, `foundations`, `.runs`) for the order „the streak, (the) beaten…”, „longest streak” and „„Idź — piec””.

- Changed: the comments in `map-lines.ts` (order of requirements, „Teren”), `catalog-lines.ts` (facts of a row), `end-window.tsx` (order of the window), `map-page.tsx` („Cel”, the props), `status-row.ts` (`discoveryText`).
- **Named only, outside *Change*:** `src/browser/run-screen.css:356` and `:369` say the end-of-run window draws „the bar of its longest streak” in the header's classes; it now draws two bars in them.
- **Named only, outside *Change*:** `guidelines/styleguide-browser-view.md:1229` (rules of the screen Mapy) lists the facts of a map's row in the catalogue and does not hold „{n} min najedzeni wędrowcy”; `:1231` describes „Cel” without the lines of the count of those fed and of the reward.
- Seen and not places of this change: the animation text on „Idź — piec” in `.claude/skills/loop2-scene-art/SKILL.md:302`, `.agents/skills/loop2-scene-art/SKILL.md:302` and `guidelines/styleguide-browser-view.md:1321` concerns movements of the scene; `src/browser/sim/programs.ts` already names the count of the fed where it applies.
- Repeats: the two bars of the end window and the two longest counts are each made by one function or component now.

## Working copies

`.runs/executor-12/` (edit and probe scripts, test outputs, a worktree `base` of `4847643df` for the foundation check) and `.runs/executor-12-fail.txt` — all removed, worktree pruned.

## Reaches beyond the dispatch

- `src/browser/sim/data/fed-people.ts`, `item-rows-dishes.ts`, `map-defs.ts`, `map-checks.ts` (lines 66-92), `understanding.ts` (`withRecipe`), `game.ts` (where `discovery` is set and cleared), `maps-screen.tsx` (lines 330-420): to find the names of slices 8, 9 and 11 and whether a stale discovery could repeat the sentence.
- `maps-screen.css` (the class of the solving sentence), `change/ui_check.md`, `change/walkthrough.md`.

## Unread material

none (the styleguide was read in full, its last part after the commit; it showed nothing to change in the code).

## Searches not found or unclear

None.
