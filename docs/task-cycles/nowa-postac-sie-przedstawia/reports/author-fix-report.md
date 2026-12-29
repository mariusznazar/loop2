# Report of the fix of the review's findings: nowa-postac-sie-przedstawia

Status: done. Fix commit `8e3ac742e` on `18dff0c49`. Second matter: measured, nothing changed. Nothing pushed; `origin/main` not merged.

## Not checked

- The full gate, all of `tests/view` and `tests/sim` (only the affected files below), `tests/browser`.
- The fix was not walked in the browser; the reload is shown by a test with a second real store and layer built on the saved state.

## Findings

| # | Result | How, and what shows it |
|---|---|---|
| 1 | fixed | A tracker built on a state whose hints were brought back takes a meeting whose band already stands as spent (`spentAtLoad` in `tutorial-tracker.ts`). New test in `tutorial-archetype-window.test.mjs`: after the reload no window at the old band, the window at the next entry to Siedziba; in a game whose hints were never brought back, a reload at the first meeting still shows it. Both halves fail when the matching part of the code is taken out. |
| 2 | fixed | Rule groups' lines pass the same check for a repeat as rules' lines; each group's rules still count. D-1020 already says it ("a line that repeats another once"), so its text stays. New test, seen failing. |
| 3 | fixed | New test for the order of causes: a branch part before an undiscovered part, an undiscovered part before a gone part, a gone condition with a gone action. It fails for both mutations the reviewer names. |
| 4 | fixed | The header names `tests/view/unusable-rules-card.test.mjs`. |
| 5 | fixed | `keptOut` in `trip.ts` reads the list for both. `admittedTake` does not ask `letsIn` itself, because on a map that lets nothing in it would then empty the plan before the warning of a clipped plan counts it. |
| 6 | fixed | Both double spaces in D-482. |
| 7 | no change needed | The reviewer says nothing in the tree has to change. Named here as a choice: `screenLets` was moved out of `createTutorialTracker` for the size limit, in the same commit as the addition and not in a first one of its own. |

Accepted with finding 1: once hints were brought back in a game, a reload at a fresh meeting with its window not closed moves that window to the next entry to Siedziba, as D-1019 allows.

Foundation: only the two spaces in D-482's prose; no binding sentence changed, no entry marked.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `npx eslint` on the changed files; `npx prettier --check src tests` | exit 0 |
| `node --test`: trip, map, condition, gone-part and unusable-rule tests of `tests/sim`, tutorial, card and `send-card` tests of `tests/view` | exit 0, 381 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `foundation_check.py` | 0 errors |

## Second matter: two lines and „jeszcze N”

Not made: the second condition of the handoff does not hold. Measured at 1280 × 720 on the page of Las, three characters, a program of 11 rules, page not scrolled. Top and bottom of „Wejdź jako …” in px; the window ends at 720.

| Picked | Whole list | Two lines and a small button „jeszcze N” | Two lines and „jeszcze N” as plain text | The sentence alone | No list at all |
|---|---|---|---|---|---|
| Ala (craftsman, 4 lines) | 826-878 | 816-868 | 805-857 | 700-752 | 667-719 |
| Cyryl (cook, 4 lines) | 805-857 | 795-847 | 784-836 | 700-752 | 667-719 |
| Bob (mage, 2 lines) | 763-815 | the same, nothing to hide | the same | 700-752 | 667-719 |

- With no list the button ends 1 px above the edge of the window. So the sentence „Ala nie wykona …” alone already pushes it out, and the short list gains 10 to 21 px where 137 to 158 px are missing.
- Keeping the button in sight would take another build of the card, such as the list under the button (the task puts it before the button) or lower tiles.
- After the player scrolls the page, the card is held in the window with the button in sight (seen in the first walkthrough).
- The first walkthrough gave 805-857 for Ala, one text line less than today. The state was composed anew; I did not look for the cause, and it does not change the outcome.

## Copies

`.runs/author/` (scripts, a composed state, logs) and `.playwright-cli/` of the worktree: removed. Browser closed, local start stopped. `.runs/checks/nowa-postac-fix-console.txt` stays until the end of the cycle; it holds no error.

## Added after the return step

The sections below were missing and were written later, from the record of the session's commands. Nothing was run again for them. The numbers D-1019 and D-1020 in this report are those after the orchestrator's renumbering; in commit `8e3ac742e` the entries stand as D-1018 and D-1019.

**Files changed** (`18dff0c49..8e3ac742e`, added/removed lines):

```
+2 -2 foundations/decisions.md
+6 -4 src/browser/sim/trip.ts
+5 -4 src/browser/sim/unusable-rules.ts
+16 -1 src/browser/view/tutorial-tracker.ts
+47 -1 tests/sim/unusable-rules.test.mjs
+30 -0 tests/view/tutorial-archetype-window.test.mjs
```

**Own-work check:**

The new tests were written with the fix, not run before it. Each was then run against the built code with the matching part broken:

| Requirement | Part broken | What it showed |
|---|---|---|
| Finding 1: no window at the old band after a reload | the set filled by `spentAtLoad` left empty | 1 test fails |
| Finding 1: a reload at a first meeting still shows it, in a game whose hints were never brought back | the guard on `restored` removed | 2 tests fail |
| Finding 2: equal rule groups have one line | the group's line added without the check for a repeat | 1 test fails |
| Finding 3: the first cause in the set order is given | the first cause found taken instead; `<` changed to `<=` | 1 test fails for each |

Findings 4 and 5 have no such run. The trip and map tests among the 381 passed for finding 5. For finding 6 a scan of `decisions.md` for double spaces found the two in D-482.

**Walk:** none. The fix of a review's findings does not repeat it (WAY-406).

**Long checks:** none that I saw pass 15 minutes; I did not note the times.

**Other places that state what changed:**

- Searched `keepsOut` in `src/browser/sim` and `src/browser/view`: only `trip.ts` judges by it, in the two places now joined in `keptOut`. `map-lines.ts:223` only lists the names, and the rest is data. Nothing else to merge.
- I made no search of the whole repository for prose that states the altered behaviour after a reload or the one line for equal groups. For the groups I compared D-1020, which already says it. The comment of the tracker on a reload I read only in the return step, and left.

**Defects left uncorrected:**

- `foundations/decisions.md`, D-121, a double space in "teaches;  the flint made of what lies on", and D-581, a double space after "violates:". Both stood there before this task. The scan showed them and the report did not name them at the time.

**Reaches beyond the dispatch:**

- `foundations/decisions.md`, D-310, its binding text: the order of the causes, for the test of finding 3.
- `tests/sim/condition-tree.test.mjs` and `gone-parts.test.mjs`, in parts: whether they already held that order.

**Unread material:**

- `review-whole-probe-reload.test.mjs`: only its last 70 of 217 lines read. Neither probe was run; the tests of the fix cover the same two cases.
- `understanding.ts`, `trip.ts`, `tutorial-tracker.ts`, `send-card.tsx`: read again only around the findings.

**Choices of how to make it:**

- `admittedTake` reads the list itself and does not ask `letsIn`; the reason stands at finding 5. If wrong: one condition to change in `trip.ts`.
- In a game with hints brought back, every meeting whose band stands at the load counts as spent, since the saved game does not say when they were brought back. If wrong: a window that comes at the next entry to Siedziba instead of at once.

**Searches not found or unclear:**

- The position of „Wejdź jako Ala →” at 1280 x 720 was 805-857 px in the first walkthrough and 826-878 px in the fix's measure; the cause was not looked for.
