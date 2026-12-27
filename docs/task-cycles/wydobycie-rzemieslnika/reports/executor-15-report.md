# Report — executor of slice 15

**Status:** done with concerns (the concern: the *Verification* of D-133, D-302 and D-327 now says less is checked than is; see below).

## Commits and files

`9fdcf105` feat: :sparkles: solve a map by extracted pieces and say it in words of its own

| File | Added | Removed |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 3 | 3 |
| `src/browser/sim/solving.ts` | 29 | 12 |
| `src/browser/view/catalog-lines.ts` | 13 | 7 |
| `src/browser/view/map-lines.ts` | 24 | 16 |
| `src/browser/view/rule-editing.tsx` | 21 | 10 |
| `src/browser/view/rule-panel.tsx` | 4 | 5 |
| `src/browser/view/send-lines.ts` | 18 | 9 |
| `src/browser/view/status-row.ts` | 11 | 7 |
| `tests/view/extraction-words.test.mjs` (new) | 155 | 0 |

`src/browser/sim/data/resources.ts` is in the section's *Change* and was not changed: the row of `ore` already holds `genitive: "rudy"`.

## Checks

- Failing run of the new test before the code: `npm test -- tests/view/extraction-words.test.mjs`, exit 1, 6 of 6 failed, five on their assertions (solved with 1 ore of 2; no bar in the header or in „Cel”; no warning; „licznik zamówienia” in the panel). The catalog case stopped on a `TypeError` instead: it passed `solvedMaps: []`, under which Las is not open. That was the test's own mistake, fixed to the solved maps of `withEdgeSolved`; that case was not seen failing on its assertion.
- After the code and again after the comment rewrap, each exit 0: `npm test -- ` `tests/view/extraction-words.test.mjs` (6), `tests/view/order-header.test.mjs` (4), `tests/view/order-maker-warning.test.mjs` (7), `tests/sim/completion.test.mjs` (27), `tests/view/rule-editing.test.mjs` (21); `python -B .the-way/elements/common/foundation_check.py` (0 errors).
- Tests of the touched code, exit 0, run before the comment rewrap (which changed comments only): `tests/view/order-page`, `catalog-lines`, `map-lines`, `status-row`, `rule-editor`, `program-panel` (`.test.mjs`).
- `npm test -- tests/quality/test_function_and_file_size.py` through `heavy.py`, exit 0.
- `npx eslint` on the changed files, exit 0; `npx prettier --check src tests/view/extraction-words.test.mjs`, exit 0.
- The single-file runs went in one foreground loop, one at a time, not through `heavy.py`.
- Not run: the full suite (the cycle's), the mutation tool (the reviewer's).

## Own-work check

Requirement most likely missed: the warning stands on the card before a send, for the mage and not for the craftsman; the slice's tests call the sentence function, not the card. Probe: the card of Las mounted with a condition of 2 extracted ores, for each archetype. It showed the sentence for the mage and no warning for the craftsman (1 pass). Probe kept as `reports/executor-15-card-probe.test.mjs`; run it from `.runs/<dir>/` two levels under the worktree's root (its imports are relative to that) with `node --test`.

## Walk

With the game's data the change alters nothing a user sees: no map asks for extracted pieces, and the sentences of the order maps and of the other maps are unchanged. The walk of the bar of the header, of „Cel”, of the catalog, of the warning and of the rule panel on a map with ore is left to slice 20, as the section says. No screenshot, for the same reason.

## Choices

- The genitive is read from `RESOURCES[item as ResourceId]` in `send-lines.ts`, since `wordsOf` in `items.ts` does not copy `genitive` to the item. Rejected: copying it there (outside *Change*). Cost if wrong: one cast; a material that is not a resource would break the sentence.
- `cannotMakeSentence` and `orderSentence` keep their names and now serve extraction too. Rejected: renaming or adding second functions, which needs `send-card.tsx` and `map-page.tsx`. Cost if wrong: names narrower than what they do.
- `RuleEditingBottom` takes the map's solving condition (`solving`) instead of the flag `order`, and picks the sentence itself. Rejected: two flags computed in `rule-panel.tsx`.
- The new kind shares its union member with `backpackItem` (same fields).

## Other places that state what changed

Searched for: `orderSentence`, „of an order”, „an order map”, „order's”, „zamówieni”, „sentence of the same minute”, „the thing of the order”, „made here last”, the „No invariant and no test checks” sentences on extraction, and the callers of `solvingRequirements`, `requirementText`, `goalBars`, `cannotMakeSentence`, `askedItems`, `madeHere`/`extractedHere`; over `src`, `guidelines`, `foundations`, `.claude/skills`, `tests/view`.

Changed: the styleguide's rules on the panel's sentences (now three), on the facts of a catalog row and on „Cel”; comments in the files of *Change*.

Named only, outside *Change*:

- `foundations/decisions.md:6584` (D-133, *Verification*): „No invariant and no test checks the bar of the pieces extracted on the map” — the bar now has a test with a `decision:` line. The other half of that sentence (never made and extracted at once) I did not check.
- `foundations/decisions.md:11937` (D-302, *Verification*): „No invariant and no test checks the sentence of a map whose condition asks for pieces extracted there” — now tested.
- `foundations/decisions.md:12298` (D-327, *Verification*): „… or the bar and the warning of an extracted material” — now tested; the roles and layouts stay unchecked.
- `src/browser/view/send-card.tsx:6`: the header comment names the warning „of a thing of the order the character could never make”; it now covers extraction too.
- `src/browser/view/map-page.tsx:68`: comment says the sentence of the same minute stands „on an order”.
- `src/browser/maps-screen.css:383-385`: comment says the same of the bar with an icon and of the sentence.

No code was taken over that needed merging: the block of extracted pieces in `solving.ts`, `map-lines.ts` and `catalog-lines.ts` is a few lines beside the made-pieces one, with different words and no kit.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method sends there.
- D-425 and the section *Verification* of `.the-way/elements/decisions/template.md`: the size rule, and what a `decision:` line asks of an entry.
- `made-here.ts`, `map-defs.ts`, `understanding.ts` (`couldEverExtract`), `items.ts` (`wordsOf`, `genitive`), `archetype-words.ts`, `laid-map.mjs`, `order-maker-warning.test.mjs`, parts of `rule-editing.test.mjs`: needed to write the code and the test.

## Working copies

None (no worktree, no clone). Temporary files under `.runs/` of the worktree (edit scripts, logs, the probe in `.runs/executor-15/`) are removed; the probe is kept in `reports/`.

## Unread material

none. (`foundations/part_map.md:3-53` was read after the commit; it changes nothing: every changed file lies in browser-view or simulation, and no trust boundary is touched.)

## Searches not found or unclear

- The section lists `resources.ts` in *Change* for no edit I could find a need for (the genitive is already there).

## Follow-up sent by the orchestrator

`fac8d427` docs: :memo: say in the comments that the bar, the sentence and the warning serve extraction too. Changed outside *Change*, comments only, on the orchestrator's message: `src/browser/view/send-card.tsx` (header), `src/browser/view/map-page.tsx` (comment of `Goal`), `src/browser/maps-screen.css` (the comment of the parts of the page, and the comment on the item's icon in a bar, which the report above did not name). This replaces "Named only" for these three files; the three *Verification* fields of `foundations/decisions.md` stay as named.

Checks: `npx prettier --check` on the three files, exit 0; `npx eslint` on the two `.tsx` files, exit 0; `foundation_check.py` run after the commit (last line in the tool output: 0 errors). No tests run for this commit. The temporary edit script in `.runs/executor-15/` is removed.
