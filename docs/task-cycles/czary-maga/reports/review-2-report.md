PASS a506dce8f00566788149ed80345f1d383cbfcec7

# Review of slice 2 of `czary-maga` — the six icon files and their credits

Range `32ea4a97..a506dce8` (one commit, `a506dce8`); `git rev-parse HEAD` is `a506dce8f00566788149ed80345f1d383cbfcec7`. The diff holds six new files in `assets/icons/` and 30 added lines in `src/browser/view/credits.ts`; nothing else.

## Findings

Blocking: none. Minor: none. Out of scope: none.

## What I verified

- **Icon files against the source (trust boundary).** I fetched `lorc/{heat-haze,spark-spirit,wind-slap,whirlwind,radar-sweep,glowing-hands,auto-repair}.svg` myself from `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/` (the `ICON_SOURCE_COMMIT` of `src/browser/view/credits.ts:21`), applied the transform (remove `<path d="M0 0h512v512H0z"/>`, `fill="#fff"` to `fill="#f4f4f5"`) and compared bytes: all six committed files are identical to the result, and the same transform of `auto-repair.svg` is identical to the committed existing `assets/icons/auto-repair.svg`. Each source has exactly two `<path` elements; each committed file has one `<path>` inside the `<svg>` with only the SVG namespace, no `script`, `foreignObject`, `on*` attribute, `href`, `url(` or other reference. No CR, no trailing newline, as the existing icons (`git ls-files --eol`: `i/none` for all).
- **Source route.** All six exist at the source commit, so the page fallback was not needed; the credits use the general `CHANGES` text, as for the other source-repository icons.
- **Credits** (`src/browser/view/credits.ts:237-266`): six entries, author `Lorc`, `sourceUrl` `https://game-icons.net/1x1/lorc/<name>.html`, `changes: CHANGES`. Authors, pages and titles agree with the six environment facts `game-icons-*-title` in `foundations/environment_facts.md` (read whole), with the task passage (To do 10, Q5: `glowing-hands`, Lorc) and with `iconTitle` in `src/browser/sim/data/actions.ts` (lines 268, 279, 290 and the entries at 350-373). The rendered section (printed by the failing credits test) lists "Otul", "Iskra", "Podmuch", "Zawierucha", "Wyczuj", "Odnów" each with its title, Lorc, game-icons.net link, CC BY 3.0 and the change text, so D-27 and D-291 ("each new icon needs its credit line and the title its page gives") are met by the data.
- **Foundation.** The `icon-credits` invariant's `Rests on` already names the six title facts (written by the foundation step; not changed in this range). The change writes no foundation entry and no test.
- **Guidelines.** The change adds data rows following the existing rows of one table; no rule of `guidelines/coding.md` or `src/browser/AGENTS.md` is reached (no colour or length in a browser-view file: `tests/invariants/test_browser_view_token_values.py` passes, exit 0).
- **Slice scope.** `tests/invariants/test_icon_credits.py` stays failing as the plan says; its failure is exactly the six new files with "no title is written out in the check" (slice 3's tables). `tests/view/icons.test.mjs` was not run (named in the plan as failing until slice 3).
- **Executor's report** claims checked: the transform byte match, the six credits, the check results (re-run by me below) and the failing credits test. The walk of the login card is read from the executor's report; I did not re-run the game (the credits section text is shown in the credits test's output, which I did read).

## Declined to judge

- The look of the icons on screen, the cells, the pick and the chronicle: no screen draws these icons in this slice (slices 3 and later).
- The Siedziba credits section for a signed-in account: not checked by the executor either; it takes the same data as the login card.

## Checks I ran (worktree `the task's worktree`, head `a506dce8`)

- `python -B scripts/test.py tests/invariants/test_icon_file_content.py` — exit 0, 2 tests OK.
- `npm run typecheck` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` — exit 0, 4 tests OK.
- `python -B scripts/test.py tests/invariants/test_icon_credits.py` — exit 1 (expected, slice 3): first list holds 6 additional elements, the six new files, "no title is written out in the check"; the credits section text printed beside it carries the six lines correctly.
- Byte comparison of the six files (and `auto-repair`) against the transformed sources fetched with `curl` from the source commit — all identical (Python probe run inline; its input and result are described above).

Not run: `npm test` / the full gate (forbidden by the handoff); `tests/view/icons.test.mjs`; the running game.

## Reaches beyond the dispatch

- `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/lorc/<name>.svg` for the seven files above — to compare the committed files with their source independently.
- `foundations/environment_facts.md:195-330` (the six title facts and the neighbours) and `src/browser/view/credits.ts:1-60` — to check the titles and the shape of the credit table.
- `foundations/invariants.md:478-486` `browser-view-token-values` and its test — to check that the light colour in the SVG files is not caught by the token rule (it is not).
- `src/browser/sim/data/actions.ts` (grep of `iconTitle` and the six icon names) — to match the titles with slice 1's data.

## Working copies

`.runs/review-2/src/` in the worktree held the seven downloaded sources; it was removed and the directory `.runs/review-2/` removed too. No worktree was made; no tracked file was changed (`git status` clean).

## Unread material

- `guidelines/coding.md` and `src/browser/AGENTS.md` — read whole.
- `guidelines/coding-browser-module.md` (430 lines) and `guidelines/styleguide-browser-view.md` (2213 lines) — not read; the change adds six rows to a data table and touches no module logic, no style and no layout, so I judged neither reachable. Unverified against them.
- `foundations/part_map.md:3-33` and the plan's text beyond the handoff — not opened; the handoff's quotation of the slice was used.
- D-27 and D-291 read whole (`foundations/decisions.md`); `icon-file-content` and `icon-credits` read whole.

## Searches not found or unclear

none (the handoff's worktree path has a typo, `a path on the author's diskepos/...`; the real path `the task's worktree` was used).
