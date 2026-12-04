PASS 4b55db60bca6af54a451e46e9c66c3a1b0715fd3

# Review — slice 20 of the task katalog-przedmiotow, the icons of the clothing and the shield

- Range: `16f5961f..4b55db60bca6af54a451e46e9c66c3a1b0715fd3`, one commit, `4b55db60`; `git rev-parse HEAD` of the worktree is the head given.
- Files: the six icon files `assets/icons/{winter-hat,poncho,trousers,leather-vest,fur-shirt,tribal-shield}.svg`, `src/browser/view/credits.ts` (+30), `tests/invariants/test_icon_credits.py` (+15 −1), `tests/view/icons.test.mjs` (+6). Exactly the slice's *Change*; nothing else.

## Findings

### Critical

None.

### Important

None.

### Minor

None.

## What was checked, and what it showed

Trust boundary `assets/icons/**` (files from outside), each of the six files read as crafted input:

- Each file is one line: an `svg` element with only `xmlns="http://www.w3.org/2000/svg"` and `viewBox="0 0 512 512"`, and one `path` element with only `fill="#f4f4f5"` and `d`. No `script`, `foreignObject`, `style`, event attribute, `href`, `url(`, `data:`, `http(s):` other than the SVG namespace, DOCTYPE or entity. The `d` values hold only path commands and numbers.
- Each file equals, byte for byte, its source at the commit `ICON_SOURCE_COMMIT` names (`82d948812bfe3f269ef8f731dcdb07b08160edc4`), `https://raw.githubusercontent.com/game-icons/icons/<commit>/<folder>/<name>.svg`, with the background path `<path d="M0 0h512v512H0z"/>` removed and `fill="#fff"` replaced by `fill="#f4f4f5"`, and no trailing newline, as in the source. Folders: delapouite for winter-hat, poncho, fur-shirt and tribal-shield; lorc for trousers and leather-vest. The sources hold no other element or attribute (svg, path; xmlns, viewBox, d, fill). This is the preparation of slice 13 (compared with `git show 6043804a:assets/icons/log.svg`), so the credits' change text `zmienione (bez tła, jasny kolor)` (`CHANGES`) is true of each file.
- Licence: `license.txt` of the source at the same commit gives CC BY 3.0 for all icons except the two contributors it marks CC0 (Viscious Speed, Zeromancer); Lorc and Delapouite are under CC BY 3.0, so the credits' licence is right. This agrees with the fact `game-icons-licence`.
- Credits against the facts: each new entry of `ICON_CREDITS` (`src/browser/view/credits.ts:327-356`) names the author of the folder (Delapouite or Lorc, as the other entries write them) and the page `https://game-icons.net/1x1/<folder>/<name>.html` that the fact `game-icons-<name>-title` gives (`foundations/environment_facts.md:385-420`). The titles in `TITLES` of `tests/invariants/test_icon_credits.py:189-194` and of `tests/view/icons.test.mjs:207-212` are word for word the headings the six facts quote ("Winter hat icon", "Poncho icon", "Trousers icon", "Leather vest icon", "Fur shirt icon", "Tribal shield icon"), and the authors in `AUTHORS` (`tests/invariants/test_icon_credits.py:115-120`) match the folders. The comment over `TITLES` names the six new facts. The *Rests on* of `icon-credits` (`foundations/invariants.md:338`) already names the six facts.

Against the task and the plan:

- Task point 3 asks for each new item an icon from game-icons.net in `assets/icons/` with a line in the section of credits (D-27). This slice gives the icons and their credits; the line in the section comes only from a data row that names the icon (`src/browser/view/credit-lines.ts` reads `ICON_CREDITS[named.icon]` for the icons the data names), which slice 21 adds, as the slice's *Goal* says. No file of `src/` names the six icons outside `credits.ts` (search of the six names in `src/`, positive control: it finds `credits.ts`).
- Nothing beyond the slice is added: no data row, no change of the section, no new rule or role.

Against the foundation: `icon-file-content` holds for the six files (test below). `icon-credits` is not yet met for them — the section has no line for the six files until slice 21 — which the slice's *Goal* announces and the handoff confirms; see Declined to judge. The changed invariant tests: `tests/invariants/test_icon_credits.py` (invariant `icon-credits`), only its tables `AUTHORS` and `TITLES` and the comment over `TITLES` grow by the six files; no assertion is changed or weakened. `tests/view/icons.test.mjs` gains six rows of its `TITLES`; no assertion is changed.

Against the guidelines read: the content of a file in `assets/icons/` is exempt from the rule "No value in place of a design token" (`guidelines/styleguide-browser-view.md`, and `src/browser/AGENTS.md`), so `#f4f4f5` in the files is allowed; `credits.ts` writes no colour or length. The rule "Nazwy treści z danych" of `guidelines/coding-browser-module.md` concerns names and identifiers of maps, resources, items and archetypes; `ICON_CREDITS` keys are icon file names, as every existing entry. Formatting and lint pass (checks below). The testing rule "Changing an existing test" is kept: only rows are added. The trust-boundary row of `guidelines/testing.md` for `assets/icons/` (`icon-file-content`, `tests/invariants/test_icon_file_content.py`) is kept and passes.

Code that passes a test without meeting the requirement: none. The change holds no branch or value made for a test's input; the tables added to the tests come from the facts, not from the code under test.

The executor's report, as claims:

- The icon files' preparation, the checks and their exits, and the failure of `test_credits_section_credits_each_icon_file` naming the six files: confirmed by my own runs.
- Its note that `tests/view/icons.test.mjs` does not fail, contrary to the handoff's expectation, is true: its section cases count the data rows (`NAMED`), and the case "each icon file has a credit with an author and the source commit" passes because the six files have credits now.
- Own-work check: it names the weakest requirement, the line of the section for each icon file, and the check it ran catches that requirement unmet (the case fails by name). Fit.
- Walk: it judges that the change alters no behaviour a user sees, as no data row names the six icons and the section draws its lines from the data; this agrees with the code (`credit-lines.ts`) and the search above. No screenshot among the commits.

## Declined to judge

- That `tests/invariants/test_icon_credits.py` case `test_credits_section_credits_each_icon_file` fails after this slice, and that `icon-credits` stands unmet for the six files: the plan's section of slice 20 announces it until slice 21, so whether it passes again is for the review of slice 21 and of the whole change, not this slice.
- Whether the six title facts are true of game-icons.net (heading, archived copy): the facts were written by the foundation step, commits `81bfa931..c8bbbed1`, outside this range; I checked only that the credits and the tests quote them.
- Whether each icon suits its item (for example `poncho` for kaftan z włókna): settled by Choice C5 and Foundation entries row 1 before this slice; the icon of each row is set in slice 21.

## Checks run

All from the worktree root, in the foreground, one file per call.

| Check | Command | Exit | Result |
|---|---|---|---|
| Icon file content (slice's check) | `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests, OK |
| Icon view tests | `npm test -- tests/view/icons.test.mjs` | 0 | 47 pass, 0 fail |
| Icon credits | `npm test -- tests/invariants/test_icon_credits.py` | 1 | 3 tests, 1 failure: `test_credits_section_credits_each_icon_file`, naming the six new files as "the section shows no credit with its page on game-icons.net" — announced by the plan until slice 21 |
| Foundation check (slice's check) | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Prettier | `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | all formatted |
| ESLint | `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | no report |
| Ruff format | `ruff format --no-cache --config ruff.toml --check tests/invariants/test_icon_credits.py` | 0 | already formatted (ruff 0.17.1, the version `requirements-quality.txt` pins, run from the venv of the main checkout `.runs/quality-venv`, since the worktree has none) |
| Ruff lint | `ruff check --no-cache --config ruff.toml tests/invariants/test_icon_credits.py` | 0 | all checks passed |
| Source comparison (manual probe) | downloaded the six sources and `license.txt` at the commit `82d94881…` with `curl -sS -f -A curl`, the URL alone; ran `python -I -B compare.py` from outside the download directory; the script is kept as `.runs/task-cycles/katalog-przedmiotow/reports/review-20-compare.py` (its paths point at the removed download directory `.runs/review-20/src/`) | 0 | each prepared file equals its transformed source; sources hold only svg and path, attributes xmlns, viewBox, d, fill |
| Licence exceptions (manual) | `grep -i -E "cc0\|<six names>"` on the downloaded `license.txt` | — | only Viscious Speed and Zeromancer are CC0; none of the six named |

Not run: the full `npm test`, which the handoff forbids in this cycle; the cycle's own run before the request covers it. Other test files were not run; the six files are read by `icon-file-content`, `tests/view/icons.test.mjs` and `test_icon_credits.py`, all run.

## Reaches beyond the dispatch

- `tests/view/icons.test.mjs:1-150` and `:200-310`, and a search of its `test(` names: how the file checks icon files and uses `TITLES` and `ICON_CREDITS`, to judge the added rows and the executor's note on the expected failure.
- `tests/invariants/test_icon_credits.py:1-70` and `:290-485`: how `AUTHORS` and `TITLES` enter the check, to judge the added rows.
- `src/browser/view/credits.ts`, a search for `ICON_SOURCE_COMMIT`, `CHANGES` and the authors' spelling: that the new entries follow the existing ones.
- `git show 6043804a` (stat and `assets/icons/log.svg`): the preparation of slice 13 the handoff names.
- A search of the six names in `src/`: that no data row names them yet (the walk's claim).
- `license.txt` of game-icons/icons at the commit `82d94881…`: the licence of the six authors.

## Working copies

- `.runs/review-20/` of the worktree (`.runs/review-20/`): the downloaded sources and `license.txt` in `src/`, the script `compare.py`, the logs of the checks. Removed by its full path; `.runs/` no longer holds it. The script is kept beside this report as `review-20-compare.py`.
- No worktree of a commit was made: the checks needed no file changed, so they ran in the reviewed worktree; `git status --short` stays empty. The build output `dist/` that `npm test` makes by itself is the product's own and not a working copy.

## Unread material

none

## Searches not found or unclear

- The handoff expected the cases of `tests/view/icons.test.mjs` that want a line of the section for every icon file to fail until slice 21; no such case fails, as its section cases count the data rows, not the icon files. Only `tests/invariants/test_icon_credits.py` asks for a line per icon file.
- The worktree has no `.runs/quality-venv`, so Ruff ran from the main checkout's venv, at the pinned version.
