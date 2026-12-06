# Report — executor of Slice 26b (task cycle `sciany-drabiny`)

**Status:** done

**Commit:** `7f4c95d0` on `task/sciany-drabiny` (base `b023c817`). Tree clean after the commit. No push (per handoff). The task branch has no upstream configured; nothing was pushed.

**Files changed:** `tests/view/catalog-lines.test.mjs` — 82 insertions, 17 deletions. No other file is in the commit.

**Check result:** `npm test -- tests/view/catalog-lines.test.mjs` exit 0 (17 of 17). `foundation_check.py` exit 1 with one error, `tests/view/maps-screen.test.mjs:1024` (quotation of D-188 in no binding sentence) — not in my file, left for the slice the handoff names.

## What changed

1. Header counts of the regions, from the data in `src/browser/sim/data/maps.ts`: Las has ten maps (was nine: `Las · {m} z 10`), Zbocze two (`Zbocze · 0 z 2`), Pustkowie three (`Pustkowie · 0 z 3`). Each changed header carries its count from the data; the two „empty place” counts that moved with them follow from the walls not yet opened (see 3). Comments that said „nine maps of Las” now say ten, with a pointer to maps.ts.
2. Bear's record, from `src/browser/sim/data/creatures.ts` (health 70): `niedźwiedź: 24 z 70` and `niedźwiedź: 0 z 70` (was `ze 120`). The „z”/„ze” rule of the screen Mapy in `guidelines/styleguide-browser-view.md` (the number before which „ze” stands starts with „sze” or „st” or is zero): 70 starts with „sie”, so „z”. The wolf case (`wilk: 7 z 24`) was already right and is unchanged.
3. Walls: the Postęp rung test now expects the walls not yet opened as empty places: Las 1 (Las — wyręb, after Las — głębiej IV, unsolved), Zbocze 1 (Zbocze — grań, after Zbocze, unsolved), Pustkowie 2 (Pustkowie — legowisko after Pustkowie, and Martwa strefa after Las — jar, both unsolved). Each change has a comment naming its opener.
4. New test „„Postęp” shows the three walls in their regions, each right after its opener, in the data's order”: with every opener solved, Las lists Las — wyręb between Las — głębiej IV and Las — matecznik; Zbocze lists Zbocze — grań after Zbocze; Pustkowie lists Pustkowie — legowisko after Pustkowie and Martwa strefa last. Counter `11 rozwiązanych z 15 poznanych`, headers `Las · 9 z 10`, `Zbocze · 1 z 2`, `Pustkowie · 1 z 3`, all empty counts 0. This is an addition, not a change of an expectation. I added it because the handoff's goal says the file holds the walls in their order and no existing case did.

Nothing else in the test file changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Focused test, on the slice base (before my expectation edits) | `npm test -- tests/view/catalog-lines.test.mjs` | 1 | 10 pass, 6 fail: the pieces case (Zbocze header), the region counter (Las header), the fold case (Las header), the Postęp empty-place case, the Postęp rungs case (header and empties), the record case (`ze 120`). Log: `.runs/executor-26b/base-run.txt` |
| Focused test, final | `npm test -- tests/view/catalog-lines.test.mjs` | 0 | 17 pass, 0 fail. Log: `.runs/executor-26b/final-run.txt` |
| Foundation check, final | `python -B .the-way/elements/common/foundation_check.py` | 1 | One error: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`. Not in my commit; the handoff assigns D-188 quotations to other slices. Log: `.runs/executor-26b/foundation-final.txt` |
| Formatting (own check, not in *Checks*) | `node_modules/.bin/prettier --check tests/view/catalog-lines.test.mjs` | 0 | Passes |
| Lint (own check, not in *Checks*) | `node_modules/.bin/eslint tests/view/catalog-lines.test.mjs` | 0 | Passes |

Not run: the full gate `npm test` (excluded by the handoff). The foundation check was run as the slice's own check; its one error is on a file I did not touch.

## Own-work check (section 3 of `change/SKILL.md`)

- **Requirement most likely unmet:** the walls must sit in the data's order and after their openers, and the bear's record must read „z 70”, not „ze 70” or the old „ze 120”. The clearest risk is a test that passes because the expectation was copied from the code's output.
- **Check written:** expectations derived by hand from maps.ts (opener of each wall, map count per region) and creatures.ts (health 70), with the „z”/„ze” rule from the styleguide. Then the focused run.
- **What it showed:** all six failing expectations were first seen failing on the base file (table above). The hand-derived values matched the code on the first passing run for each changed case, so nothing was bent to the output.
- **Mutation probe:** I broke one wall's opener in the worktree data (`forestClearcut` `opensAfter` changed from `forestDeep4` to `forest`), ran the focused test, and restored the file with `git checkout`. Exit 1; the failures were the rungs case, the facts case and the counters case. The new wall test did **not** fail, because with deep4 solved the wall is open either way. So the wall test does not catch a wrong opener; the rung test does. I corrected my comment in the new test to say so. Output saved at `.runs/task-cycles/sciany-drabiny/reports/executor-26b-mutation-probe.txt`. Restored data file: `git status` clean before the commit.
- **Failing-first status of the new test:** the new wall test passed on its first run, since it asserts data that already holds. Its stand-in for failing first is the mutation probe above.

## Choices

- **New wall test added** rather than only editing empties. Rejected: only moving the empty-place counts, which would leave the walls' order held nowhere. Cost if wrong: one more test to maintain.
- **`decision:` line on the new test** quotes the first sentence of D-466's Decision. The foundation check accepts it for this file (the only error is in another file).
- **Source comments:** the bear's expectation has a comment naming creatures.ts and the „z”/„ze” rule; the header counts name maps.ts in the comment above the first count case. Empty-place changes name their openers in the messages.

## Other places that state what changed

Searched `git grep` for the old counts and the old bear record, outside `.the-way`:

- `tests/view/maps-record.test.mjs` — many lines still say `niedźwiedź: … ze 120` and `"niedźwiedź · 120 zdrowia · cios 20"` (line 177, the health and blow of a creature, not the record). Not in my *Change*; not changed. These are stale expectations for the record and probably belong to another slice; the orchestrator decides.
- `tests/view/maps-screen.test.mjs:240` — `"Las · 0 z 9"`. Stale count; not in my *Change*; not changed. The same file carries the D-188 foundation error at line 1024.
- `src/browser/view/map-lines.ts:234` — a doc comment that gives `„ze 120”` as an example of the rule. Prose example, not a claim about today's bear; not changed.
- `guidelines/styleguide-browser-view.md:1069` — the rule itself, with „ze 120” and „z 70” as examples; correct as written, not changed.

## Reaches beyond the dispatch

- `guidelines/testing.md`: read whole (five ranges, 1–510).
- `src/browser/AGENTS.md`: read whole.
- `guidelines/coding.md`: read lines 1–30 and the list of headings and test-related lines; the rule sections (31–416) were not read.
- `guidelines/styleguide-browser-view.md`: not read whole (2426 lines). Read only the Mapy section around lines 995–1025, the record passages at 1060–1070 and 1112–1118, and the „z”/„ze” rule.
- `src/browser/sim/data/maps.ts`: searched by grep for map ids, names, regions and `opensAfter`, and read the three wall entries by line. Not read whole.
- `src/browser/view/map-lines.ts:225–275`: read, to confirm how `recordLine` builds „z”/„ze” (`withPreposition`).
- `foundations/decisions.md` D-466 (6362–6376) and D-440 (13485–13534): read in the handoff's ranges.
- `foundations/part_map.md` 1–33: read.

## Unread material

- `guidelines/styleguide-browser-view.md`: all but the passages listed above (see *Reaches beyond the dispatch*). This is the one place where a rule could still bite; the Mapy rules I used are the ones I read.
- `guidelines/coding.md`: rule sections 31–416, as above. They target product code and the formatter/linter, both checked (Prettier, ESLint).
- `src/browser/sim/data/maps.ts`: not read whole.

## Searches not found or unclear

- none for the change itself. The styleguide remainder is unread, not searched.

## Working copies

- No worktree or clone was made. The temporary edit of `src/browser/sim/data/maps.ts` in the mutation probe was made in the worktree and undone with `git checkout -- src/browser/sim/data/maps.ts` before the commit.
- A temporary copy of the base test file (`.runs/executor-26b/base-catalog-lines.mjs`, for the Prettier check) was removed.
- The logs in `.runs/executor-26b/` are check outputs, not working copies; they stay in the ignored `.runs/` directory.
- The probe output is kept at `.runs/task-cycles/sciany-drabiny/reports/executor-26b-mutation-probe.txt`.

## Defects left uncorrected

Not applicable (this is a slice, not a fix or correction).
