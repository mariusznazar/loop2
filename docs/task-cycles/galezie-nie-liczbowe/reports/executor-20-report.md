# Executor report — Slice 20 (the tests of discovery and the repertoire know the new content)

**Status:** done

**Worktree:** `the worktree of the task`, branch `task/galezie-nie-liczbowe`
**Base:** e4f74594 · **Commit:** d3cefdf4 (not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/completed-understanding.test.mjs` | 33 | 2 |
| `tests/sim/discovery.test.mjs` | 31 | 8 |
| `tests/sim/flint.test.mjs` | 9 | 3 |
| `tests/sim/tree-entry.test.mjs` | 7 | 1 |

`tests/sim/repertoire.test.mjs`, `tests/sim/carried-combat-set.test.mjs`, `tests/sim/discovery.test.mjs` tests not named below: unchanged. No product code (`src/`) changed; no data changed.

## Base result (the 12 red tests before my edits)

Run on the slice base e4f74594, with the test files as they stood on that commit (the first run of this slice, before any edit). All 12 failed on the base:

- `completed-understanding.test.mjs:178` — carried game knowing the bear, set of combat
- `discovery.test.mjs:372` — first finished exploration
- `discovery.test.mjs:652` — table rows, six of them: first gathered stick, first gathered fibre, first finished Zapal of a campfire, first finished Zapal of a stick, first finished Skrzesaj of a campfire, first finished Skrzesaj of a stick
- `discovery.test.mjs:1006` — gathering ending in the minute of death
- `discovery.test.mjs:1052` — Understanding stands after death, Restart and Zakończ
- `flint.test.mjs:210` — finished Skrzesaj reveals Zasil
- `tree-entry.test.mjs:161` — tree of tools enters with the rope

Every one was a list that lacked an action the decisions bring in with its tree. I found no fault of the code: each new action enters in the minute its tree enters, as D-195 gives ("together with any action a branch of that tree opens"). No red was hidden.

## Changes (by test)

- **discovery, exploration** (`:372`, and the Understanding after it at `:412`): `summon` („Przywołaj”) added; it enters with `senseSpell` (Rzucanie czaru Wyczucie), which the first finished exploration reveals (D-775, task point 15).
- **discovery, table rows**: `dismantleCampfire` („Rozbierz — ognisko”) added to the four rows whose tree `campfireCrafting` enters (stick, fibre, Zapal ×2, Skrzesaj ×2), since that tree brings its branch with it (D-772, task point 8).
- **discovery, new row "the first crafted club"**: `renew` and `greatRenewal` („Wielka odnowa”) with tree `renewSpell`, from the club craft (D-121, D-773). This row is new; it passed on its first run.
- **discovery, death** (`:1006`): control list gets `dismantleCampfire`.
- **discovery, `:1052`**: `summon` added to the learned Understanding, after `sense`.
- **tree-entry `:161`**: fibre actions gain `dismantleCampfire` first (the torch brings `campfireCrafting`).
- **flint `:210`**: `Zasil` now expects `feedCampfire` and `dismantleCampfire`; title changed from "reveals „Zasil” alone" to "reveals „Zasil” with its tree and „Rozbierz — ognisko”", because "alone" is no longer true. Both the Skrzesaj and the Zapal assertions updated.
- **completed-understanding `SET_OF_COMBAT`**: `kickPaw`, `throwWeapon` added to actions; `attackPossibleWithin` added to conditions (the dodging tree brings it via „Czujność”, D-772). Comment updated.
- **completed-understanding, new test** "a held tree brings what its branch opens when the game is carried, and a tree not held brings none": five pairs (`campfireCrafting`→`dismantleCampfire`, `kicking`→`kickPaw`, `oneHandedCombat`→`throwWeapon`, `senseSpell`→`summon`, `renewSpell`→`greatRenewal`); holding the tree gives the action, holding no tree does not. Passed on its first run.

No assertion was weakened, skipped or removed. No expected value was taken from code; each new literal follows from the decision text and the task passages.

## Checks

- `npm run build` (before the edits, on the base, in the worktree): exit 0. No `src/` change since, so not rerun.
- `node --test --test-concurrency=2 tests/sim/discovery.test.mjs tests/sim/tree-entry.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/carried-combat-set.test.mjs tests/sim/repertoire.test.mjs tests/sim/flint.test.mjs`
  - base, before edits: exit 1, 12 failing tests (listed above). Log: `reports/executor-20-base-run.txt`.
  - intermediate after the first edits: exit 1, one failure (`completed-understanding` set of combat, condition `attackPossibleWithin` missing from the set). Fixed in the same commit.
  - final: exit 0, 157 tests, 157 pass, 0 fail. Log: `reports/executor-20-run.txt`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". Log: `reports/executor-20-foundation.txt`.
- Not run: `npm test` and the whole gate (forbidden by the handoff); the instruction check (not in this slice's Checks); no browser; no heavy-queue command; no `progression` measurement.
- Free memory before runs: 9.6 GB, 12.8 GB, 13.0 GB.

## Own-work check (section 3)

- Requirement: "Rozbierz — ognisko" enters at the first gathered stick with its tree; "Przywołaj" and "Wielka odnowa" enter with the trees of Wyczuj and Odnów; a carried Understanding gets a branch's action with its tree and not without it.
- Check: the six files above, all 157 tests; the new club row and the new carried test cover the last two items.
- Result: pass. Caveat: the new carried test and the new club row passed on their first run, because the code already has this behaviour. I did not see them red; I did not run a mutation of the code for them. The mutation check of section 2 was not done for these tests.

## Walkthrough

Not applicable: the change alters no behaviour a user sees; it changes only test expectations.

## Working copies

None made. The logs of my checks are in `.runs/executor-20/` and copied into `reports/` as listed above. No worktree or clone was created, so nothing needed removal.

## Reach beyond the dispatch (section 1)

- Read `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md` whole (the method the handoff names).
- Read the data to confirm ids and revealers, not to copy values: `src/browser/sim/data/actions.ts` (revealedBy of `dismantleCampfire`, `kickPaw`, `summon`, `renew`, `greatRenewal`, `kick`), `src/browser/sim/data/skills.ts` (tree membership, lines 45–195), `src/browser/sim/data/branches-without-number.ts`, `src/browser/sim/data/items.ts` (club recipe: stone, stick, rope).
- Read `tests/sim/understanding-fixture.mjs` (`completeUnderstanding`, by grep and lines 46–54) and `tests/sim/branch-condition.test.mjs` (by grep only; not in my Change; it already holds the settlement of row 5 — the condition ✗ without the branch).
- Read `a note in the author's private notes` before the commit (user rule).
- Decisions: D-121 whole (`foundations/decisions.md:9188-9306`), D-195 whole (`:8470-8486`), D-119 whole (`:9106-9120`), D-120 only to its line 9150, D-143 to line 7830, D-770 to D-775 whole.
- Section 2 also says to read `guidelines/testing.md` 1–154 and 284–592: read as the plan's Read gives. Lines 155–283 were not in my Read and not read.

## Other places that state what changed

Search: the test expectations that name the revealed lists, across the six files and the tests that name the same tree or action. Found: the places I changed (above). The green tests with the same trees and no new action in their expected lists (`discovery.test.mjs` around `:428`, `:949`, `:990`, `:1222`) state a known Understanding and assert "reveals nothing" or a single condition; they pass and the plan says green tests stay, so I left them.

Repertoire: `tests/sim/repertoire.test.mjs` and `tests/sim/carried-combat-set.test.mjs` are green and unchanged.

Other repeats of the same code: none taken over.

## Defects left uncorrected

None found in the product code.

## Unread material

- `guidelines/testing.md` lines 155–283: not in my Read; not read.
- `D-120` after line 9150 and `D-143` after line 7830: not read.
- `plan.md` and `task.md`: not read beyond the passages the handoff copies.

## Searches not found or unclear

- None for the slice's content. Expected-order question below is a choice, not a search gap.

## Choices made

1. **Order of revealed actions in the band and the Understanding:** the expected lists follow the order the discovery emits (data order: `dismantleCampfire` after `lightItem` and before `craft` in the stick row; first in the fibre row; `summon` after `sense`). The existing tests compare ordered arrays; I kept that. Rejected: sorting both sides before comparing, which would make the assertion weaker. Cost if wrong: a reorder of the list only, no change of meaning.
2. **Flint test renamed** (dropped "alone"): rejected keeping the old title, which would then assert a false statement. Cost: a changed test name in history.
3. **New club row and new carried test** added rather than only editing lists, because nothing else tested the `renewSpell` entry or the carried branch actions.
4. **Set of combat extended with `attackPossibleWithin`**: the carried game gets the condition via the dodging tree (D-772, task point 8); rejected leaving it out, since the test would then state a wrong set.

## Questions

None.

## Problems observed

None beyond the above.
