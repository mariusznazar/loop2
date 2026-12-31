PASS 57545e4a945e5ad256814a3a88d1ab55738879b0

Review of the return step, range `715d0a68f..57545e4a9` (one commit: `foundations/decisions.md` and two test headers).

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/view/catalog-lines.test.mjs:375` — the message of the search case says "a region the search finds no map in does not stand, Zbocze and Pustkowie with their empty places too". Since the change, Martwa strefa is a further region that the search leaves out with its empty places, and the message does not name it. The return step corrected the header of this same file and left this list. The assertion is right and catches Martwa strefa standing; only a reader of a failure gets an incomplete list. Evidence: the line, beside `REGIONS` of four in `src/browser/sim/data/map-defs.ts:18`. In scope, not blocking.

## What was verified

- **Binding sentences of D-271 against the task.** Rows 2 and 3 of *Settlements to record* stand in the paragraph on the region Martwa strefa; row 1 is data (`REGIONS`, `deadZone.region`), as the row gives. The human's choice, the version with the sky, agrees with the text and with `assets/sprites/region-martwa-strefa.png` as I looked at it: cracked grey earth, charred trunks, no snow, a sky, a far burnt forest.
- **Each part of the altered sentences (WAY-419).** I opened the tests the author's table names:
  - origin of the four pictures, a file of its own for each region: `tests/view/icons.test.mjs`, the case on the picture files of the regions. It reads a table written by hand, and *Verification* rightly names the origin of the pixels as unchecked, which also covers the campfire behind the login card being the scene's;
  - the picture on the strip and at the top of the page: `tests/view/region-strips.test.mjs:258` and `tests/view/map-page.test.mjs:71`, with Martwa strefa in both;
  - the clearing and its chest one still picture: `tests/view/camp-picture.test.mjs:94`, which compares the whole drawing of the camp for an empty and a full chest;
  - named as unchecked in *Verification*: the dry ground of Pustkowie, what the picture of Martwa strefa shows, that it is the one the human chose, that the merge waits for no choice, that one chosen later takes its place, the dimmed campfire.
  No part is left without a test or a mention. The base gave no test or pair to a part that this step takes away.
- **The pair of examples** holds only parts no test holds in full; none had to go.
- **The rejected version without the sky**, "its slabs of earth look a little like paving": the preview `.runs/previews-krainy/bez-nieba-strona-mapy-komputer.png` shows it so. That these are the words the human chose from is the author's statement; the message is not in my dispatch, so that is unverified.
- **The two headers** now name the source truly: both files hold expected values of all four regions. They follow `guidelines/testing.md`, which asks for no source and forbids only a document outside the foundation.
- **Other places**, search repeated by "Martwa strefa", "three regions", "four regions", "data of Las", "Las and its maps" and "region" over the foundation, guidelines, skills, README, sources and tests: only finding 1. `foundations/decisions.md:14858` speaks of three regions in a *Rejected*, which stays. D-1029, D-325, D-327, D-331, D-466 and the glossary's `land` and `page of a map` agree with the code. README names three of the four regions as the pack's and the new file as an own drawing.
- **Not written:** the sentence on the condition "Jestem w" belongs to plan task 7, as the task says. No reserved choice is taken. No invariant test changed.
- No assertion and no code changed in the range, so no walk through the product is due for it.

## Declined to judge

none

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | 12.3 GB of memory free before |
| `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/camp-picture.test.mjs tests/view/map-catalog.test.mjs tests/view/catalog-lines.test.mjs tests/view/region-strips.test.mjs tests/view/map-page.test.mjs` | 0 | 135 pass, 0 fail, 0 skipped |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npx prettier --check` on the two test files | 0 | all matched files use the style |

Not run: the full gate and `tests/quality`, held back by the handoff for CI. `tests/invariants/test_loop2_container_sprites.py`, which needs a container; the range changes no picture and no build file.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `git diff 41339c38b..715d0a68f` and the tests the author's table names: to check the parts of D-271 the whole change altered.
- `README.md` point 2, and lines found by search in the foundation, guidelines and skills: to repeat the search for other places. D-1029, D-325, D-327, D-331, D-466 and the two glossary entries were read as the lines the search gave, not whole.
- `.runs/previews-krainy/bez-nieba-strona-mapy-komputer.png` and the new picture: to check two statements of D-271 on what they show.

## Working copies

none made; `.runs/review-return/` was not created. One listing, `.runs/rr.txt`, stood for a moment directly under `.runs/`, outside that directory, and was removed. The build rewrote the ignored `dist/`.

**Unread material:** none

**Searches not found or unclear:**

- The message from which the human chose the drawing was not in the dispatch, so the source of one cost in the *Rejected* of D-271 stayed unverified.
