PASS a5de8861a9cad89c926fe40ab8333a0a3fdceb9a

# Review of slice 13 — The icons of food, fire and healing

Range `e576db65..a5de8861a9cad89c926fe40ab8333a0a3fdceb9a` (commits `6043804a`, `a5de8861`); `git rev-parse HEAD` in the worktree is the head given.

## Findings

### Critical

none

### Important

none

### Minor

1. **The message of commit `6043804a` claims more than the commit holds** (out of the code; history only).
   - Place: commit `6043804a`, message "the icons of food, fire and healing from game-icons.net, light on no background, credited with their titles, authors and pages, and listed in the tests of credits".
   - What is wrong: the commit holds only the six files under `assets/icons/`; the credits in `src/browser/view/credits.ts` and the entries in `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` came in `a5de8861`.
   - Why it matters: a reader of `git log` or of a bisect lands on a commit whose message says the icons are credited and listed, while at that commit `ICON_CREDITS` lacks the six, so `tests/view/icons.test.mjs` case "each icon file has a credit with an author and the source commit" fails there too. Nothing in the head is affected; if the orchestrator squashes the two commits, the point disappears.
   - Evidence: `git show --stat 6043804a` lists six files under `assets/icons/` and nothing else.

## What was checked and what it showed

- **Trust boundary `assets/icons/**`, as crafted input.** Each of the six files is one line: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="#f4f4f5" d="…"/></svg>`. Elements: `svg` and `path` only. Attributes: `xmlns`, `viewBox`, `fill`, `d` only. No script, no `foreignObject`, no `on*` attribute, no `href`, no `url(`, no `style`, no DOCTYPE or entity, no reference outside the file beyond the SVG namespace. Every `d` value holds only path-data characters (commands `MmLlHhVvCcSsQqTtAaZz`, digits, `.`, `,`, `-`, `e`, spaces); no byte outside printable ASCII.
- **Each file is what its credit says.** Downloaded the six sources from `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/delapouite/<name>.svg` (the commit `ICON_SOURCE_COMMIT` gives) into the review's own directory, no project data in the request. Each source holds two `path` elements: the background `<path d="M0 0h512v512H0z"/>` and the shape with `fill="#fff"`. Taking out the background path and changing `#fff` to `#f4f4f5` gives a file byte-identical to the committed one, for each of the six (`cmp` reported no difference). So the shape is the source's, unchanged, and the change the credit states, "zmienione (bez tła, jasny kolor)" (`CHANGES`), is exactly the change made. The download succeeding from the `delapouite/` folder confirms the author folder; `license.txt` at the same commit lists "Delapouite, http://delapouite.com" among contributors under CC BY 3.0, which matches `author: "Delapouite"` and the fact `game-icons-licence`. Pages `https://game-icons.net/1x1/delapouite/<name>.html` follow the folder and name. Titles in `tests/invariants/test_icon_credits.py` `TITLES` and `tests/view/icons.test.mjs` `TITLES` ("Berries bowl icon", "Mushrooms icon", "Log icon", "Primitive torch icon", "Herbs bundle icon", "Arm bandage icon") match the quoted headings of the facts `game-icons-berries-bowl-title` … `game-icons-arm-bandage-title` (`foundations/environment_facts.md:319-354`) letter for letter; I did not fetch game-icons.net pages, the facts being the settled source.
- **Against the task (To do point 3) and the slice's goal.** The slice delivers the icon files and credit data for the six icons the rows of Slice 14 will name; the section line itself, the item rows, names and reveals are Slice 14's and are not missed by this slice. Nothing added that the plan did not ask for.
- **Against the foundation.** `icon-file-content` (`foundations/invariants.md:319-329`): held by the six files. `icon-credits` (`foundations/invariants.md:331-341`): its *Rests on* already names the six title facts; the invariant is not met at the head, because no line of the section credits the six files — the failure the plan announces until Slice 14 (see Checks). No foundation entry is written or changed by this slice; no invariant test's logic is changed — `tests/invariants/test_icon_credits.py` changes only its tables `AUTHORS` and `TITLES` and the comment naming the facts.
- **Against the guidelines.** `guidelines/styleguide-browser-view.md` "No value in place of a design token" exempts the content of an icon file in `assets/icons/`, so `#f4f4f5` in the files is allowed; `credits.ts` holds no colour or length (`src/browser/AGENTS.md`). `guidelines/coding-browser-module.md` "Nazwy treści z danych": `credits.ts` names icon files, not identifiers or names of items, as its existing entries do. `guidelines/coding.md` Formatter and Linter: Prettier and Ruff clean (Checks). Size rule (D-425, thresholds 800 lines a file, 200 a function in `tests/quality/eslint-size-rules.mjs`): `credits.ts` 313 lines, `tests/view/icons.test.mjs` 739 lines, both under. `guidelines/testing.md` "Where the expected value comes from": the new titles and authors come from the foundation's facts and the licence file, not from the code under test. Trust boundaries table, row `assets/icons/`: the existing test `tests/invariants/test_icon_file_content.py` covers the new files without change.
- **Reserved choice:** none taken.
- **Tests.** The added table entries are expected values from the facts; `test_icon_credits.py` flags the six files as uncredited, so its check would catch Slice 14 missing a line; `icons.test.mjs` case "each icon file has a credit with an author and the source commit" would fail if a file had no `ICON_CREDITS` entry. No product code made for a test input.
- **Executor's own-work check and walk.** The requirement it names (light shape, no background, allowed elements only; credit with title, author, page, licence, change) fits where this slice is weakest, the files from outside, and its checks would catch a background, a foreign element or a missing credit. Its judgement that no user sees a change agrees with the code: `CreditsSection` draws a line per data row, and the markup the credits test printed holds no line for any of the six. Its claim that the cases of `tests/view/icons.test.mjs` pass (47 of 47) I confirmed.

## Declined to judge

- `tests/view/icons.test.mjs` stands at 739 lines against the file threshold of 800; Slices 14, 16 and 20 add rows to its tables. Whether those slices bring it over the threshold is theirs to judge, outside this slice.
- Whether each of the six icons shows the thing of its future item (suszona jagoda, grzyb, szczapa, pochodnia, zioło, okład z ziół): settled by the plan's Foundation entries row 1 and the facts written before this slice; not reopened.

## Checks run

All in the worktree root, in the foreground.

1. `npm test -- tests/invariants/test_icon_file_content.py` — exit 0, "Ran 2 tests … OK".
2. `npm test -- tests/invariants/test_icon_credits.py` — exit 1, "Ran 3 tests … FAILED (failures=1)": `test_credits_section_credits_each_icon_file` lists exactly the six new files, each "the section shows no credit with its page on game-icons.net"; no title gap is flagged and the two control cases pass. This is the failure the plan announces until Slice 14; the handoff states the test passes on the base, which I did not re-run.
3. `npm test -- tests/view/icons.test.mjs` — exit 0, 47 tests, 47 pass, 0 fail.
4. `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors". `.the-way` at `a1037baf8e346d9c380299f8d77023628953950d`, the commit the gitlink records.
5. `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` — exit 0.
6. `ruff format --config ruff.toml --check tests/invariants/test_icon_credits.py` — exit 0; `ruff check --config ruff.toml tests/invariants/test_icon_credits.py` — exit 0. Ruff 0.17.1 from the main checkout's `.runs/quality-venv` (`.runs/quality-venv/Scripts/ruff.exe`), the version `requirements-quality.txt` pins; the worktree has no such environment of its own.
7. Manual: download of the six sources and `license.txt` from the pinned commit (`curl -sS -f`, exit 0 each), then for each file `sed` removing the background path and changing `#fff` to `#f4f4f5`, compared by `cmp` with the committed file — identical for all six; `grep` of elements, attributes and path-data characters of the committed files — as stated above.

Not run:

- `tests/deploy/test_loop2_image_icons.py` and `tests/invariants/test_loop2_container_icons.py`: they need Docker and a built image, and this computer is short of memory; they read `assets/icons/` as a directory, so the six files reach them without a list to change. Unverified.
- The full gate (`npm test` with no file): outside this cycle's limits.

## Reaches beyond the dispatch

- `tests/view/icons.test.mjs` read beyond lines 150-200 (lines 1-149, 200-569): to see which cases read the icon files and `ICON_CREDITS`, and why the plan's expected failure of its section cases does not occur.
- `tests/invariants/test_icon_credits.py:1-75`: the docstring and `AUTHORS`, to judge what the changed tables mean to the check.
- `src/browser/view/credits.ts:1-60` and `:290-313`: the header, `CHANGES` and `ICON_SOURCE_COMMIT`, to judge the stated change and the source commit.
- `tests/quality/eslint-size-rules.mjs:1-40`: the thresholds of D-425, for the size rule of `guidelines/coding.md`.
- `.the-way/task-cycle/remarks_check.py:1-80`: the form of this report's last section.

## Working copies

- `.runs/review-13/` held the six downloaded source SVGs and `license.txt` (in `downloads/`) and the logs of checks 1 to 4. Removed with `rm -rf` on that full path; a later `ls` shows it gone. No worktree or clone was made; `git status` of the reviewed worktree is clean.

## Unread material

none — the guideline files `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` read whole; the entries `icon-file-content`, `icon-credits`, `game-icons-licence`, `browser-view` and the six title facts read whole; `tests/view/icons.test.mjs:150-200` read.

## Searches not found or unclear

- The plan's section of Slice 13 says the cases of `tests/view/icons.test.mjs` that want a line of the section of credits for every icon file fail until Slice 14; none does. That file's cases check the section's lines against the hand-written list `NAMED` and check `ICON_CREDITS` for every icon file, so with the credits added they pass (47 of 47); only `tests/invariants/test_icon_credits.py` reads the section for every icon file. The plan's expectation is wrong in that part, not the change.
