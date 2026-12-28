FAIL db960cc21d7a2eec3f8ae4e2937656b416324a58

Review of the return step, range `328f7fc82..db960cc21`.

## Findings

### Critical

none

### Important

**1. No test holds that a pick made in the card leaves the pick of „Cała drużyna” alone, and nothing names it unchecked (blocking, within the task).**

- Place: `tests/view/maps-who.test.mjs:212-244` (the test "each opening of the page of a map picks in the card …"); D-1015 in `foundations/decisions.md`, *Verification*: `none`; the row "D-1015: a pick in the card lasts on the page and changes neither other pick" of `return-report.md`.
- What is wrong: D-1015 binds that a pick made in the card while a character is picked over the maps "changes neither the pick of the switch nor the pick the card holds with „Cała drużyna” picked". The test names this in its title but cannot see the second half broken. The only pick it makes in the card with a character picked over the maps is Kuba, at a moment when the pick of „Cała drużyna” is Kuba too. A pick that leaked would write the same value. In the second round the test makes no pick in the card while Kuba is picked over the maps.
- Why it matters: this is an answer of the task (question 12 and To do 6: the picks made while a character is picked over the maps do not change it). A later change can break it, so that the card sends another character than the player left in it, with every test green. `Verification: none` says there is no unchecked part. WAY-419 grades this Important. The product code itself is right today.
- Evidence: in the built `card-pick.js`, `setTeamPick(characterId)` was added to the branch of a pick made with a character over the maps. `maps-who.test.mjs` passed 13 of 13, and with `send-card`, `send-lines`, `maps-screen`, `map-page`, `maps-record`, `maps-scroll` and `page-screens-by-address` 141 of 141, exit 0.
- A way that works, tried: after the assertion that „Cała drużyna” gives Kuba and the pick of Ola there, pick a character over the maps, open the page, pick in the card somebody other than Ola, close, return to „Cała drużyna” and expect Ola. With that case the leak fails the test (exit 1), and the unbroken code passes 13 of 13. The edit stands in `reports/review-return-probe-card.mjs`.

### Minor

**2. "Every strip" of D-1014 is checked on the strip of Las alone.** `tests/view/maps-who.test.mjs:343-368` reads `.region-scroll` of the first region only. With `clear()` in the built `region-strips.js` made to forget the place of Las alone, all 13 tests pass (`reports/review-return-probe.mjs`). Minor, since one line of code with no case for a region serves every strip, so Las represents the rest. Setting and reading the place of a second region's strip would close it.

Out of scope: none.

## What was found right

- The removed pair and unchecked part of D-1013: the test now holds it by its line `decision:`. With the pick of a character in a loop or a run refused, the test fails in the case.
- D-134, *Verification* `none`: the row of a solved map in „Postęp” is held by the new assertions, in „Co daje” by `map-catalog.test.mjs`, the strip by `region-strips.test.mjs` and the tag of the page by `map-page.test.mjs`, each opened.
- D-1014, *Verification*: the parts it now names are truly unchecked, and its pair stands for them.
- D-325: its new paragraphs are held by the tests of the counters and bar, of the marks and of the life of the pick.
- The new assertions fail when their behaviour breaks: the skip of a never-solvable map, the marks in „Co daje”, the switch over the content, an unsolved circle that changes, the filled circle of the team.
- The comment on `firstPick` agrees with `card-pick.ts`. The step changes no behaviour a user sees, so no walk is due. No invariant test changes in the range, and no reserved choice is taken.
- The search for other places that state what changed, repeated over tracked files, found nothing left untrue.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `node scripts/build.mjs` in the copy | exit 0; `dist/browser` equal to the one of the worktree |
| `node --test --test-concurrency=2 tests/view/maps-who.test.mjs` | exit 0, 13 of 13 |
| `node probe.mjs` (nine breakages, one at a time) | seven fail a test; two pass: findings 1 and 2 |
| `node probe-card.mjs` | finding 1 |
| `foundation_check.py` | exit 0, 0 errors |
| `check_instructions.py` | exit 0 |
| `eslint` and `prettier --check` on the two changed files | exit 0 each |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`, through `heavy.py` | exit OK, 2 tests |

Not run: `npm test`, as the handoff gives; a browser, since the range changes no appearance. No check ran longer than 15 minutes.

The two probes are kept in `reports/` as `review-return-probe.mjs` and `review-return-probe-card.mjs`. They run from a directory that holds a built copy of the head commit as `copy/`.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification", and WAY-419 in `.the-way/foundations/decisions.md`: the form of the field and the grade of finding 1.
- D-272 and D-329, *Verification*, and the invariant `design-token-contrast`: the claims of the author's report about them.
- The product code of the change from `ed1ecbd5a`, and the tests with lines `decision:` of D-134: to compare the entries with the code.

## Working copies

`.runs/review-return/` (a copy of the head commit from `git archive`, with a junction to `node_modules`, the logs and the probes): removed, the junction first.

## Unread material

none

## Searches not found or unclear

none
