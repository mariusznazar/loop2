PASS d31302c5b78fcca61fe1ebcdb3fa87b7f139e882

Range `8fc223c3..d31302c5`, slice 3. Blocking 0, Minor 3, out of scope 0. No invariant test changed its meaning: the test of `save-version` only gained versions 28 and 29 among the refused ones and lost a stale comment.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **Two foundation entries say that no test holds what this slice's tests now hold.** `foundations/decisions.md`, D-144 *Verification*: "No test holds yet what an enchanted weapon adds."; D-582 *Verification*: "For an effect that a weapon left, which no test holds yet". `tests/sim/weapon-powers.test.mjs` now holds the first and, by „the spell „Żar” is refused while the burning of a weapon lasts", the burning half of the second. A reader would do by hand a comparison that a test already makes. No binding sentence is wrong. The executor named both and left them as its handoff said; they are to be corrected through the record skill before the request. The slowing half of D-582 („Szron” refused on a creature a weapon slows) has no test of its own; the code is the same check in `combatRefusal`.
2. **„Kontra” has no case.** The goal says that a stick, a kick and „Kontra” carry no power; `tests/sim/weapon-powers.test.mjs` tests the kick alone. The code is right: `powerAtBlow` is called only in the branch of `characterTurn` that deals a blow, and a stick passes no piece. A later change that gives „Kontra” the weapon's power would pass the tests.
3. **An assertion that cannot fail for its reason.** `tests/sim/weapon-powers.test.mjs`, „one power acts in an encounter…": `assert.equal(result.exchanges[2].creatureEffects, undefined)`. The wolf acts before the character in exchange 2, so a burning set by the knife there would show only in exchange 3. The case still catches the fault through `powers(result, 3)`, as the mutation "power every blow" shows.

## Judged against the task

- Order and floor (waiting reduction, flame, shield; 7 → 3 → 1 → 0), flame kept through a dodge and a lost turn and gone with the nearest blow, one power an encounter, a waiting power unspent, `ember` not waiting at a stun, `frost` waiting at slow and stun, the last blow of a weapon, the beaten creature, a craftsman's hands: each is met in the code and held by a test.
- Numbers of `ember` come from the piece and `ENCHANTMENTS.ember.turns`; no branch of „Żar” or „Szron” reaches them, since `raisedBy` is not called for a weapon.
- Shield wear and the practice of the dodge read the blow before the flame, as before the slice.
- `powerOf` is the one place that slice 10 needs. No code made for a test's input was found. No reserved choice was taken.
- The executor's reason for leaving the walk to slice 11 holds: no words of a power exist yet.

## Trust boundary

`loadSavedGame` was given crafted documents (`reports/review-slice-3-probe.mjs`; its imports expect a built worktree in `head/` beside it). `power` as an empty string, `toString`, `__proto__`, `constructor`, a number, a boolean, `null`, a list, an object; on „Załóż”; at creature health 0 and -0; inherited; own but undefined; as a throwing getter; a foreign key `powers`: each refused as `shape`, none throwing. `flame`, `ember`, `frost` and an absent key load.

## Declined to judge

- `guidelines/coding-saved-game.md:91-93` names only `enchantment` and `madeHere` as optional keys: a later slice of the plan changes that sentence (`plan.md:228-230`).
- A saved encounter with two powers, or with a power at a stick, loads: a well-formed state that today's rules cannot produce loads as it is (D-213), and the slice asks only for the strike and the creature's health.

## Checks

- `npm test -- tests/sim/<file>.test.mjs` in a worktree of the head, exit 0 each: `weapon-powers` 19, `saved-game` 84, `carried-fields` 6, `combat` 20, `combat-effects` 10, `combat-spells` 9, `weakening` 12, `shield` 13, `counter` 10.
- 15 mutations of the built modules (`reports/review-slice-3-mutate.mjs`), 11 of the powers against `weapon-powers` and 4 of the load against `saved-game`: all 15 killed.
- `npm run typecheck`: exit 0.
- `npx eslint` on the changed source files and two of the tests: exit 0. `npx prettier --check` on the changed code and tests: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1 at the head and at the base `8fc223c3`, with identical output, so nothing comes from this slice.
- A scratch fight of „Odskocz” with „Kontra” and an enchanted club: no power acted; see *Kontra probe* below.
- A typecheck queued in `heavy.py` was stopped before it started, after the orchestrator changed the limits, and run directly in place of it; the result above is of the direct run.
- Not run: `npm test` whole and `tests/quality`, as the handoff forbids the first and the cycle runs the gate before the request.

Kontra probe: a club with „żar” in the hand, one rank of „Kontra”, a wolf: three dodges each dealt 2 damage, no turn held `power` and no burning followed.

## Reaches beyond the dispatch

- D-791 (`foundations/decisions.md:15321`), read whole: the entry the slice carries out.
- `plan.md:228-230`: whether the stale sentence on optional keys has a slice.
- `src/browser/sim/data/skills.ts`, a few lines: the names for the probe of „Kontra”.

## Working copies

`.runs/review-slice-3/head` and `.runs/review-slice-3/base`, worktrees of `d31302c5` and `8fc223c3`: the junction to `node_modules` was removed first, then both with `git worktree remove --force` and `git worktree prune`; the directory `.runs/review-slice-3` was removed.

## Unread material

- `tests/sim/combat-effects.test.mjs`, `tests/sim/saved-game.test.mjs` and `tests/sim/saved-game-fixture.mjs`: only the parts the diff touches and those a search showed.
- `src/browser/sim/pieces.ts`: only the lines on the enchantment.

## Searches not found or unclear

none
