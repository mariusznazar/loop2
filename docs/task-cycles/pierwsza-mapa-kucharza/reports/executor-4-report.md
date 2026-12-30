# Executor report — slice 4: the screens read a dish and the nouns of actions from one place

**Status:** done

**Commit:** `b180899eb` on `task/pierwsza-mapa-kucharza` (base `05f0eb536`), message `refactor: :recycle: read a dish and the nouns of actions from one place`.

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/cooking.ts` | +24 −1: new `dishMinutes(item)` and `dishSlowing(item)`; type import `DishNeed` |
| `src/browser/sim/landing.ts` | +3 −3: `dishEaten` takes the minutes from `dishMinutes` |
| `src/browser/sim/worn.ts` | +3 −3: `dishSlows` reads `dishSlowing`; import from `./cooking.js` |
| `src/browser/sim/data/action-nouns.ts` | new, 61 lines: `ACTION_NOUNS: Record<Action["kind"], string | null>`, moved from `rule-fault-words.ts` unchanged in its values |
| `src/browser/view/rule-fault-words.ts` | −60 +2: table removed, reads `ACTION_NOUNS` |
| `src/browser/view/body-row.ts` | `dishLine` and `slowedBy` ask `dishSlowing` instead of reading `row.slows` |
| `src/browser/view/knowledge-facts.ts` | `dishParts` takes the item id and asks `dishMinutes` and `dishSlowing`; no dish or no slowing gives no parts |
| `guidelines/coding-content-data.md` | +1: table row for `action-nouns.ts` (before `actions.ts`, status `copy`) |

Totals: 8 files, +109 −80 (per `git show --stat`).

## Choices

- `dishMinutes` and `dishSlowing` return `null` for an item that is no dish. `slows` stays required in the type of `items.ts`, which is not in this slice's *Change*, so the case "a dish that slows no need" cannot yet occur in the data. The readers already skip the line, the explanation and the Wiedza sentence on `null`, so the path is there but no test exercises it (see Own-work check).
- `dishSlows` in `worn.ts` is kept with its signature, because `body.ts` imports it.
- Duplicate lookups in `body-row.ts` (`dishLine`, `slowedBy`) and `knowledge-facts.ts` were merged onto the single `cooking.ts` reader; the `worn.ts` reader was also switched to it.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `python <the shared queue's script> -- npm run build` | exit 0 |
| Formatting of the 7 changed `.ts` files | `npx prettier --check <files>` | "All matched files use Prettier code style!" |
| Node tests (handoff list plus `tests/sim/import-cycles.test.mjs`, see Reach) | `node --test --test-concurrency=2 …` via heavy queue | exit 0; 134 pass, 0 fail, 0 cancelled, 0 skipped |
| Cross-part imports | `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_cross_part_imports` via heavy queue | exit 0; Ran 11 tests, OK |
| Guideline tables | `python -B -m unittest tests.quality.test_guideline_tables` via heavy queue | exit 0; Ran 2 tests, OK |

Not run: the full gate `npm test` (forbidden on this computer), the foundation check and the whole test suite (not in this slice's *Checks*). The remaining handoff checks were all run.

## Own-work check

- Requirement: no behaviour change; the dish line, the explanation, the Wiedza facts and the wearing and eating effects stay as they were.
- Check: the existing tests named in the handoff, run unchanged (list above), including the body-row and knowledge-facts tests that compare rendered words, and `rule-fault-words` for the exhaustive table.
- Result: all pass. No test was changed or added.
- Gap: no test exercises the `null` branches (a dish that slows nothing, or an item that is no dish inside `knowledge-facts`' `dishParts`). Current data has every dish slowing a need, so those branches are unreached. Reported, not fixed, because the slice says the existing tests prove it and `items.ts` is outside *Change*.

## Other places that state what changed

- Searched the repository (excluding `node_modules`, `.runs`, `dist`) for `DOING_NOUN`, `dishSlows` and `rule-fault-words.ts`. No prose or invariant names the table. `guidelines/coding-browser-module.md:83` lists `rule-fault-words.ts` itself, which still exists, so it stays unchanged.
- Changed: the table row in `guidelines/coding-content-data.md`.
- Named, not changed: none.

## Reach beyond the dispatch

- `src/browser/sim/data/items.ts`, lines 29–30, 95–112 and 350–370: read to confirm `DishNeed`, `ItemDef.dish` and the `slows` shape. Why: the readers' types depend on them.
- `tests/sim/import-cycles.test.mjs` (the invariant `simulation-import-cycles`): run in addition to the handoff list. Why: `worn.ts` now imports `cooking.ts`, which is the cycle this invariant guards; it passed.
- `guidelines/styleguide-browser-view.md`: read whole in two pages (lines 1–835 and 836–1402), as the dispatch names it.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read. The change alters no behaviour or screen (a refactor with no output change), so neither applies.
- `guidelines/testing.md`: not read. No test was written or changed.
- `foundations/part_map.md`: read lines 1–60 only, which hold both parts named in the handoff. Lines beyond 60 were not read.

## Searches not found or unclear

- None.

## Working copies

- `.runs/executor-4/` (build and check logs and a check script; no git worktree was made). Removed after this report was written, by its full path. Nothing was kept in `reports/` beyond this file.

## Process remarks

- The local hook (`rules-on-demand`) blocked two calls to show me the script-writing and git rule files; I read both and retried with the same content. No rule was broken by the content.
- Memory: 16.8 GB free was measured before the build. I did not re-measure before the check batch, which ran afterwards. Memory was not in question, but the handoff asks for the check before each run.
