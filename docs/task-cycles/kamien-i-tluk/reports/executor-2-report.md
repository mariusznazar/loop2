# Executor 2 report — Slice 2, five icons from game-icons.net with their credits

**Status:** done with concerns (two items left failing or failing on the base, both announced or outside the slice; see Checks and Concerns).

## Commit

- `650a7ecc` on `task/kamien-i-tluk` (base `64c0c8fa9f6392a4096c13b94729f3cbb0b08fda`): `feat: :sparkles: add the game-icons.net icons rock, rope-coil, wood-club, fox-head and auto-repair, taken from the source commit with no background and drawn light, each with its credit and its title in the two tables of the tests (D-27)`. Committed by path; nothing pushed.

## Files changed (added / removed lines)

| File | + | - |
|---|---|---|
| `assets/icons/rock.svg` | 1 | 0 |
| `assets/icons/rope-coil.svg` | 1 | 0 |
| `assets/icons/wood-club.svg` | 1 | 0 |
| `assets/icons/fox-head.svg` | 1 | 0 |
| `assets/icons/auto-repair.svg` | 1 | 0 |
| `src/browser/view/credits.ts` | 25 | 0 |
| `tests/invariants/test_icon_credits.py` | 13 | 2 |
| `tests/view/icons.test.mjs` | 5 | 0 |

## What was done

- Fetched `lorc/rock.svg`, `delapouite/rope-coil.svg`, `delapouite/wood-club.svg`, `lorc/fox-head.svg`, `lorc/auto-repair.svg` and `license.txt` from `raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/` (the commit `ICON_SOURCE_COMMIT` of `src/browser/view/credits.ts`); all returned 200. The licence file at that commit lists the folder contributors "Lorc, http://lorcblog.blogspot.com" and "Delapouite, http://delapouite.com", so the authors are "Lorc" (rock, fox-head, auto-repair) and "Delapouite" (rope-coil, wood-club), which are also the folders the pages' addresses use.
- Changed each file as the copies before it were: removed the first path (the black background `M0 0h512v512H0z`) and changed the shape's `fill="#fff"` to `fill="#f4f4f5"`; kept attribute order (`fill` before `d`) and the shape of the earlier files (one line, no trailing newline; the source `rope-coil.svg` carried a trailing newline, which I dropped to match the files before it). Each result has one `svg` element, one `path` element, attributes `xmlns`, `viewBox`, `fill`, `d` only. Checked by script that the `d` of each new file equals the `d` of the second path of its source, byte for byte.
- `src/browser/view/credits.ts`: five rows in `ICON_CREDITS` (`rock`, `rope-coil`, `wood-club`, `fox-head`, `auto-repair`), each with author, game-icons.net page `https://game-icons.net/1x1/<folder>/<name>.html` and `changes: CHANGES`.
- `tests/view/icons.test.mjs`: five titles in `TITLES` ("Rock icon", "Rope coil icon", "Wood club icon", "Fox head icon", "Auto repair icon"), as the five `game-icons-*-title` environment facts give them.
- `tests/invariants/test_icon_credits.py`: five titles in `TITLES` as above, five authors in `AUTHORS` (the table the check holds for the author of each file), the comment above `TITLES` names the five new facts.

## Checks (command and exit code)

Failing run first (test written first, expected reason): `npm test -- tests/view/icons.test.mjs` after the five files were added and git-added and the `TITLES` entries added, before the rows of `ICON_CREDITS` — exit 1; `each icon file has a credit with an author and the source commit` failed with `AssertionError: auto-repair.svg` (`ICON_CREDITS["auto-repair"]` undefined), 44 of 45 passed. The untrusted-input test and the light-shape test already passed for the five files.

After the rows were added:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 | all 45 pass |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | |
| `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 6 errors, all of the form "the quotation stands in no binding sentence of `D-145`" in `tests/sim/combat.test.mjs:46`, `tests/sim/encounters.test.mjs:373`, `tests/sim/gear-combat-wear.test.mjs:154`, `tests/sim/gear-combat.test.mjs:63`, `:80`, `:219`. Not caused by this slice: same 6 errors, same exit 1, on the slice's base (`64c0c8fa`, measured in a worktree of it with `.the-way` copied in). Files outside my *Change*, so not repaired. |
| `npm test -- tests/invariants/test_icon_credits.py` (not in my *Checks*, run for the Goal's statement) | 1 | `test_credits_section_credits_each_icon_file` fails with exactly five violations, "`<file>`: the section shows no credit with its page on game-icons.net" for `auto-repair.svg`, `fox-head.svg`, `rock.svg`, `rope-coil.svg`, `wood-club.svg`; the two control tests pass. This is the failure the Goal announces: no data names the icons yet, so the section does not credit them; Slices 3, 15 and 18 name them and Slice 18 holds this test in its *Checks*. On the base the test passed (no new file existed), so this failure is the announced one, not a surprise. |

## Own-work check (section 3)

- Requirement most likely unmet: "each file passes the untrusted-input rule and the colour/background rule" and "each file is the source's shape unchanged apart from background and colour". Checks: (1) the `d` of each new file compared with the source's byte for byte (all five equal); (2) `icons.test.mjs` "every icon file passes the untrusted-input rules" and "every icon file is a light shape without a background" pass over the five files; (3) `test_icon_file_content.py` passes (it reads the tracked files, run after `git add`). Result: all hold.
- Second likely miss: a wrong author or title in the credit. Checked author against the licence file at the pinned commit (folder = contributor name) and titles against the facts `game-icons-*-title` in `foundations/environment_facts.md`; the credit's text itself is not checkable by the invariant until Slice 18 names the icons, so for now the table entries in the two tests and the credits rows agree by construction (the rendering test `each line of the section holds ...` iterates the data-named icons only).

## Walkthrough

The change alters no behaviour a user sees in the running product yet: the five icon files and their credit rows are not named by any data, so no screen draws them and the section of credits does not list them until Slices 3, 15 and 18 name them. No walk done.

## Reaches beyond the dispatch

- `tests/invariants/test_icon_credits.py` `AUTHORS` table: the plan's *Change* names the test file and the "tables of titles"; I also added the five authors to `AUTHORS` in the same file, as the check's docstring says the files written out there are held to the author named. Without them the check would hold the new files to the folder name only. Low cost, same file.
- Read of the licence file `license.txt` of the source repository at the pinned commit (network), to name the author of the folder.
- No foundation file read beyond the dispatch's list, other than `foundations/environment_facts.md:245-285` (the five title facts) and `foundations/invariants.md:315-345` (found by content; ranges in the plan were 319-341).

## Choices

- Dropped the trailing newline of `rope-coil.svg` to match the files before it (all end with `</svg>` and no newline). Rejected: keeping it (every other icon file has none; no check cares). Cost if wrong: none observable.
- Put the five rows after `gloves` in `ICON_CREDITS` and the five titles after `gloves` in the tables (the order of the data's introduction is not constrained by any test).

## Concerns

- `foundation_check.py` reports 6 errors (D-145 quotations in sim tests) on the base and on the branch after this slice; the foundation step changed D-145 and the `decision:` lines of those tests follow in a later slice per the plan. Not mine to fix; named so the orchestrator sees that the foundation check does not pass at this point.
- `test_icon_credits.py::test_credits_section_credits_each_icon_file` fails for the five files until the data name them (announced in the Goal).

## Working copies

- `.runs/executor-2/` (the downloaded sources, the licence copy, the convert script and run outputs) and the worktree of the base at `.runs/executor-2/base`: the worktree removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs/executor-2/` removed before return.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole (2118 lines); searched it for "icon", "credit" and "Autorzy" (4 occurrences), found nothing that bears on a constant table of credits and four SVG files, and the slice touches no screen. `guidelines/coding.md`: read the first ~150 of 416 lines (the kinds-of-code table and the linter and formatter rules, which are what a table of constants and its tests touch); the rest (dependency audit and further rules) not read. `guidelines/testing.md`: read whole. `guidelines/coding-browser-module.md`: read whole. `foundations/part_map.md:3-32`: read lines 1-45. `foundations/decisions.md` D-27: read whole. The frozen task passages (To do 4, 8, 11): read as copied into the handoff, the file `task-frozen.md` itself not opened.

## Searches not found or unclear

- none
