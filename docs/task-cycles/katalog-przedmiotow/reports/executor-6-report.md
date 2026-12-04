# Executor report — slice 6 of the task katalog-przedmiotow

**Status:** done

**Commit:** `71b9766a` on branch `task/katalog-przedmiotow` (base `e0661881`). Files added by path only.

**Check result:** all four focused view tests pass and the foundation check reports 0 errors; the full `npm test` was not run (see Checks not run).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/scene.test.mjs` | 5 | 5 |
| `tests/view/chronicle-entries.test.mjs` | 8 | 4 |
| `tests/view/tile-list.test.mjs` | 1 | 1 |
| `tests/view/status-row.test.mjs` | 2 | 2 |

Total: 16 added, 12 removed. The diff stat of `e0661881..HEAD` matches this table.

## What changed, file by file

- `tests/view/scene.test.mjs`: the actions built with `eat` now name the berry as target (`item: "berry"`), and the action built with `lightItem` names the stick (`item: "stick"`). Five places: the "where the activity leaves the mage standing" case, the "walk cut by an action" case (two entries), the "doing" list of the stand-still case, and the "end of another action" reading. No expected value or assertion changed.
- `tests/view/chronicle-entries.test.mjs`: the rule `eat` now names the berry; the rule's row text and the chronicle entry both read "Zjedz — Jagoda" (were "Zjedz — jagoda"). The comment that lists the group's rules was updated the same way.
- `tests/view/tile-list.test.mjs`: the program's `lightItem` rule names the stick as target.
- `tests/view/status-row.test.mjs`: (a) the clock case's `eat` action names the berry; (b) the discovery expectation changed from "Odkryto: Zapal — patyk, Ognisko." to "Odkryto: Zapal, Ognisko." (see Choices).

## Checks

Each file was run on the base first (the worktree at `e0661881`, before any edit of mine) and again after the change. No separate copy was made.

| Command | Base | After |
|---|---|---|
| `npm test -- tests/view/scene.test.mjs` | exit 0, 75 pass, 0 fail | exit 0, 75 pass, 0 fail |
| `npm test -- tests/view/chronicle-entries.test.mjs` | exit 1, 14 pass, 1 fail: `TypeError: Cannot read properties of undefined (reading 'name')` in `actionSentence`, because the rule has no target | exit 0, 15 pass, 0 fail |
| `npm test -- tests/view/tile-list.test.mjs` | exit 1, 11 pass, 4 fail: `program: item undefined is not a target of the action kind lightItem` | exit 0, 15 pass, 0 fail |
| `npm test -- tests/view/status-row.test.mjs` | exit 1, 1 fail: expected `Odkryto: Zapal — patyk, Ognisko.`, actual `Odkryto: Zapal, Ognisko.` | exit 0, 20 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | — | exit 0, "0 errors" |
| `npx prettier --check` on the four files | — | exit 0, all files use Prettier style |

The failing runs of the base are the test-first evidence for the three files with a missing target: the test fails for the expected reason (the program has no target), not on a missing module. The scene file passed before and after: its `eat` and `lightItem` entries are activity states that the scene draws, not programs checked by the simulation, so the change there is naming the target only, with no change of what is checked. No invariant test was changed.

## Own-work check (section 3)

- **Requirement:** every program or activity these four files build with `eat` or `lightItem` names its target, and every expected text that wrote a former label writes the new one, with the rule row and its chronicle entry in the same words; each case checks what it checked.
- **Check:** the four focused runs above, plus a search of the four files for `eat`, `feedCampfire`, `lightItem`, the old labels, and the old discovery text. The search found no `feedCampfire` in these four files, so no program in them needed a feedCampfire target.
- **What it showed:** the three files with missing targets failed on the base for the stated reasons, and pass now. The discovery expectation was the only expected text that had the old label; it now matches the data's label as the product prints it. Chronicle and rule row now read the same words, as the test proves by passing.
- **Failed then passed, rerun:** none. Every base failure was a single run; I did not rerun any of them.
- **Mutation thought (no tool):** if the rule row lost its target again, the chronicle test fails at `actionSentence` (already seen on the base). If the chronicle used the old lower-case label, the chronicle equality would fail. If the discovery printed the target, the status-row equality would fail.

## Walkthrough (`walkthrough.md`)

Not applicable. I did not read `walkthrough.md`, and no walk was done: the change edits only test files and alters no behaviour a user sees in the running product.

## Reaches beyond the dispatch

- `guidelines/testing.md`: read whole (510 lines, in three parts: 1–182, 183–332, 333–510).
- `guidelines/coding.md`: read whole.
- `foundations/invariants.md:1198-1206` (document-test-memory-limit): read whole.
- `foundations/part_map.md:3-32` (browser-view): read whole.
- `.runs/task-cycles/katalog-przedmiotow/task.md`, `plan.md`, and the other handoffs: not read, per the handoff; only the passage carried in my handoff.
- The user's rules file `a private note of the author`: read once before the commit, because a hook asked for it.

## Working copies

- No worktree, clone or script was made by me.
- I made nine log files directly under `.runs/` of the worktree (`executor-6-*.log`); they are removed before I return (see the end of this report for the removal result).
- `dist/` and `node_modules/` in the worktree were there before I started and are the dependencies the handoff names; they are kept.

## Other places that state what changed

Search: the old labels "Zjedz — jagoda", "Zapal — patyk", "Zasil — ognisko", the new labels and "Odkryto: Zapal", over the whole worktree, leaving out `.the-way`, `node_modules`, `dist` and `.runs`.

Found in my four files: changed (listed above).

Found outside my *Change*, not changed by me (the handoff does not name these files; the orchestrator decides):

- `tests/view/chronicle.test.mjs` lines 169, 280, 287, 295, 828, 864, 869: "Zjedz — jagoda" as a chronicle entry text.
- `tests/view/end-window-lines.test.mjs` line 365: `label: "Zjedz — jagoda"`.
- `tests/view/gear-editor.test.mjs` line 152: "Zjedz — jagoda (1 jagoda)".
- `tests/view/icons.test.mjs` lines 228–230: "Zapal — ognisko, Zapal — patyk", "Zasil — ognisko", "Zjedz — jagoda"; lines 337 (test title) and 350 (regex `/^Zjedz — jagoda: /`).
- `tests/view/program-editor.test.mjs` lines 1140, 1141, 1147: "Zapal — patyk (1 patyk, 10 energii natury)", "Zasil — ognisko (1 patyk)", "Zjedz — jagoda (1 jagoda)".
- `tests/view/rule-editor.test.mjs` lines 1728, 1729, 1735: the same three strings.
- `tests/view/tabs-area.test.mjs` line 440: "Zjedz — jagoda".
- `tests/view/scene-picture.test.mjs` lines 147, 154: test titles with "Zapal — patyk" and "Zjedz".
- `tests/sim/*` and `foundations/decisions.md`: many mentions. Those in `foundations/decisions.md` are decision texts and records, which stay as they are. The sim test files are the work of earlier slices; I did not open them. The mentions I saw in `tests/sim/previous-programs.test.mjs` are the decision quotes and test names of the reader, which describe the translation (correct as they stand).
- `tests/view/chronicle.test.mjs` etc. may now fail on a rule or program with no target; I did not run them.

Search that found nothing to change: `feedCampfire` does not occur in the four files.

## Defects left uncorrected

None in the sense of a fix or correction; see Unread material and Searches not found for what I did not check.

## Choices

1. **Target for `eat` is the berry; target for `lightItem` is the stick.** Taken from the task's own examples ("Zjedz — Jagoda", "Zapal — Patyk"). Rejected: leaving the action without a target and skipping the case; that would keep a program the product now refuses. Cost if wrong: low, one name per case.
2. **Discovery expectation is "Odkryto: Zapal, Ognisko."** The product's discovery text uses the bare action label (`ACTIONS[kind].label` in `src/browser/view/status-row.ts`, `discoveryText`), and a discovery names an action kind, not a target. Rejected: writing "Zapal — Patyk" in the expected text, which would need the product to print a target it does not know at discovery; that would be a product change, not a test change. Cost if wrong: if the product should name the target in discovery, this test now hides that gap. I did not change the product.
3. **Scene comment at line 624 ("„Zjedz”") kept as it stands.** It is prose describing the verb, not an expected text. Changing it is harmless if the orchestrator wants it consistent.
4. **The chronicle test's long `rule(...)` call was split over several lines** to satisfy Prettier. No change of meaning.

No adaptation of section 4 was needed: the plan and the code agreed on the behaviour of these four files.

## Unread material

- `guidelines/styleguide-browser-view.md`: the handoff names it whole. I read lines 1–517 of 2261. The rest was not read: it is 2261 lines of styling and design rules, which a change to test files does not touch, and reading it whole would not fit in my context. Nothing I changed touches a role, a token or a style.
- `tests/view/scene.test.mjs` lines 550–611: not read (the handoff's range 550–660 was read only from 612 to 677 plus the earlier ranges 1–60, 160–201). The grep over the file found all `eat` and `lightItem` uses, including those in 550–611 (none there).
- Everything else named in the handoff was read.

## Searches not found or unclear

- Searched: `feedCampfire` in the four files — not found.
- Unclear: whether the product should name the target of a verb in the discovery text. The code names only the label; I did not decide this.

## Removal of working copies

Removed: the nine logs `.runs/executor-6-*.log` of the worktree (four base runs, four after-change runs, one foundation check). Removal succeeded; no file of mine remains under `.runs/`. No other working copy was made, so none remains. The worktree shows no uncommitted change after the commit.
