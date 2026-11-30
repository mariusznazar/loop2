PASS 650a7ecc01f8f03c0dcd23568ca0262dd87cd1d9

# Review of Slice 2 — five icons from game-icons.net with their credits

Range reviewed: `64c0c8fa..650a7ecc` on `task/kamien-i-tluk` (one commit, `650a7ecc`); `git rev-parse HEAD` in the worktree is `650a7ecc01f8f03c0dcd23568ca0262dd87cd1d9`, the head given. Diff computed with `git diff 64c0c8fa..650a7ecc` and `git log 64c0c8fa..650a7ecc`: eight files, all in the slice's *Change*.

Trust boundary (answer "yes" at start): `assets/icons/**`. Reviewed for crafted input at that boundary.

## Findings

### Critical

none

### Important

none

### Minor

none

## What was checked, claim by claim

- **Origin of the five SVG files (trust boundary).** I fetched `lorc/rock.svg`, `delapouite/rope-coil.svg`, `delapouite/wood-club.svg`, `lorc/fox-head.svg`, `lorc/auto-repair.svg` and `license.txt` from `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/` (the `ICON_SOURCE_COMMIT` of `src/browser/view/credits.ts:21`); all answered 200. Each committed blob (`git show 650a7ecc:assets/icons/<name>.svg`) equals, byte for byte, its source with the first path `<path d="M0 0h512v512H0z"/>` removed, `fill="#fff"` changed to `fill="#f4f4f5"` and a trailing newline stripped. The same transformation applied to the sources of two files copied before (`gloves.svg`, `wolf-head.svg`) gives their committed bytes too, so the five files were changed "as the files copied before were", as the Goal asks. Probe: `.runs/task-cycles/kamien-i-tluk/reports/review-2-probe-source-compare.py`, result `.runs/task-cycles/kamien-i-tluk/reports/review-2-probe-source-compare.txt` (all seven `equal=True`, no CR, no byte above 127, one path each).
- **Crafted input in the files (`icon-file-content`, D-27 "holds nothing that runs and refers to nothing outside itself").** Each file is exactly `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="#f4f4f5" d="…"/></svg>`; the `d` value of each holds only SVG path commands, digits, `.`, `,`, `-`, `e` and spaces (checked by a pattern over the committed blobs: no stray character in any of the five). No `script`, `foreignObject`, `on*` attribute, `href`, `url(`, `@import`, DOCTYPE, entity or processing instruction; the one namespace is SVG. `tests/invariants/test_icon_file_content.py` and the untrusted-input case of `tests/view/icons.test.mjs` pass over them.
- **Credits rows (`src/browser/view/credits.ts:210-234`).** Authors: the licence file at the pinned commit lists "Lorc, http://lorcblog.blogspot.com" and "Delapouite, http://delapouite.com" as folder contributors, and the folders of the sources are `lorc` (rock, fox-head, auto-repair) and `delapouite` (rope-coil, wood-club) — the rows say the same. Pages: each `https://game-icons.net/1x1/<folder>/<name>.html` answered 200 on 2026-11-29, its heading is the title the foundation fact gives ("Rock icon", "Rope coil icon", "Wood club icon", "Fox head icon", "Auto repair icon") and its `rel="author"` link names the same author. `changes: CHANGES` ("zmienione (bez tła, jasny kolor)") is true of the change made.
- **Titles in the two test tables** (`tests/invariants/test_icon_credits.py:134-138`, `tests/view/icons.test.mjs:184-188`) match the environment facts `game-icons-rock-title` … `game-icons-auto-repair-title` (`foundations/environment_facts.md:253-281`) letter for letter; the comment above `TITLES` names the five facts, which `icon-credits` lists under *Rests on* (`foundations/invariants.md:338`).
- **`AUTHORS` entries** (`tests/invariants/test_icon_credits.py:92-96`, the reach the orchestrator named in note 2): the values are grounded in the foundation (the title facts say "Lorc's icon `rock`", "Delapouite's icon `rope-coil`" and so on, and `game-icons-licence` quotes the licence's contributors). The entries make the check stricter for the five files (the author named in the credit's text and the page under that author's folder) and weaken nothing; no finding. It stays inside the *Change* file.
- **Tests as protection.** The changed tests only add rows to tables of expected values taken from the foundation; no assertion was weakened or removed (testing.md, *Changing an existing test*). `icons.test.mjs` "each icon file has a credit with an author and the source commit" iterates every file of `assets/icons/`, so it would fail if one of the five lost its row (the executor's failing run before the rows, `AssertionError: auto-repair.svg`, fits this). No code of the product was changed for a test (WAY-409): the slice adds data rows only.
- **No change in what a user sees.** `creditLines` in `src/browser/view/credit-lines.ts:73-100` lists credits only for icons the data names, and no data names the five icons yet, so the section of credits and every screen are unchanged; the executor's judgment that no walk was needed agrees with the change.
- **Styleguide (orchestrator's note 1).** I read `guidelines/styleguide-browser-view.md` whole. What bears on the five files: rule *No value in place of a design token* exempts "treść pliku ikony w `assets/icons/`" and says an icon is drawn one way only, as a mask taking the colour of the text beside it or `text-strong` where none stands (D-43); so the fill `#f4f4f5` inside the file is no token value and does not reach the screen's colour. The section „Autorzy grafiki” has its rules in `src/browser/credits.css`, which the slice does not touch. Nothing else of the styleguide reaches four constant SVG files and a table of credits; the colour and background rule the Goal names is held by the test "every icon file is a light shape without a background", which passes.
- **Coding guidelines.** `guidelines/coding.md` (read whole): linter and formatter pass on the changed TS/JS files; `test_quality_invariants.py` passes (it covers the Python file's Ruff rules and format). `src/browser/view/credits.ts` is 251 lines, far below the file threshold of D-425. `guidelines/coding-browser-module.md` (read whole): the rule *Nazwy treści z danych* (D-18) forbids writing names of maps, resources, items and archetypes outside data files; the keys of `ICON_CREDITS` are icon file names, the same kind every earlier row uses, not content identifiers — no finding. No reserved choice (language, library, store, place to run) is taken.
- **Own-work check of the executor.** It names the two places where the slice is weakest — the files being the source's shape unchanged apart from background and colour, and the author and title of each credit — and its checks (byte comparison with the source, the licence file, the facts) would catch either unmet; my independent probe reached the same result.

## Declined to judge

- `tests/invariants/test_icon_credits.py::test_credits_section_credits_each_icon_file` fails at this head for exactly the five new files ("the section shows no credit with its page on game-icons.net"), so the invariant `icon-credits` (marked `Violated: no`) does not hold for the tree at this slice's head — set aside: the slice's *Goal* announces this failure until Slices 3, 15 and 18 name the icons, and Slice 18 holds the test.
- `python -B .the-way/elements/common/foundation_check.py` exits 1 with six D-145 quotation errors in `tests/sim/*.test.mjs` — set aside: the same errors stand on the slice's base (orchestrator's note 3), in files outside this slice; later slices own them.
- `AUTHORS` in `tests/invariants/test_icon_credits.py` has no entry for `bear-head.svg`, though `TITLES` has one — set aside: pre-existing, outside this slice's range and task.

## Checks run (from the worktree root, on `650a7ecc`)

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 | 45 tests, 45 pass |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm run typecheck` | 0 | |
| `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | |
| `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 6 errors, all "the quotation stands in no binding sentence of `D-145`" at `tests/sim/combat.test.mjs:46`, `tests/sim/encounters.test.mjs:373`, `tests/sim/gear-combat-wear.test.mjs:154`, `tests/sim/gear-combat.test.mjs:63`, `:80`, `:219` — same as on the base, not this slice's |
| `npm test -- tests/invariants/test_icon_credits.py` (beyond the *Checks*, for the Goal's announcement) | 1 | 3 tests, 1 failure: exactly the five announced violations for `auto-repair.svg`, `fox-head.svg`, `rock.svg`, `rope-coil.svg`, `wood-club.svg`; both control cases pass |
| Manual: fetch of the five sources and `license.txt` at `ICON_SOURCE_COMMIT`, byte comparison with the committed blobs (probe in `reports/`) | — | all equal after the background removed and the fill changed |
| Manual: `curl` of the five game-icons.net pages | — | 200 each; `<h1>` title and `rel="author"` name as the facts and the rows give |
| Manual: character set of each `d` attribute | — | path commands and numbers only |

Not run: `tests/invariants/test_loop2_container_icons.py` and `tests/deploy/test_loop2_image_icons.py`, which read every file of `assets/icons/` into the built container image — they need the Docker daemon and are the cycle's full run, not a focused check of this slice; the build copies every `*.svg` without change, so the five files reach the image as the others do. Mutation testing does not apply: no file of `simulation` changed. The full `npm test` was not run, as the handoff gives.

## Reaches beyond the dispatch

- `foundations/environment_facts.md:71-76` (`game-icons-licence`) and `:225-281` (the title facts) — to ground the authors and titles.
- `src/browser/view/credit-lines.ts` — to judge whether the new rows change the section of credits (they do not).
- `tests/invariants/test_icon_file_content.py` (whole) — the invariant test of the trust boundary.
- `foundations/decisions.md` D-425 (by search, `:854-866`) — the size threshold for `credits.ts`.
- Network: `raw.githubusercontent.com/game-icons/icons/82d94881…/` (five sources, two earlier sources for control, `license.txt`) and the five pages on `game-icons.net` — the origin check the orchestrator asked for in note 4.

## Working copies

- `.runs/review-2/` (the downloaded sources, the licence, the probe script, its output and the checks log): removed by its full path. No worktree was made. Kept in `reports/` for the evidence: `.runs/task-cycles/kamien-i-tluk/reports/review-2-probe-source-compare.py` and `.runs/task-cycles/kamien-i-tluk/reports/review-2-probe-source-compare.txt`. `git status --short` of the reviewed worktree is empty after the review.

## Unread material

none — the guideline files of the *Read* (`guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`) were read whole; `foundations/part_map.md:1-34`, D-27 (`foundations/decisions.md:4980-5034`), `icon-file-content` and `icon-credits` (`foundations/invariants.md:319-341`), the five title facts, and the three passages of the task as the handoff carries them word for word, were read. The file `task-frozen.md` itself was not opened beyond the passages the handoff copies.

## Searches not found or unclear

none
