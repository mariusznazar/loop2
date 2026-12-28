# Executor 9 report — slice 9

**Status:** done with concerns

Concern: the time measurement ran on a computer another session used, and layouts stood over 5 s only while it was loaded.

## Commit and files

`b4dc3e542dd773f8ad3cea11242b2aef00cc5aa3` (base `b40b1456`), then `a357f94b6c421055dca9b807d87f5aa1c71fd7c2` (the comment of `CampCharacter` alone, on the orchestrator's word)

| File | + | - |
|---|---|---|
| `src/browser/sim/camp-state.ts` (`returnedToCamp`, `leftCamp`) | 50 | 2 |
| `src/browser/sim/game.ts` (`send`, `end`) | 8 | 4 |
| `src/browser/sim/loop.ts` (`startLoop`, `takeEnd`) | 11 | 4 |
| `src/browser/sim/reset-scope.ts` | 10 | 4 |
| `tests/sim/camp-return.test.mjs` (new) | 287 | 0 |
| `tests/sim/camp-together.test.mjs` | 80 | 6 |
| `src/browser/sim/types.ts`, changed outside my *Change* | 1 | 1 |

## Checks

- Failing first, `npm test -- tests/sim/camp-return.test.mjs` on the base code: assertion failures (values stayed 55/10, the action went on). The full-body case passed there, since it is true today. After the code: exit 0, 8/8.
  - My first version of the fixture used rope, which a mage cannot make, so two cases still failed after the code; I changed the fixture to feeding the campfire. No product change came from it.
- `npm test --` exit 0 on each: `camp-return` 8/8, `camp-together` 14/14, `catch-up` 38/38, `loop` 47/47, `reset-scope` 10/10, `flow` 12/12, and `rules.test.mjs` 6/6.
  - The new seeded case of `camp-together` failed once, exit non-zero, on its own precondition "the fire is out" (too many sticks in the fixture); with one usable stick it passes.
- `npm run typecheck` exit 0. `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- ESLint on the six changed files: exit 1 once (unused `_current` in the new test), fixed, exit 0. Size rules `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over. Prettier applied.
- Not run: the full gate (limit of this computer), Stryker (the reviewer's).

## Proofs of the whole simulation

### Comparison test
`camp-together.test.mjs`, "on several seeds a catch-up over a fire gone out and hunger ends as the open game does, and as one-minute parts do": 4 seeds, 7 characters (two camp workers after the same rope, a third worker loop, an idle one, loops that bring, die and stop), 900 minutes. Chest and pieces, campfire, camp entries, characters with practice, resurrection and loops equal between open game and catch-up; 900 one-minute `catchUpPart` parts equal the whole catch-up, report included. Preconditions asserted: fire out, hunger came, a loop ended. Takes about 6 s. The older 700-minute case stands.

### Map runs unchanged
`sweep`, every one of the 59 reference programs on its map, seeds 1-500, base `b40b1456` against this commit, flags made from `REFERENCE_PROGRAM_MAPS`, `_NEEDS`, `_ARCHETYPES` and each program's take list; craftsman programs with the `measuredBy` overlay at the same relative path. 59 runs a side, 0 failed, `cmp`: 0 of 59 files differ. The base was compiled with `tsc -p tsconfig.browser.json` from the worktree's `node_modules` (its own copy has none, so `scripts/build.mjs` does not run there).

### Time (12 characters, 30 days, Node; script `.runs/executor-9/time.mjs`, removed after the runs)
Heavy queue empty; another session used the processor (load read 0-85 %).

| Layout | Seconds, three runs | Note |
|---|---|---|
| all at camp, supplies topped up | 1.69 · 1.69 · 1.56 | driven over `campCharacterMinute` with the chest refilled when low; all work (30 of 518 400 minutes stood) |
| all at camp, real chest, whole catch-up | 0.21 · 0.24 · 0.25 | |
| all at camp, real chest, one-minute passes (`passLoops`, the plain form) | 126.9 · 168.3 · 153.3 | 43 200 open-game passes, about 3-4 ms each; not a catch-up, so I did not hold it to the 5 s |
| 12 loops on Skraj lasu (`forestBest`) | loaded: 5.6-8.3; quiet: 4.55 · 5.12 · 4.32 | the 5.12 was read at load 33; at load 6 it gave 4.32 |
| half and half, real chest, whole | 3.40 · 3.20 · 3.24 | |
| half and half, camp topped up every 60 minutes (720 `catchUpPart` parts, my own addition) | loaded: 6.4-10.3; quiet: 4.08 · 4.06 · 4.16 | |

The base, timed side by side, was no faster (12 loops 3.8-8.3 s, the last layout 4.2-10.4 s), so the slice adds no visible cost. On the quiet readings no whole catch-up is over 5 s, so I did not stop with `blocked`. The margin of the 12-loop layout is small (4.3-4.6 s).

## Own-work check

Requirement most likely missed: "five places where a character leaves or returns, and a missed one gives a full character". Check: a search of `src/browser/sim` for the callers of `startRun`, `send` and `closedOutings`. `send` is reached also by `sendPlayer` of `tutorial.ts`, which goes through `send`; `restart` writes nothing by the *Goal*. One more closer of a completed run exists, `carried-save.ts` through `closedOutings`. It carries older versions, whose camp starts full (To do 14), so nothing is wrong today. When a later version has to carry a save of this one, a completed manual run waiting for „Zakończ” is closed there without writing its values, and the character keeps those it left with. Not corrected: outside *Change*, and no such save can exist yet.

A second point checked: `campFrameOver` (`camp-minutes.ts`) keeps a member whose character object is unchanged, with its old camp entry, although `takeEnd` now changes camp entries. It is harmless: a member only goes to the camp inside a pass after a death that takes progress, which makes a new character object. The case "work starts in the minute after an earning loop ends in the same pass" holds the result.

## Walk

No walk. The slice changes satiety, nature energy and the action under way at the camp; no screen reads `camp.characters` yet, so a player sees nothing of it directly (only, later in time, what the camp takes from the chest). Requirement To do 8 as seen on screen is left to the slice that shows the camp on the character card.

## Foundation entries

No entry changed.

- D-1005: `camp-return.test.mjs`, "every map run starts with a full body and full nature energy, whatever the camp says", carries the `decision:` line. It holds the part *Verification* calls unchecked ("No invariant and no test checks that the state at the camp leaves the start of a map run as it is"), so that sentence of D-1005 is now out of date.
- `catch-up-state`: the comparison test carries the `invariant:` line.

## Other places that state what changed

Searched (`rg -U` over `git ls-files` without `.the-way`): `left\s+the\s+camp\s+with`, `left\s+with\s+stand`, `leaves\s+the\s+camp`, `entry\s+keeps`, `while\s+the\s+character\s+is\s+on\s+a\s+map`, `z\s+którą\s+wyszła`, `work\s+under\s+way`, `action\s+under\s+way`, `no test checks that the state`.

- Changed, outside my *Change*, sent back to it by the orchestrator: `src/browser/sim/types.ts:901-902`, doc of `CampCharacter`; it now also says that in an earning loop each completed run replaces satiety and nature energy. After it: `npm run typecheck` exit 0, Prettier check of the file exit 0. The other checks above ran on `b4dc3e54`; a comment changes none of them.
- Named, not changed: `foundations/decisions.md:7350`, D-1005 *Verification* (above).
- No other hit states the changed behaviour.
- Code taken over: none merged. The fixture of `camp-return.test.mjs` (one character with a camp entry) is close in shape to `game()` of `camp-together.test.mjs`; a shared fixture file is outside *Change*, so it is only named here.

## Choices

- `returnedToCamp` creates the entry from `campCharacterOf` where there is none; `leftCamp` leaves a state without an entry untouched. Rejected: writing an entry at each send — more state for no difference.
- `returnedToCamp` writes nature energy for a character without it too (its run holds the cap). Rejected: an archetype check — the value is read by no one.
- `resetByScope` writes the values only for „Mapy” without „Postacie”; with characters reset the entries go anyway.

## Reaches beyond the dispatch

- `camp-minutes.ts` whole, `types.ts` `Camp`/`CampCharacter`, `gear.ts` `teamAtRunEnd`: whether the frame of a pass can hold a stale entry.
- `data/actions.ts` `feedCampfire`, `data/archetypes.ts`, `data/balance.ts` `chestCapacity`: values for the test fixtures and the timing script.
- `.claude/skills/loop2-balance/SKILL.md` 700-780, `balance/cli.mjs`, `engine.mjs`, `overlay.mjs`, `scripts/build.mjs`, `heavy.py`: how to run the proofs.
- `src/browser/AGENTS.md`, `task.md` whole (the dispatch names lines 42-47; the file was read whole), `foundation_check.py` run.

## Working copies

`.runs/executor-9/` was made once more for the script that edited this report, and removed with it.

`.runs/executor-9/` (base worktree `.runs/executor-9/base`, time and sweep scripts, logs, sweep results): removed, the worktree with `git worktree remove`.

## Unread material

`types.ts:480-620` and `752-890`: read. `guidelines/coding*.md`, `testing.md`, `closed-outings.ts`, `understanding-fixture.mjs`, D-1005 and `catch-up-state`: read whole. None unread.

## Searches not found or unclear

- The plan's "all at the camp with supplies topped up" does not say how a 60-piece chest is topped up inside one whole catch-up; no public function does it, so I refilled the frame of the camp directly.
