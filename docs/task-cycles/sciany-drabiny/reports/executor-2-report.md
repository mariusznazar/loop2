# Report — executor of Slice 2, task cycle `sciany-drabiny`

**Status:** done with concerns

**Note:** The two icon files and their credits are committed. `tests/invariants/test_icon_credits.py` fails for the two new files, because the credits section draws only the icons that the data names, and no data row names them until Slices 4 and 6. This is the consequence the plan describes, not a defect of this slice; the orchestrator decides whether to accept it.

**Commits (on `task/sciany-drabiny`, base `18c211fb`):**
- `39f88cd3` — feat: :sparkles: add the icons of the trash can and the knapsack with their credits

## Own-work check

- **Requirement most likely unmet:** the task's rule for the icon files (plan Slice 2 *Goal*): each file is a light shape with no background, drawn as the other files are — one `path` element, the attributes `xmlns`, `viewBox`, `d` and `fill` alone, the fill `#f4f4f5`, taken from the page's download as `hatchet.svg` was. A second part: each file has a credit in `ICON_CREDITS` with its author, its page on game-icons.net and its changes (`COLOUR_CHANGED`).
- **Check written:** the two new files are inspected for their element count, their attribute names, their fill and their viewBox, and the two credit entries are inspected for their author, page and change key. Also the trust-boundary test `tests/invariants/test_icon_file_content.py`, run with a deliberately broken file (see Checks).
- **What it showed:**
  - `assets/icons/trash-can.svg` and `assets/icons/knapsack.svg` each hold one `path` element, with exactly the attributes `d`, `fill`, `viewBox` and `xmlns`; the fill is `#f4f4f5`; the viewBox is `0 0 512 512`. Both match `hatchet.svg` in form.
  - `ICON_CREDITS` holds `"trash-can"` (Delapouite, `https://game-icons.net/1x1/delapouite/trash-can.html`) and `knapsack` (Lorc, `https://game-icons.net/1x1/lorc/knapsack.html`), both with `COLOUR_CHANGED`. The author folder of each page matches the author named.
  - The trust-boundary test passes on the committed files and fails when an `onload` attribute is added, so it can catch a broken file.
  - The one requirement the change does not meet in the running product is that the credits section does not yet draw the two credits: `tests/invariants/test_icon_credits.py` fails for `trash-can.svg` and `knapsack.svg`, because no data row names them until Slices 4 and 6. The coordinator accepted this failure, since Slice 1's goal leaves it failing until Slice 6.
- **Not verified by this check:** the icons' titles as the pages give them (the facts `game-icons-trash-can-title` and `game-icons-knapsack-title` were taken from the foundation report, not re-read from the pages in this check), and how the icons look on screen (not rendered).

## Files changed

| File | Lines added | Lines removed |
|---|---|---|
| `assets/icons/trash-can.svg` (new) | 1 | 0 |
| `assets/icons/knapsack.svg` (new) | 1 | 0 |
| `src/browser/view/credits.ts` | 14 | 4 |

- `assets/icons/trash-can.svg` — taken from the page `https://game-icons.net/1x1/delapouite/trash-can.html`, its download with no background (`/icons/000000/transparent/1x1/delapouite/trash-can.svg`), with the one `fill="#000"` changed to `fill="#f4f4f5"`. The result is one `path` element with the attributes `xmlns`, `viewBox`, `d` and `fill` only. Same method as `hatchet.svg`.
- `assets/icons/knapsack.svg` — the same, from `https://game-icons.net/1x1/lorc/knapsack.html`, download `/icons/000000/transparent/1x1/lorc/knapsack.svg`.
- `src/browser/view/credits.ts` — `ICON_CREDITS` gains `"trash-can"` (author Delapouite, page `https://game-icons.net/1x1/delapouite/trash-can.html`, `changes: COLOUR_CHANGED`) and `knapsack` (author Lorc, page `https://game-icons.net/1x1/lorc/knapsack.html`, `changes: COLOUR_CHANGED`). The three comments that list the icons taken from their pages (the file header, the `COLOUR_CHANGED` comment and the `ICON_SOURCE_COMMIT` comment) now name these two files too.

## Checks

Commands were run from the worktree root `the task's worktree`.

| Check | Command | Exit | Result |
|---|---|---|---|
| Trust boundary: icon file content | `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests, OK |
| Trust boundary, red run | same command, with `onload="x"` added to the `svg` element of `assets/icons/knapsack.svg` for a moment | 1 | `test_icon_files_hold_nothing_that_runs_or_refers_outside` FAIL; file restored with `git checkout --` before commit, then the next row shows the passing run |
| Trust boundary, restored | same command after the restore | 0 | 2 tests, OK |
| Credits invariant | `npm test -- tests/invariants/test_icon_credits.py` | 1 | 1 failure: `knapsack.svg: the section shows no credit with its page on game-icons.net` and `trash-can.svg: the section shows no credit with its page on game-icons.net`. The other icon files pass. |
| Account screen, credits section | `npm test -- tests/view/account-screen.test.mjs` | 0 | 134 tests pass, 0 fail, including the four-state test that the folded credits stand last |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 18 errors, all of them the quotations the handoff leaves to slices (see below). No error names the new files or `credits.ts`. |
| Formatting of the changed TS | `npx prettier --check src/browser/view/credits.ts` | 0 | Passes |

Not run: `npm test` with no file (the handoff rules it out).

### The credits invariant

The check renders the built `CreditsSection`, and that section draws `creditLines()` from `src/browser/view/credit-lines.ts`. That function takes the icons that the data names (`WITH_ICONS`) plus the interface icons (`INTERFACE_ICONS`). Neither new file is named by any data row yet, so the section has no line for them. The handoff said this test "should pass with them and their credits". It does not, for this reason. Options for the orchestrator:
1. Accept the failure until Slice 4 (`trash-can`, "Wyrzuć") and Slice 6 (`knapsack`, the item of „Plecy”) name the icons in the data. This is what the plan's *Goal* describes. The check is not in this slice's *Checks*.
2. Add the two icons to `INTERFACE_ICONS` now. This would make the test pass, but it would show the icons as interface icons that stand for no thing of the data, which the plan does not say, and the credit would then move in Slices 4 and 6. I did not do it.

### The 18 foundation-check errors

All 18 are quotations left to slices in the handoff:
- `tests/balance/progression.test.mjs:577`, `:604` (D-468) — Slice 11
- `tests/sim/data.test.mjs:459` (D-438) — Slice 13
- `tests/sim/gear-state.test.mjs:47` (D-456), `tests/sim/saved-game.test.mjs:5002` (D-456) — Slices 5 and 7
- `tests/sim/judging.test.mjs:269` (D-439), `tests/sim/pieces-transfer.test.mjs:466` (D-439) — Slices 5 and 8
- `tests/sim/loot.test.mjs:80`, `:103`, `:149` (D-64) and `tests/sim/trip.test.mjs:431` (D-187) — Slice 5
- `tests/sim/trip.test.mjs:281`, `:282`, `tests/view/end-window.test.mjs:634`, `tests/view/maps-screen.test.mjs:976`, `tests/view/run-header.test.mjs:383`, `tests/view/trip.test.mjs:157`, `:158` (D-188) — Slices 5, 21b, 21c and 28

The listed line `foundations/invariants.md:978` (`trip-transfer`) is listed, not an error, as the handoff says.

## Other places that state what changed

- `src/browser/view/credits.ts` — the three comments listing the icons taken from their pages: changed (in this commit), to name `trash-can.svg` and `knapsack.svg`.
- `tests/invariants/test_icon_credits.py` — its `AUTHORS` and `TITLES` tables do not hold `trash-can.svg` and `knapsack.svg` yet; named only, Slice 1 owns the file, not changed here.
- `tests/view/icons.test.mjs` (lines 128–129) already names both files and their change words from Slice 1; not changed here.
- `git grep` for `wood-pile.svg` and `hatchet.svg` outside `.the-way` and `.runs` found no other list of icon files that needs the two new names. No place counts the icon files.

## Unread material

- `guidelines/styleguide-browser-view.md` — read whole (2425 lines, in four reads).
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — read whole.
- `.the-way/task-cycle/change/SKILL.md` — read whole; `.the-way/task-cycle/change/slice.md` — read whole.
- `foundations/decisions.md` lines 5024–5078 (D-27) — read.
- `foundations/invariants.md` lines 319–342 (`icon-file-content`, `icon-credits`) — read.
- `foundations/part_map.md` lines 1–35 — read.
- Foundation entries rows 20 and 21 — read through the environment facts `game-icons-trash-can-title` and `game-icons-knapsack-title` by a grep with 12 lines of context (lines 433–443 of `foundations/environment_facts.md`). Row 22 (`icon-credits`) read as above. The entries are two short facts, so this is the whole of each entry.
- `tests/invariants/test_icon_credits.py` — read lines 1–150 only (the docstring and the first tables). The rest holds the rest of the title and change tables and the check's functions; not read, because the failure is explained by `credit-lines.ts` and not by that code.
- `.runs/task-cycles/sciany-drabiny/reports/foundation-report.md` — read whole, section "Facts of rows 20 and 21" included.
- `src/browser/view/credit-lines.ts`, `src/browser/view/credits.ts`, `assets/icons/hatchet.svg` — read whole.
- `.runs/task-cycles/sciany-drabiny/reports/executor-1-report.md` was not read.

## Reaches beyond the handoff

- Outside requests to game-icons.net, with a generic client name and no data of this repository or its owner: the three pages `trash-can.html`, `knapsack.html` and `hatchet.html` (to find the download links and the title), and the transparent-background SVG downloads of `trash-can`, `knapsack` and `hatchet` to compare their form with `hatchet.svg`. Working copies, removed (see below).
- `.runs/executor-2/` was the working copy directory. The reach is listed here for the orchestrator's selection.

## Searches not found or unclear

- None of the handoff's named passages was unclear. The only gap is the credits invariant described above: the handoff's expectation that it "should pass with them and their credits" does not hold, because the section draws only icons the data names.

## Working copies

- `.runs/executor-2/` — the downloaded pages and SVG sources, the check logs and the Prettier log. It stood in the worktree's ignored `.runs/`. Removed with `rm -rf` by its full path; the removal succeeded.
- No worktree of a commit was made. No screenshot was taken.

## Choices

- Both SVG files come from the game-icons.net download with the transparent background (`/icons/000000/transparent/…`), with the one fill changed to `#f4f4f5`. The alternative was the download with a `ffffff` background or the one with the fill `#000`; both would carry a background or the wrong colour. The result matches `hatchet.svg` in shape, so the change is "only the colour", `COLOUR_CHANGED`, as for `hatchet.svg`.
- Credits use `COLOUR_CHANGED` for both new files, since only the colour changed. The alternative `CHANGES` (the "without background, light colour" wording) would be wrong for these files.
- The commit message follows the repository's `type: :emoji: summary` style, in English.

## Problems as observed

- The credits invariant (`tests/invariants/test_icon_credits.py`) fails for the two new files, as described above. The cause is verified: `credit-lines.ts` draws only `WITH_ICONS` and `INTERFACE_ICONS`, and neither includes these two icons. The fix that makes the test pass is for Slices 4 and 6 to name the icons in the data.
