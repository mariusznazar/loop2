PASS 983b2c119b617a10fd05f7b5efd3500c61d0e164

# Review of slice 16 — The icons of the loot and the weapons

Range `d8c823cd..983b2c119b617a10fd05f7b5efd3500c61d0e164`, one commit (`983b2c11`). `git rev-parse HEAD` in the worktree is `983b2c119b617a10fd05f7b5efd3500c61d0e164`, the head given; the tree is clean (`git status --porcelain --untracked-files=no` empty).

Counts: blocking 0 · Minor 0 · out of scope 1.

## Findings

### Critical

None.

### Important

None within the slice.

### Minor

None.

### Out of scope (outside the reviewed range)

1. **`tests/view/icons.test.mjs:346` is not in Prettier's format; the gate's `prettier-source-format` test fails on it.** Graded Important, out of scope for this review: the line comes from slice 14 (commit `66da491a`, by `git blame -L 346,346 983b2c11 -- tests/view/icons.test.mjs`), before the base of this range, and this slice's six added lines of the same file are formatted. Evidence: `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore src/browser/view/credits.ts tests/view/icons.test.mjs` (the flags of `PRETTIER_FLAGS`, `tests/quality/test_quality_invariants.py:28`) exits 1 and names `tests/view/icons.test.mjs`; the same check on the file's content at the base `d8c823cd` and at the head both exit 1; Prettier's output differs at one place, line 346, which it wants as:

   ```js
     const bandageAt = ITEM_ICONS.findIndex(
       (item) => item.icon === "first-aid-kit",
     );
   ```

   Why it matters: the pattern `tests/**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}` (`tests/quality/test_quality_invariants.py:22`) covers the file, so `test_prettier_source_format` (`tests/quality/test_quality_invariants.py:161`, invariant `prettier-source-format`, guideline rule "Formatter" of `guidelines/coding.md`) fails in the full run before the request. It belongs to the fix of slice 14 or to the whole-change review.

## Against the trust boundary `assets/icons/**`

Each of the six files was compared with its source at the commit `ICON_SOURCE_COMMIT` gives (`82d948812bfe3f269ef8f731dcdb07b08160edc4`, `src/browser/view/credits.ts:21`), downloaded from `https://raw.githubusercontent.com/game-icons/icons/<commit>/<folder>/<name>.svg` into a directory of its own, with nothing about the project in the request:

| File | Source | Byte-equal to the source with its background path `<path d="M0 0h512v512H0z"/>` removed and `fill="#fff"` changed to `fill="#f4f4f5"` | Elements | Attributes |
|---|---|---|---|---|
| `assets/icons/animal-hide.svg` | `delapouite/animal-hide.svg` | yes | `svg`, `path` | `xmlns`, `viewBox`, `fill`, `d` |
| `assets/icons/saber-tooth.svg` | `lorc/saber-tooth.svg` | yes | `svg`, `path` | same |
| `assets/icons/paw.svg` | `lorc/paw.svg` | yes | `svg`, `path` | same |
| `assets/icons/plain-dagger.svg` | `lorc/plain-dagger.svg` | yes | `svg`, `path` | same |
| `assets/icons/stone-spear.svg` | `lorc/stone-spear.svg` | yes | `svg`, `path` | same |
| `assets/icons/bone-knife.svg` | `lorc/bone-knife.svg` | yes | `svg`, `path` | same |

Each source held exactly two paths, the background and the shape. `xmlns` is the SVG namespace, `http://www.w3.org/2000/svg`. A search of the six files for `<!`, `<?`, `&`, `url(`, `href`, `style` and `on…=` found nothing (positive control: `viewBox="0 0 512 512"` found once in each of the six). So no script, no `foreignObject`, no event handler, no reference outside the file, no DOCTYPE or entity. The form is the same as `assets/icons/log.svg` of slice 13: one `path` with `fill="#f4f4f5"`, no newline at the end, no eol attribute. The probe script is kept as `.runs/task-cycles/katalog-przedmiotow/reports/review-16-compare.py`.

Credits (`src/browser/view/credits.ts:297-326`), each compared with its fact:

- author: Delapouite for `animal-hide` (folder `delapouite`), Lorc for the other five (folder `lorc`). The source files lie in these folders at the commit, and the fact `game-icons-licence` names both contributors under CC BY 3.0.
- page: `https://game-icons.net/1x1/<folder>/<name>.html`, the page each fact `game-icons-<name>-title` names.
- title, in the two test tables (`tests/invariants/test_icon_credits.py:175-180`, `tests/view/icons.test.mjs:201-206`): "Animal hide icon", "Saber tooth icon", "Paw icon", "Plain dagger icon", "Stone spear icon", "Bone knife icon". Each is word for word the heading its fact quotes (`foundations/environment_facts.md:355-384`, `:421-426`).
- licence: `ICON_LICENCE` CC BY 3.0, shared.
- change: `CHANGES`, "zmienione (bez tła, jasny kolor)". It is true of the files, because the background was removed and the shape drawn in #f4f4f5.

`icon-file-content` holds for the six files, and its test passes (below). The rule of `guidelines/testing.md` "Trust boundaries", row `assets/icons/`, needs no new test: another SVG file of the same kind does not change the boundary.

## Against the task, the foundation and the guidelines

- Task point 3 (`task.md:42`) asks that each new item have an icon from game-icons.net in `assets/icons/` with an entry in the credits section (D-27). This slice brings the six icons and their credit entries. The line in the section comes with the rows of slice 17, as the slice's Goal says.
- Foundation row 1 of the plan: the six files are the ones its facts name. The slice writes no foundation entry and changes no invariant test's assertion. The two test tables gain rows; nothing is weakened (the rule "Changing an existing test").
- The rule "Where the expected value comes from": the titles come from foundation facts, and the authors from the folders and the licence fact.
- The rule "No value in place of a design token" exempts the content of an icon file in `assets/icons/`, so `#f4f4f5` in the SVG is not a design-token violation.
- `guidelines/coding-browser-module.md` "Nazwy treści z danych": `credits.ts` keeps its existing shape, keyed by icon file name, as the 41 entries before it do.
- Reserved choices: none taken.
- Formatting of the slice's code: Prettier passes `src/browser/view/credits.ts`. Ruff 0.17.1 (the version `requirements-quality.txt` pins) formats and checks `tests/invariants/test_icon_credits.py` clean. For `tests/view/icons.test.mjs`, see the out-of-scope finding.
- Code that passes a test without meeting the requirement: none. The change adds data entries only.

The executor's claims, checked:

- Six files prepared as in slice 13: confirmed by byte comparison.
- `test_icon_file_content.py` passes: confirmed.
- `test_icon_credits.py` fails with only the six files: confirmed.
- `icons.test.mjs` 47 of 47: confirmed.
- `foundation_check.py` 0 errors: confirmed.
- "only the Python file fails, not the browser one": confirmed. The browser cases iterate over `NAMED`, the items of the data (`tests/view/icons.test.mjs:570-578`), and over `ICON_CREDITS` for each file (`:554-555`), which the slice filled.
- Own-work check and walkthrough: they fit. The slice changes nothing a user sees, because the section draws one line per data row and no row names these icons yet.

## Declined to judge

- The failure of `test_credits_section_credits_each_icon_file` at this head. It means `icon-credits` is unmet for the six files. The slice's Goal plans this failure until slice 17, so whether slice 17 restores the invariant belongs to the review of slice 17 or of the whole change.
- Whether each icon fits its thing well (for example `paw` for the bear's fur). The icons were chosen in the foundation step (plan row 1, Choice C5, with the orchestrator's replacement of `shirt` and `wool`), not in this slice.
- Whether the live pages on game-icons.net still carry the headings the facts quote. The facts record them with archived copies. I compared the credits with the facts and the files with the source at the commit, not with the live pages.

## Checks run

- `npm test -- tests/invariants/test_icon_file_content.py`: exit 0, 2 tests, OK.
- `npm test -- tests/invariants/test_icon_credits.py`: exit 1, 3 tests, 1 failure, `test_credits_section_credits_each_icon_file`. It names exactly `animal-hide.svg`, `bone-knife.svg`, `paw.svg`, `plain-dagger.svg`, `saber-tooth.svg` and `stone-spear.svg`, each with "the section shows no credit with its page on game-icons.net". This is the failure the slice announces; the executor reports the base passing.
- `npm test -- tests/view/icons.test.mjs`: exit 0, 47 tests, 47 pass. It ran twice: my first filter of the output printed no summary lines, so I ran it again to read the summary. Both runs exited 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore src/browser/view/credits.ts tests/view/icons.test.mjs`: exit 1, on `tests/view/icons.test.mjs` only (out-of-scope finding). The same check on `git show <commit>:tests/view/icons.test.mjs` through `--stdin-filepath`: exit 1 at `d8c823cd` and at `983b2c11`.
- `ruff format --config ruff.toml --check tests/invariants/test_icon_credits.py`: exit 0. `ruff check --config ruff.toml --no-cache tests/invariants/test_icon_credits.py`: exit 0. Both used Ruff 0.17.1 from `.runs/quality-venv/Scripts/ruff.exe`.
- Manual check: the byte comparison of the six files with their prepared sources, `python -I -B review-16-compare.py <source dir> <repo> 983b2c11… <names>`, as tabled above; the search for hostile forms with its positive control.
- Not run: the full gate `npm test` with no file, which the handoff forbids; `check_instructions.py`, which is outside the slice's checks.

## Reaches beyond the dispatch

- `src/browser/view/credits.ts:1-30` and `:255-344`: the type of a credit, `CHANGES`, `ICON_SOURCE_COMMIT` and the new entries in their context, to compare the credits.
- `tests/invariants/test_icon_credits.py:1-70` and `:180-470`: what the check reads of `AUTHORS` and `TITLES` and how it fails.
- `tests/view/icons.test.mjs:120-210` and `:520-640`: how `TITLES` and `ICON_CREDITS` are used, to check the executor's claim on which file fails.
- `tests/quality/test_quality_invariants.py:12-31`: the Prettier patterns and flags, to judge whether the unformatted line fails the gate.
- `git blame` of `tests/view/icons.test.mjs:346`: to place the out-of-scope finding.
- The user's rule file for scripts, `a private note of the author`, read before writing the probe.

## Working copies

- `.runs/review-16/` held the six downloaded sources (`source/`), the probe script and the saved output of the credits test. I removed it with `rm -rf` by its full path; `ls` afterwards: no such directory. The probe script is kept as `.runs/task-cycles/katalog-przedmiotow/reports/review-16-compare.py`.
- No git worktree or clone was made. `npm test -- tests/view/icons.test.mjs` rebuilt the ignored `dist/` of the worktree, which is output of the product's own build, and the Python credits test built in its own temporary copy.

## Unread material

none

## Searches not found or unclear

- The worktree has no `.runs/quality-venv`, so Ruff was not found there. I used the one in the main checkout, read-only, at the version `requirements-quality.txt` pins.
- The slice's Goal says that cases of "those two test files" fail until slice 17. Only `tests/invariants/test_icon_credits.py` fails; `tests/view/icons.test.mjs` has no case that asks for a line of the section per icon file. The executor reports the same.
