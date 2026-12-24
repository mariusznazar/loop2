# Executor report - slice 21

Status: done with concerns.

## Commits and files

- `39e69598` refactor: move what a thing of the scene is out of the timeline (no change of behaviour). `src/browser/view/scene-thing.ts` +162 new; `scene-timeline.ts` +12/-143; importers `scene-host.ts` +2/-1, `scene-round.ts` +1/-1, `stage-light.ts` +2/-1, `stage-things.ts` +2/-7, `src/browser/drawings/drawing-unit.ts` +4/-2, `drawings-list.ts` +1/-1, `motion.ts` +1/-1; `guidelines/coding-browser-module.md` +1.
- `6d77c5fc` feat: show the turns of a fight in the scene where the memory keeps its plan. `src/browser/view/scene-fight-shown.ts` +183 new; `scene-timeline.ts` +17/-19; `scene-thing.ts` +19; `guidelines/coding-browser-module.md` +1; `foundations/decisions.md` +5/-5; `tests/view/scene-timeline-fight.test.mjs` +286 new; `scene-timeline-fixture.mjs` +9/-1; quotation lines in `scene-host.test.mjs` +1/-1, `scene-picture.test.mjs` +3/-3, `scene-timeline-effects.test.mjs` +6/-6.
- `b1ba40d4` test: quote the binding sentences whole in the new test (comment lines only).

`src/browser/view/scene-timeline.ts` stands at 665 of 800 lines.

## What it gives

Where the memory holds a plan of the fight under way, `fightShown` asks `fightFrame` for the instant and gives the creature (run-in from the edge on its side), the spells, the signs, and the character's figure turned to the creature, with the halves of a broken weapon behind it. There is no cloud and no loop of bites. Without a plan the scene is as before.

## Concerns

- D-316 now says a creature on the left runs in from the left edge. That holds only on the path with a plan. The path without a plan still runs it in from the right edge, past the character, until Slice 24 gives a plan and Slice 25 removes the old path. `tests/view/scene-timeline-effects.test.mjs:334-344` holds the old path.
- The badge in a fight is not tested; by reading, `badgePlace` uses the character's frame as with any described movement. The glow is tested.

## Foundation entries

Foundation entries, row 8 (the cycle's; D-316 edited in place, no pair added):
- EN: A creature that attacks stands on the character's right, or on its left where it does not fit there, and runs in from the edge of the frame on the side it stands on.
- PL: Atakujące stworzenie staje po prawej stronie postaci, a po lewej, gdy po prawej się nie mieści, i wbiega od tej krawędzi sceny, po której stronie staje.

The same edit changed the departing creature ("to the right edge of the frame", no longer "it came from"), the verification line, the rationale (where the left side is used; the sentence accepting a run past the mage removed) and added one rejected way (a left-side creature running in from the right).

## Checks

- `git -C .the-way rev-parse HEAD` against the gitlink: equal.
- Failing run of the new test against `scene-timeline.ts` and `scene-thing.ts` of `39e69598`, without `scene-fight-shown.ts`: `node --test --test-concurrency=2 tests/view/scene-timeline-fight.test.mjs`, exit 1, 12 of 12 fail, all assertion errors.
- `npm run typecheck`, exit 0. `npm run build`, exit 0. Both outside the queue.
- `node --test --test-concurrency=2` on `tests/view/` `scene-timeline-fight`, `scene-timeline`, `scene-timeline-effects`, `scene-timeline-moments`, `scene-described-movement`, `scene-marks`, `scene-host`, `scene-picture`, `scene-stage-figure`, `scene-memory-fight` (`.test.mjs`): exit 0, 322 of 322.
- Before the move commit, the same command on 12 files, the `drawings-*` and `scene-round` tests among them: 311 of 311.
- `python .../heavy.py -- npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests).
- `python .../heavy.py -- npm test -- tests/quality/test_quality_invariants.py`: exit 0 (8 tests). A first call naming both files ended with exit 2: `npm test` takes one file.
- `npx eslint` on the changed `.ts` and `.mjs`: exit 0. `npx prettier --check` on them: exit 0. `foundations/decisions.md` is not Prettier-formatted, at the base too.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0 at the end. It exited 1 after `6d77c5fc` on three quotations in the new test (an earlier run passed while the file was untracked); `b1ba40d4` repairs them, after which the new test ran 12 of 12.
- At `39e69598` alone, `scene-timeline.ts` has three unused type imports that ESLint reports; `6d77c5fc` removes them.
- Not run: the full gate `npm test` (forbidden by the handoff); `tests/invariants/test_simulation_isolation.py` (nothing written under `src/browser/sim/`); `check_instructions.py` (no instruction file changed). No command ran over 15 minutes.

## Own-work check

Requirement most likely unmet: the glow of Otulina goes with the character's figure in a fight. Check added as the last test of the new file (glow during the fight equals the glow before the attack, character a figure): passes. A second doubt, a walk still running at the attack: `goalOf` gives "stays" in combat (`current` is null), so the walk stops and the character stands at the kept place.

## Walk

No walk: no behaviour a user sees changes, because no reading gives a plan yet. Slice 24 is left to walk To do 2-4: turns one by one, the run-in from both sides, threat, spells, signs, broken halves, glow and badge, reduced motion, pause and pace change.

## Choices

- Shared types and helpers went to `scene-thing.ts`. Rejected: moving `creatureThings` out, which would still need a third shared file. Cost if wrong: one more file.
- A new `sheetThing` serves both files, so the sheet branch is not repeated.
- Signs move with the creature's shift; spell points stay by its standing place. Rejected: signs at the standing place. Cost: one line.
- The halves of a broken weapon are drawn behind the figure, so they never cover the face. Rejected: on top.
- A creature on the left starts its run at minus the width of its frame.
- With a plan `moves` stays true under reduced motion, since the stills change with scene time.
- A standing sheet movement of the character is drawn as today.

## Changed tests

Only the `decision: D-316` quotations in the three files above: tests of a run-in quote the whole new sentence, tests of the place its first part.

## Adaptations

- `tests/view/scene-timeline-fixture.mjs` (not in Change) takes `turns` and has `tells`, so a reading can bring turns.
- The importers of the moved names (not in Change) were repointed.

## Reaches beyond the dispatch

Read: the list of the report directory and some lines of the reports of slices 17, 19 and 20; spec.md lines around 115-135, 205-220 and 244-260; D-830 (opening); `.the-way/elements/decisions/` skill files and template; `.claude/skills/loop2-scene-art/SKILL.md`. Extra test files were run.

## Working copies

Under `.runs\executor-21\` (scripts, copies of sources for the failing run) and `.runs\executor-21-q.txt`: both removed. A temporary `/tmp/t.txt` with test output, outside the repository, was removed too.

## Other places that state what changed

Searched with `rg`: `scene-timeline`, `FRAME_MS`, `EFFECT_MS`, `from the right edge`, `right edge of the frame`, `it came from`, `past the mage`, `z prawej kraw`, `What attacks the character`.
- Changed: D-316 and the test quotations.
- Named only: `guidelines/styleguide-browser-view.md:178` and `:1856` name `scene-timeline.ts` for the movement times, while `FRAME_MS` and `EFFECT_MS` now stand in `scene-thing.ts`; `tests/view/layout-rules.mjs:60` says a creature runs in from the right edge; the comments at `scene-timeline.ts` (`creatureThings`) and `scene-fight.ts:130` say the same of the path without a plan, where it is still true.
- Repeats: none found.

## Unread material

`guidelines/styleguide-browser-view.md` lines 869-1954 (AGENTS.md asks for it before a change of `browser-view`; it was not in the dispatch). The examples the decision template names.

## Searches not found or unclear

A search that named `src/browser/view/stage-figure.ts`, a guessed path, found no such file; nothing depended on it.
