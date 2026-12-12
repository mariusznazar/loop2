# Executor 7 report — slice 7 „the pictures of the three regions and the padlock”

**Status:** `done with concerns` (the orchestrator's answers closed the open question; the concerns below remain for review)

**Commits (on `task/mapy`, after `4e9388d5`):**
- `ebbb6ad4` test: the three region pictures in the pack table and the padlock among the credits of the interface (tests first; red run kept).
- `c2862ec1` feat: the pictures of the three regions, the region data naming each file, the padlock icon and its credit.
- `1726af89` test: the padlock's title and author in the credit check, and its title fact in the list of the check's comment. Made after the orchestrator's answer; the fact `game-icons-padlock-title` came from foundation commit `ec610866` (not mine).

**Check result in one line:** all checks named in the handoff pass after `1726af89`: `tests/invariants/test_icon_credits.py` 3/3, `tests/view/icons.test.mjs` 50/50, the other icon and container invariant files green, `foundation_check` 186 errors none in changed files (see below); the full suite was not run (held back by the cycle).

**Report path:** `.runs/task-cycles/mapy/reports/executor-7-report.md`.

## Files changed

| File | Change | Lines (+/-) |
|---|---|---|
| `assets/sprites/region-las.png` | new, byte copy of the sample | +0 text (binary, 12 946 bytes) |
| `assets/sprites/region-zbocze.png` | new, byte copy of the sample | binary, 8 972 bytes |
| `assets/sprites/region-pustkowie.png` | new, byte copy of the sample | binary, 7 998 bytes |
| `assets/icons/padlock.svg` | new, converted icon (see Choices) | +1 |
| `src/browser/sim/data/maps.ts` | `REGION_PICTURES` beside `REGIONS` | +10 |
| `src/browser/view/credits.ts` | `ICON_CREDITS.padlock`, `PADLOCK_ICON`, `INTERFACE_ICONS` gains it after the magnifying glass | +17 / -1 |
| `tests/view/icons.test.mjs` | red cases (ebbb6ad4); padlock in `TITLES`, `INTERFACE_ICONS`, the pack table; region-picture case; the magnifying-glass case's `at + 1` now the padlock, `at + 2` the pack; quote fixes and Prettier layout | commit 1: +26; commit 2: +11/-6 |
| `README.md` | point 2 names the three region files as composed of Pixel Crawler | +1/-1 |

Byte check: `cmp` of each PNG with its sample file in `_zadania/mapy_loop2_probka/` — all three equal. The PNG chunk list of each new file is IHDR, IDAT, IEND only (no text or metadata chunks); the sample of `forest-scene.png` has the same chunks.

## Icon source (padlock)

- Page read: `https://game-icons.net/1x1/lorc/padlock.html` (fetched 2026-12-12, plain GET). Heading: "Padlock icon". Author: Lorc. Licence: CC BY 3.0 (`http://creativecommons.org/licenses/by/3.0/`). The page gives no source commit; the credit line therefore carries none, as the orchestrator answered (question 2).
- The page's delapouite URL returned 404; the icon is Lorc's.
- Download used: `https://game-icons.net/icons/ffffff/transparent/1x1/lorc/padlock.svg` (white, transparent, so no background to remove). Converted by changing only `fill="#fff"` to `fill="#f4f4f5"`, the light colour the other icons use. The file has one `path` and one `svg` element, `xmlns`, `viewBox`, `d`, `fill` only, no script, no external reference.
- Source commit: NOT readable from the page; no value written (see Questions).

## Unread material

- `guidelines/styleguide-browser-view.md` — NOT read. `AGENTS.md` requires it before changing a `browser-view` file, and `credits.ts` is one. Only a grep of it was made (see Searches). This is a gap in my reading, not a judgement that it needs no change.
- `.the-way/task-cycle/change/walkthrough.md` — NOT read. The slice says "No walk", but the padlock line is now visible text in the credits section (see own-work check).
- `.runs/task-cycles/mapy/task.md` row 12 of *Settlements to record* (D-149 padlock dimming) — not read; the slice names it, but this slice does not change the strip's dimming, so I did not need its wording.
- `tests/invariants/test_icon_credits.py` — read the docstring and the `AUTHORS` and `TITLES` tables only; not the whole file. Edited at the three places named by the orchestrator (`AUTHORS`, `TITLES`, the comment list). The other test files of the four named invariants were run, not read: `test_icon_file_content.py`, `test_loop2_container_icons.py`, `test_loop2_container_sprites.py`.
- `README.md` — read point 2 (line 34) and line 33 and 35 only; the rest not read.
- `foundations/decisions.md` — D-27 (5032–5106), D-149 (6214–6228), D-271 (5312–5449) read whole; no other entries.
- `foundations/invariants.md` — icon-file-content (319–353), sprite-file-content and loop2-container-sprites (1208–1227), sprite-credits (1308–1317) read whole.
- `foundations/part_map.md` 3–33 read.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (all of it, in three reads), `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md` read whole.
- `.runs/task-cycles/mapy/plan.md` 8–81 (the Foundation entries table) and the slice read; `task.md` 55–66, 234–249 and 608–617 read.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md` read whole.
- The fetched padlock page was read as text (its heading, author, licence and download links); the downloaded SVG was read as text before conversion, run nothing.

## Searches not found or unclear

- `game-icons-padlock-title` — not found in `foundations/environment_facts.md` (the fact for the magnifying glass exists there at line 241). The invariant `icon-credits` lists title facts in its *Rests on* (`foundations/invariants.md:338`), and `tests/invariants/test_icon_credits.py` flags an icon with no title written out (`padlock.svg: no title is written out`).
- The source commit of the padlock icon — not found on the page; the existing `ICON_SOURCE_COMMIT` covers only the icons copied from the repository, not this one.
- Which name the interface icon takes in the credit line — the slice does not give one; I chose "kłódka mapy" (see Choices).
- The `styleguide-browser-view.md` text on the padlock — a grep hit at lines 1413 and 1428 already says the padlock is `padlock` from game-icons.net drawn in a mask; I did not read the section, so I do not know whether it is complete.

## Other places that state what changed

Search: `rg -U` with `\s+` over `magnifying`, `four packs`, `Autorzy grafiki`, `credit` and `assets/sprites` over the tracked files (excluding `.the-way`), plus the imports of `credits.js`, `credit-lines`, `credits-section` and `maps.js` in `tests/`.

- `README.md` point 2 — changed by me (the three region files named).
- `README.md` point 2 "The graphics … come from four packs" — still true; no change.
- `tests/invariants/test_icon_credits.py` `TITLES` and `AUTHORS` tables and its comment list of title facts — changed by me in `1726af89`, as the orchestrator's answer added this file to the Change.
- `foundations/invariants.md:338` (`icon-credits` *Rests on*) and `foundations/environment_facts.md:445` (`game-icons-padlock-title`) — written by foundation agent E in `ec610866`, not by me; they now agree with the test.
- `guidelines/styleguide-browser-view.md` lines 1413, 1428 — already describe the search lupa and the padlock as game-icons.net icons; not changed by me; the section itself not read.
- `src/browser/view/credit-lines.ts` — uses `INTERFACE_ICONS`; no change needed; picks up the padlock automatically.
- `tests/view/account-screen.test.mjs`, `tests/view/headquarters-screen.test.mjs` — draw the credits section; no count of its lines; both pass.
- `tests/view/map-catalog.test.mjs` — magnifying glass only; unaffected.

## Own-work check (section 3)

- Requirement most likely unmet: the padlock credit must name the title, author, page and licence, and the file must be a light icon with no background, as every interface icon is. Check: `tests/view/icons.test.mjs` (the light-shape case and the credit cases) and `tests/invariants/test_icon_credits.py`. Result: icons.test 50/50 green; `test_icon_credits.py` green (3/3) after `1726af89`. Before `1726af89` it FAILED with `padlock.svg: no title is written out` (exit 1; that output was not kept as a file, the failure is recorded in the checks list).
- Requirement: the three PNGs must be byte-for-byte the sample files. Check: `cmp`. Result: equal.
- Requirement: the region data gives each region its file, the view names none. Check: the new icons.test case and `tests/sim/data.test.mjs`. Result: 66/66 green.
- UI check (`ui_check.md`): the change alters what the credits section shows (one new line). The check of states and a screenshot of the running game was NOT done; the line's text was checked in the markup the section renders (icons.test renders `CreditsSection` with `renderToStaticMarkup`). Screenshot unchecked, reason: the walk is not this slice's; the orchestrator answered that the walk comes with Slices 11 and 16.
- Walkthrough (`walkthrough.md`): not read; not walked. The padlock line in the credits section is no walk of this slice; the walk comes with Slices 11 and 16 (the orchestrator's answer to question 4). Concern kept for review: the line is already visible on the credits window before those slices.

## Checks run (command, exit code)

- `npm test -- tests/view/icons.test.mjs` on `ebbb6ad4` (red, expected): exit 1, 11 of 50 failing; the red run is kept as `reports/executor-7-red-run.txt`. Failing cases were the new padlock cases, the padlock-shifted section cases and the region and README cases; each fails on its assertion.
- `npm test -- tests/view/icons.test.mjs` after `c2862ec1`: exit 0, 50/50.
- `npm test -- tests/invariants/test_icon_file_content.py`: exit 0, 2 OK.
- `npm test -- tests/invariants/test_icon_credits.py` before `1726af89` (red for the padlock): exit 1, FAILED (1 failure: `padlock.svg` has no title written out).
- `npm test -- tests/invariants/test_icon_credits.py` after `1726af89`: exit 0, `Ran 3 tests`, OK.
- `npm test -- tests/view/icons.test.mjs` after `1726af89`: exit 0, 50/50.
- `npm test -- tests/invariants/test_icon_file_content.py` after `1726af89`: exit 0, OK.
- `npm test -- tests/invariants/test_loop2_container_icons.py` after `1726af89`: exit 0, OK.
- `npm test -- tests/invariants/test_loop2_container_sprites.py` after `1726af89`: exit 0, OK (no skip shown).
- `prettier --check tests/invariants/test_icon_credits.py`: exit 2, "No parser could be inferred": Prettier does not read Python; not a style result. The Python style check is Ruff, below.
- `.runs/quality-venv/Scripts/ruff.exe format --check --config ruff.toml tests/invariants/test_icon_credits.py`: exit 0, "1 file already formatted".
- `.runs/quality-venv/Scripts/ruff.exe check --config ruff.toml tests/invariants/test_icon_credits.py`: exit 0, "All checks passed!" (the venv is the repository's pinned quality environment, used from the main checkout's `.runs` path; no copy made).
- `npm test -- tests/invariants/test_loop2_container_icons.py`: exit 0, 1 test OK (100 s).
- `npm test -- tests/invariants/test_loop2_container_sprites.py`: exit 0, OK (6 s; no skip shown).
- `npm test -- tests/sim/data.test.mjs`: exit 0, 66/66.
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0, 66/66.
- `npm test -- tests/view/account-screen.test.mjs`: exit 0, 135/135.
- `npm run typecheck`: exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the three code files: exit 0 (after one line of `icons.test.mjs` was wrapped by `--write`).
- `node node_modules/eslint/bin/eslint.js` on the three code files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 186 errors (189 before my quote fixes). None names a file this slice changed. The drop of 3 is my three mid-sentence quotes, now fixed. The rest I did not measure on the base; the count arithmetic says they are the base's.
- `npm ci`: not run; `node_modules` was present.
- Not run: the full `npm test`, held back by the cycle; `test_design_token_contrast` etc. are outside this slice.

## Reaches beyond the dispatch

- Read the padlock page on game-icons.net (not named by the dispatch; needed by the handoff's outside-source instruction).
- Read `tests/invariants/test_icon_credits.py` docstring and tables (not named; needed to explain the failing check).
- Grep of `guidelines/styleguide-browser-view.md` (not named; same reason as above).

## Choices (with the way rejected and its cost if wrong)

- Padlock download: the transparent white SVG of the page, with only the fill changed to `#f4f4f5`. Rejected: the white-on-black download, which would need its background removed by hand. Cost if wrong: none known; the file is one path.
- Interface icon name in the credit line: "kłódka mapy". Rejected: "zamknięta mapa" (names the state, not the thing) and "kłódka" alone (too short for a credit line). Cost if wrong: one string in `credits.ts` and `icons.test.mjs`.
- Position: after the magnifying glass in `INTERFACE_ICONS`, as the slice names.
- Region data: `REGION_PICTURES` as `as const satisfies Record<RegionName, string>`, beside `REGIONS`, as the content-data guideline's typed catalogues do (`actions.ts`, `archetypes.ts`). Rejected: a list in the view (the slice says the view names no file). Cost if wrong: none.
- Test change not caused by a new requirement: the magnifying-glass case asserted that the line after it is the pack's line; with the padlock inserted after it, that assertion moved to the padlock and the pack's line to the next. Cause: the requirement puts the padlock after the magnifying glass (slice Goal). Named in the commit.
- Quote fixes: three decision quotes in my new tests did not begin a sentence (foundation check); rewritten as sentence starts. Not a change of meaning.

## Defects left uncorrected

None found beyond the failing invariant above.

## Working copies

- `.runs/executor-7/` (padlock page HTML, the source SVG, check logs): removed before return, by its full path. Kept only the red run, at `reports/executor-7-red-run.txt`.

## Questions (answered by the orchestrator; kept for the record)

1. The title fact: answered — foundation agent E wrote `game-icons-padlock-title` (commit `ec610866`) and the test edits are in `1726af89`.
2. The source commit: answered — the credit line carries none; the page gives none (said in the Icon source section).
3. The interface icon's name "kłódka mapy": answered — kept.
4. The walk of the credit line: answered — no walk in this slice; it comes with Slices 11 and 16.

## Working copies (final)

- `.runs/executor-7/` (padlock page HTML, the source SVG, check logs): removed by the full path before the second return; `rm -rf` then `ls` showed it gone.
