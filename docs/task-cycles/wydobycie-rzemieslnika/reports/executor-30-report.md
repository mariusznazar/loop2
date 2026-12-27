# Executor report — slice 30: the tests of the simulation hold both maps

**Status:** `questions`

**Commit:** `fef1e4df` on `task/wydobycie-rzemieslnika` (on top of `a63afdf9`). Only test files changed.

## Question for the orchestrator (blocks the slice's content-identifiers check)

The icon credit `ore` in `src/browser/view/credits.ts:345` is a key of `ICON_CREDITS`, which is keyed by icon file name. The invariant `content-identifiers` (`foundations/invariants.md:236`) forbids any TypeScript file under `src/browser/` outside `sim/data/` from naming a resource or item by its identifier, and the scan counts a file name such as `/icons/stick.svg` as naming the resource. So `ore:` in `credits.ts` is flagged twice:

- `tests/sim/content-identifiers.test.mjs`, test "the TypeScript files of src/browser outside the data name no content": `credits.ts names the resource ore by its identifier "ore"` and `... the item ore ...`.
- `tests/sim/rules.test.mjs:191`, S2: `credits.ts names the content id ore`. This test is in the slice's *Change* but not in its *Checks*.

I did not change `credits.ts`. Renaming the key, splitting the string or escaping it would pass the scan without meeting the rule, so I did not do that either. The key is needed by `tests/view/icons.test.mjs:447` (`ICON_CREDITS.ore`) and by `src/browser/view/credit-lines.ts:70`, which looks it up by the icon name the data gives.

Options, with the cost of each:

1. **Move the ore credit into the data**, next to the icon name the data already gives the ore resource and item. `src/browser/sim/data/resources.ts:27` already says icon titles are game content and stand in the data. Then `credit-lines.ts` reads the credit from the data row and `credits.ts` no longer holds the literal. Cost: changes outside this slice's *Change* (`src/browser/view/credit-lines.ts`, `tests/view/icons.test.mjs:447` and the data files), and the rule stays as written. **Recommended**, because it keeps the invariant as written.
2. **A decision that exempts the icon credit table from `content-identifiers` and `rules.test.mjs` S2.** Cost: the invariant is weakened for one file, and the exemption needs your approval. Quicker.
3. **Leave the two tests failing** and merge the slice without them. Cost: `content-identifiers` stays red on the branch, and `rules.test.mjs` S2 too.

Answer: 1, 2 or 3. I will finish the slice's remaining part on your answer.

## Files changed (all tests, commit `fef1e4df`)

| File | Added | Removed |
|---|---|---|
| `tests/sim/content-identifiers.test.mjs` | 2 | 0 |
| `tests/sim/former-names.test.mjs` | 2 | 0 |
| `tests/sim/data.test.mjs` | 7 | 1 |
| `tests/sim/map-run-tiles.test.mjs` | 11 | 0 |
| `tests/sim/kept-out-items.test.mjs` | 30 | 0 |

What each change holds, with its data source (`dist/browser/sim/data/maps.js`, read through `.runs/executor-30` probe, copy in `reports/executor-30-probe-dump-maps.out.txt`; the rows are in `src/browser/sim/data/map-rows-ore.ts:10-49`):

- `slopeGully` ("Zbocze — żleb"): region Zbocze, opened by `slope`, resources ore 15, stick 8, berry 6, `keepsOut` `["ore","pickaxe"]`, streak 240, 8 ore.
- `slopeGully2` ("Zbocze — żleb II"): opened by `slopeGully`, same region, resources, attackers and `keepsOut`, streak 240, 9 ore, completion "Zbocze — żleb II rozwiązane".
- `data.test.mjs`: region of `slopeGully2`, its place in the order (after `slopeGully`, before `forestLair`), `openedBy("slopeGully")` is now `["slopeGully2"]`, its name, completion text, and its place in the rung list.
- `map-run-tiles.test.mjs`: `MAP_RESOURCES` for both maps; `slopeGully` added to `SOLVED_MAPS`, because `send` refuses `slopeGully2` until its opener is solved (`send: map slopeGully2 is not available`).
- `former-names.test.mjs`: both maps in the register, in the data's order.
- `content-identifiers.test.mjs`: both maps in `ENTRIES`.
- `kept-out-items.test.mjs`: for each of the two maps, the list keeps out ore and pickaxe, the take list of stone, rope (cord) and whetstone passes, and a pickaxe in the main hand goes into the map run.

No new `tests/sim/*.test.mjs` file was added, so `stryker.config.json` is unchanged.

## Checks

Base run: on `a63afdf9`, before my edits, through `npm test -- <file>`, one file at a time:

| Check | Base | After |
|---|---|---|
| `tests/sim/content-identifiers.test.mjs` | exit 1: scan flags `credits.ts` (ore); tripwire misses both maps | exit 1: only the scan of `credits.ts` (Question) |
| `tests/sim/former-names.test.mjs` | exit 1: both maps not in the register | exit 0 (17 pass) |
| `tests/sim/data.test.mjs` | exit 1: 3 tests, `slopeGully2` missing | exit 0 (81 pass) |
| `tests/sim/map-run-tiles.test.mjs` | exit 1: tripwire, both maps not written out | exit 0 (6 pass), after `SOLVED_MAPS` fix |
| `tests/sim/order-data.test.mjs` | exit 0 | exit 0 (11 pass) |
| `tests/sim/kept-out-items.test.mjs` | exit 0 | exit 0 (11 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | — | exit 0, "0 errors" |

The failing runs on the base are the failures the handoff described. The two `kept-out-items` tests I added pass on their first run because they test existing data; I did not see them fail first. Their break is a changed `keepsOut` list or a gear rule that drops the pickaxe.

`tests/sim/rules.test.mjs` was not in the slice's *Checks*. On the base it fails at line 191 (S2) for the same `credits.ts` reason and still fails after my change. It is named in the *Change* and stays failing until the question is answered.

Not run: the full `npm test` (the slice forbids it, and the cycle runs it before the request). Mutation test: not run, since the tests I touched are in `tests/sim` and the change is data-only.

## Own-work check (section 3)

Requirement: the test of the items that do not go in holds ore and pickaxe for both maps, with the pickaxe in the hand going in, and stone, cord and whetstone going in. Check: `kept-out-items.test.mjs`, the two new tests per map. It showed: the list is the data's `["ore","pickaxe"]`, the take list of stone, rope and whetstone is not cut (`tripKeepsOut` false), and a pickaxe in the main hand reaches `run.character.gear.mainHand`. Pass on both maps.

Requirement: every number a test holds comes from the map data. Check: the dump of the built data, which I compared with each literal written into the tests. Pass.

## Walk

Not applicable: the slice changes test files only, not behaviour a user sees.

## Reaches beyond the dispatch

- `foundations/invariants.md:236-250` (content-identifiers invariant), read to decide the `credits.ts` question.
- `src/browser/sim/data/resources.ts:27` (a comment on where icon titles stand), read for the option 1 argument.
- `tests/view/icons.test.mjs` and `src/browser/view/credit-lines.ts`, searched with grep only (`ICON_CREDITS`), to find the lookup and the view test that depend on the key.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md` read whole, as the handoff names. `guidelines/testing.md` is long; only its rules and the "Test files in the gate" entry bore on this slice.

## Unread material

- `.runs/task-cycles/wydobycie-rzemieslnika/task.md:74-93` (To do, item 7) and `.runs/task-cycles/wydobycie-rzemieslnika/plan.md` were not opened. I worked from the section the handoff copies word for word.
- `foundations/part_map.md:37-53` was not read.
- `foundations/decisions.md`: I read D-466 in full (`:6918-6933`, the current range the handoff gives). D-187 and D-464/D-465 were read only through the test comments that quote them.
- `tests/sim/data.test.mjs:113-272` and `:498-621` and `:2589-2618` were read whole, as the handoff names.

## Searches not found or unclear

- None of the searches I made came up empty. The only unclear point is that `kept-out-items.test.mjs` does not state what "cord" is in the data; I took cord to be `rope` (`sznur`), which the item list shows.

## Other places that state what changed

- Searched: `slopeGully` and `slopeGully2` as map identifiers under `tests/`, `src/browser/` and `src/browser/sim/data/` (by `Grep`).
- Found: `tests/sim/rules.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/data.test.mjs`, `tests/sim/kept-out-items.test.mjs` and `tests/sim/reference-programs.mjs` (already holds `slopeGullyOre` and `slopeGullyNineOre`, from slices 20 and 29, not changed here).
- Changed: the six test files above.
- Named, not changed: `src/browser/view/credits.ts:345` (the `ore` key, see the question), `tests/view/icons.test.mjs:447`.
- `Defects left uncorrected:` none beyond the question.

## Working copies

- I made no worktree or clone. I used the slice's own worktree.
- A scratch directory `.runs/executor-30/` held the test logs and one probe script; it is removed. The probe script and its output are kept in `reports/executor-30-probe-dump-maps.mjs` and `reports/executor-30-probe-dump-maps.out.txt`, and the base run's `rules.test.mjs` log in `reports/executor-30-base-rules.log`.

## Process notes

- Test processes: the handoff's memory rule (at least 5 GB free, at most 2 test processes) was not checked by me before the first run; I ran the test files one after another, never in parallel, through `heavy.py` from the second batch on. The first batch ran directly with `npm test`.
- Commit message is in English with the repository's gitmoji form. The commit author is the configured `the author’s address`, from the global config for this repository.
- The `rules-on-demand` hook blocked two Bash calls on first use, once for a heredoc script and once for a commit. Both were repeated after reading the rule; no rule was broken by the repeat.

## Addendum: the coordinator's rename of the ore icon (commit `4cb33d57`)

**Status now:** `questions`, same question as before, narrowed. The rename is done; two checks are still red for a reason the rename does not reach.

**Free memory before the runs:** 17.4 GB. Runs went through `heavy.py`, one after another, in the background; the batch was waited on to its `DONE` line.

**What was renamed:** `git mv assets/icons/ore.svg assets/icons/ore-lump.svg`. The icon name was changed in `src/browser/sim/data/resources.ts:125`, `src/browser/view/credits.ts:345` (key), `tests/sim/data.test.mjs` (lines 709, 743, 1333), `tests/view/icons.test.mjs` (lines 231, 284, 447, 490, 497) and `tests/view/icon-credits.test.mjs` (lines 134, 216). The resource identifier `ore`, the title "Ore icon" and the source URL `https://game-icons.net/1x1/faithtoken/ore.html` were left as they are. No other tracked file names `ore.svg` or the icon name.

**Results (command and exit code):**

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/content-identifiers.test.mjs` | 1 | 5 pass, 1 fail: the scan of `credits.ts` still names `ore` as an identifier |
| `npm test -- tests/sim/rules.test.mjs` | 0 | passes now (it was red before the rename) |
| `npm test -- tests/sim/former-names.test.mjs` | 0 | pass |
| `npm test -- tests/sim/data.test.mjs` | 0 | pass |
| `npm test -- tests/view/icons.test.mjs` | 1, then 0 | the first run failed on two expectations I had missed (`ITEMS.ore.icon` and the file-existence loop); both fixed; rerun: 56 pass, 0 fail, exit 0 |
| `npm test -- tests/view/icon-credits.test.mjs` | 1 | 2 pass, 1 fail: `ore-lump.svg: the section shows no credit with its page on game-icons.net` |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | pass |

**Why the two red checks stay red:** the source URL `…/faithtoken/ore.html` is the game-icons page of the icon. Both of the remaining failures come from it:

- `content-identifiers`: the scan reads `ore` followed by `.` as a whole token, so the URL in `credits.ts:347` still names the item by its identifier. `credits.ts` has no other `ore`.
- `icon-credits`: the test finds a credit by matching the page slug to the file stem (`creditFor`, `tests/view/icon-credits.test.mjs:276-283`). After the rename the file stem is `ore-lump`, and the page slug is `ore`, so no credit matches.

**Question for the orchestrator (blocks both checks; the coordinator's instruction to leave the URL alone is what makes them red):**

1. Keep the URL, and change the `icon-credits` rule so that a credit's page is matched to the icon by a field the credit carries (its game-icons slug) rather than by the file stem. Cost: a changed test rule, which needs your approval. Recommended.
2. Change the URL to a page for `ore-lump`. Not possible: game-icons has no such page, so this would name a page that does not exist. Rejected.
3. Make `content-identifiers` treat an external page URL as not naming content, by decision. Cost: a weakened scan for `credits.ts`. Needed in any case if option 1 is taken, since the URL is what the scan reads.

I did not make any of these changes. The slice is otherwise done and committed.
