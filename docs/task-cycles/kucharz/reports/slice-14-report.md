# Slice 14 — report

**Status:** `done`

The coordinator answered the question below with option a, and the slice was extended by the rename. The rename is done and committed; see the section "The rename (coordinator's answer, option a)" at the end.

## Commits and files

- `0ad35b0f` on `task/kucharz`: `test: :white_check_mark: hold the lantern action and item in the closed lists and identifiers`
- `02ef4142` on `task/kucharz`: `refactor: :recycle: rename the lantern module to burning-pieces` (the rename, see below)
- `tests/sim/program-closed-lists.test.mjs`: +2 lines (the kind `lanternCampfire` in `ACTION_KINDS`, after `flintCampfire`; the rule `rule(ALWAYS, { kind: "lanternCampfire" })` in `VALID`, after the flint rule)
- `tests/sim/content-identifiers.test.mjs`: +1 line (`{ kind: "item", id: "lantern", name: "latarenka" }` in `ENTRIES`, after `whetstone`)
- `tests/sim/rule-pick-data.test.mjs`: unchanged (it passed on the base and still passes; `lanternCampfire` has no target question, so it is not in its list)

## Checks

Base = `0745779b`, before my change. Each run went through the shared queue (`heavy.py`).

| Check | Base | After |
|---|---|---|
| `npm test -- tests/sim/program-closed-lists.test.mjs` | exit 1: tripwire "the data lists the action kinds … lanternCampfire … update ACTION_KINDS" (1 of 5 failed) | exit 0 (5 of 5 pass) |
| `npm test -- tests/sim/rule-pick-data.test.mjs` | exit 0 (4 pass) | not rerun; unchanged file |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 1: tripwire "the data gives the item \"lantern\" named \"latarenka\"" (1 of 5 failed) | exit 1 (1 of 5 failed: the scan, see below) |
| `python -B .the-way/elements/common/foundation_check.py` | not run on base | exit 0, "0 errors" |

The failing runs of the tripwires are the "failing run" of the invariant's test on the base; the tripwire of `program-closed-lists` now passes.

## Own-work check (section 3)

Requirement: the closed lists and the identifiers hold the action and the item, an unknown kind is still refused, the new action is accepted.
Check: the three files above run on the base and after the change. The `program-closed-lists` result shows the action accepted and the tripwire agreeing with the data. The `content-identifiers` result shows the item is now held, and that the scan flags the product code below.

## Questions

### 1. The identifiers scan flags `lantern` in two product files (the question that stops this slice)

After `lantern` is written into `ENTRIES`, the scan test "the TypeScript files of src/browser outside the data name no content" fails, and it passed on the base:

```
src/browser/sim/camp-landing.ts names the item lantern by its identifier "lantern"
src/browser/sim/run.ts names the item lantern by its identifier "lantern"
```

The reason: both files import the module `src/browser/sim/lantern.ts` as `"./lantern.js"` (`camp-landing.ts:16`, `run.ts:38`). The scan reads the file name as a whole token, and the test's own reading says a name in a path counts (`/icons/stick.svg` names the resource). The test `tests/sim/lantern-burning.test.mjs:8` also imports the module by path, and it is outside `src/browser/`, so the scan does not read it.

Probe output and the input that shows it: `docs/task-cycles/kucharz/reports/slice-14-probe-content-identifiers.log` (command: `npm test -- tests/sim/content-identifiers.test.mjs`, exit 1).

What I did not do: I did not exempt import paths in the scan (that would weaken the invariant), and I did not rename the module (`src/browser/sim/lantern.ts` is not in this slice's *Change*).

Options:
- a. Rename the module (e.g. to a name that does not contain the item's identifier), and update its two importers in `src/browser/` and `tests/sim/lantern-burning.test.mjs`, plus the copy entry in `guidelines/coding-simulation-module.md:70`. Extends the slice's *Change*. The effect: the scan passes, and the item stays in the list. Recommended: the invariant as written holds, and the rename is small (three importers and one guideline row).
- b. Leave `ENTRIES` without the item and let the tripwire of `content-identifiers` stay failing. Not recommended: the check then lies about a data entry it was told to hold.
- c. Exempt import specifiers in the scan. Not recommended: it changes the invariant's reading to make a test pass.

Recommended answer: a. Once the orchestrator answers, I finish the slice on the same branch.

## Working copies

- `.runs/executor-14/` (logs of the runs): removed. Its one log that the report needs is kept at `docs/task-cycles/kucharz/reports/slice-14-probe-content-identifiers.log`.

## Searches, reaches and unread material

- Reach beyond dispatch: `src/browser/sim/camp-landing.ts:16,61,98,146-149`, `src/browser/sim/run.ts:38,115,194,613-624` (read only the lines that name `lantern`, to find the cause of the scan result); `guidelines/coding-simulation-module.md:70` (grep hit only). Read because the scan result needed the cause.
- Unread material: `docs/task-cycles/kucharz/plan.md` and `foundations/decisions.md` (rows 6-7, D-992, D-290) were not read, because the handoff's section gives the words and the test files named the decisions I needed. `foundations/invariants.md` ranges were read (364-374, 236-246). `src/browser/sim/data/camp-programs.ts` read whole. `task.md` lines 35-38 read by line range; the rest of `task.md` not read.
- Other places that state what changed: none. The change adds a kind to two closed-list arrays and an entry to one scan list; no prose names the count.
- Searches not found or unclear: none.

## The rename (coordinator's answer, option a)

- `02ef4142`: `src/browser/sim/lantern.ts` renamed to `src/browser/sim/burning-pieces.ts` with `git mv` (0 line changes, a pure rename). Its importers now name the new path: `src/browser/sim/camp-landing.ts:16`, `src/browser/sim/run.ts:38`, `tests/sim/lantern-burning.test.mjs:8`. The table row in `guidelines/coding-simulation-module.md` moved from `lantern.ts` (old line 70) to `burning-pieces.ts`, placed after `branch-actions.ts` to keep the table's order by path. Files changed: 5, +4/-4 lines.
- The scan did not read a content name in the new path, so no second rename was needed.

Checks after the rename, each run through the queue, command and exit code:

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | 6 of 6 pass (the scan now passes too) |
| `python -m unittest tests/quality/test_guideline_tables.py` | 0 | 2 of 2 pass |
| `npm run typecheck` | 0 | `node scripts/build.mjs --check` |
| `npm test -- tests/sim/lantern-burning.test.mjs` | 0 | 8 of 8 pass |
| `npm test -- tests/sim/camp-lantern.test.mjs` | 0 | 8 of 8 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |

The `tests/quality/__pycache__/` directory made by the unittest run was removed; it was not committed.
The working directory `.runs/executor-14/` was removed again.

Status of the slice's *Checks*: `npm test -- <file>` for each of the three Change files, and the foundation check, all pass on `02ef4142`. `rule-pick-data.test.mjs` is unchanged and passed on the base; it was not rerun after the rename, which does not touch it.
