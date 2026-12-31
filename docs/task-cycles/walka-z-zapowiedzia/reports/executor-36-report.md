# Report: executor-36 (Slice 36)

**Status:** `done`. The first round returned `done with concerns` over four failing tests and the missing count of a defence; the orchestrator sent me back for both, and they are corrected (last section, "Second round"). Where an earlier section still calls them open, the last section holds.

## Commit and files

`bd888147cc6443a8e5f2d4d62253286ee9283359` on `task/walka-z-zapowiedzia`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/combat.ts` | 364 | 160 |
| `src/browser/sim/combat-spells.ts` | 8 | 6 |
| `src/browser/sim/program.ts` | 82 | 21 |
| `src/browser/sim/types.ts` | 72 | 17 |
| `src/browser/sim/data/actions.ts` | 21 | 26 |
| `src/browser/sim/data/creatures.ts` | 30 | 30 |
| `tests/sim/fight-turns.test.mjs` | 546 | 239 |

`combat.ts` has 788 lines in all, so `fight-round.ts` was not needed; it is close to the limit of 800 lines of code (D-425) and Slice 44 may need to split it.

## Checks

| Command | Exit | Result |
|---|---|---|
| Before the change: `node --test tests/sim/fight-turns.test.mjs` (the rewritten tests, old code) | 1 | 35 tests, 32 fail, 3 pass. I read the names and results, not the message of each failure. The 36th test (armour broken by a counterattack) was written after the code and was never seen failing. |
| `npm run build` | 0 | an earlier build failed on a leftover of my own edit in `combat.ts`, corrected |
| `node --test --test-concurrency=2` over the 7 files of *Checks* | 1 | 105 tests, 101 pass, 4 fail, all in `opponent-prepares.test.mjs` |
| On the slice's base `c10b2688b`: `node --test tests/sim/opponent-prepares.test.mjs` | 0 failures | 9 pass |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 144 errors, all in test files outside my *Change*; none names a file of this slice. Not compared with the count on the base. |
| `npx eslint` and `npx prettier --check` on the 7 files | 0 | clean |

Not run: the full suite and every other test file (the handoff forbids it), and `check_instructions.py`. Tests of combat, encounters, view and others that assert the old rules can be expected to fail until their slices; I did not run them. No check ran longer than 15 minutes; no long measurement is left.

## The four failures, with the proposed edits

| Test (in `opponent-prepares.test.mjs`) | Why | Edit |
|---|---|---|
| "the pick names the kinds of a move in order…" | expects „osłonę” | „obronę” |
| "the condition holds in a turn for the announced kind alone" | gives `announced: "guard"` | judge `guard` on a context with `defends: true` |
| "the pick of a turn takes the rule of the announced kind…" | expects „Odskocz” in the character's turn, and guard as an announced kind | ask „Odskocz” with the sixth argument `{ turn: "creature" }`, and guard with `{ defends: true }` |
| "the condition stands in a function…" | expects „Odskocz” in the character's turn | `{ turn: "creature" }` for that case |

No slice I read has this file in its *Change* (Slice 37 names it in *Read* and *Checks* only), so it needs an owner.

## Own-work check

Requirement most likely unmet: the acceptance numbers of a fight. A script played 1000 fights for each row with stamina 100 and compared them with the table of `task.md`.

| Fight | Died | Mean loss | `task.md` |
|---|---|---|---|
| bear, club, kick program | 0.6 % | 39.0 | 39, 0 % |
| bear, club, „Zawsze → Uderz” | 100 % | 100 | death |
| wolf, club, kick program | 0 % | 21.3 | 21, 0 % |
| fox, stick, „Zawsze → Uderz” | 0 % | 14.0 | 14, 0 % |
| wolf, stick, „Zawsze → Uderz” | 2.7 % | 42.3 | 42, 3 % |

The program with a reserve of strength was not played: its condition comes in Slice 37.

## Walk

The Goal leaves the walk to Slices 16 and 25. I still made a short one with throwaway scripts on the local game over HTTPS, headless Chromium, in the computer and phone layouts.

- Knowledge screen: the new descriptions of „Uderz”, „Rzuć”, „Kopnij”, „Odskocz”, „Iskra”, „Zawierucha”, „Żar” and „Szron” are right on the computer layout. On the phone layout „Rzuć”, „Odskocz”, „Zawierucha” and „Szron” were read; for the other four the script read no text there (its second run read none at all on the phone), and I did not look into why.
- A fight of a mage with a wolf („Zawsze → Odskocz; Zawsze → Kopnij”), run by the game's own minutes: the wolf was beaten, health and energy moved, no error reached the console, in both layouts.
- Wrong on the screen, as expected before later slices: the chronicle tells a dodged blow as „cios zablokowany”, names no dodge of the wolf, and calls the leap „gryzie” (Slices 16 and 22). „Odskocz” shows „Wykonano 0×” although it dodged seven times (next section).
- First run of the walk script: 2 of its 4 cases failed on the script's own mistakes (a wrong address, a text the page does not show). The corrected run passed.
- Not checked: creature descriptions (the script did not find them), the scene, the bear and fox on the screen, and saving a fight in progress, which the reader refuses until Slice 18.

## Problems outside this slice

- **`countStarts` in `src/browser/sim/game.ts` (about line 131)** counts `characterAction.ruleId` only, so a rule used as a defence is never counted in „Wykonano”. I found no slice that changes it, having searched `plan.md` for `ruleCounts` and `game.ts`. Proposed: also count the `ruleId` of the creature action's `defence` where its kind is `dodge`.

## Choices

- A fight that ends within a round gives nothing back: `afterReturn` is the state at the end. Rejected: return anyway. Cost if wrong: one number in the record.
- `characterAction.characterHealth` is the health before a counterattack and `reaction.characterHealth` after it. Rejected: one number for both, which hides the order from the chronicle.
- The defence is picked on the state right after the character's turn, before the fire burns (D-1263 read literally). Rejected: after the fire. Cost if wrong: a condition on the creature's health may differ in one round.
- A beaten bear neither pays nor reacts; the wolf pays for a dodge that fails even where the blow kills it. The counterattack answers `strike` only; a kick only drains.
- In the signs at an attack a rule of the other turn is `blocked` with no reason, until Slice 38.
- The record fields are optional and the old ones stay, so the view builds unchanged.
- `DODGE_CHANCE` is one constant, read by the data and the description. Rejected: the number written twice.
- No invariant test was changed. No adaptation of the plan beyond the four tests above.

## Reaches beyond the dispatch

By search or in part: in `plan.md`, the tail of Slice 35, passages of Slices 16, 17, 18, 22, 38, 40, 42 and 44, and the *Change* lines of 9, 10, 13, 16, 26, 37 and 41 (record shape, owners of tests); in `task.md`, the lines from „Context” holding the table above; `pick-reading.ts`, `run-readouts.ts`, `rule-faults.ts`, `enchanting.ts`, `saved-game.ts`, `game.ts`, `combat-pieces.ts`, `random.ts`, `balance.ts`, view files, decisions D-487 and D-1243 to D-1245 (what reads the record); `tests/browser/` helpers and the skill `loop2-play` (the walk). To run the base test I checked out `src` and `fight-turns.test.mjs` of `HEAD~1` in the worktree, then restored them and rebuilt `dist/`; `git status` was clean after.

## Working copies

No clone or worktree. The probe and walk scripts, logs and pictures in `.runs/executor-36` and my temporary files in `.runs/` are removed.

## Other places that state what changed

Searched `src`, `balance`, `guidelines`, `.claude/skills` for the guard words, `missesGuard`, `topples`, `toppled`, `bounced`, D-1241 and the old health numbers. Changed nothing outside *Change*; named only, each outside my *Change*:

- `src/browser/sim/data/skills.ts:638` („Rozbłysk”: „w osłonie”) and `src/browser/sim/data/branch-effects.ts:112` (its effect): Slice 44.
- `src/browser/sim/data/skills.ts:475` („Kontra”: „Odskok przed mocnym ciosem”): now any avoided blow counts, so the text is stale; check that Slice 44 covers it.
- `src/browser/sim/game.ts`, `countStarts`: above.
- `src/browser/view/combat-line.ts` and `creature-movements.ts`: tell the old exchange; Slices 16 and 22.
- `tests/sim/opponent-prepares.test.mjs`: above.

No code was taken over from another place.

**Unread material:** `guidelines/testing.md` from about line 200 (the trust boundary table and what follows) read only in its first part; `guidelines/coding-content-data.md`, not named in my *Read*, by headings only.

**Searches not found or unclear:** no slice of the plan found that owns the four failing tests of `opponent-prepares.test.mjs` or `countStarts`; *Checks* of Slice 36 names that test file as if it would pass.

## Second round, sent back by the orchestrator

Commit `2f852a66237a1e52ed66b239b2d5791501db3f10`, not pushed.

**Changed outside my *Change*, on the orchestrator's word:**

- `tests/sim/opponent-prepares.test.mjs` (27 added, 17 removed): the four tests now state the rules of D-1242 and D-1263. The label is „obronę”; „obronę” holds beside the announced blow while the creature can defend; „Odskocz” is picked in the creature's turn alone. Added asserts: no rule is picked in the creature's turn for a blow no „Odskocz” answers.
- `src/browser/sim/game.ts` (16 added, 8 removed): `countStarts` also counts the rule of the character's defence, through a new helper `startedRules`. A dodge counts whether it succeeds or not, since D-92 counts the start of an action. Rejected: counting successful dodges only.

In my *Change*: `tests/sim/fight-turns.test.mjs` (18 added) has a new test, "the counts of a map run hold the starts of a rule that defends as of one that acts".

| Command | Exit | Result |
|---|---|---|
| The new test before the change of `game.ts` | 1 | the dodge rule counted 0 where 10 is expected |
| `npm run build` | 0 | a first run failed (exit 1) on a missing import of `RuleId`, corrected |
| `node --test --test-concurrency=2` over the 7 files of *Checks* and `program-counts`, `fault-marks`, `function-copy` of `tests/sim` | 0 | 154 tests, all pass |
| The size test of `tests/quality` | 0 | 2 tests |
| `npx eslint`, `npx prettier --check` on the 3 files | 0 | clean |
| `foundation_check.py` | 1 | 144 errors as before, none in a file of this slice |

Not run: the other test files that read `ruleCounts`, the full suite, `check_instructions.py`, and a second walk of the count „Wykonano” on the screen.

My working files in `.runs/executor-36` are removed again.
