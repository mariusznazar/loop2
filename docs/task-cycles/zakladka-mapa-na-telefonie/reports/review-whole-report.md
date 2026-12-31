PASS 4e42b2917e6c8362174d4b45a1d794c8022fb1bc

Range `fb2698582..4e42b2917`, reviewed against the frozen task; there is no spec and no plan, and one author made the change.

## Critical

None.

## Important

None.

## Minor

1. **The map-run section of the styleguide does not name D-1420** (within the task). Place: `guidelines/styleguide-browser-view.md:1310`, field *Decision* of `### The screen of a map run`; the same gap at line 613, which cites only D-311 and D-276 for the four tabs. The rule `### Sections of screens` (line 503) says a finished screen's section holds in *Decision* the decisions the screen realizes. An agent that changes this screen from its section meets the new decision only through D-515. Evidence: a search for `D-1420` in the file finds nothing. Fix: add D-1420 to the field.
2. **D-276 calls unchecked a part that a test of the change holds, and two tests lack its `decision:` line** (within the task). Place: `foundations/decisions.md`, D-276, *Verification*: "No invariant and no test checks … that the tabs of a map run in the phone layout are among these sections". The test "each tab of the phone shows its content alone…" (`tests/view/run-screen-phone.test.mjs:392` on) holds that part, and it failed when I broke the code (below). It carries no line for this sentence of D-276. The same holds for the tabs of Mapy (`tests/view/map-catalog.test.mjs:321`), for the tabs „Kronika” and „Teren” of the computer layout (`tests/view/tabs-area.test.mjs:208`, which quotes another sentence of D-276) and for the cards of the page of a map (`tests/view/map-page.test.mjs:518`). By the template a test counts only by its line, so the altered sentence reads as less checked than it is. No part is without a test, so WAY-419 does not make this Important. Fix: add the lines and drop the phone tabs from the unchecked part.
3. **Lines left unwrapped after the edit** (within the task). `src/browser/view/world-area.tsx`, header comment, a line of about 160 characters ("leave it out, while its tab is not picked … Both draw from props: the screen gives the game state with") among lines of about 100; smaller cases in the comments of `tests/view/run-screen-phone.test.mjs` and `run-screen-phone-look.test.mjs`, and `guidelines/styleguide-browser-view.md:613`. Reading only; no check fails on it.

## Declined to judge

- The mark of a tile stays when „Teren” is left by an act that picks „Program” itself (a click or a key on „Teraz”/„Potem”, „Zakończ”), since only the click on a tab clears it (`run-screen.tsx:393`, `programFirst`): the base did the same with „Plecak”, and the task does not ask for it.
- That renaming the phone tab also renames the computer tab: an effect of the one constant, which the requester asked for as one place in the code; the author names it under Choices.

## Parts neither checked nor named:

none. Altered sentences checked: D-1420 (whole, held by `run-screen-phone` and `run-screen-phone-look`); D-515 (tabs, contents, counters, parts above the tabs held by tests with their lines; a pick held through leaving the screen named unchecked, with a pair); D-276 (see finding 2). In D-282 and in the *Rationale* of D-276 no binding sentence changed.

## Checks the product gives this review:

- Comparison of the tests with `guidelines/testing.md`, each changed expectation with its reason: run, no finding. The changed expectations follow from the task (four tabs, the split of „Plecak”).
- Mutation run of changed game rules: not run, not due; the only change in the simulation is a text of a hint and its constant.
- Focused files and the size check: run (below).
- Browser tests and the whole gate: not run, held back by the dispatch; CI runs them.

## Checks

All test runs stood in my own worktree of the head, with `npm ci` and `npm run build` (exit 0) through the queue; 52 GB of disk free.

- `git rev-parse HEAD`: the given head. `.the-way` at `05c7b272…`, the pinned commit: exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings (its exit code went into a pipe and was not seen).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (exit code not seen, same reason).
- `node --test --test-concurrency=2` on `tests/sim/hints.test.mjs` and `tests/view/{run-screen-phone,run-screen-phone-acts,run-screen-phone-look,chronicle-picks,fed-row,world-area,world-goods,world-goods-look,map-window,tabs-area,run-screen,entry-warnings,run-header-phone}.test.mjs`: exit 0.
- `python -B -m unittest tests/quality/test_function_and_file_size.py`: 2 tests, OK.
- Code broken on purpose, each with `tests/view/run-screen-phone.test.mjs` alone, `src` restored after each:
  - the mark cleared on leaving „Plecak” instead of „Teren” (`run-screen.tsx:393`): 1 test fails, the new one for the mark;
  - the drawing shown under „Plecak” (`run-screen.tsx:411`): 3 tests fail;
  - the table shown under „Plecak” (`tabs-area.tsx:254`): 3 tests fail.
- Manual: the author's two phone screenshots looked at. „Teren” shows the drawing, the line of the tile and the table under it, with its row marked; „Plecak” shows the backpack and the gear with no drawing; four tabs fit in one line without a scroll at 360 px.
- Manual: the literal of the tab's name stands once in the product code (`src/browser/sim/data/hints.ts`); the two copies of the skill `loop2-play` are identical; no old statement of three phone tabs left.
- Not run: `npm test` and `tests/browser/` (held back). The game in a browser of my own: not run; the look on the phone rests on the author's screenshots and the view tests.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-419, and `.the-way/elements/decisions/template.md`: read to grade finding 2.
- The two screenshots of the author fetched with `gh api` from the repository `mariusznazar/screenshots` at the addresses in the author's report.
- `python the shared queue script of the main checkout --help`: started to see its options; it has none, failed at once and left nothing.

## Working copies

- `.runs/review-whole/wt` (worktree of the head): removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/` (index of decisions, old log, screenshots, test output): removed.

## Unread material:

12 decisions of the index of my selection read whole (D-19, D-122, D-186, D-276, D-282, D-311, D-336, D-346, D-396, D-425, D-515, D-1420); the index itself read whole. Of D-20, D-38 to D-40, D-42 to D-45, D-47, D-179, D-288, D-339, D-370, D-395, D-482, D-499 and D-931 only parts of the binding sentences and *Verification* were read, without the reasons. D-1100, which governs the drawing's window that the change leaves as it was, was read only in part. Guideline files: none left unread.

## Searches not found or unclear:

none
