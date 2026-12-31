PASS 44769eb78a17cc83f6b52d4280c2f2334810679e

# Review of Slice 12 — range ecea58770..44769eb78

## Findings

### Critical

None.

### Important

None.

### Minor

1. **`foundations/decisions.md:9307`, D-1312, *Verification*: "No invariant and no test checks any part of this decision."** This slice makes the sentence untrue. `tests/sim/dressing.test.mjs` now holds that the skill `dressing` belongs to the cook alone and grows as D-479 gives. When I put `dressing` among the mage's predispositions in the built code, the case „a character that is no cook is told „robi to kucharz”” failed. The author updated D-479, D-1313, D-1017 and D-290 but not this entry. Consequence: a reader checks by hand a part a test already holds. Nothing is left unprotected, so it does not block. Slice 13 writes the tests of the rest of D-1312 and is the natural place to correct it.

## On the executor's concerns

- **Concern 1 (skill and predisposition added outside *Change*):** right and needed. By D-120 an action that no skill grows is open to every character, so without the skill the *Goal* „the cook alone” cannot hold. The thresholds 2, 5, 10, 17 are those of D-495. The plan's Slice 13 already states this.
- **Concern 2 (`counter.test.mjs`):** confirmed, one failing case, „dressing: 4 points for a tree of 0”. The assertion is unchanged, and the plan's Slice 13 names it and runs it. No finding: the branch is not merged between slices.
- **Concern 3 (`putsIn` in `rule-faults.ts`):** the code is as described, but the consequence is not reachable with today's data. `lacksOf` calls `comesAnotherWay`, and so `putsIn`, only after `supplyOf` returned a supply. `supplyOf` returns null unless a live gathering rule names the item as its resource, and meat is no resource. So no rule that needs meat gets a wrong threshold mark today. The case that Slice 16 is to add is harmless, but a test of it through `ruleFaults` with meat would pass without the change. The maker of Slice 16 should know this before writing that test. I found this by reading the code, not by a run.

## What was checked against the requirements

- Name, group, place, 20 minutes, icon, plate and targets: as the *Goal* and D-290 say, held by the new test.
- The cook alone: a probe through the whole game (`advanceMinutes`, 25 minutes, one carcass in the backpack) shows the mage and the craftsman waiting with the carcass kept. The cook ends with 0 carcasses, 3 pieces of meat and 1 practice. The slice's own test shows only the reason, not the simulation passing over the rule. `program-rule-pick` holds that in general.
- Greyed cell: the cook with no known carcass gets „nie znasz jeszcze celu”, also outside a map run. With known carcasses the cell is open. The mage gets „robi to kucharz”.
- The meat always fits: free places on Las go from 10 to 12 for a wolf and from 10 to 10 for a bear.
- The attack case drives `pickActivity` with a mage. That function takes a program already filtered to the repertoire, and `tests/sim/cooking-run.test.mjs` uses the same pattern, so it does not weaken what the case shows.
- The common places of `guidelines/coding-simulation-module.md` that concern a map have their entry and only call `dressing.ts`. No `default` branch was added. The camp places are Slice 14's.
- Foundation entries altered in *Verification*: for each part no longer named unchecked I opened the test. D-479 (practice of a dressing), D-1313 (needs on a map, the attack, the cook alone), D-1017 (the meeting) and D-290 (the place) are held. No binding sentence changed.
- The three existing tests changed because the data gained a skill (D-479, D-495, D-1312). No assertion is weaker.
- No reserved choice is taken, no screenshot is among the commits, no code is written for a test's input.
- The author's walk is left to Slice 18 with the reason the plan gives. That agrees with the change, which a user does see.
- The author's own-work check names a requirement that my probe confirms as met.

## Trust boundary — crafted input

`program-check.ts`, action `dress`: refused with `ProgramCheckError` for no item, `meat`, `__proto__`, `constructor`, null, an array, an object with `toString`, wrong letter case of the item, wrong letter case of the kind, and a kind given as an array. An additional key is dropped.

Saved game with a dressing under way: the whole document loads. It is refused as `shape` with the item `meat`, the item `__proto__`, no item, an additional key, or a count of −1 carcasses. With the carcass removed from the backpack it loads (a possible form, D-213), and the dressing then ends with no meat and no practice.

## Declined to judge

- A saved game whose camp action under way is `dress` meets no case in `camp-landing.ts`. The reader admits there any action of the closed list on purpose (D-213), so this holds for every action off the camp's list, and Slice 14 brings `dress` to the camp.
- The movement, the chronicle, the card, the mark of a rule and the branches: Slices 13 to 17.
- The failing tests that the *Goal* announces: beyond the sample below, their repair belongs to later slices.

## Checks

Run in a worktree of the head commit, with the game built there.

| Command | Result |
|---|---|
| `node scripts/build.mjs` and `node scripts/build.mjs --check` | exit 0 |
| `node scripts/test-node-file.mjs` of `tests/sim/`: `dressing`, `cooking-start`, `cooking-run`, `program`, `action-targets`, `import-cycles`, `archetypes`, `spells-data`, `cooking-tree`, `descriptions`, `content-identifiers`; of `tests/view/`: `icons` | exit 0 each |
| the same of `tests/sim/`: `rule-pick-data`, `data`, `item-sources`, `carried-fields`; of `tests/view/`: `doing-movements`, `rule-picks` | exit 1 each, as the *Goal* announces; the failures I read are lists that lack the new action or skill, and in `data` also the loot rows of the wolf and the bear, which this slice does not touch |
| the same of `tests/sim/counter.test.mjs` | exit 1, the failure the executor reported |
| `python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"` | exit 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 errors, exit 0 |
| `npx eslint` on `src/browser/sim` and the four changed tests; `npx prettier --check` on the changed files | exit 0 |
| Probe `reports/review-12-probe.mjs` (repertoire, crafted programs and saves, places) | as given above |
| Probe `reports/review-12-probe-pick.mjs` (the cell of the pick) | as given above |

Both probes run from `tests/sim/` of a built checkout, named `probe12.mjs` and `probe12b.mjs`.

Trial breaks of the built code, each run with `tests/sim/dressing.test.mjs` alone and restored after: the carcass kept at the end, always 3 pieces, a knife asked for, the mage given the skill. The test failed for each.

Not run: `tests/sim/saved-game`, `program-closed-lists`, `former-names`, `tests/view/scene-picture` and `program-editor`, which the *Goal* announces as failing. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-479, D-495, D-1312: for the skill the executor added. D-493 and D-496: for the failing `counter` test. D-121: for what brings the meat into the Understanding.
- The plan, Slices 13 to 18: to see whether the executor's concerns have an owner.
- `rule-faults.ts`, `camp-landing.ts`, `saved-game.ts`, `run.ts`, `understanding.ts`, `loot.ts`, `rule-picks.ts`, `scene-gathering.ts`: callers and neighbours of the change.

## Working copies

`.runs\review-12\head`, a worktree of the head commit with a junction to `node_modules`. The junction, the worktree and `.runs\review-12` are removed. The two probes are kept in `reports/`.

## Unread material

- D-495 and D-496: the longest lines were cut in my reading, in *Rationale* of D-495 and in the first binding paragraph of D-496 (the tiers of other trees). The sentences on „Oprawianie” were read.
- D-290: *Rejected* read only as far as the context of the diff shows it.
- D-493: the end of *Rejected*.
- Everything else the dispatch names was read whole.

## Searches not found or unclear

None.
