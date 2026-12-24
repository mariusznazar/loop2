PASS bc729a2d

# Review of Slice 7, range 94e13f37..bc729a2d

No blocking finding. 2 Minor, 0 out-of-scope findings.

## Findings

### Critical
None.

### Important
None.

### Minor

1. `tests/sim/paw-kick.test.mjs:224-242` — the last test says the branch "is closed with its tree on Martwa strefa", but Martwa strefa does not suppress „Kopanie”: `deadZone.suppresses` in `src/browser/sim/data/maps.ts` lists spells only. The assertion compares `suppressedActionOn("kickPaw", "deadZone")` with the same call for `kick`, which is `false === false`. It also passes when `kickPaw` is grown by no skill, so it shows nothing about the closing the name claims. A reader would believe the kick does not work on that map. Neither the task (point 7 names only the two spell trees) nor D-771 asks for it. Fix: drop the assertion and the words from the name. Evidence, after `npm run build`, from the worktree root: `node -e "import('./dist/browser/sim/understanding.js').then(u=>console.log(u.suppressedActionOn('kickPaw','deadZone'),u.suppressedActionOn('kick','deadZone')))"` — the same two calls, made in a probe, printed `false false`. The other assertions of that test are sound.
2. `foundations/decisions.md`, D-140, *Verification* — it still says of an effect with no number of turns "which no test holds yet, an agent compares". `tests/sim/paw-kick.test.mjs` ("the kick weakens every later blow to the end of the fight, and no blow uses it up") now holds that part for one encounter, over 40 turns. The end of the effect with its encounter is still untested. The behaviour of the code agrees with the entry; only the sentence about the tests is stale. It can go to the return step.

## What was checked against the requirements

- Order and floor (D-771): `cutBlow` runs after the waiting reduction and the shield, returns 0 for a blow already 0, and otherwise `max(1, damage - floor(strength / 3))`. The task's table of one blow is asserted row by row with each creature. A cut taken before the shield would fail the shield-6 row.
- The cut stays: `startedTurn` carries `blowCut` over, also in a turn the creature loses. A dodge does not replace it, and it is never used up.
- Second kick: `recast: "refused"` with `combatRefusal` reading `run.lasting.blowCut` gives „trwa walka”, and the program takes the next rule.
- No damage, one practice of „Kopanie”, no weapon worn; the shield is worn as before; the practice of the dodge is unchanged.
- Data: thresholds `…, 170, 260`; `pawKick` tier 4, 3 points, after the other „Kopanie” branches; `kickPaw` in „Żywność i walka” after „Kopnij”; status, description and label agree with task point 4. The borrowed icon is what the slice asks until Slice 13.
- Other consumers of the changed types (`turns` moved into three of the four effect kinds): typecheck passes; the view reads no `leaves` or `turns`; `balance/` and `scripts/` name no combat verb.
- Trust boundary: `program-check.ts` rebuilds `{ kind: "kickPaw" }` and drops any further key, as for `kick`. A saved game with a forged action (an `item`, an extra key, an own `__proto__`, `kickpaw`, `toString`, an array as kind), put in place of all, the first or the last of its occurrences, was refused as `shape` in all 18 cases and never threw. `checkProgram` throws its own "not on the closed list" error for the three unknown kinds, which is its existing answer.
- The author's walk: its judgment that behaviour changes, and its cases, agree with the diff and the task. No screenshot file is in the range.

## Declined to judge

- `tests/sim/combat-discovery.test.mjs`, two red tests (first attack of the bear, and of the fox): the only difference is `kickPaw` in a set of combat written by hand. The slice's goal lets tests that list content by hand stay red for later slices. I did not read the later slices of the plan, so the orchestrator should confirm one of them names this file.
- `tests/sim/former-names.test.mjs`, red: its register lacks `kickPaw` and `pawKick`, and the ids of the three earlier new actions and branches too. `guidelines/coding-content-data.md` asks for the registration in the same change; the plan leaves lists of test files to later slices, so it is met by the task's change as a whole, not by this slice.
- The author's side observation of missing icons for „Żar” and „Szron” in the pick: the range touches neither.
- The developed „Żar” and „Szron” rows of the task's bear table (52 and 44): the slice's goal does not ask for them as tests and the spells' code is unchanged; I did not run them.

## Checks

| Command or method | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | `bc729a2d`, clean |
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `49639a42` |
| `npm run build` | exit 0 |
| `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/paw-kick.test.mjs tests/sim/combat.test.mjs tests/sim/combat-effects.test.mjs tests/sim/shield.test.mjs` | 53 pass, 0 fail |
| `node --test --test-concurrency=2 tests/sim/former-names.test.mjs tests/sim/combat-discovery.test.mjs` | 20 pass, 3 fail (see Declined to judge) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B tests/quality/test_function_and_file_size.py` (through the queue) | 2 tests OK |
| Probe of crafted input and of `suppressedActionOn` | as above |

Not run: `npm test` (rule of the cycle), mutation testing (left to the review of the whole change), the browser.

## Reaches beyond the dispatch

- D-140 whole, to read what an effect with no number of turns is held by. D-771, D-772 to D-775 as the handoff gives.
- `combat-spells.ts`, `program.ts`, `combat.ts`, `saved-game.ts`, `view/combat-line.ts`, `understanding.ts`, `data/maps.ts`: callers of the changed types and the Martwa strefa assertion.
- `tests/sim/former-names.test.mjs` and `combat-discovery.test.mjs`: the rule of the register and the author's red tests.
- One line of `task.md` (point 7), met by a search for „Martwa strefa”.

## Working copies

`.runs/review-7/probe.mjs` under the worktree root; removed with its directory. No worktree or clone was made. `npm run build` wrote `dist/` of the reviewed worktree, as the handoff allows.

## Unread material

- D-141, D-309, D-495, D-496, D-479, D-150 (rows of *Foundation entries* named by number): not read whole; D-141 and D-309 seen in part.
- `guidelines/coding-saved-game.md`: only lines 75-119, the range the handoff names.

## Searches not found or unclear

- Whether `tests/sim/combat-discovery.test.mjs` is among the files the later slices repair: the handoff does not say.
