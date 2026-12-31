PASS bc31c912301085fd17f56e4533d34d8ea9d92d98

# Review of Slice 37, range `b317eeabc..bc31c9123`

Blocking: none. Critical: none. Important: none. Minor: 2. Out of scope: 0.

The change does what the Goal asks. The condition reads `context.stamina`; the turns of a fight and the preview of the attack minutes supply it, and a mage and the world outside a fight do not. So it holds in neither direction there. The two real-fight tests would fail if the condition read the stamina before the character paid, or the starting stamina in a later round. The values follow D-151. The place 4 puts it right after „Energia natury”, because `view/rule-picks.ts:193` sorts stably by `place` (D-290). Not writing an entry in `camp-pick.ts` `READ_BY_CONDITION` is correct: the table is keyed by camp conditions only, and the condition is not one. The two tests changed outside *Change* (`carried-decisions`, `rule-pick-data`) add the new condition to closed lists and weaken no check; the added carried condition follows D-548.

Trust boundary: in `program-check.ts` the new kind goes through the same branch as the other numbered conditions. Only `kind` and `value` are copied. A stored program refuses a non-finite or non-number value, an offered one also refuses a value out of range or off the step, `opposite: false` is refused, and a camp program refuses the kind. No new hostile path was found. The change holds no irreversible operation.

## Critical

None.

## Important

None.

## Minor

1. `src/browser/sim/rule-conditions.ts:58` — no test holds `staminaBelow: 0` in `LOWEST_READ`.
   - What: the type check forces an entry, but `null` type-checks too. With `null`, „Wytrzymałość poniżej 0” would no longer count as a rule the player switched off.
   - Why it matters: a later wrong value passes the tests and changes the rule-fault marks.
   - Evidence: `git grep staminaBelow -- tests` finds only the closed lists and `stamina-condition.test.mjs`, whose contradiction test uses 30 and 50 only. `rule-conditions.test.mjs:326` has the sibling case for `natureEnergyBelow` and none for stamina.

2. `foundations/decisions.md`, D-151 and D-143, *Verification* — the sentences are now out of date.
   - What: D-151 says no test checks what „Wytrzymałość” asks or the state a condition reads in the creature's turn. D-143 says none checks that the first attack brings „Wytrzymałość”. `tests/sim/stamina-condition.test.mjs` now checks all of these, with `decision:` lines.
   - Why it matters: a later agent will treat the parts as unguarded.
   - Note: `decisions.md` is not in this slice's *Change*, and a search of the plan for "verification" found no slice that updates these lines. Settle it where the cycle corrects foundation entries.

## Declined to judge

- The cell, words, marks and walk of the condition in the view: the Goal leaves them to Slice 26. The author's reason for making no walk is therefore sound, although a player can already see the new cell.
- The 127 errors of the foundation check: they are quotations in test files this range does not change, and the range changes no foundation file. I did not check which later slice owns each file, and did not run the check on the base.
- `foundations/invariants.md:248` (`program-rule-pick` to be named in the request): no file of this range changes it.
- The saved-game version bump: it belongs to the slices of the carrying.

## Checks

All on the head, in the reviewed worktree (build output only; `git status` clean afterwards). Free memory before the build: 15.2 GB. The heavy commands ran in one script through `heavy.py`, 15:15:03 to 15:16:41.

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on the ten files of the section's *Checks*, plus `tests/sim/carried-decisions.test.mjs` and `tests/sim/rule-pick-data.test.mjs` | exit 0, 229 of 229 |
| `node --test --test-concurrency=2` on the files in the list below | exit 0, 665 of 665 |
| `python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"` | exit 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 127 errors, none in a file of the range |
| Prettier `--check` and ESLint on the 11 changed files | exit 0 both |

The extra files, chosen for the suspicion that a new condition breaks a test the Goal does not announce:

- `tests/sim/`: `discovery`, `flint`, `hints`, `tutorial`, `completion`, `reset-scope`, `content-revision`, `descriptions`, `carried-versions`, `carried-programs`, `carried-team`, `carried-functions`, `saved-game-archetypes`, `saved-game-waiting`, `saved-game-fed`, `purity`, `simulation-inputs`, `character-team`, `tree-entry`, `archetype-condition`, `new-account-first-pass`, `rule-faults-reference`, `gone-part-check`, `program-counts`.
- `tests/view/`: `condition-window`, `rule-legend`, `condition-frames`, `archetype-words`, `suppressed-pick`, `rule-fault`, `program-panel`, `entry-warnings`, `camp-programs`.
- A name with no file was skipped by the script.

Not run: the full gate (CI on the request), and the tests the Goal announces as left failing. I did not break the code on purpose; the author's report of the failing run before the change and of the broken refusal test is taken as a claim.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-143, D-151, D-290, D-988, D-548, D-1260, D-1263, to judge the behaviour, the place in the pick, the missing suggestion and the carried list.
- `src/browser/sim/program.ts`, `combat.ts`, `rule-conditions.ts`, `program-check.ts`, `game.ts`, `view/rule-picks.ts` (ranges or searches), to trace where the context comes from, the default archetype of the mage test and the order of the pick.
- `plan.md`: searches for D-143, D-151 and "verification", and the passage of Slice 33.

## Working copies

`.runs/review-slice-37/` (a run script and logs), removed. No worktree or clone.

## Unread material

None.

## Searches not found or unclear

- A slice of the plan that updates the *Verification* of D-143 and D-151: not found.
