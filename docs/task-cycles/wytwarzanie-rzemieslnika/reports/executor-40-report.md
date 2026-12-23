# Executor report — slice 40

- **Status:** done with concerns (the full `progression` measurement of the final commit is the orchestrator's; not run here)

## Commits and files

- 49b2b935: `tests/sim/reference-programs.mjs` — `forestClearcut2Bandages` takes `[["berry", 8], ["stick", 1]]`, doc comment corrected.
- 34f0ec7a:
  - `tests/sim/flint.test.mjs` (-13): the test "the price holds the pieces and then one use of the flint" and the import of `browser/view/item-target-pick.js` leave it.
  - `tests/view/flint-price.test.mjs` (new): that test, assertions unchanged; it carried no `decision:` line.
  - `stryker.config.json` (+3): `craftsman-first-maps`, `flint`, `mending` in `tap.testFiles`.
  - `tests/sim/reference-programs.mjs`: the comment says the one stick is a choice of the program, no requirement of the game.

## Craftsman's map and measurements (facts given by the orchestrator, not measured by me)

- Full run 1 (a433af13, craftsman on Zbocze) and full run 2 (craftsman on Las — głębiej) both failed only Las — wyręb II "Harder than the opener", so the craftsman stays on Zbocze (step 1). Tables: `reports/progression-full-a433af13.md`, `reports/progression-full-moved.md`.
- Seeds 1–500: with 1 stick Las — wyręb II 83.2 % against 83.6 % of Las — wyręb; 2 sticks 86.8 %; 0 sticks 86.4 %.
- Command, time and commit of the passing full run: the orchestrator's.

## Checks

| Command | Exit |
|---|---|
| `npx prettier --check` and `npx eslint` on the changed files (prettier also on `stryker.config.json`) | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=3 tests/sim/flint.test.mjs tests/view/flint-price.test.mjs` (23 pass) | 0 |
| `node --test --test-concurrency=3 tests/sim/archetype-meeting.test.mjs` (run with `node --test`, not `npm test`; data unchanged) | 0 |
| `python -B -m unittest discover -s tests/invariants` — 200 tests, OK, 2 expected failures, 1204 s | 0 |
| `python -B -m unittest discover -s tests/quality` — 103 tests, OK, 264 s | 0 |
| `python -B .the-way/elements/common/foundation_check.py` — 0 errors | 0 |

Not run: the `progression` measurement (orchestrator), the full test set, a browser; the test files that iterate all reference programs (`tests/balance/{campaign,check-map,cli,pieces,progression,progression-character,progression-feed,threads}`, `tests/sim/{judging,weapon-wear-runs}`, `tests/view/{judging-cache-gear,maps-record}`) — CI covers them. No test pins the take list by name (search below). `tests/balance/progression-character.test.mjs` is due only where data changed; none did.

- Long check: the invariants folder took 1204 s (over 15 minutes). It builds Docker images and runs containers; other sessions were running mutation tests on the machine at the same time. It runs as one sequential `unittest` process; I saw no switch for parallel runs.

## Own-work check

Requirement: the program takes exactly one stick and nothing else of the programs changes. Check: the diff of `reference-programs.mjs` holds only the `take` list and the comment of `forestClearcut2Bandages`. Whether every map passes is checked only by the orchestrator's full run.

Walk: no behaviour a user sees changes (test files and a test list only).

## Choices

- A new view test file rather than adding to `tests/view/program-editor.test.mjs` (2260 lines); cost if wrong: one file to merge.
- The comment gives no percentages, which would go stale; it says "less than a percentage point on seeds 1–500".

## Other places that state what changed

Searched for `takes\s+no\s+stick`, `forestClearcut2Bandages`, `wyręb\s+II[^.]{0,80}stick`, `bez\s+patyk` outside `.the-way`: only the program's own definition and registrations; nothing else to change.

- **Reach beyond the dispatch:** `guidelines/coding.md`, `tests/quality/test_mutation_test_selection.py`, `stryker.config.json`, `tests/sim/flint.test.mjs` (for the orchestrator's CI-failure message).
- **Unread material:** of the slice's *Read* list only `guidelines/coding.md` was read; `guidelines/testing.md`, the other guidelines, the task lines beyond those copied in the handoff, the decisions D-438, D-448, D-488, D-428, D-542 and the balance skill were not (the change was dictated by the orchestrator). `slice.md` was not read.
- **Searches not found or unclear:** none.
- **Working copies:** none made; logs `.runs/executor-40-*.log` remain in the ignored `.runs/`.

## Follow-up: doc comment (bb5edf0b)

Comment only in `tests/sim/reference-programs.mjs`, on top of 87d622fb (merge of main, not mine). It replaces the claim that held on seeds 1-500 only. It now says the two maps are about equally hard, the check passes through this list's choice, and the one stick is no requirement of the game. New facts from the orchestrator, seeds 501-1500: Las — wyręb II 82.5 % / 83.9 % / 85.1 % with 0 / 1 / 2 sticks, Las — wyręb 84.5 %. `npx prettier --check` and `npx eslint` on the file: exit 0. This supersedes the comment wording under "Choices" (no percentage-point claim is left).
