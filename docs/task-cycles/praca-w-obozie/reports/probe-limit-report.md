# Report: time probe of the camp minute (To do 1)

Status: done.

Verdict: **fits in 5 s, with one condition.** With all 12 characters working all the time, 30 days take 0.9 s minute by minute. But a plain minute-by-minute form does **not** fit when the characters stand (no food, no fire, nothing to craft): 5.9-6.4 s, up to 10.8 s with long programs, because a standing character reads its whole program again every minute. A standing character must pick again only when something its pick reads has changed; then the same case takes 0.13 s. The question of "To do" 1 to the user is not triggered.

## Conditions of the measurement

- Node v24.17.0; 12th Gen Intel Core i7-12700H, 14 cores, 20 threads; 32 GB, 15.8-17.2 GB free; high-performance power scheme.
- 12 characters, 43 200 game minutes each = 518 400 character minutes. Three repeats in one process per case, all given.
- Two rounds. In the first (07:31), another job entered the shared queue part of the way through, and every later case came out 1.5-2 times slower. The second round repeated those cases with no other job in the queue before and after, processor load 0-3 %. The table gives the quiet numbers; the disturbed ones stand under it.
- Each form ended in the same state as the others in every case (`isDeepStrictEqual` on the whole state).

## The forms

| Name | What it is |
|---|---|
| state | (a) minute by minute, a new `GameState` after every minute of every character, as `loop.ts` is written; camp only |
| minute | (a) minute by minute over a working list of the characters; chest, character and camper still replaced whole |
| guard | (a) "minute", but a standing character picks again only where the chest object, or the side of a threshold on which satiety, nature energy or fire time lies, changed since its last pick |
| event | (b) jumps to the next minute in which somebody ends an action, a loop's map run ends, or a standing character could decide otherwise |

## Numbers, in seconds

| Layout | state | minute | guard | event |
|---|---|---|---|---|
| All in camp, supplies endless, all work (the case of the task) | 1.01 / 1.06 / 1.01 | 0.94 / 0.91 / 0.87 | 0.86 / 0.85 / 0.85 | 0.82 / 0.83 / 0.89 |
| The same, 30 more rules read before the one that starts | - | 1.72 / 1.71 / 1.79 | 2.22 / 2.40 / 1.75 | 1.76 / 1.87 / 2.38 |
| The same, everybody feeds the fire in one-minute actions (most decisions possible) | - | 3.61 / 3.68 / 3.57 | 3.67 / 4.49 / 3.65 | 3.73 / 3.77 / 3.75 |
| All in camp, real chest of 60, which runs out: 99.9 % of minutes stand | **6.24 / 6.40 / 6.11** | **5.88 / 5.92 / 5.96** | 0.13 / 0.13 / 0.13 | 0.01 / 0.01 / 0.01 |
| The same with 30 more rules | - | **10.75 / 10.76 / 10.56** | 0.18 / 0.15 / 0.16 | 0.01 / 0.01 / 0.01 |
| All in camp, endless, 6 given a program short of ingredients (47 % of minutes stand) | - | 1.71 / 1.78 / 1.79 | 1.32 / 1.42 / 1.25 | 1.31 / 1.48 / 1.31 |
| Half camp, half loops on Skraj lasu, endless | - | 1.55 / 1.47 / 1.49 | 1.50 / 1.47 / 1.43 | 1.46 / 1.46 / 1.51 |
| Half camp, half loops on Skraj lasu, real chest | - | 2.49 / 2.94 / 3.02 | 1.26 / 1.17 / 1.20 | 1.14 / 1.07 / 1.15 |
| Half camp, half loops on Las, endless (5 of 6 loops stop on the way and go to the camp) | - | 1.35 / 1.36 / 1.41 | 1.26 / 1.24 / 1.28 | 1.30 / 1.34 / 1.66 |

The row with 30 more rules (endless) and the one-minute feeding come from the first round, before or near the start of the disturbance; the spikes (2.40, 4.49) are most likely it.

If the pick of the map (`chooseActivity`) is run on top of the sketch's own pick: working 2.54 / 2.50 / 2.57 s instead of 0.9 s; standing 8.83 / 9.27 / 9.14 s instead of 5.9 s; with the guard 0.13 s.

All in loops, today's `catchUp`, nothing of the camp in it:

| Map and program | Time | Computed |
|---|---|---|
| Skraj lasu, berries and sticks | 2.19 / 3.85 / 1.96 | all 518 400 minutes, 12 loops alive |
| Las, `forestSettled` | 0.84 / 0.85 / 0.84 | only 172 525 minutes, 10 loops stopped; about 2.5 s if scaled to all |
| Las - glebiej, `forestDeepBest` | 1.55 / 1.51 / 1.56 | only 225 944 minutes, 11 loops stopped; about 3.6 s if scaled to all |

The time of a loop minute depends on the map and the program. One pass of every reference program over 6 days, scaled to 518 400 minutes: most programs 2-3.5 s, the highest with a sample of 15 000 minutes `slopePassClothes` at 4.3 s. Four programs on the dead zone gave 5.6-6.9 s, but from 1 030 minutes each, so start-up cost dominates and this is no evidence either way. These are estimates, not measurements of 30 days.

With another job running, the same cases took: half and half on Skraj lasu 2.9-3.0 s (minute), all in loops on Skraj lasu 4.0-4.6 s.

## What costs

- One pick with the landing before it costs about 11 microseconds; a minute in which nothing ends costs a small fraction of a microsecond (0.13 s for 518 000 of them). So the number of picks decides, not the number of minutes.
- Profile (the runs with and without the map's pick together): `skillBonus` 16 %, `actionMinutes` 9 %, `paidPractice` 7 %, the sketch's pick 9 % and landing 7 %. `skillBonus` walks every branch of the game at each call.
- Building a whole new `GameState` per minute adds only about 0.1-0.4 s.

## What jumping to the next event gains (the question of "To do" 1)

- Work all the time: nothing measurable (0.85 against 0.91 s). Actions last 5-20 minutes, so nearly all the cost is in the ends of actions, which stay.
- Standing: everything (6 s to 0.01 s). The guard gets there too (0.13 s).
- Cost in code: the event form needs a list of wake minutes, a computed time of the next threshold for satiety, energy and fire, waking of everybody standing at each change of the chest or the fire with the order inside one minute kept, and catching the body up. In the sketch about 100 lines, against about 35 for the guard.
- Risk of a result other than the open game: a wake computed too late, or a new condition or price not added to the thresholds, gives a different result with no error. The guard has the second risk but not the first, since it looks at each minute.

## Recommendation

Form (a), minute by minute in the team's order over a working copy, with the guard for a standing character. Reasons: it fits in every case measured, with the least room at the one-minute feeding (3.6-4.5 s); it follows the open game's order as written in D-240; it can be cut into slices, which "Przeliczam zdarzenia" (To do 12) needs, since today's `catchUp` runs in one go. The loops stay as they are: each map run goes at once to its end, and only the end is taken in its minute.

What an implementer must not do:

1. Pick again every minute for a character that stands. This alone breaks the limit.
2. Use `judgeProgram` / `chooseActivity` for the camp's pick as they are: they also build marks and texts for the screen, which adds about 1.6 s. They fit too, while the guard stands.
3. Replace the chest object when its content did not change: the guard compares the object.
4. Leave a condition or a price out of what the guard reads. A test should compare the guarded form with an unguarded one.
5. Step the map runs of loops minute by minute with a new state each minute. (The task's 26.5 s is such a figure; not measured again here.)
6. Compute satiety or energy with one multiplication without a proof of the rounding; the sketch steps them, which costs almost nothing.
7. Measure the acceptance criterion only on work, or only on a real chest. The two are different cases (see below).

## What the sketch leaves out

- Eating by a character with no program: fewer decisions than a program; no added cost expected.
- The 5-minute save, the card, the report's texts, slicing for the notice: outside the calculation or once per catch-up. Not measured.
- Sending to a map and the return with satiety and energy from it: a stopped loop's character starts with full values in the sketch.
- The remaining minutes of an action across a save: the sketch counts minutes from the start of the span, so equality of one long span with many short ones was **not** checked.
- A browser: Node only. The sketch was compiled with esbuild without bundling, not with `npm run build`.
- The endless supplies are artificial: after each action the chest is set back to 51 pieces, as a new object. The cost of that is in the numbers.
- The flint, the draws, practice and levels, "leave at least N", the room check, the second check at the end, the stop reasons with their minutes and the report's counts are in.

## Unclear or contradictory in the task

1. **"All work all the time" cannot happen in a real game state.** The chest holds 60 pieces and one character eats about 35 berries a day, so in the sketch the camp stood after a few hours. The acceptance criterion "all in the camp" measured on a real state therefore measures standing, and the case of To do 1 needs supplies the test adds. The criterion does not say which is meant; I propose both.
2. **"All in loops" does not name a map or a program.** Skraj lasu gives about 2 s, the heaviest scaled estimate 4.3 s, and with another job running the times rise 1.5-2 times. The criterion needs a named map, program and a computer with no other work.
3. **Hunger against "zostaw co najmniej N".** To do 5 puts hunger first; To do 11 says that work stopped by the setting is to be told so outright. A hungry character with berries only below N falls under both. The same holds for a fire that cannot be lit because the sticks are left.
4. **Lighting by several characters at once.** After the fire goes out, everyone who can light starts in the same minute; one succeeds and the rest end with nothing. That follows from To do 6. The task does not say what time such a reason has in the report, where each reason has its time, since the character was busy, not standing.
5. **A rule that holds but is refused because the fire already burns** (lighting) is neither "no rule matches" nor one of the listed reasons. The sketch counts no stop.

## Unread material

- `D-240` read in `foundations/decisions.md`; the other decisions the task names were read only as the task quotes them.
- `saved-game.ts`, the view files and the guideline files of the single kinds of code: not read. `game.ts`, `understanding.ts`, `pieces.ts`, `body.ts` and the data files: read in part.
- `trip.ts`, `skills.ts`, `landing.ts`, `loop.ts`, `run.ts`, `program.ts`, `types.ts`, `camp-programs.ts`: read whole.

## Searches not found or unclear

- The script and layout behind the 26.5 s / 51 microseconds of the task: a similar script is `.runs/project-refinement/nieobecnosc-razem/time.mjs`, but I found no output that ties it to the number.

## Commands

From the root of the worktree. `Q` is `python .runs/heavy/heavy.py --`, `P` is `.runs/task-cycles/praca-w-obozie/reports/probe-limit-run.mjs`.

| Command | Exit |
|---|---|
| `cp tests/sim/{understanding-fixture,program-fixture,reference-programs}.mjs .runs/probe-limit/tests/sim/` and `{"type":"module"}` in `.runs/probe-limit/package.json` | 0 |
| `node node_modules/esbuild/bin/esbuild $(find src/browser/sim -name "*.ts") --outdir=.runs/probe-limit/dist/browser/sim --outbase=src/browser/sim --format=esm --target=es2022` | 0 |
| `export PROBE_SIM=<worktree>/.runs/probe-limit/dist/browser/sim PROBE_TESTS=<worktree>/.runs/probe-limit/tests/sim` (paths in the Windows drive form) | - |
| `Q node P 1 "camp, "` and `Q node P 1` (trials; the sketch was changed after each) | 0 |
| `Q node P 1 sweep` (every reference program) | 0 |
| `Q node P 3` (first round) | 0 |
| `Q node P 3 "loops"`, `Q node P 3 "half stand"`, `Q node P 3 "camp, real chest"` (second, quiet round) | 0 |
| `Q node --cpu-prof P 1 "camp, endless"` and the same with `"camp, real chest"` | 0 |

Kept beside this report: `probe-limit-sketch.mjs`, `probe-limit-run.mjs`. The working copy `.runs/probe-limit` (compiled modules, fixtures, logs, profiles) is removed. No file git tracks was changed and nothing was committed. The full test suite was not run.
