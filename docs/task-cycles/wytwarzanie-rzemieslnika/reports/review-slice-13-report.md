FAIL 8ac0ef0af4d232d8d3d122587a610091eeb2d35f

# Review — slice 13 (763d68d0..8ac0ef0a)

Counts: blocking 1, Minor 1, out of scope 0.

## Important (blocking)

### 1. The new code writes archetype identifiers and words outside `sim/data`; two source-scanning tests fail

- Places:
  - `src/browser/sim/carried-programs.ts:43` (`ARCHETYPES.elementalMage`) and `:47` (`"elementalMage"`).
  - `src/browser/view/carried-notice.ts`, the `PASSED_OVER` template ("Mag", "rzemieślnik").
- What is wrong: invariant `content-identifiers` (`foundations/invariants.md:236-245`, D-18) says no TypeScript file under `src/browser/` outside `sim/data/` names an archetype by its identifier or by its word, also capitalised. The slice does both.
- Why it matters: `npm test` fails on this head, so the gate and CI are red. The executor ran neither test and reported the slice's checks as green.
- Evidence:
  - `npm test -- tests/sim/content-identifiers.test.mjs`, exit 1, three entries: `carried-programs.ts` names `elementalMage`; `carried-notice.ts` names "Mag"; `carried-notice.ts` names "rzemieślnik" (`reports/review-slice-13-content-identifiers.log`).
  - `npm test -- tests/sim/rules.test.mjs`, exit 1, test S2: `carried-programs.ts` holds the literal "elementalMage" and names the content id (`reports/review-slice-13-rules.log`).
- Note for the fix: the sentence the player reads is fixed by D-563 and stays. The words and the archetype ids have to come from `sim/data`. `ARCHETYPES.craftsman` in a file outside the data is flagged as well, since the scan matches the identifier as a token.

Contradiction: yes — invariant `content-identifiers` (D-18)

## Minor

### 2. The new tests say no decision holds the sentence; D-563 holds it word for word

- Places: `tests/view/carried-notice.test.mjs`, the comment above "the programs whose rules the mage passes over are named in the last sentence"; `tests/sim/carried-versions.test.mjs`, the comment above the `programsPassedOver` assertion, and the one in `tests/sim/carried-save.test.mjs`, which both name D-96.
- What is wrong: the view test comment says the sentence "takes its words from the task, so no decision line holds them here". `foundations/decisions.md`, D-563, second paragraph, gives the sentence, its place as last and the programs it names. `guidelines/testing.md`, "Where the expected value comes from", says a test comment points to no document outside the foundation.
- Why it matters: a reader takes the expectation to be unsettled, and a later change of D-563 finds no test citing that paragraph. Behaviour is not affected.
- Fix: cite D-563 with a `// decision:` line in place of the comment.

## Judged and found sound

- What is named agrees with the data and with the simulation's reading. A probe over every target of `craft` and `repair` named rope, club, the knives, spear, the five clothes, the shield, hatchet and hide carrier, and both repairs (club, spear). It left out bandage, dried berry, firewood, torch and poultice.
- Version gate: `SAVED_GAME_VERSION` is 27 here and 26 on `origin/main`, so the literal 27 is this task's version. A version-27 document, rescued included, gets `[]`; a later bump keeps that. The test "the same rule of making a club is named only in a document from before version 27" holds both sides.
- Order: the sentence is last (D-563). A program with a gone part can stand in both sentences. The trip plan is not read, nor is who last used the program.
- Trust boundary `carried-save.ts`: the new field reads only the programs the reader already kept and checked, a gone action is skipped, and the names are the ones the other sentences already print. No new reading of raw input.
- Concern 1 of the executor: agreed with the orchestrator, D-96 holds the sentence through D-563.
- Size thresholds: `eslint-size-rules.mjs` reports 0.
- Walk in the product: none, by the handoff and the human's words; the page's jsdom test passes. The change does alter what a user sees, as the report says.

## Declined to judge

- D-563's *Verification* still says no test holds the decision, though tests of earlier slices already cite it: foundation text outside this slice, out of scope.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0, 45/45 |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 10/10 |
| `npm test -- tests/view/carried-notice.test.mjs` | exit 0, 10/10 |
| `npm test -- tests/view/page-carried-save.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | **exit 1**, 5/6 (finding 1) |
| `npm test -- tests/sim/rules.test.mjs` | **exit 1**, 5/6 (finding 1) |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| Probe of `namesPassedOver` over all craft and repair targets (script against the built `dist`) | as under "Judged and found sound" |
| Hand mutation on a copy of `dist` | **unfinished**: the baseline passed 65/65; the first mutant (version gate removed) had not ended when the command passed 180 s, and I stopped it to spare memory. The other four mutants did not run. |

Not run: the full gate, StrykerJS and a browser, as the handoff bars or allows.

## Reaches beyond the dispatch

- D-563 and D-18 / invariant `content-identifiers`: the sentence's decision, and the rule the new literals touch.
- `tests/sim/content-identifiers.test.mjs` and `tests/sim/rules.test.mjs`: run because the diff adds archetype names to source.
- `origin/main:src/browser/sim/saved-game.ts`: the version on the target branch.

## Working copies

- `.runs/review-slice-13/` (test logs, the probe script, a copy of `dist` and `tests` in `mut/`, three backup files): removed. No worktree or clone was made. The two failing logs are kept in `reports/`. No `node --test` process was left running after the stop.

## Unread material

- `guidelines/testing.md`: lines 1-160 and 282-563 read; of "Trust boundaries" (about lines 160-281) only the opening and a search for the rows of the saved-game reader, not the whole table.
- `tests/view/page-carried-save.test.mjs`: run, not read.
- D-206 was not opened; D-96, D-563, D-170 and D-18 were read.

## Searches not found or unclear

- None.
