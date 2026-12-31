# Report: executor-44 (Slice 44)

**Status:** done with concerns. The concern is one view test outside every list of tests left failing: `tests/view/character-skills.test.mjs` now fails on the new descriptions.

## Commit and files

`8dd3808b1` feat: :sparkles: let the branches of a fight and Iskra act by the announced moves

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/combat.ts` | 32 | 6 |
| `src/browser/sim/combat-spells.ts` (one docstring line) | 1 | 1 |
| `src/browser/sim/data/actions.ts` | 1 | 1 |
| `src/browser/sim/data/branch-effects.ts` | 12 | 4 |
| `src/browser/sim/data/skills.ts` | 7 | 8 |
| `tests/sim/counter.test.mjs` | 45 | 132 |
| `tests/sim/rozblysk.test.mjs` | 56 | 164 |
| `tests/sim/weakening.test.mjs` | 89 | 202 |
| `tests/sim/fight-turns.test.mjs` (outside *Change*) | 3 | 3 |

## What changed

- „Iskra” deals 12; the preview base of „Mocniejsza iskra” is 12.
- „Podcięcie”: new effect `throwsOver` on „Kopnij”, no preview. A creature whose defence the kick met and did not dodge gets the lost-turns effect for one round.
- „Rozbłysk”: new effect `drainsDefence` on „Iskra”.
- The descriptions of „Podcięcie”, „Rozbłysk” and „Kontra” are new. The action descriptions already said the new effects and hold no word of a guard.
- „Kontra” already wounded as the Goal says; only its description and test changed.
- „Mocne plecy” is untouched.

`fight-turns.test.mjs` (Slice 36) expected „Iskra” to deal 6 in two assertions and one comment. The task changes that number, and the file is in my *Checks*, so I changed it: `[6]` to `[12]`, `[0, 9, 9, 6]` to `[0, 15, 15, 12]`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python .../heavy.py -- npm run build` (base) | 0 | |
| `node --test --test-concurrency=2` on the five *Checks* test files and `tests/view/character-skills.test.mjs`, new tests, base code | 1 | 73 pass, 7 fail: the new cases of „Rozbłysk” and „Podcięcie”, on their assertions |
| `npm run build` after the change (heavy queue) | 0 | |
| *Checks* test command: `rozblysk`, `weakening`, `counter`, `fight-turns`, `descriptions` | 0 | 56 pass, 0 fail (run again after the quote fixes, same result) |
| `node --test tests/sim/counter.test.mjs` with `counterDamage` broken in `dist` (`=== 0` to `< 0`) | 1 | 2 pass, 4 fail |
| same, break restored | 0 | 6 pass |
| `test_function_and_file_size.py` (heavy queue) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 127 errors, all quotes in test files that I did not change, and one "listed" notice at `foundations/invariants.md:248` |
| `node --test` on `character-skills`, `cheaper-spells`, `former-names`, `trip` (heavy queue) | 1 | 78 pass, 1 fail, see below |
| `npx prettier --check` on the changed files | 0 | |
| `npx eslint src/browser/sim` and the three test files | | no output; exit code not captured (read through a pipe) |

The `counter` tests did not fail first, because the behaviour was already there. The break above shows that they catch its loss.

**Failing test for the orchestrator to assign.** `tests/view/character-skills.test.mjs`, „the numerical branches of the other trees read as they do today”. It passes on the base and fails after my change. Lines 335 and 340 expect the old descriptions of „Kontra” and „Podcięcie”, and line 340 also expects „teraz 1 tura → po kupnie 2 tury”, which a branch that is no number does not show. The cause is what the Goal asks. No slice's list names this file.

**Foundation check, a mismatch with *Checks*.** *Checks* says the only findings are quotes in files a later slice owns. Some of the quoted files are not in the Goal's list of failing tests: `tests/sim/catch-up.test.mjs`, `tests/sim/eating-time.test.mjs`, `tests/view/creature-movements.test.mjs`, `tests/view/scene-fight-plan.test.mjs`, `tests/view/scene-fight-plan-changes.test.mjs`. I changed no foundation file, so these do not come from this slice. I did not run the check on the base.

## Own-work check

The requirement most likely to be missed: „Rozbłysk” takes stamina only from a creature that can afford a defence, and provokes nothing else. The new cases cover a bear that cannot afford one, a bear in a lost round, a fox with no defence, the absence of a counterattack and a wolf that would dodge. All pass.

## Walk

Not made. My section names no walk, and the fight's view is rebuilt by later slices (16, 17, 22, 25), whose tests are listed as failing. What a player sees of To do 3, 6 and 7 (fight lines, scene, the screen Wiedza) is left to those slices' walk.

## Choices

- The `lostTurns` row stays, for „Dłuższy szron” alone, and „Podcięcie” has its own row `throwsOver`. Rejected: removing `lostTurns` and giving „Szron” another row, which would change a branch the slice does not touch. If the plan meant the removal, the cost is a rename.
- A creature that „Iskra” beats pays nothing for „Rozbłysk” and has no reaction, as a beaten bear under „Kopnij”. A wolf beaten by a kick still pays and records its dodge as before. Cost if wrong: one condition; only the record of the last round differs.
- The stun of „Podcięcie” is `recast: "refused"`, as that of „Szron”. It cannot meet a waiting stun, since a creature that loses its turn prepares no defence.
- Tests removed with their subjects: in `rozblysk` the cases of the mage acting first; in `weakening` the cases of „Parowanie” and of the weakened blow; in `counter` the case of „Rozbłysk” acting first, the case of buying „Kontra” with „Zwinny odskok” (that branch is gone by D-498; tier and prices of „Kontra” are held in `fight-turns`), and the separate cases of wear and of the one-rank kill, now folded into others.
- The new tests use fixed seeds whose draws their comments state, rather than a copy of `seedWhere` from `fight-turns.test.mjs`.

## Other places that state what changed

Searched with `rg -U` over tracked files for the old damage of „Iskra”, `throughGuard`, „w osłonie”, „przewrócone”, „przed mocnym ciosem” and the old words of „Podcięcie”.

- Changed: `tests/sim/fight-turns.test.mjs`, outside *Change*.
- Named only, outside *Change*: `tests/view/character-skills.test.mjs:335` and `:340`; `tests/sim/combat-effects.test.mjs:4`, `tests/sim/combat-spells.test.mjs:53-55`, `:93`, `:164`, `tests/sim/effect-branches.test.mjs:3`, `:116` („Iskra” deals 6; all three files are Slice 10's).
- `foundations/decisions.md:8010` states it in a *Rejected* field and stays.

## Reach beyond the dispatch

- D-144, D-379, D-498, D-581, D-770, D-1262 and D-425 read whole in `foundations/decisions.md`: for the quotes in the tests and the size threshold.
- `src/browser/sim/data/branches-without-number.ts`, `tests/sim/descriptions.test.mjs`, parts of `tests/sim/effect-branches.test.mjs`, `src/browser/sim/skills.ts` and `types.ts`: how a branch effect is summed and which tests assert descriptions.

## Working copies

No copy of the repository. Scratch scripts and logs stood in `.runs/executor-44/` of the worktree; the directory is removed.

**Unread material:** `data/skills.ts`, `data/actions.ts` were read by the ranges that hold branches and combat actions, and changed by search; `slice.md`, the other named files whole.

**Searches not found or unclear:** *Goal* says the rows `throughGuard` and `lostTurns` leave, while „Dłuższy szron” still needs the lost-turns row (see Choices).

## Addendum, on the orchestrator's order

`tests/view/character-skills.test.mjs` changed outside *Change*: lines 335 and 340 now expect the new descriptions of „Kontra” and „Podcięcie”, the latter with no „teraz → po kupnie”. The cause is in the requirement (To do of the branches, D-498, D-770). The failing test reported above is thereby repaired.

| Check | Exit | Result |
|---|---|---|
| `npx prettier --check tests/view/character-skills.test.mjs` | 0 | |
| `node --test --test-concurrency=2 tests/view/character-skills.test.mjs` (heavy queue, on the build of `8dd3808b1`) | 0 | 24 pass, 0 fail |

Commit: the one after `8dd3808b1`, „test: :white_check_mark: expect the new descriptions of the branches of a fight”.

**Quotes my change made false, in files the Goal's list does not name: none.** The foundation check compares quotes in tests with the text of the foundation, and my commits change no foundation file. The unlisted files it reports are:

- `tests/sim/catch-up.test.mjs` (D-140)
- `tests/sim/eating-time.test.mjs` (D-379)
- `tests/view/creature-movements.test.mjs` (D-833)
- `tests/view/scene-fight-plan.test.mjs` (D-830, D-831)
- `tests/view/scene-fight-plan-changes.test.mjs` (D-830, D-831)

My guess is that the task's foundation commits reworded these entries; I did not check it against the history. These files still need an owner for their quotes.

The scratch script `.runs/executor-44-edit.py` of this addendum is removed.
