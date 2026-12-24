# Executor report — Slice 17

**Status:** done with concerns

**Concern for the orchestrator:** one expectation in `tests/sim/craft-and-tend.test.mjs` now says the tree of Odnów brings two actions with it (`renew` and `greatRenewal`). This follows from the data: `greatRenewal` in `src/browser/sim/data/actions.ts` has `revealedBy: { kind: "treeDiscovered", skill: "renewSpell" }`, the same pattern as the other new actions. D-773 says the branch opens the spell, not the tree. The data was not changed here; whether the tree should reveal the action is for the cycle to confirm.

## Commit

- `708be8c2` — `test: :white_check_mark: bring the closed lists and the trees to the five actions, the condition, the seven branches and their thresholds (D-495, D-496, D-772)`. Committed by path on `task/galezie-nie-liczbowe`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/program-closed-lists.test.mjs` | 6 | 0 |
| `tests/sim/former-names.test.mjs` | 13 | 0 |
| `tests/sim/rule-pick-data.test.mjs` | 6 | 1 |
| `tests/sim/skills.test.mjs` | 10 | 10 |
| `tests/sim/tiers.test.mjs` | 7 | 0 |
| `tests/sim/deeper-branches.test.mjs` | 24 | 2 |
| `tests/sim/craft-and-tend.test.mjs` | 2 | 1 |

Total: 68 insertions, 14 deletions (`git diff --stat` of the commit's parent to the commit).

Not changed, because they pass with the data as it stands: `tests/sim/content-identifiers.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/spells-data.test.mjs`. They are in the slice's *Change* list; no assertion in them is red.

## What each red test was, and what changed

Failing on the slice's base data (first run, 8 files, before any edit), 9 tests:

1. `deeper-branches`: each new branch stands after the branches of its tree — hand list lacked `dismantling`. Fixed: added `dismantling` (campfireCrafting), `warmMeal` (eating), `greatRenewing` (renewSpell); added the four trees not listed before (oneHandedCombat, kicking, dodging, senseSpell) so each new branch is covered.
2. `former-names`: the register, the data and the former names agree — register lacked 5 actions, 1 condition, 7 branches. Fixed by adding them to the register. Each is a current identifier of the data (no former name involved).
3. `program-closed-lists`: a program with an unlisted kind is refused — `CONDITION_KINDS` lacked `attackPossibleWithin`; `ACTION_KINDS` lacked `dismantleCampfire`, `throwWeapon`, `kickPaw`, `summon`, `greatRenewal`. Fixed by adding them.
4. `rule-pick-data`: each condition names the group — `attackPossibleWithin` in group `other`, per D-376 ("Napaść możliwa…" last in „Inne”, decisions.md line 11706 region). Added.
5. `rule-pick-data`: each condition names its target — `attackPossibleWithin` target `none`. Added.
6. `rule-pick-data`: the actions that take a target hold the question — data gives `throwWeapon` „Czym rzucić?” and `summon` „Co przywołać?”. Added both; the title went from "eighteen" to "twenty". The other new actions have no question, matching their data.
7. `skills`: all cumulative thresholds of D-495 — campfireCrafting, oneHandedCombat, kicking, dodging, eating, senseSpell, renewSpell gained the two thresholds of D-495 (D-495 text, decisions.md 8873 region, and the data in `skills.ts`). Added to the expected lists. The other trees' lists are unchanged.
8. `skills`: purchases charge successive costs — the test's character has practice 1000 in every skill. campfireCrafting now has 8 thresholds at or below 1000 (the new 900), so its points are one higher at each step: 4→5, 2→3, 0→1. oneHandedCombat keeps 6 points at 1000, since its new thresholds (1270, 1760) lie above it; no change there.
9. `tiers`: each branch of today's trees holds the tier of D-496 — hand TIERS list lacked the seven new branches at tier 4, in their data order: dismantling after neatConstruction; weaponThrow after strongerStrike; pawKick after legSweep; vigilance after counter; warmMeal after nourishingMeal; summoning after widerSense; greatRenewing after deeperRenew. Added.

Red after the edits in `tests/sim/craft-and-tend.test.mjs`, found by the 10-file run:

10. `craft-and-tend`: the first club crafted brings Odnów with its tree — `found[0].actions` now `["renew", "greatRenewal"]`; expectation updated with a comment (see concern above). The base data already contains `greatRenewal` (my commit does not touch `actions.ts`); I did not run this file on the base commit alone, so the red-on-base claim is by reading the data, not by a run.

No assertion was weakened, skipped or removed. Every change is an added expectation or a value derived from a named decision (D-495, D-496, D-376, D-773, D-772). No code under `src/` changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build (before the edits; no source change since) | `npm run build` | 0 | ok |
| Focused tests, the 10 files of the slice's *Change* | `node --test --test-concurrency=2 tests/sim/program-closed-lists.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/former-names.test.mjs tests/sim/rule-pick-data.test.mjs tests/sim/skills.test.mjs tests/sim/tiers.test.mjs tests/sim/deeper-branches.test.mjs tests/sim/tending.test.mjs tests/sim/craft-and-tend.test.mjs tests/sim/spells-data.test.mjs` | 0 | 134 pass, 0 fail, 0 skipped |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Runs that failed before a fix, as the slice's own red state: the first 8-file run (exit 1, 9 failing tests listed above); the 10-file run after the skills, tiers, closed-lists and register edits (exit 1, only `craft-and-tend` failing, item 10).

Free memory was checked before each run (7.7 to 7.9 GB free, above the 5 GB threshold). Tests ran with at most 2 processes.

Not run: the one command (`npm test`) — the handoff forbids it, CI runs the gate. The instruction-files check is outside this slice's *Checks*; not run.

Each long check: none exceeded 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md`: read whole (1-592), as the handoff names 1-154 and 284-592; the rest is the file's own table and recipes.
- `guidelines/coding.md`: read whole.
- `foundations/decisions.md` D-773 (8 lines near 9030-9048) and D-772 (near 9017) and the D-376 mentions: read by grep and range, not whole. Used for the attack condition's group and target and for the reveal question.
- `foundations/invariants.md` ranges and `foundations/decisions.md` 8867-8905 (D-495, D-496): read as the handoff gives them.
- The user's rule files `scripts.md` and `git.md`, and `.the-way/task-cycle/change/SKILL.md` and `slice.md`, read because a hook and the method named them.

## Working copies

- None in the worktree and none under `.runs/executor-17/`. The line-preserving replacement helper I used (a Node script that applies exact replacements and keeps line endings) and its spec files were written in the session scratchpad, not in `.runs/executor-17/`. They were removed before this report; the scratchpad still holds unrelated files that are not mine.
- The worktree's `node_modules` was used as it is; no junction or link was made.

## Other places that state what changed

- Searched the tracked files (excluding `.the-way`) for "eighteen actions" and for the `greatRenewal` list form. Hits: the two new test lines (`tests/sim/craft-and-tend.test.mjs:552`, `tests/sim/spells-data.test.mjs:169`). The spells-data line already lists `greatRenewal` and needed no change. No other place states the changed counts.
- `tests/sim/program-closed-lists.test.mjs` header comment says the kinds are "transcribed from the data"; still true.
- Nothing outside the seven changed files was changed.

## Searches not found or unclear

- None of the searched items were unclear, except the reveal question in the concern above, which the orchestrator should settle.

## Defects left uncorrected

- None observed in the code under test. The reveal of `greatRenewal` through the tree is noted as a question, not a defect.

## Unread material

- `tests/sim/tending.test.mjs` and `tests/sim/content-identifiers.test.mjs` read only by their test results (both green), not read whole.
- `tests/sim/spells-data.test.mjs` read at the lines the search found (around 7-13, 39, 107, 114, 169, 220), not whole; it is green.
