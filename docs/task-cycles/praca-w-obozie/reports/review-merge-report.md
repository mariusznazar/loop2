PASS 398d7a6f972e57acdf87e68ade6eb1cdca9e490e

Reviewed: d9eafbdf against bdb11f05, and the merge 398d7a6f (parents d9eafbdf, 4a8e461b).

## Findings

### Critical, Important

None.

### Minor

1. `src/browser/sim/camp-pick.ts:153` (136 characters) and `:210` (108): the merge lengthened two comment lines and did not wrap them again; the comments around them stand within about 100. Prettier does not wrap comments, so no check says it. Effect: reading only.

### Out of scope

1. Minor. `src/browser/sim/saved-game.ts`, `campCharacter` with `satietyAfterMinute` in `body.ts`: a crafted save with a camp satiety of 1e308 loads, becomes `Infinity` after one game minute, is saved as `null`, and that save is refused by the next strict load as `shape`. The reader then carries the game with satiety 100, but a refused load ends the map run and the loops (D-546). Seen by probe: 1e6 and 1e300 reload, 1e308 does not. Only the owner's own crafted save reaches it, and the code comes from the camp slices, not from the merge.

## The renumbering

- One simultaneous pass of the map D-993..D-1002 to D-1002..D-1011 over every text file of bdb11f05 gives d9eafbdf byte for byte, 27 of 27 files, and no other file held an old number. No reference went astray.
- After the merge, every D-993 to D-1001 outside `foundations/decisions.md` means the entry of main (the furnace, the sword, the instrument).

## Do the two sides hold together

- **Decisions.** 627 entries: none of either side is missing, and only D-560 and D-992 differ from what the one changed side holds.
  - D-560: both paragraphs, both sets of reasons, and the relations of both stand. *Verification* is right with "on a map": the two sentences on the camp have tests in `camp-pick` and `camp-landing`.
  - D-992, *Verification* `none`: right. „Wytwórz” with every thing that needs no furnace is held by `camp-programs.test.mjs:230`; the stock and „Czas palenia ogniska” by `camp-pick.test.mjs:154`. I opened both.
- **`run.ts`**, merged by git alone: the camp moved the minutes of an action into `dataMinutes`, and main added the furnace actions. All 60 reference programs, 3 seeds, 1500 minutes each, the furnace program included: merge and main give the same map run and chest, 180 of 180.
- **Furnace loop beside the camp:** a loop on the furnace map with three characters at the camp, 900 minutes, 3 seeds. One catch-up equals the open game minute by minute, with a save and load every 90 minutes.
- **The two guards** (`camp-pick.ts:211`, `camp-landing.ts:52`): each switched off fails the test the author names, one each. Allowing a furnace in `programMayHold` fails five.
- **Saved game, To do 14:** version 37 is one above main's 36. `carried-document-36.mjs` is main's `DOCUMENT` at 4a8e461b character for character, and `carried-document-35.mjs` is main's. The camp of a version 36 document starts extinguished and every character full.
- **Changed tests:** the two tests of version 35 joined into one for 35 and 36 keep every assertion. No invariant test changed its meaning; the raise of the version is the reason of the rest.

### The case without a reason on the card

Right as it is. A rule with a gone part is passed over whole (D-547), so no rule matches, and To do 5 then asks for „W obozie” alone and no stop. The editor marks the rule. No version of the game wrote such a program, and a next rule works as usual and gives its own reason.

## Trust boundary: the saved game

- 4896 crafted actions under way at the camp, every kind of action with every item and resource, and with names such as `__proto__`: 254 load, 4642 are refused and carried, no exception. None makes a sword, and each loaded one saves and loads again after a game minute.
- 5000 documents of versions 37 and 36 with random damage in the camp, the run, the programs, the assignments and the loops: 10 load, 4990 are refused and carried, no exception. One gave the out-of-scope finding above.

## The limit of 5 s

12 characters, 30 days, Node v24.17.0, processor load 7 to 23 % read before and after, about 12.7 GB free. Seconds, three runs each.

| Layout | Merge | Before the merge (d9eafbdf) | main |
|---|---|---|---|
| All at the camp, supplies kept up, working 83 % of the minutes | 1.77 / 1.65 / 1.82 (first run 2.19 / 1.93 / 1.87) | 1.68 / 1.62 / 1.84 | - |
| All at the camp, real chest (almost all minutes stand) | 0.23 / 0.23 / 0.25 | 0.25 / 0.25 / 0.23 | - |
| 12 loops on Skraj lasu, berries and sticks | 2.49 / 2.54 / 2.56 (first run 2.81 / 2.86 / 2.50) | 2.40 / 2.27 / 2.50 | 2.46 / 2.78 / 2.44 |
| 12 loops on Skraj lasu, `forestBest` | 2.81 / 2.90 / 2.89 (first run 2.90 / 3.04 / 2.93) | 2.83 / 2.71 / 2.81 | 3.03 / 2.90 / 2.60 |
| 6 loops and 6 at the camp, real chest | 1.43 to 1.71 | 1.37 to 1.53 | - |

**The limit holds**, with about 2 s to spare, and the merge adds no cost to speak of. All 12 loops lived the whole 518 400 minutes.

One made-up load goes over: every character feeding the fire each minute, its chest refilled by the script, takes **6.89 to 7.02 s** (6.56 to 6.61 before the merge). A real catch-up cannot reach it: it burns up to one stick a character a minute, and the chest holds 60 pieces. So I raise no finding. The rows with supplies kept up drive `campCharacterMinute` with a refilled chest, not `catchUp`, since no real chest lasts 30 days.

## Declined to judge

- The camp and the furnace each by itself: reviewed in their own reviews.
- The numbers of the camp: task 15 of the plan.

## Checks

| Check | Result |
|---|---|
| Fresh compile of the merge, the base and main; the merge's `dist/browser/sim` against the one in the worktree | no difference |
| Six test files of the guards and the carrying (`camp-landing`, `camp-pick`, `camp-programs`, `saved-game-camp`, `carried-versions`, `carried-fields-36`) | 140 of 140 |
| `balance/loop`, `balance/craftwork`, `sim/furnace-program`, `sim/camp-together`, `view/camp-lines`, `view/camp-programs`, `view/camp-report` | 86 of 86, exit 0 |
| `foundation_check.py`, `check_instructions.py` | 0 errors; 0 errors, 0 warnings |
| ESLint on `camp-pick.ts`, `camp-landing.ts`, `saved-game.ts` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 2964 files |
| Length of the styleguide, which both sides changed, counted by `wc` | 144 231 bytes, under the limit of 170 000 characters |

**Not run:**

- The whole of `tests/sim` with part of `tests/view`, and four files of `tests/quality`: both stood in the heavy queue from about 16:16 and never started, since the command at its head waits for 10 GB and 8.3 to 9.4 were free. I took both out. For `tests/sim` and `tests/view` there is only the author's run on this commit.
- The rest of `tests/balance`, `tests/invariants`, `tests/quality`, `tests/browser`, and the full gate: CI runs them.
- StrykerJS: replaced by the three hand-made mutants above, since the merge itself changes two lines of logic.
- A browser: the merge resolved nothing in the view.

No check command ran over 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-22, D-240, D-242, D-246, D-447 and D-1002 to D-1011, for what the furnace could contradict; D-425, for the size check.
- `guidelines/coding.md`, `coding-saved-game.md`, `testing.md`, whole.
- `reports/probe-limit-run.mjs` and the time tables of the reports of slices 8 and 9 and of the whole review, for the layouts of the measurement.

## Working copies

`.runs/review-merge/` held copies of the merge, the base and main with my scripts; removed. No tracked file changed.

## Unread material

`cycle.md` and `carried-document-36.mjs` were not read; the second was compared by a script. `guidelines/coding-simulation-module.md` was not read, though the merge changes two of its files.

## Searches not found or unclear

none
