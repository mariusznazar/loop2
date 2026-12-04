# Report — executor of slice 8 of the task katalog-przedmiotow

**Status:** done

**Slice:** 8 — the view tests of the rule editor and the end-of-run window name the three verbs with their targets.

**Worktree:** `the task's worktree`, branch `task/katalog-przedmiotow`.
**Base of the slice:** `9ab426a8ded14fbaf3ffa879a9873b64b5216224`.

## Commits

- `3dfd89d9` — `test: :white_check_mark: the view tests of the rule editor, the gear editor and the end window name the verbs „Zapal”, „Zasil” and „Zjedz” without an item beside them in the pick and the bar of time (slice 8, D-443, D-363)`

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/rule-editor.test.mjs` | 5 | 3 |
| `tests/view/gear-editor.test.mjs` | 1 | 1 |
| `tests/view/end-window-lines.test.mjs` | 2 | 1 |

Each of the three files needed a change; none was left out.

What changed, per file:

- `tests/view/rule-editor.test.mjs`, test "the actions stand in the six groups …": the expected cells of „Ogień” are `Wytwórz — ognisko (6 patyków)`, `Zapal — ognisko (2 patyki, 10 energii natury)`, `Zapal`, `Zasil` (was `Zapal — patyk (…)`, `Zasil — ognisko (1 patyk)`); the first cell of „Żywność i walka” is `Zjedz` (was `Zjedz — jagoda (1 jagoda)`). A comment above the assertion names why (D-363, D-443). The other cells are unchanged, including the campfire verb `Zapal — ognisko`, which stays a kind of its own.
- `tests/view/gear-editor.test.mjs`, test "„Załóż” sits at the end of „Żywność i walka” …": first cell `Zjedz` (was `Zjedz — jagoda (1 jagoda)`).
- `tests/view/end-window-lines.test.mjs`, test "the shares of time …": the bar's label for eating is `Zjedz` (was `Zjedz — jagoda`); a comment says the bar counts minutes by kind of action, not by target.

Cause of each expectation change, as the testing guidelines ask for an existing test: the labels live in the data (`src/browser/sim/data/actions.ts:211`, label `"Zjedz"`, and `:188`, `:200` for `"Zapal"`, `"Zasil"`), set by slice 1 under D-443. The pick of actions shows the bare verb with no price, and the price stands at each target (D-363, already quoted in these tests). No assertion was weakened, skipped or removed; each case still checks what it checked.

## Checks

Focused checks, each run in the foreground, one file per call. Exit codes are from the command run.

| Check | Command | Exit | Result |
|---|---|---|---|
| rule-editor, before the change (base) | `npm test -- tests/view/rule-editor.test.mjs` | 1 | 82 tests, 81 pass, 1 fail: "the actions stand in the six groups Ruch, Zbieranie, Ogień, Żywność i walka, Wytwarzanie and Czary …" (its expected `Zjedz — jagoda (1 jagoda)` and `Zapal — patyk (…)` differ from the product's cells) |
| gear-editor, before the change (base) | `npm test -- tests/view/gear-editor.test.mjs` | 1 | 10 tests, 9 pass, 1 fail: "„Załóż” sits at the end of „Żywność i walka” …" (first cell `Zjedz` against expected `Zjedz — jagoda (1 jagoda)`) |
| end-window-lines, before the change (base) | `npm test -- tests/view/end-window-lines.test.mjs` | 1 | 12 tests, 11 pass, 1 fail: "the shares of time join the walk kinds …" (label `Zjedz` against expected `Zjedz — jagoda`) |
| rule-editor, after the change | `npm test -- tests/view/rule-editor.test.mjs` | 0 | 82 pass, 0 fail |
| gear-editor, after the change | `npm test -- tests/view/gear-editor.test.mjs` | 0 | 10 pass, 0 fail |
| end-window-lines, after the change | `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 pass, 0 fail |
| foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Prettier (extra, the gate's formatter for TS/JS) | `npx prettier --check` on the three files | 0 | "All matched files use Prettier code style!" |
| ESLint (extra, the gate's linter) | `npx eslint` on the three files | 0 | no output |

The three base failures are the "failing check" of this slice in the sense of `slice.md`: each fails on the slice's base because the expected texts still name the old labels, and the slice's *Change* is the repair the plan names.

Not run, with reasons:

- The full suite `npm test` with no file: the handoff forbids it (a full run waits for a start signal from outside this cycle, and it takes several gigabytes of memory).
- `python -B .the-way/instruction-files/check_instructions.py`: not in the slice's *Checks*; the change touches no instruction file.

## Own-work check

- **Requirement:** the three verbs appear in the pick and in the bar with their names from the data, with no item and no price at the verb (D-363, D-443), and each existing case keeps checking what it checked.
- **Check:** the exact-list assertions on cell names in `rule-editor` ("six groups") and `gear-editor` ("sits at the end"), and the exact share list in `end-window-lines`. Each compares the full list, so a product that put a target or a price back beside `Zjedz`, `Zapal` or `Zasil` would fail them.
- **What it showed:** on the base, all three failed on the old labels (the failure messages above), which shows the lists are compared exactly. After the change all three pass, and the foundation check and the formatter/linter are clean.
- I did not add a new case: the target pick (names and prices of `Zjedz`, `Zasil`, `Zapal` at each target) is already covered by `tests/view/program-editor.test.mjs` (commit `80d28dd8`, slice 7); adding a copy here would repeat it.

Walkthrough and UI check: not applicable. The change alters tests only and no behaviour a user sees, so `walkthrough.md` and `ui_check.md` were not needed.

## Choices made

1. **End-window bar shows `Zjedz`, not a target.** The bar counts minutes per kind of action (`minutesByAction`), so it cannot name the item of each minute. Rejected: making the bar track the target of each minute. Cost: a product change in `src/browser/view/end-window-lines.ts` and the run's minute record, beyond this slice's *Change*; it would be the right move only if the player should see which food the time went to. If that is wanted, it is a new requirement for the human, not a fix of this test.
2. **No new test cases in these three files.** Rejected: adding target-price cases here. Cost: none in coverage, since slice 7 holds them in `program-editor.test.mjs`.
3. **Campfire verb kept as `Zapal — ognisko`.** The campfire is no item (`src/browser/sim/data/campfire.ts`), so it keeps its own kind, as the task says. Changed nothing there.

No changed invariant test. No adaptation of section 4 of the method (no plan/code mismatch found).

## Reaches beyond the dispatch

- Read whole `guidelines/testing.md` (510 lines, in three reads) — it was named as whole by the handoff; done.
- Read the diffs of the earlier slices' commits `80d28dd8` (slice 7, `tests/view/program-editor.test.mjs`) and `71b9766a` (slice 6), and `git show --stat 9ab426a8`, to follow the pattern the plan names ("as in Slice 6 for these files") and to find what slice 7 already covers.
- Read `src/browser/view/end-window-lines.ts:180-250` (`labelOf`, `timeShares`) and `src/browser/sim/data/actions.ts` labels (lines 96–372, by grep) to confirm the bar's labels come from the data.
- Grepped `foundations/decisions.md` for the old and new labels and for the three test files' names (not read whole); the grep and the D-363 *Verification* line were the only reads.

## Working copies

- `.runs/executor-8/` of the worktree held the run logs of this slice: `re-base.log`, `ge-base.log`, `ew-base.log`, `re-after1.log`, `ge-after.log`, `ew-after.log`, `fc.log`, `prettier.log`, `eslint.log`. Their results are in the table above. The directory is removed (see the last line of this section).
- No worktree, clone or script was made by me. The worktree itself and its installed dependencies were given by the handoff.

Removal: `.runs/executor-8/` of the worktree, removed with its full path after this report was written (`.runs/executor-8`). No remainder is expected; if the removal failed, it is named in the return message.

## Other places that state what changed

Search: `git grep` over the repository, excluding `.the-way`, for the old labels `Zjedz — jagoda`, `Zasil — ognisko`, `Zapal — patyk`, and for the three changed files' names and the changed test titles.

- Changed by this slice (in my *Change*): the expected texts in `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/end-window-lines.test.mjs`. Named, not changed here.
- Outside my *Change*, stating the old label as a current fact, not changed by this slice:
  - `tests/view/icons.test.mjs:230` — an icon table with `{ name: "Zjedz — jagoda", icon: "meal" }`; and `tests/view/icons.test.mjs:337` and `:350` — the test title and an assertion on `Zjedz — jagoda: `.
  - `tests/view/chronicle.test.mjs:169, 280, 287, 295, 828, 864, 869` — chronicle entries built with `"Zjedz — jagoda"` as their text.
  - `tests/view/tabs-area.test.mjs:440` — the row `["230", "Zjedz — jagoda", "chronicle-text"]`.
  - `tests/view/scene-picture.test.mjs:154` — test title "Zapal — patyk and Zjedz leave the mage where it stands" (old verb form with an item in the title).
- The three test files' names and their changed test titles are not quoted in `foundations/decisions.md`. The D-363 *Verification* (the line beginning "tests: the price in brackets …") describes the cases by subject, and its "the value shown for the action field beside the time of one execution" still matches `rule-editor.test.mjs` (the campfire case), so no decision's Verification became stale through this slice.
- `guidelines/`: no file states the old labels as a fact of the products; `guidelines/styleguide-browser-view.md` names `end-window-lines.ts` only as a file (lines 1443, 2086 region) and that stays true.

The places above are named for the orchestrator's cycle; I did not change them, because the handoff gives me only slice 8's files.

## Unread material

- `guidelines/styleguide-browser-view.md` — read lines 1–517 of 2261. Lines 518–2261 are unread. Reason: the handoff names it whole; it is about the styling of browser-view files, and this slice changes only test files, which it does not govern. The part is governed here by its roles and tokens, which I did not touch.
- `guidelines/coding.md` — read whole (417 lines).
- `guidelines/testing.md` — read whole (510 lines).
- `foundations/part_map.md:3-32` — read.
- `tests/view/rule-editor.test.mjs:1-60` — not read in this run (only the ranges that the failing test and its neighbours needed, `1560-1600`, `1690-1850`, were read). The top of the file holds only imports and helpers, and the three changed expectations are outside it.
- `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` — the passage is in the handoff, word for word; I did not open the task file.

## Searches not found or unclear

- None on the slice's own content. Unclear, and handed to the orchestrator as a choice: whether the bar of time in the end window should name the item of each minute (see choice 1).
