# Executor report — Slice 19 (tests of combat and of what the first attack brings)

**Status:** done

**Base:** 9b55126f · **Commit:** e4f74594 (branch `task/galezie-nie-liczbowe`, not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/combat-discovery.test.mjs` | 11 | 1 |
| `tests/sim/encounters.test.mjs` | 7 | 0 |
| `tests/sim/fox.test.mjs` | 8 | 0 |
| `tests/sim/gear-wear.test.mjs` | 2 | 0 |
| `tests/sim/pressure.test.mjs` | 2 | 0 |
| `tests/sim/spells-discovery.test.mjs` | 1 | 1 |

Total: 31 insertions, 2 deletions. Only test files changed; no product code, no data. CRLF line endings kept.

## What was red and why (all list faults, no code fault)

Base run of the nine files (before any change): `node --test --test-concurrency=2 <nine files>`, exit 1, 8 failing tests in 6 files. Log: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-19-base-run.txt`.

Each red diff held only the new content the data now gives, which the task names:

- `combat-discovery.test.mjs` — bear test and fox test (set of combat): missing `throwWeapon` („Rzuć”), `kickPaw` („Kopnij w łapę”), condition `attackPossibleWithin` („Napaść możliwa za mniej niż”). Trees unchanged; they already matched.
- `encounters.test.mjs` — "an ending exploration and first wolf…": missing `throwWeapon`, `kickPaw`, `attackPossibleWithin`, and `summon` („Przywołaj”), which the senseSpell tree brings with it (D-195; the data test for D-772 says the branch „Przywołanie” opens „Przywołaj — {jedzenie}”, revealed with its tree). The tree is in that test's expected list already.
- `encounters.test.mjs` — "first chill and attack in one minute…": missing `throwWeapon`, `kickPaw`, `attackPossibleWithin`.
- `fox.test.mjs` — "the first attack of the fox reveals the fox…": missing `throwWeapon`, `kickPaw`.
- `gear-wear.test.mjs` and `pressure.test.mjs` — the group „Żywność i walka” list: `throwWeapon` after `strike` („Rzuć” right after „Uderz”, task point 14), `kickPaw` after `kick` („Kopnij w łapę” right after „Kopnij”, task point 4).
- `spells-discovery.test.mjs` — "the first club crafted brings Odnów…": missing `greatRenewal` („Wielka odnowa”), the branch of renewSpell that the Odnów tree brings with it (D-195). Trees matched.

No test was red because of a code fault. Nothing was hidden.

## Changes made (by hand, from the task and the decisions, no data read)

- Expected lists extended with the literal names above, in the order the data gives (the order the tests already used).
- `combat-discovery.test.mjs`: `SET_ACTIONS`, `SET_CONDITIONS`, `BEAR_WITH_SET` now carry the new items; the bear test gets one more `decision:` line quoting D-143's sentence "With them come „Kopnij w łapę”, „Rzuć” and the condition „Napaść możliwa za mniej niż”, which branches of the trees that enter then open (D-195)." The foundation check accepts it.
- `fox.test.mjs`: added the new action expectations and one new assertion of the revealed conditions (the set now holds `attackPossibleWithin`). This is an added assertion, not a weakened one.
- No assertion was removed or relaxed. The only changed expectation that was not a pure addition is `spells-discovery`: `["renew"]` became `["renew", "greatRenewal"]`; the cause is the renewSpell tree bringing its branch action (D-195), which the change names here.

Tests already green were left as they were: `counter`, `suppression`, `spells-actions` (and the rest of the lists in the files that passed).

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build (before the tests) | `npm run build` | 0 | passed. Log: `reports/executor-19-build.txt` |
| Nine files, base | `node --test --test-concurrency=2 tests/sim/pressure.test.mjs tests/sim/gear-wear.test.mjs tests/sim/counter.test.mjs tests/sim/suppression.test.mjs tests/sim/spells-actions.test.mjs tests/sim/combat-discovery.test.mjs tests/sim/fox.test.mjs tests/sim/encounters.test.mjs tests/sim/spells-discovery.test.mjs` (before any edit) | 1 | 8 failing tests, as listed above. Log: `reports/executor-19-base-run.txt` |
| Nine files, after | same command | 0 | 113 tests, 113 pass, 0 fail. Log: `reports/executor-19-run.txt` |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors". Log: `reports/executor-19-foundation.txt` |

Own-work check (section 3): requirement — the first attack of any creature brings „Kopnij w łapę”, „Rzuć” and „Napaść możliwa za mniej niż” with their trees. Check — the set assertions of the bear and fox first attacks and the group lists now require these items; the run on the changed data shows them present with the trees. Result: met. The red-then-green pair is the base run (exit 1) and the after run (exit 0).

Not run: `npm test` and the whole gate (the handoff forbids it; CI runs it). Not run: `tests/view/branch-picks.test.mjs`, `tests/sim/craft-and-tend.test.mjs` (it has the same Odnów content, line 527, outside this slice's Change — it may need the same `greatRenewal` check; the planner should look at it), and other test files that list the group. The mutation check was done in the head only: a wrong group order or a missing branch action fails these lists; no code was changed.

Memory: checked once before the build (9.6 GB free). I did not re-check before the later test run and the foundation check; they ran after the build with no other load from me. Flagging this as a gap against the handoff rule.

## Reach beyond the dispatch

- `src/browser/sim/data/branches-without-number.ts` lines 1–60, to confirm which skill each new branch sits in and what it opens (`weaponThrow` → oneHandedCombat, `pawKick` → kicking, `vigilance` → dodging, `greatRenewing` → renewSpell, `summoning` → senseSpell). Read-only.
- `tests/sim/data.test.mjs` lines 1690–1712 and 2085–2115 (the D-772 tree-discovery expectations and the tree lists), to confirm which action each tree brings. Read-only.
- `tests/sim/understanding-fixture.mjs`, whole, to see what `completeRevelation` does (it fills the empty lists; no sorting).
- `foundations/decisions.md` lines 7806–7835 (D-143) and the task passages as copied in the handoff. I did not open `task.md` itself.
- `guidelines/coding.md` whole; `guidelines/testing.md` lines 1–154 and 284–592.

Not read, because they do not apply: `walkthrough.md` and `ui_check.md` (no product behaviour changed; tests only).

## Working copies

No worktree or clone was made. The only files I wrote under `.runs/executor-19/` were logs; I moved the logs to the report directory and removed `.runs/executor-19` (verified absent). Nothing remains.

## Other places that state what changed

None. The change only alters test expectations; no count, name or list stated elsewhere in the repository changed.

## Searches not found or unclear

- Whether a tree brings its branch's action automatically in every test file (for `summon` and `greatRenewal`) — the data test for D-772 and D-195 say so; I did not re-derive it against the code path beyond the failing diffs. Unclear whether `craft-and-tend.test.mjs:527` also needs `greatRenewal` — not run.

## Defects left uncorrected

None found in code. The `craft-and-tend.test.mjs` question above is unchecked, not known to be red.
