# Slice 11 — a lantern burns down minute by minute on a map

**Status:** done

Commits on task/kucharz (base 84967d83): `13b03ec0` feat, `51917157` test (one `decision:` line).

## Files

| File | + | - |
|---|---|---|
| `src/browser/sim/lantern.ts` (new, `burnedLanterns`) | 38 | 0 |
| `src/browser/sim/run.ts` (event `lanternWentOut`, call in `minuteBeforePick`, its comment) | 25 | 6 |
| `guidelines/coding-simulation-module.md` (row of `lantern.ts`) | 1 | 0 |
| `tests/sim/lantern-burning.test.mjs` (new, 8 cases) | 157 | 0 |

## Order within the game minute (for the return step: D-71 does not say it)

- The lanterns burn in every game minute of a map run: outside combat, in combat, and in the minute of death (as worn clothing does, unlike the fires, which do not burn in the minute of death).
- They burn before the ending action takes effect, so a lantern made in a minute burns from the next.
- Their burning and a campfire's do not affect each other, so the order between them shows only in the events: `lanternWentOut` follows `campfireExtinguished` and `furnaceExtinguished` and stands ahead of `activityFinished` and of the clothing's `pieceBroke`; in the minute of death it follows `streakLost` and stands ahead of `pieceBroke` and `characterDied`.
- Proposed sentence for D-71: "Each lantern in the backpack loses its minute in every game minute, those of combat and of death included, before the ending action takes effect (D-1016)."

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Burns in the minute of death | Burn with the campfires, after the death check | Where a death leaves the backpack to the character, a lantern would be one minute off; a small change in `minuteBeforePick`. I did not check what death does with the backpack |
| Burning computed once at the top of `minuteBeforePick`, used by every branch | A call in each branch | None seen |
| Event `{ kind: "lanternWentOut", minute }`, one per lantern, no item | An item field | Slice 20 adds a field if it wants one |
| A lantern is told by the `lamp` property of its row | `kind === "lantern"` | None |

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/lantern-burning.test.mjs` before the code (stub returning its input) | non-zero; assertions failed for the expected reason (wear and counts unchanged) |
| the same, after the code, first run | 1: 7 pass, 1 fail. The 360-minute case ended its map run by cold or hunger at minute 243; the test now keeps the body as it started |
| the same, final | 0 (8/8) |
| `npm test -- tests/sim/minute-span-split.test.mjs` | 0 |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 |
| `npm test -- tests/sim/lantern-fire.test.mjs`, `tests/sim/lantern.test.mjs` | 0, 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/quality/test_guideline_tables.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx eslint` and `npx prettier --check` on the changed code files | 0 |

Not run: the full `npm test` (the cycle's gate).

### Sweep proof

`sweep-all.mjs`, every reference program (60), seeds 1-500; head = `13b03ec0` (the later commit changes a test comment alone).

- base 84967d83 against head: 61 files compared (60 `--out` + `_flags.txt`), **0 differ** (`cmp`).
- e3bcef95 (`.runs/proof/out-before/`) against head: `_flags.txt` equal, **all 60 `--out` files differ by `cmp`**. A structural comparison of the JSON shows the only differences are added keys with the value of the new item: `results[].backpack.lantern` (added, `0` in the sampled file), `results[].taken.lantern` and `summary.backpackAtSolve.lantern`. No value present on both sides differs. These come from the earlier slices' item data, not from this slice (base and head are identical). So the handoff's expectation that e3bcef95 "must not notice" holds for the values, not byte for byte.

## Own-work check

Requirement most likely missed: "a lantern burns in a map run of an earning loop too, through the real loop path". Check: the case "a lantern burns down in the map run of an earning loop" (`startLoop`, then `advanceLoopRun`): failed before the code, passes after.

## Walk

Local start (`npm run local`), Chromium of Playwright CLI 0.1.22, headless, Windows 11, `https://127.0.0.1:54910`, desktop layout. State: a mage in a manual run of Skraj lasu with two lanterns, one with 15 minutes left, sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Both lanterns are in the backpack before the 15th minute | screen of the map run | passed: minute 0 and 7, „2 × latarenka”, „Plecak 2/15” |
| The one at its end leaves the backpack | same | passed: minute 19, „1 × latarenka”, „Plecak 1/15” |
| After a reload the lantern that went out stays gone | reload, same screen | passed: minute 26, „1 × latarenka” |
| Side observation | screen, console | console: 0 errors and 0 warnings after the reload; the first load, on the login card, showed 1 console error that I did not open (before sign-in) |

One screenshot was inspected (minute 19) and not kept or shown: the look does not change.

Not checked in the browser: the burning in a fight, in the minute of death, in an earning loop, of a lantern made in the run and of another archetype's backpack (tests or the shared path cover them); the phone layout (no layout change); the remaining minutes of a lantern, which a map run does not show.

Left to Slice 20: the chronicle's „Latarenka zgasła” (nothing is written to the chronicle for the event today; checked: the text is not on the screen).

## Other places that state what changed

Searched for the event list and the minute's composition (`wornMinute(run`, `extinguishedEvents`, `lanternWentOut`, `pieceBroke` consumers in `src/`, `balance/`, `scripts/`, `tests/balance/`): `chronicle-entries.ts` gives nothing for an unknown kind (Slice 20). Changed: the comment of `minuteBeforePick`, the module table. Named outside my *Change*: D-71 in `foundations/decisions.md` (the order, above). No repeat of code taken over.

## Reaches beyond the dispatch

D-71 (handoff) and D-1016; `docs/task-cycles/kucharz/task.md` lines 25-55 (the ranges of *Read* were not copied into the handoff; I read a little around them); `landing.ts`, `made-here.ts`, a passage of `game.ts`, `chronicle-entries.ts` (what else reads the backpack and the events); `lantern-fire.test.mjs` (fixtures); `walkthrough.md`, `ui_check.md`, `loop2-play/SKILL.md` and `compose-state.mjs` (the walk).

## Working copies

All removed: the base worktree `.runs/executor-11/base` (`git worktree remove --force`, `git worktree prune`), the directory `.runs/executor-11/` (compose script, state, walk script, both sweep outputs), `.playwright-cli/`, `.runs/slice11-check.log`, and `.runs/craftsman-slope.json`, which `sweep-all.mjs` wrote into the task worktree on my run. Browser closed, local start stopped.

## Unread material

`guidelines/testing.md` was read whole only after the test was written (the first read was cut to a preview); the test was then checked against it and one `decision:` line added. Otherwise none.

## Searches not found or unclear

- The handoff expects the sweep against e3bcef95 to notice nothing; byte for byte it does, because of the added `lantern: 0` keys (above).
