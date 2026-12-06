PASS 39f88cd3fe20fad990c655171a778dd6ff874bc1

# Review of Slice 2, task cycle `sciany-drabiny`

Range `18c211fb7003269d1fc6d6add5668a26b4061f45..39f88cd3fe20fad990c655171a778dd6ff874bc1`, one commit
`39f88cd3` ("feat: :sparkles: add the icons of the trash can and the knapsack with their credits").
`git rev-parse HEAD` in the worktree is `39f88cd3fe20fad990c655171a778dd6ff874bc1`, the head given.
`.the-way` stands on the pinned commit `0e88493bb5d2ccc316b49d25033cb8b2d460988d`.

Files of the range: `assets/icons/trash-can.svg` (new), `assets/icons/knapsack.svg` (new),
`src/browser/view/credits.ts` (+14 −4).

## Findings

### Critical

none

### Important

none

### Minor

1. **Out of scope (Slice 1's file, outside this range).** `tests/invariants/test_icon_credits.py:68-122`
   — the table `AUTHORS` has no entry for `trash-can.svg` and `knapsack.svg`, while every other file of
   `assets/icons/` has one (`hatchet.svg` got its entry in the change that added its file). The test's
   docstring (`tests/invariants/test_icon_credits.py:29-31`) checks the author written out only "for
   the files written out in AUTHORS"; for the two new files it checks only that the credit holds the
   page's author folder, letter case aside (`delapouite`, `lorc`). So the exact author names this slice
   writes, `Delapouite` and `Lorc`, have no independent check: `tests/view/icons.test.mjs:584` asks only
   for a non-empty author and `:609` compares the section with `ICON_CREDITS` itself. The values are
   right today (verified against the pages, below), and the folder check would catch a wrong author in
   all but its letter case, hence Minor. Slice 1 wrote these tables (commit `18c211fb` added the two
   rows of `TITLES`, lines 198–199, but no rows of `AUTHORS`); for the review of the whole change.

### Claims of the author's report checked

- The two files are the game-icons.net downloads with no background, with only the fill changed:
  **true**. Downloaded `https://game-icons.net/icons/000000/transparent/1x1/delapouite/trash-can.svg`
  and `…/lorc/knapsack.svg`; each, with `fill="#000"` replaced by `fill="#f4f4f5"`, is byte for byte
  identical to the committed file (`cmp`). Each file is one line, one `svg` and one `path`, the
  attributes `xmlns`, `viewBox`, `d`, `fill` only, LF, no byte outside printable ASCII.
- Authors and pages: **true**. The page `https://game-icons.net/1x1/delapouite/trash-can.html` has the
  heading "Trash can icon" and "by Delapouite"; `https://game-icons.net/1x1/lorc/knapsack.html` has
  "Knapsack icon" and "by Lorc", licence CC BY 3.0 — matching the facts `game-icons-trash-can-title`
  and `game-icons-knapsack-title` (`foundations/environment_facts.md:433-443`).
- `COLOUR_CHANGED` for both: **true**, only the colour differs from the source, as for `hatchet.svg`;
  `tests/view/icons.test.mjs:132-142` expects the same and passes for the credits.
- "`tests/invariants/test_icon_credits.py` — its `AUTHORS` and `TITLES` tables do not hold
  `trash-can.svg` and `knapsack.svg` yet": **half false** — `TITLES` holds both (lines 198–199);
  `AUTHORS` does not (Minor 1).
- The failure of `test_icon_credits.py` for the two files comes from `creditLines()` drawing only the
  icons the data names plus `INTERFACE_ICONS` (`src/browser/view/credit-lines.ts:62-70`): **true**.
  The executor's choice not to put them into `INTERFACE_ICONS` is right: D-27 and the plan give them
  as icons of data (Slices 4 and 6).

### Against the task, foundation and guidelines

- Plan Slice 2 *Goal*: both files named as the pages name their files, drawn as the other files,
  taken from the download as `hatchet.svg` was, credited with author, page and changes; no data row
  names them (the range touches no data file). Met.
- Trust boundary `assets/icons/**`: the files hold no element, attribute, reference, declaration or
  processing instruction that `icon-file-content` (`foundations/invariants.md:319-330`) forbids; its
  test passes, and its control cases (`tests/invariants/test_icon_file_content.py:100-124`) show it
  catching each forbidden form. Origin verified as above. D-27: sources kept in `assets/icons/`, which
  `scripts/static-files.mjs:23` copies whole at build, so no list of files needed a new name.
- `icon-credits` (`foundations/invariants.md:331-342`): *Rests on* already holds both facts (Slice 1 /
  foundation step). Its test fails at this head for the two files, the state the plan's *Goal* gives
  until Slices 4 and 6 name the icons in the data (see Declined to judge).
- Guidelines: `#f4f4f5` in an icon file is exempt from "No value in place of a design token"
  (`guidelines/styleguide-browser-view.md:113-124`, "treść pliku ikony w `assets/icons/`").
  `credits.ts` stays far under the file threshold of D-425 (800 lines), passes Prettier, and its
  three changed comments state the present state. No content identifier, React, Hook or Effect rule is
  reached. No reserved choice is taken.
- No code passes a test without meeting the requirement: the range adds data entries and files only.
- No invariant test is changed in the range.

## Declined to judge

- The failure of `tests/invariants/test_icon_credits.py` and of 12 tests of `tests/view/icons.test.mjs`
  at this head: the tests are Slice 1's and fail until Slices 4 and 6 name the icons in the data, as the
  plan's Slice 2 *Goal* says; the 12 icons tests compare the drawn section with a list that already
  names the item of „Plecy” and „Wyrzuć”, and the section's markup is the same at base and head (no
  data change), so this range adds none of those 12 failures.
- That a build made at this head would copy two icon files the section does not credit: an
  intermediate state of the branch that the plan closes in Slices 4 and 6; the request is not made
  from this state.

## Checks run

From the worktree root `the task's worktree`, started 19:58:37, ended 19:58:59.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm test -- tests/view/account-screen.test.mjs` | 0 | 134 pass, 0 fail (the credits section still drawn) |
| `npm test -- tests/view/icons.test.mjs` | 1 | 35 pass, 12 fail — all section-order tests that expect the data's new icons (Declined to judge) |
| `npm test -- tests/invariants/test_icon_credits.py` | 1 | 1 failure: `knapsack.svg` and `trash-can.svg` have no credit in the section — planned until Slices 4 and 6 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 18 errors, all quotations of D-64, D-187, D-188, D-438, D-439, D-456, D-468 in tests left to later slices, plus the listed line `foundations/invariants.md:978`; none names an icon, `credits.ts` or an unclaimed file |
| `npx prettier --check src/browser/view/credits.ts` | 0 | passes |
| Manual: download of both pages and both transparent SVGs from game-icons.net (generic client name, no data of the repository or its owner), `sed` of the fill and `cmp` with the committed files | — | identical; titles, authors and licence as above |
| Manual: element, attribute and byte scan of both SVGs (`grep`) | — | `svg` and `path` only; `xmlns`, `viewBox`, `d`, `fill` only; no CR, no non-ASCII byte |

Not run: `npm test` with no file (the handoff rules it out); no red run of the trust-boundary test of
my own (the executor reported one with `onload`, and the test's own control cases cover each forbidden
form). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/invariants/test_icon_credits.py:1-122`, `:142`, `:190-200`, `:330-340` — to see what the
  credits check asks of a new file and whether the new files are written out in its tables (Minor 1).
- `tests/invariants/test_icon_file_content.py` whole — the check of the trust boundary.
- `tests/view/icons.test.mjs:120-149`, `:560-612` — what checks the new credits' changes and authors.
- `foundations/environment_facts.md:425-449` — the facts of rows 20 and 21, whole.
- `scripts/static-files.mjs` (grep of `assets/icons`) — whether a list of icon files needed the names.
- `tests/quality/eslint-size-rules.mjs:18-21` — the size thresholds of D-425.
- Outside requests to game-icons.net: the pages `delapouite/trash-can.html`, `lorc/knapsack.html` and
  the downloads `/icons/000000/transparent/1x1/delapouite/trash-can.svg` and `…/lorc/knapsack.svg`,
  to verify the origin of the files at the trust boundary.

## Working copies

- `.runs/review-2/` — the two downloaded pages, the two
  downloaded SVGs and the logs of the checks above. Removed with `rm -rf` by its full path; the
  removal succeeded. No worktree, clone or screenshot was made. Nothing is kept in `reports/`, as no
  blocking finding needs a probe.

## Unread material

- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`,
  `src/browser/AGENTS.md`, `src/browser/view/credit-lines.ts`, `assets/icons/hatchet.svg`,
  `.the-way/task-cycle/review/SKILL.md` — read whole.
- `foundations/decisions.md:5024-5078` (D-27), `foundations/invariants.md:319-342` (`icon-file-content`,
  `icon-credits`), `foundations/part_map.md:1-34` (`browser-view`) — read whole.
- Foundation entries rows 20–22 — read whole (the two facts and `icon-credits`).
- `src/browser/view/credits.ts` — read in the diff only (the changed lines and their context), not
  whole; the change adds two entries to a data table and three comments.
- `tests/invariants/test_icon_credits.py` — read lines 1–122 and the grep hits named above, not whole.

## Searches not found or unclear

- none
