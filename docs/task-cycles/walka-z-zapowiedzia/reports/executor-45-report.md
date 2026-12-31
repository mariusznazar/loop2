# Report: executor-45 (Slice 45)

**Status:** done

## Commits and files

`ed23f3a32` test: tell the tests of the changed maps which animal attacks them (base `ca56ec704`).

Total +42 / -31.

| File (tests/sim/) | Changed lines | What changed |
| --- | --- | --- |
| attack-possible.test.mjs | 29 | maps the quiet cases run on: Las — matecznik; the fight case uses „Uderz” and „Kopnij” |
| catalog-loot-weapons.test.mjs | 14 | the beaten wolf is on Las — wataha |
| encounter-turns.test.mjs | 4 | MAP_OF: wolf `forestPack`, fox `forestDeep` |
| fight-turns.test.mjs | 3 | the two failing cases run on `forestPack`; the counts case keeps `before: 180` (attack in minute 181, as before) |
| otulina.test.mjs | 3 | `cold` has `attackers: []` |
| rule-faults.test.mjs | 2 | the creature with the loot is on `forestPack` |
| spells-discovery.test.mjs | 11 | the first wolf attack is on Las — wataha; header and helper comments |
| understanding-order.test.mjs | 7 | the attack and chill minute is on `forestPack` |

No product code changed.

## Checks

- `python .runs/heavy/heavy.py -- npm run build`: exit 0.
- Before the change, `heavy.py -- node --test --test-concurrency=2` on the 8 files of *Change*: exit 1, 154 tests, 139 pass, 15 fail. Failing: 5 in attack-possible, 1 in catalog-loot-weapons, 1 in encounter-turns, 2 in fight-turns (the two the section names), 2 in otulina, 1 in rule-faults (its subtest), 1 in spells-discovery, 1 in understanding-order, and the parent test of the rule-faults subtest counted in the 15. This run is on the slice's base, so it is also the failing run of each repaired case.
- After the change, the same command: exit 0, 154 pass, 0 fail.
- Mismatch: the *Checks* command of the section does not list `fight-turns.test.mjs`, though *Change* and the sentence "seen failing first: the files of *Change*" do. I ran it with the other seven.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 98 errors, every one "the quotation stands in no binding sentence of ..."; none names a file of this slice. Not compared with the base count.
- Free memory before the runs: 10.5 GB (read once, before the build; heavy.py held the queue for the build and the test runs).
- Full suite and gate: not run (CI's).

## Own-work check

Requirement: in `attack-possible`, the case "the condition never holds in the turns of a fight" still detects a condition that holds in a turn, now that „Odskocz” is no longer the turn's action. Check: in the built `dist/browser/sim/program.js`, `return attackPossibleWithin(...)` replaced by `return true`, then that case alone: fails ("while the turns are under way", actual true, expected false). Built file restored; the case passes. The failure comes from the first assertion; the later one on the action kinds (`["kick"]`, where a held condition would give `strike`) was not reached by this break.

## Walk

None: the slice changes tests only, so no behaviour a user sees changes.

## Choices

- attack-possible takes Las — matecznik (`forestLair`), not Las — wataha. Its cases are about hand-written numbers on a 180-minute quiet and need no particular animal; matecznik has exactly 180, so every number and quoted case stays. Rejected: Las — wataha with its 90-minute quiet and all minutes rewritten. Cost if wrong: the map name and the numbers of five cases change; the cases now stand on matecznik's quiet, which the end-of-project tuning may move.
- attack-possible fight case: rules are `within(240)` -> strike with a stick (one put in the backpack), always -> kick. Rejected: keeping a „Odskocz” rule, which no longer acts in the character's turn.
- otulina: `attackers: []` on the case's map. The section says the file "takes a fight the character lives through"; the two failing cases are about hand-written warm minutes, and any fight holds the Otulina still for 5 minutes, which would shift them. The one case that does hold a fight ("in the five minutes of an encounter") already runs on Las — wataha and passed on the base. The two cases stopped warming after minute 77 on the base; that the fox kills the mage there is my guess, not checked; removing the attackers makes them pass. Cost if wrong: one line.
- catalog-loot-weapons: the bear case still builds its run from `MAPS.forestDeep`; it sets the bear by hand and names no attacker of the map.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for "wolf's map", "forest's wolf", "wolf of Las — głębiej", "wilk na Las — głębiej" and `forestDeep` near `wolf`. Changed: the places in the 8 files. Named only, outside my *Change*, not run and not checked for failing:

- `tests/sim/combat-discovery.test.mjs:83` (`wolf: { mapId: "forestDeep", ..., cooldown: 180 }`)
- `tests/sim/encounter-gear.test.mjs:23` (MAP_OF: wolf `forestDeep`, fox `forestRavine`, the old pairing)
- `tests/sim/judging.test.mjs:546` (comment "The wolf of Las — głębiej")
- `tests/view/catalog-lines.test.mjs:218` (expects the icon `wolf` for `forestDeep`)
- `tests/view/map-page.test.mjs:318`, `tests/view/map-lines.test.mjs:515` (comments "the wolf of Las — głębiej")
- `tests/view/scene-fight-clothes.test.mjs:2` ("The wolf of forestDeep attacks in minute 181")

The search is by these phrases only, so the list may be short.

## Working copies

`.runs/executor-45/` in the worktree held the edit script, logs and a backup of one built file; removed.

## Unread material

`.the-way/task-cycle/change/walkthrough.md`: not read, the slice alters no behaviour a user sees. Foundation entries rows 7 and 34 (D-1240, D-388): read only the lines of `foundations/decisions.md` that a search for the two identifiers printed, D-388's *Rationale* and *Rejected* among them, not the whole entries; the rows' words in the handoff were enough.

## Searches not found or unclear

none

## Reaches beyond the dispatch

- `tests/sim/fight-turns.test.mjs`, `attack-possible` and the other files of *Change*: read whole (dispatched as *Change*).
- `src/browser/sim/data/maps.ts`: the built `MAPS` table of attackers and the diff of `5c7dc77c5`, to find a map with 180 minutes of quiet and the cause of the failures.
