# Executor report — slice 8

**Status:** done

**Commit:** `b40b1456` (one commit, on `3835a648`)

| File | + | − |
|---|---|---|
| `src/browser/sim/loop.ts` | 110 | 52 |
| `src/browser/sim/camp-minutes.ts` | 42 | 17 |
| `tests/sim/camp-together.test.mjs` (new) | 538 | 0 |
| `tests/sim/catch-up.test.mjs` | 22 | 17 |
| `tests/sim/simulation-randomness.test.mjs` | 121 | 6 |

`tests/sim/loop.test.mjs` stands in the *Change* and needed none: it passes as it was.

## What was made

- `passTogether` goes minute by minute: campfire, then the team in order, each at the camp or, in the minute its map run ends, at that end. Map runs of loops still go at once to their end.
- `catchUpPart` is new; `catchUp` is one part with the limit `Infinity`. A limit that is no whole number from 0 up nor `Infinity` is a RangeError; a limit of 0 gives the very state and `fromMs`. With an empty team it gives the reading as the clock, as `catchUp` does.
- `closeAwayReport` closes both reports.
- `camp-minutes.ts` got `campFrameOver(frame, state)`, which goes on with a pass after an end of a loop changed the team, and a character's program is now cut at its first minute at the camp and no longer at the opening of the frame. Reason under *Choices*.

## Checks

Failing first: `npm test -- tests/sim/camp-together.test.mjs` with `catchUpPart` as an empty function and the old passing: exit 1, 12 of 13 cases failing (the 13th, the frozen inputs, passes on any code that writes nothing). The function existed, so no case stopped on a missing import; I read the list of failures and not the message of each.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/camp-together.test.mjs` (after the last edit) | 0 |
| `tests/sim/` `catch-up`, `loop`, `loop-record`, `gear-transfer`, `pieces-transfer`, `weapon-wear-runs`, `over-limit`, `judging-record`, `fault-marks`, `simulation-inputs`, `simulation-randomness` | 0 each |
| beside the *Checks*: `tests/sim/` `camp-minutes`, `understanding-order`, `character-team`; `tests/view/` `standing-still`, `state-store` | 0 each |
| `tests/view/clock.test.mjs` | 1, two cases, below |
| through the queue: `tests/balance/` `campaign`, `loop`, `agreement` | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (new file added to git) | 0, "0 errors" |
| `npm run typecheck` | 0 |
| ESLint on `src/browser/sim` and the three test files; the size rules (`tests/quality/eslint-size-rules.mjs`) | 0; nothing over a threshold |

The batch of files was run as `npm run build` once and then `node scripts/test-node-file.mjs <file>` for each, which is what `npm test -- <file>` does. After that batch only `camp-together.test.mjs` was edited (an unused variable ESLint refused), and it was run again.

Not run: the full gate (not allowed here) and Stryker (the reviewer runs it).

**Left failing for slice 10**, in `tests/view/clock.test.mjs`; both pass on this slice's base (27 pass, 0 fail with the base's `loop.js` in the build):
- "an earning loop started by the clock gets a full first minute, and its first run is seeded by the reading it took" (line 741)
- "the catch-up of a game with no earning loop, or one never saved, leaves the very state" (line 820)

**Invariant tests seen failing** by breaking the built module for a moment, then restoring it. All breaks of this section but the last two named were made on the version before `campFrameOver`, and not repeated on the commit:
- `catch-up-state`: the campfire not burning in the catch-up only → `camp-together` exit 1, 2 cases; the characters in reverse order → 3 cases there, 6 in `catch-up`.
- `simulation-randomness`: `Math.random` put into the camp's flint state → exit 1, 2 cases; the piece generator not kept → 1 case.
- `simulation-inputs` in the new file: not seen failing; no such break was made.

Further breaks made the same way, each caught by at least one case: the frame of a character's minute dropped, the character of the manual run working, a stopped character not working, the camp's work lost at an end of a loop, open minutes counted in the report, minutes of an absence not counted, each half of the condition of `closeAwayReport`, the clock of a part run past its minutes, a map run run past the span, a stopped character keeping what it was before its death. One break passed every test and changes nothing: a member that keeps its other fields after its loop's end, since it had no minute at the camp before.

## Own-work check

Most likely unmet: the limit of D-247 (12 characters, 30 days, 5 s), since the slice's section names no measurement. A script measured `catchUp` over 30 days with 12 characters on „Las”, median of 5, against the base's `loop.js`.

- My first version opened the camp's frame anew at every end of a loop and cost 3.7 s more than the base with 12 loops (8952 ms against 5245 ms). Cutting programs to a repertoire was the cost: making it lazy removed it.
- As committed, measured beside the base: 335 ms with 12 at the camp and no loop; 3171 ms against 2891 ms with 6 loops; 5936 ms against 5190 ms with 12 loops (9 left at the end).
- As committed, a later run without the base beside it: 287, 2687 and 4226 ms.

What this does and does not show:
- The computer was shared with another session and times moved by up to 40 % between runs, so the 12-loop case lies on both sides of 5 s, and so does the base alone (5190 and 5245 ms). It is no proof that the limit holds.
- The camp in this script mostly stood, having run out of food and fuel. The case of a camp working all 30 days was **not** measured on this code. **A measurement on a quiet computer is still needed.**

## The walk

The slice alters what a player sees: food, things made and practice at the camp now change with time. Walked on this computer (Windows 11), headless Chromium of the pinned `playwright-core`, 1280 × 720, the local game of `tests/browser/local-game.mjs` on 127.0.0.1, made-up accounts, states composed with the simulation's functions.

| Case | By what | Verdict |
|---|---|---|
| Return after 8 h: a character with no program has eaten 9 of 12 berries, one with „lina” has made 3 from 9 fibers, so the chest holds 6 | Siedziba in the browser, and the save the page wrote | right: „Skrzynka 6 / 60”; save `berry 3, rope 3` |
| The work stops for fiber, then the fire, then hunger, and the line holds all 480 minutes | the save | right: 30 minutes of work, 69 + 17 + 364 of stops |
| The loop beside the camp goes on and has its line | Siedziba | right: „przejście 2 · minuta 237”, „480 min” |
| Open game, 12 minutes with the browser's clock moved on: one berry eaten, one rope made, the chest from 21 to 18; the loop at minute 12 | Siedziba | right |
| Side observation | page and console | no error line of the game |

What I did not check: the phone layout (no screen changed); a manual map run beside the camp in the browser, which `camp-together.test.mjs` holds; „Zamknij” pressed in the browser. Nothing fell wrong. Left to later slices, as this one changes no screen: the card's action or reason (To do 9), the report's texts and a report with camp lines alone (To do 10), „Przeliczam zdarzenia” (To do 12), saving every 5 minutes (To do 14).

## Parts of *Verification* that said unchecked and a test now holds

No entry was changed.

- D-240, what a character finds at the campfire of the camp: `camp-together.test.mjs`, "a character feeds the campfire from the minute in which one before it on the list lit it". Still unchecked: when „Przeliczam zdarzenia” shows.
- D-242, the loop clock runs with no earning loop: `camp-together.test.mjs`, "with no earning loop the camp passes a game minute in each real one…", and `catch-up.test.mjs`, "with no earning loop the minutes pass at the camp…". Still unchecked: the first completion settled after the minutes, and that both ways share one computation.
- D-1002, "No invariant and no test checks any part": the same case of `camp-together.test.mjs` holds its one sentence.
- `catch-up-state`: held by `catch-up.test.mjs` and `camp-together.test.mjs`. `simulation-randomness`: two new cases.

## Changed tests

`catch-up.test.mjs`, "with no earning loop, a save time of null or no whole minute…" expected that with no loop nothing passes and the clock takes the reading. The requirement changed (D-242, To do 13). It became two cases: a null save time, as before, and no loop, where minutes pass at the camp. No other test failed because a character eats or because a whole state is compared, so there is no reach of that kind.

## Choices

- **The frame goes on over the state after a loop's end** (`campFrameOver`), against opening it anew each time. The way rejected is simpler and cost 3.7 s, above. Cost if wrong: a stale member after an end; a test catches the one stale thing that matters, the character after its death.
- **`catchUpPart` refuses a bad limit** with a RangeError, as `advanceLoopRun` does, against taking it silently. Cost: none known.
- **Each whole minute gives a new state** wherever the team has a character, also where nothing at the camp changed (everybody on a map and the fire out). The slice that saves when "the state of the camp changed" cannot tell that by the identity of `state.camp`.

## For later slices

- A stopped loop's character goes on from the camp entry it had, an action under way included, since neither `startLoop` nor a send clears it and the satiety of the map is not brought back. To do 8 asks for both; this slice's *Goal* does not.
- `camp.report` grows from now on while no screen shows it.

## Other places that state what changed

Searched: "no earning loop", "closeAwayReport", "minutes of the earning loops", `camp-minutes`, over `src`, `balance`, `tests/view`, `foundations`, `guidelines`, `.claude`, `README.md`, with `git grep`, line by line, so a phrase broken over two lines could be missed. Named only, all outside my *Change*:
- `src/browser/view/clock.ts:21` and the comments of `startClock` and `catchUp` there: they speak of the minutes of the earning loops alone.
- `tests/view/clock.test.mjs:740` and `:820`: "with no earning loop the clock is set to the reading", "leaves the very state".
- *Verification* of D-240, D-242 and D-1002, as above.
- `guidelines/coding-simulation-module.md`, the table of files: none of `camp-minutes.ts`, `camp-pick.ts`, `camp-landing.ts` stands in it (the search for the three names found nothing there).

Repeats, not merged because the other file is outside my *Change*: the function `game` of `camp-together.test.mjs` builds camp entries and camp programs much as `game` of `tests/sim/camp-minutes.test.mjs` does, differing in the save time, the practice of 1 and the loops; `completingIn` and `DYING` follow `shortBy` and `DYING` of `catch-up.test.mjs`; `frozen` stands in `camp-minutes.test.mjs` too.

## The rest

- **Reaches:** D-425 (size rule); `camp-pick.ts`, `camp-state.ts`, `camp-landing.ts`, `data/camp.ts` (what a frame may keep across an end); `tests/sim/camp-minutes.test.mjs` and `camp-landing.test.mjs` (the form of camp states, the flint); `src/browser/view/clock.ts` (how the view calls the passing); `.claude/skills/loop2-play/SKILL.md` and `tests/browser/local-game.mjs` (the walk).
- **Working copies:** `.runs/executor-8/` held the measuring script, a copy of the build with the base's `loop.js`, and the walk's script, screenshot and output. Removed whole, twice (after the measurement, after the walk). Temporary logs and scripts directly under `.runs/` are removed too; those should have stood in `.runs/executor-8/`.
- **Unread material:** of `.claude/skills/loop2-play/SKILL.md` I read about the first half. It is a reach, not named by the dispatch. Everything the dispatch names was read.
- **Searches not found or unclear:** none.
- **Mismatch with the plan:** `loop.test.mjs` needed no change, as said above.
- No check ran longer than 15 minutes.
