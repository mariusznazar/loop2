# Merge 4: main b36ae9aa2 (PR 289) taken into task/rzeczy-z-pieca

**Status:** done. Nothing pushed.

## Commits
- 13ec83867 `docs: :memo: renumber the breastplate decision from D-1019 to D-1021`: 10 files, +20 -20.
- 918dd8463 `merge: :twisted_rightwards_arrows: take main with the introduction of a new character`: merge commit, 43 files, +2184 -305 against 13ec83867, no conflicts. No commit after it, since nothing needed a fix.

## Renumbering
Map: **D-1019 -> D-1021** (the breastplate). D-1021 verified as the first free number: highest on origin/main is D-1020, and none of the withdrawn identifiers is higher. Main's D-1019 and D-1020 are untouched.

91 references before the pass, 91 D-1021 after, 0 before it, 0 D-1019 left in the rewritten texts (per file: merge-4-renumber-counts.txt). That covers the 10 branch files and the record originals.

Left as written on purpose: merge-4-handoff.md; cycle.md lines 137, 138, 140, 143; merge-3-report.md lines 11, 13, 23 (rows about this or an earlier reconciliation, or naming main's numbers). The record's *Events* row for this reconciliation, with the map, is still to be written by the orchestrator. The ignored `dist/` was rebuilt afterwards.

Saved game version: 39 on the branch, 38 on origin/main; unchanged.

## Introduction window and card
No sentence or list became false; no code or test changed.

Read: the windows `cookWindow` and `craftsmanWindow` in src/browser/sim/data/hints.ts; main's unusable-rules.ts, unusable-rule-words.ts, archetype-picture.tsx and the diffs of actions.ts, hints.ts; main's D-1019 and D-1020; the archetypes' predispositions; the rows of the breastplate and the iron pickaxe; the furnace actions and branches-of-furnace.ts.

Compared, craftsman's window:
- "makes weapons, tools and clothing, takes ore and forges at the furnace": true; the furnace's sword, iron pickaxe and breastplate are his alone. The breastplate is armour and no clothing (D-1021), but the sentence does not claim to be a full list.
- "Others can wear what he makes": true; no item row restricts an archetype.
- "Casts no spells; warmed by a campfire and clothing he makes; strikes fire with a flint, or uses the mage's lantern": true.
- "Create him at Siedziba; the mage's program must be changed": true.
- The cook's "makes no weapons, tools or clothing": true.

Card, probed on `slopeFurnace` with fullUnderstanding, no skills, one rule each for craft sword / iron pickaxe / breastplate, reforge breastplate / iron pickaxe, sharpen iron pickaxe, lightFurnace, walkToFurnace (`unusableRules` + `unusableLineText`):
- mage and cook: 7 of 8, each of the first seven „robi to rzemieślnik”; walkToFurnace is carried out.
- craftsman: 3 of 8, the two reforgings and the sharpening „gałąź niewykupiona”.
The furnace lighting has no `lights` mark, as main's comment on the field says, so no substitute is offered.

## Checks (on 918dd8463)
- `npm.cmd run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn, 141 info.
- Through heavy.py: `npm run build` exit 0; `node --test --test-concurrency=2 tests/sim tests/view` exit 0, 7961 pass, 0 fail (1363 s); `python -B -m unittest tests/quality/test_function_and_file_size.py` exit 0. The whole run took 23 min (03:27:37 to 03:50:48). The node run used 2 test processes.
- Failing tests: none, so nothing to compare with 97110008c or origin/main.
- Not run: tests/browser, tests/balance, the root tests/*.test.mjs, tests/invariants, the rest of tests/quality, the whole gate (the handoff forbids it). No walk in a browser.
- `npm ci` not run: package.json did not change.

## Other places that state what changed
The references to D-1019 as listed above; searched by the whole number over the tracked files (outside .the-way) and the record.

## Working copies
`.runs/merge4/` (renumber script, probe, logs) stood under the worktree and was removed; the counts are kept beside this report. No queued or running command left.

## Choices
Kept the earlier reconciliation rows and this handoff unrewritten; cost if wrong: a few old numbers in the record.

**Unread material:** the-way change/SKILL.md read whole; of task-cycle/skill/SKILL.md only the renumbering section.
**Searches not found or unclear:** none.
