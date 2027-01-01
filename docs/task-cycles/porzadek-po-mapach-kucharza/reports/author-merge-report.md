# Author report, checks on the merged tree: porzadek-po-mapach-kucharza

**Status:** done

Head af4fae7de (`main` 52232642d merged). Nothing changed, nothing committed. `.the-way` stands on the pinned 05c7b2724.

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `python <the shared queue script of the main checkout> -- node --test --test-concurrency=2 <37 files>` | 0 | 649 tests, 649 passed, 0 skipped |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

About 16 GB of memory was free before the run.

The 37 files: the change's test files, every `tests/*.test.mjs` outside `tests/browser` and `tests/quality` that names `dishBelow`, `winsCarcass`, `bodyExplanation`, `body-row.js`, `healthRegain`, `craftwork.mjs`, `stock.mjs`, `loop2-play` or `loop2-balance`, and `tests/sim/dish-effect.test.mjs`. Files: `tests/balance/{craftwork,dishes,extraction-stock,fingerprint,lines,map-watch,meat-stock,stock-places}`, `tests/sim/{camp-cooking-pick,camp-cooking,camp-programs,condition-contradictions,cooking-tree,craft-and-tend,data,dish-condition,dish-effect,former-names,mushrooms-with-berries,program-closed-lists,rule-pick-data,tending}`, `tests/view/{action-suggestion,body-row-archetype,body-row-dish,body-row-explanation,body-row-otulina,body-row-warm-clothing,body-row,broth-and-pemmican,furnace-status,mushrooms-dish,over-limit-lines,program-editor,rule-pick-view,rule-picks,stew-dish}`, each `.test.mjs`.

Not run: the whole test set, whole `tests/sim` or `tests/view`, `tests/browser`, `tests/quality` (not asked for this step). CI on the request is the full run.

Working copies: `.runs/author/` (outputs of the checks), removed.

**Unread material:** none

**Searches not found or unclear:** none
