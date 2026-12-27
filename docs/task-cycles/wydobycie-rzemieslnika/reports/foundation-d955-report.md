# D-955 after the tuning of „Zbocze — żleb” — report

**Status:** done with concerns

**Commit:** 655f6a6fe6e30a1169ce59742da17f0574f62c69

## Changes
- `foundations/decisions.md`, D-955, by the-way-record-decision: 4 to 6 sharpenings in the binding sentence and in "complies"; 19 to 21 in "violates". In the Rationale 4 to 6, "almost five times as long" to "3.5 times as long" (21/6), and one new sentence on why 6, from executor-27: with 4 or 5 the best stock of stones wins over one whetstone brought. The sentence adds "with the ore that map asks for", since executor-27 also found that 4 uses with 6 ores hold every comparison.
- The quotations of D-955 in `tests/sim/extraction-tools.test.mjs` and `tests/view/extraction-tree.test.mjs`.
- `tests/sim/whetstone.test.mjs`, header comment: says that the whetstones of the file are made with 4 uses.

## Left as they were
- Pieces made by hand with 4 uses: `tests/sim/whetstone.test.mjs` (helper `whetstone`) and `tests/view/extraction-tree.test.mjs` (`WHETSTONE`, `NEW_WHETSTONE`, and the expected "3/4", "4/4").

## Checks
- `foundation_check.py`: exit 0, 0 errors.
- `npm test`, one file per run through `heavy.py --free 10` (the command takes one file; 17.5 GB free): extraction-tools 4/4, extraction-tree 5/5, whetstone 6/6, exit 0 each.
- `prettier --check` on the three test files: exit 0. On `foundations/decisions.md` it warns, and it warns on the file as it stood before this change too; not reformatted.
- Full `npm test`: not run.

## Concern, not changed (outside the handoff)
- The *Verification* of D-955 still says no invariant and no test checks the making of the whetstone, its fixed number, or the stone going first, though tests carry lines `decision: D-955` for these. The return step of the cycle should narrow it.
