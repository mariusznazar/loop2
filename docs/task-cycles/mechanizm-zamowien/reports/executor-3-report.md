# Executor report, slice 3: a test holds that a judging takes a craftsman without nature energy

**Status:** done

## Files and commits

- Commit `99628910` on `task/mechanizm-zamowien`: `test: :white_check_mark: hold that a judging gives a craftsman no nature energy (slice 3, D-175, D-439)`
- `tests/sim/judging.test.mjs`: 57 added, 0 removed.
- No product code changed. `src/browser/sim/judging.ts` has no diff (the temporary break was restored, see below).

## What the test does

- A helper `craftsmanGame` builds a knowing game with a craftsman (character 1) and Ola, Skraj lasu solved, and puts the program into list entry 1 by writing the state directly, not through `editProgram`, so the number 101 is stored as `craftsman-run.test.mjs` does.
- `NATURE_EATER` is one rule, `natureEnergyBelow 101 → eat berry`, with a take list of ten berries.
- Assertion 1: the craftsman's judging on `forest` gives `dead("cold", 243)` on all twelve seeds (the minute the existing test of this file works out by hand for an empty program; the berries are carried, never eaten).
- Assertion 2 (control): the same craftsman with the satiety-driven `EATER` program (eat berry when satiety is below 90, ten berries from the chest) dies of cold on every seed, each at a minute after 243. This shows that eating does change the outcome, so a judging that gave the craftsman energy would change the result of assertion 1.
- Decision lines: D-175 (the condition never holds for a character without nature energy) and D-439 (take list cut by the chest, nothing leaves the chest), quoted from `foundations/decisions.md` at lines 8058 and 14411.

## Checks

- `npm test -- tests/sim/judging.test.mjs`, before the break: exit 0, 22 pass, 0 fail (run 1, the new test passes at once as the slice expects; the same file again after the restore, exit 0, 22 pass; and after staging, exit 0, 22 pass).
- Break: in `src/browser/sim/judging.ts`, the line `hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy` was replaced by `hasNatureEnergy: true` for one run. `npm test -- tests/sim/judging.test.mjs`: exit 1, 1 fail, 21 pass. The failing test is the new one; the diff shows `minute: 268` where the expected value is `minute: 243` on every seed. The line was then restored to its original text, and `git status` showed only the test file. The rerun after the restore passed (exit 0).
- `npx prettier --write tests/sim/judging.test.mjs`: reformatted only the new block; the change is in the commit.
- `npx eslint tests/sim/judging.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. It is not this slice's. The error comes from the foundation commit `29afff4a`, already on the base `37a61926`; the cycle's `cycle.md` records it as present at the base. My slice does not touch `foundations/` and the new test cites no `invariant:` line, so this slice does not change the result. Left for the foundation work to resolve.
- Not run: the full gate (`npm test` without an argument), as the limits of the cycle say.

## Own-work check (section 3)

- Requirement: the judging must give the craftsman the result without nature energy (D-175), for a rule that would change the result if energy were given.
- Check: the break above. It showed the difference (268 against 243), so the test catches the line when broken.

## Working copies

None made. The only other files are the three test-output logs in the session scratchpad (`judging-run1.txt`, `judging-break.txt`, `judging-run2.txt`, `judging-run3.txt`, `foundation-run1.txt`), which are outputs, not working copies.

## Reaches beyond the dispatch

- Read `foundations/decisions.md` D-120 (lines 8837 to 8848) because the handoff names it. It did not change the test.
- Read `tests/sim/craftsman-run.test.mjs` whole, as named; `guidelines/testing.md` and `guidelines/coding.md` whole, as the handoff's read list names them.

## Other places that state what changed

Search: none needed; the change adds a test and changes no count, name, list or path that another file states.

## Choices

- Stored the program directly in the state instead of changing `editProgram`'s range check. Rejected: loosening the editor's check (D-376) to let 101 in. The cost of the chosen way is a helper that bypasses the editor, as `craftsman-run.test.mjs` already does.
- The control uses the satiety rule, not a second craftsman rule. Rejected: a control on a mage, since changing the archetype changes skills and traits too. The cost: the control shows that eating changes the outcome, not that the mage with energy would eat; the break run covers the latter.

## Defects left uncorrected

- `foundations/invariants.md:1551`, `craftsman-first-maps`: no test cites it. Present at the base; not of this slice.

## Unread material

- None of the dispatch's named files were left unread. `foundations/decisions.md` D-439 and D-175 were read in their ranges; the file was not read whole, which the handoff did not ask for.

## Searches not found or unclear

- None.
