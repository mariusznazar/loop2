# Slice 22 report

## Status
Done. No questions.

## Commits (base cd0f4f6c1)

`41e197848` refactor: the movements of a step, its timing and `fightTurns` moved to a new file, no change of behaviour (size rule: `scene-fight-frame.ts` would have passed the threshold).
- `src/browser/view/scene-fight-frame.ts` +11 -149
- `src/browser/view/scene-fight-steps.ts` +160 (new)
- `src/browser/view/scene-memory.ts` +1 -1 (import; outside Change)
- `tests/view/scene-fight-frame.test.mjs` +2 -4 (import)

`c051d3b14` feat: the images of a turn.
- `src/browser/drawings/drawings-list.ts` +23 -4
- `src/browser/view/scene-fight-frame.ts` +237 -41 (705 lines in all)
- `src/browser/view/scene-fight-plan.ts` +3 -1 (the 0/0 of a turn with no action)
- `src/browser/view/scene-fight-shown.ts` +8 -5
- `src/browser/view/scene-fight-steps.ts` +113 -42
- `tests/view/scene-fight-frame.test.mjs` +183 -79

## Checks
Each heavy command went through `heavy.py`. About 12.5 GB of memory was free before them.

- Failing first: the final test file against the source of `41e197848` (source changes taken out as a patch and put back), build exit 0, `node --test ... scene-fight-frame.test.mjs` exit 1, 23 pass and 12 fail: the 8 new tests and 4 changed ones. 11 failed by assertion; "before the first round ..." failed by a TypeError there, because the frame had no `announcement`. Its helper then got a default of `[]`, so that it fails by assertion; it was not rerun on the base after that one-line change. The counterattack test's expected movement name was corrected from `swingWeapon` to `strike` before this run.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on the six files of the Checks: exit 0, 127 pass, 0 fail. After it only the helper's default changed; `scene-fight-frame.test.mjs` alone then: exit 0, 35 pass.
- `tests/quality` `test_function_and_file_size.py`: exit 0, 2 tests.
- `npx prettier --check` and `npx eslint` on the changed files: exit 0.
- `foundation_check.py`: exit 1, 16 errors, all stale quotes in other test files (saved-game-spells, chronicle-game, gear-words, program-editor, scene-fight-plan-changes, scene-fight-plan, scene-timeline-fight, spell-trees, tabs-area). The base had 20; the 4 of this slice's test file are gone.

Not run: the walk and screenshot on the running game (the Goal leaves them to Slice 25), `drawings-list.test.mjs` (Slice 31), every other test (full gate is CI). No long measurement was left.

## Tests
New tests carry a `decision:` line or a `// Catches` comment naming the break.

Changed or removed, each because the requirement changed:
- Wolf's dodge image is now the circling pose (item 15): two expected images.
- The character takes a bite from where it lands, 100 ms in: the hit is 50 ms old at 150, a bite step lasts 500 ms, and the worn-clothes test has its step lengths given.
- `frost` leaves `stun`, not `slow`; the power test now reads the sign at the hit, one before it and at the turn's end.
- Removed: the test of "szron" taking the turn after its blow (its sentence is no longer in D-831, there is no `slow`), and the test of the sign of "Kopnij w łapę" (the action is gone).
- Stale quotes of D-831 replaced by the binding sentences.

## Own-work check
Done on the diff. View modules name no creature, action or thing; no colours or lengths of design tokens added; header comments follow the split.

## Choices, with the way rejected
1. When the bite that carries out the announced blow lands, the defence sign goes with the blow sign. Rejected: keeping the defence alone until the round ends; `roundSigns` needs a blow, and the creature's turn closes the round. Cost: a creature that still had stamina shows no defence sign in the last moment of the round.
2. The reaction's spending of stamina is read from `announced.defends` of the next turn being false; the record has no other mark.
3. Under reduced motion the creature's turn shows the character's hit still, and the character's turn shows its own action still, also with a counterattack. So the blow sign is absent in the still of the creature's strike.
4. The drawings page got the two blow signs too, not only the two defence signs, because the scene now draws them (D-600). Their labels: the names of the move kinds, "unik", "kontratak".
5. A step with a bite or counterattack is longer than before (the answer starts where the blow lands and keeps its own length).

## Reaches beyond the dispatch (read)
`creature-movements.ts`, `creatures.ts`, `movements-fight.ts`, `combat.ts`, `types.ts`, `scene-closer-view.ts`, `scene.ts`, `scene-pictures.ts`, `clip-rows.ts`, `scene-memory.ts`, `scene-turn-looks.ts`, `fight-effects.test.mjs`, `drawings-list.test.mjs`, decisions D-831, D-833, D-1243, D-1262, D-140, `eslint-size-rules.mjs`, `executor-17-report.md`, lines of the plan for Slices 22, 23, 25, 31 found by search.

## Other places that state what changed (not edited)
- `guidelines/coding-browser-module.md`, table "Files of this kind": no row for the new `src/browser/view/scene-fight-steps.ts`.
- `.claude/skills/loop2-scene-art/SKILL.md:459` and `.agents/skills/loop2-scene-art/SKILL.md:459`: a sign is described only as a row of `EFFECT_SIGNS`.
- Tests of `scene-fight-plan*` (Slice 23) and `scene-timeline-fight.test.mjs` (Slice 25) may be affected by the longer bite steps and the announced pose; not run.

## Working copies
One, `.runs/executor-22` (edit scripts, logs, a source patch): removed. Nothing kept in `reports/` beyond this report.

## Unread material
`task.md` and `plan.md` only in the passages named or found by search.

## Problems observed
- A `git checkout` of my own uncommitted files during the split dropped the newly appended tests for a while; restored from a saved diff, then verified by the failing run above.
