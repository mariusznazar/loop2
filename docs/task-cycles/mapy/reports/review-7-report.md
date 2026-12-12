PASS 1726af89b2ac4cc688c838fa0919663eff7601be

# Review of slice 7 — the pictures of the three regions and the padlock

Range `4e9388d5..1726af89`; `git rev-parse HEAD` is `1726af89b2ac4cc688c838fa0919663eff7601be`. I did not make the change.

Counts: blocking 0 · Minor 2 · out of scope 0.

## Findings

### Blocking

None.

### Minor

1. `.runs/task-cycles/mapy/reports/executor-7-report.md` (Icon source; Searches) says the padlock has "no source commit" and that the credit therefore carries none. This is a misreading, not a defect of the change. `https://raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/lorc/padlock.svg` exists, and the `d` attribute of its second path is character for character the `d` of `assets/icons/padlock.svg`. So the padlock is a file of the source repository at `ICON_SOURCE_COMMIT` (`src/browser/view/credits.ts:21`), changed as every such icon is (background removed, colour `#f4f4f5`). The existing credit constants therefore already cover it: the `changes: CHANGES` text "zmienione (bez tła, jasny kolor)" is accurate, and the comments at `credits.ts:1` and `credits.ts:20` (which except only wood-pile, hatchet, trash-can and knapsack) stay true. No code change is needed. The slice Goal's "source commit" is met by `ICON_SOURCE_COMMIT`, which no credit line prints for any icon; no existing credit line prints a per-icon commit either.
   Evidence: the fetch above (HTTP 200, kept in this report only as the result), and the string comparison of the two `d` values (True).
2. The executor did not read `guidelines/styleguide-browser-view.md` before changing `credits.ts` (a browser-view file), which `AGENTS.md` requires, and said so. I read the file's passages on credits and the padlock (lines 678, 1428): none bears on the change (a credit line, a constant, a data file). Process gap, no consequence for the change.

## Checks of the trust boundary (files from outside)

- `cmp` of each PNG with its sample in `_zadania/mapy_loop2_probka/`: `region-las.png`, `region-zbocze.png`, `region-pustkowie.png` all equal. The snow picture `region-pustkowie-snieg.png` is not in the range.
- Bytes of the PNGs: each starts with the PNG signature, holds exactly the chunks IHDR, IDAT, IEND, the chunks end exactly at the end of the file (no trailing data), each 672 × 100 RGBA.
- `assets/icons/padlock.svg`, read as text: one `svg` element (`xmlns`, `viewBox`) and one `path` (`fill="#f4f4f5"`, `d`); no `script`, no `foreignObject`, no `on*` attribute, no `href`/external reference, no background rectangle. The `d` equals the source repository's padlock path (see Minor 1). No trailing newline, as in `magnifying-glass.svg`.
- Credit: `ICON_CREDITS.padlock` (Lorc, `https://game-icons.net/1x1/lorc/padlock.html`, `CHANGES`) and `PADLOCK_ICON` (title "Padlock icon") after the magnifying glass in `INTERFACE_ICONS`. The page's heading, fetched by me, is "Padlock icon"; the fact `game-icons-padlock-title` (`foundations/environment_facts.md:445`) and the `Rests on` of `icon-credits` (`foundations/invariants.md:338`) agree with it. The author Lorc is the folder `lorc/` of the URL, which the page's URL gives.

## Against the task and the foundation

- Goal: three files, data of the regions beside `REGIONS` (`REGION_PICTURES`, `as const satisfies Record<RegionName, string>`, file names exactly as the quoted Choices give), the view names none (no view code touched). The table of `tests/view/icons.test.mjs` assigns each file to Pixel Crawler; a new case checks that `REGIONS` are the three, the data name each file, the file stands in `assets/sprites/` and its pack is Pixel Crawler. `README.md` point 2 names the three among the files composed from Pixel Crawler, "every pixel unchanged"; the existing README-vs-table case passes. "Autorzy grafiki" gets no new pack line (same pack), as the task says.
- The padlock cases of `tests/view/icons.test.mjs` and `tests/invariants/test_icon_credits.py` (`AUTHORS`, `TITLES`, the comment list of facts) are extended; the shifted `at + 1` / `at + 2` of the magnifying-glass case follow from the required order, and the expected strings are written out, not computed from the code.
- The `decision:` quotes of the new cases (D-27, D-149, D-271) are exact sentences; `foundation_check.py` names no file of the range in its errors (see below).
- No code that exists to pass a test; no reserved choice taken.
- The walk: none required by the slice; the padlock line appears in the credits section (text checked by `renderToStaticMarkup` in the test). The author's note that the line shows before Slices 11 and 16 is true and is what the task's Credits require (a credit for each icon file).
- Row 12 of the Settlements (strip dimming) and the padlock's colours of D-149 are for the screen slices; this slice only holds the icon file and its credit.

## Declined to judge

- The look of the region pictures on the screen (Slices 11 and 16 draw them); the files are the author's sample, accepted by the task.
- The 185 other errors of `foundation_check.py` (below): none in files of this range.

## Checks I ran (command, result)

- `git rev-parse HEAD` — `1726af89...`, matches.
- `cmp` of the three PNGs with the sample folder — equal (above).
- Python chunk reader of the three PNGs — IHDR/IDAT/IEND only, no trailing bytes.
- Read of `assets/icons/padlock.svg` and comparison with the file of `game-icons/icons` at `82d94881...` (the copy of the fetched file was in `.runs/review-7/padlock-src.svg`, removed) — `d` equal.
- `npm test -- tests/view/icons.test.mjs` — exit 0, 50/50.
- `npm test -- tests/invariants/test_icon_file_content.py` — exit 0, 2 OK.
- `npm test -- tests/invariants/test_icon_credits.py` — exit 0, 3 OK.
- `npm test -- tests/invariants/test_loop2_container_sprites.py` — exit 0, OK (Docker ran, no skip).
- `npm test -- tests/sim/data.test.mjs` — exit 0, 66/66.
- `npm run typecheck` — exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on `maps.ts`, `credits.ts`, `icons.test.mjs` — exit 0.
- `node node_modules/eslint/bin/eslint.js` on the same files — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 186 errors; a grep of its output for `padlock`, `region-`, `icons.test`, `credits.ts`, `maps.ts`, `README`, `test_icon_credits`, `environment_facts` finds none; the only line naming `foundations/invariants.md` is `:498` (`design-token-contrast`), not touched by this range. The 186 are the base's, as the executor said (I did not measure the base).

Not run: `tests/invariants/test_loop2_container_icons.py` (the executor ran it, exit 0, 100 s; the slice did not change what it checks beyond a new icon file, which `icon-file-content` and the icons test cover; unverified by me); the full `npm test` and CI (held back); `npm ci` (`node_modules` present). `npm test` rebuilt the ignored `dist/` of the worktree, the product's own tool; no tracked file changed (`git status --short` empty).

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md`, grep for "credit" and "padlock" and the lines found (678, 1428): to answer whether the unread styleguide bears on the change (Minor 2).
- The page `https://game-icons.net/1x1/lorc/padlock.html` (heading) and the raw file of `game-icons/icons` at `ICON_SOURCE_COMMIT`: the trust-boundary check of the credit and the source of the icon.
- `src/browser/view/credits.ts:1-25`, `tests/view/icons.test.mjs` around the credit cases, `foundations/decisions.md` D-149 text: to check comments and quotes.

## Working copies

- `.runs/review-7/` (held the downloaded source SVG): the file was removed; the then-empty directory was removed too, nothing remains.

## Unread material

- `.runs/task-cycles/mapy/task.md` lines 61-63, 236-241, 247, 612-614: read whole (the printed lines).
- `foundations/decisions.md`: D-149 read whole; D-27 and D-271 not opened whole by me (their quotes are verified by `foundation_check.py`, which names no quote error in the range's files); the rows 5, 45 and 46 of the Foundation entries table in the plan: not read.
- `foundations/invariants.md:1208-1227`, `1308-1317` (sprite invariants) and `foundations/part_map.md:3-33`: not read whole; the sprite and container invariants were checked by running their tests/the icons test.
- Guidelines `coding.md`, `coding-content-data.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`: not read by me in full; I compared the change (a typed `as const satisfies` catalogue beside `REGIONS`, a constant in `credits.ts`, test cases with `decision:` lines) against the pattern of existing neighbours in the same files, which they follow.
- The plan beyond the slice text in the handoff, mockup M and the sample `compose.mjs`/`probka.html`: not read.

## Searches not found or unclear

- Where `ICON_SOURCE_COMMIT` is printed to a user: found no use in `src/` other than its definition (a test checks its shape), so I could not confirm how "source commit" of the Goal is shown for any icon; I judged it met by the constant, as for every other icon.
- The executor's transcript of the red run (`reports/executor-7-red-run.txt`): not opened.
