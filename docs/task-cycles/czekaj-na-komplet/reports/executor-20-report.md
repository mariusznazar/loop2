# Report: executor of slice 20

- **Status:** done

## Files and commit

Commit `63a64d162` refactor(simulation): :recycle: merge the holder of a restart and whether a character is at the camp (50 added, 34 removed).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/game.ts` | 25 | 6 |
| `src/browser/sim/loop-state.ts` | 13 | 1 |
| `src/browser/sim/waited-things.ts` | 2 | 9 |
| `src/browser/view/character-status.ts` | 5 | 10 |
| `src/browser/view/run-header.tsx` | 5 | 8 |

- `teamAndHolderAtRestart(state, run)` in `game.ts` gives `{ team, holder }`; `restart` and `restartMissing` both use it.
- `isAtCamp(state, characterId)` in `loop-state.ts`; `atCamp` of `waited-things.ts` and `inCamp` of `character-status.ts` both use it.

## Checks

| Command | Exit |
| --- | --- |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/whole-take.test.mjs tests/sim/waited-things.test.mjs tests/view/waiting-character.test.mjs tests/view/restart-waiting.test.mjs tests/view/run-header.test.mjs tests/view/end-window.test.mjs` (75 pass, 0 fail) | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`, through the heavy queue (2 tests) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx prettier --check src/browser/sim src/browser/view`, `npx eslint src/browser/sim src/browser/view` | 0 |

No new test: behaviour does not change, and the Goal keeps the tests as they are. No test was changed.

Not run:
- The full gate and `npm test`: not for this stage.
- StrykerJS: the reviewer's.
- The `sweep` comparison of a simulation rebuild (`guidelines/coding-simulation-module.md`): the slice's *Checks* do not name it, and I did not run it. The slice changes simulation code without meaning to change play, so whether the proof the product requires before the merge covers it is for the orchestrator. My reading of the diff, not measured: `restart` is a player's act and `waitedThings` only reads, so I do not expect `sweep` to play either.

## Own-work check

Requirement most at risk: behaviour does not change while both sides of each repeat use one function.
- At the camp: the old `inCamp` test `state.run === null || state.run.character.id !== id` equals `state.run?.character.id !== id`, since `undefined !== number` is true. The old `away` of `atCamp` is its exact negation by De Morgan.
- Restart: `restart` passes `holder!` where it destructured with `!` before, and `restartMissing` still returns null where the team does not list the character.
- The focused tests above pass unchanged.

## Walk

The slice alters no behaviour a user sees: it is a merge of repeated code.

## Choices

- The restart function stands in `game.ts`, beside `restart`. Rejected: `gear.ts` beside `teamAtRunStop`, which is outside the slice's *Change*. Cost if wrong: one move.
- It returns the team too, since "the team at the stop" is part of the repeat and `restart` needs that team again. Rejected: a function of a given team, which leaves each caller to call `teamAtRunStop`. Cost if wrong: small signature change.
- `inCamp` stays as the view's name and delegates to `isAtCamp`, as the Goal says both use it. Rejected: removing `inCamp` and pointing its other importers (`camp-picture`, `character-screen`, `headquarters`, `send-lines`, `team-cards`, tests) at the simulation, which changes files outside *Change*. Cost if wrong: a one-line wrapper remains.

## Other places that state what changed

- Searched `teamAtRunStop`, `inCamp`, `atCamp`, `restartMissing` in `foundations/`, `guidelines/`, `.claude/skills/` and `tests/`: the only hits are test-local helpers named `atCamp` and the use of `inCamp` in `tests/view/waiting-character.test.mjs`. None states the old construction, so nothing to change.
- Repeats: searched `run?.character.id`, `runOfLoop(`, `.run === null`, `.run !== null` in `src/browser`, `balance`, `scripts`. Left apart, because each asks a different question: `loopRunOf` and `sharedRefusal` in `src/browser/sim/gear.ts`; the start-of-a-loop refusal (about line 178) and the classing of places into loop, manual run or camp (about line 689) in `src/browser/sim/loop.ts`.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, named by the method for a slice.
- `src/browser/sim/gear.ts` lines 1-110 and 425-445, `src/browser/sim/loop.ts` lines 175-205 and 680-700: to check for further repeats.
- `tests/quality/eslint-size-rules.mjs`: the size threshold before adding to `game.ts` (713 code lines by my count, under 800).
- Lines of `plan.md` matching `Slice 15`, `Slice 20`, `inCamp`, `atCamp`, `restartMissing`, `sweep`, `rebuild`: to see what earlier slices say of these names and of the rebuild proof.

## Working copies

`.runs/executor-20/` in the worktree held one edit script; the script and the directory are removed.

## Unread material

none

## Searches not found or unclear

none
