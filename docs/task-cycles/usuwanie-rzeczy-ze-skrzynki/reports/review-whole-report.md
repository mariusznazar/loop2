FAIL 5bbcecf109382d7077699ae52ab6ce04fcf349e7

Review of the whole change, range `3ee3e2ce8550d155a6956b2859b8e70b7af3d3f2..5bbcecf109382d7077699ae52ab6ce04fcf349e7` (one commit, 21 files, +842/−64). One author, no slices, so no finding names a slice. Blocking: 2 (Important). Minor: 3. Out of scope: 1.

## Findings

### Critical

None.

### Important (blocking)

**1. The new simulation test file is not in the StrykerJS configuration, so a required test fails.**
- Place: `stryker.config.json`, list `tap.testFiles` (not changed by the range); new file `tests/sim/chest-discard.test.mjs`.
- Reason: the invariant `mutation-test-selection` says the configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`. The change adds such a file and leaves the list as it was.
- Why it matters: this test is part of `npm test`, so CI on the pull request will be red. Mutation testing with the committed configuration would also run without the only tests of the new functions.
- Evidence: `python -B tests/quality/test_mutation_test_selection.py` exits 1 with "Items in the second set but not the first: 'tests/sim/chest-discard.test.mjs'". The author's report lists the other quality tests as not run.
- Fix: add `"tests/sim/chest-discard.test.mjs"` to the list.

**2. Keyboard focus falls to the page when the chest changes by itself while focus stands in the new controls.**
- Place: `src/browser/view/chest-grid.tsx`, the two `useLayoutEffect` blocks (lines 155–181): `focused` remembers only an element inside the grid of tiles, and `discardedFrom` is set only by a throwing out.
- What the player sees: an earning loop takes the last stick while the player types a number, or takes the club while the question „Ta sztuka przepadnie na zawsze.” stands with focus on „Wróć”. The details close and focus is on the page's body, so a keyboard player starts the screen from the top.
- Reason: this breaks the styleguide rule "Focus does not fall to the page" and its line for Siedziba, „Gdy kafla, który otworzył szczegóły, już nie ma, fokus bierze zakładka „Skrzynka””. Before the change only „✕” in the details could hold focus. Now the number field, „Wszystkie”, „Wyrzuć” and „Wróć” hold it in ordinary use, and the question puts focus there by itself.
- Evidence: `reports/review-whole-focus-probe.test.mjs`, two cases, both fail with `expected "BUTTON", got "BODY"`. To repeat: put the file in a directory two levels below the worktree's root (it stood in `.runs/review-whole/`), with `dist/` built, and run `node --test .runs/review-whole/focus-probe.test.mjs`. This is jsdom evidence; I did not repeat it in a real browser.
- Fix: also send focus to the tab where the closed details held it and their tile is gone, with a test for both cases.

### Minor

**3. No test holds the case of one piece, which is the field's default.**
- Place: `tests/sim/chest-discard.test.mjs`; guards in `src/browser/sim/chest-discard.ts` lines 34–35.
- Reason: with `count < 1` changed to `count <= 1`, or `held < 1` to `held <= 1`, every test passes. „Wyrzuć 1”, the button as the details open, would then do nothing, and the last piece of an item could not be thrown out. The test "things leave the chest while a manual map run goes on" calls `discardCounted(state, "stick", 1)`, but asserts nothing about the sticks after it.
- Evidence: both mutants survive in StrykerJS, and both survive `tests/view/chest-discard.test.mjs` with `tests/view/headquarters-screen.test.mjs` too (77 pass each time). The code itself is correct.
- Fix: in that test assert the number of sticks left, and add a case of a chest that holds one piece.

**4. A comment now stands over the wrong test.**
- Place: `tests/view/shared-controls.test.mjs`, lines 3284–3288.
- Reason: the new test was put between the existing comment "Breaks: a field that clamps to its own range…" and the test it describes ("a number field commits what the rule the screen gives it reads…"). The new test carries two "Breaks" comments, one of them not its own, and the old test has none.
- Fix: move the first comment back over its test.

**5. The rebuilt functions of the gear have no measurement, which a skill of the product asks for.**
- Place: `src/browser/sim/gear.ts`, `placeOfPiece` and `putOnPiece`, rebuilt on the new `placeOfEqualPiece` and `withoutCounted`; both are used by the balance instrument.
- Reason: `.claude/skills/loop2-balance/SKILL.md`, "Changes that need a measurement before the merge", says that a rebuilt function of the simulation shows by a full `progression` before and after that it changes no play. The task says the change needs no `progression` measurement, and the author's report does not name the conflict.
- Why only Minor: by reading, old and new are equivalent. The old code compared `listed.kind === item` and `samePiece`; the new one compares `chosen.piece.kind === item` and `samePiece`, which itself requires equal kinds. All 3007 tests of `tests/sim` pass. No play is shown to change.
- What is needed: one sentence in the request for the merge saying that the measurement was left out and why. I did not run one.

### Outside the scope

**6. Two older gaps in the tests of `gear.ts`.** StrykerJS changes `piece.kind === item` to `true` in the default pick (line 170) and in the check of a chosen piece's kind (line 171), and no simulation test fails. The behaviour of both is older than this change. Without the first condition, putting on an item with no piece chosen could take a piece of another kind.

### Survivors of the mutation run, classified

123 mutants: 111 killed, 9 survived, 3 not covered (`reports/review-whole-stryker.txt`).

| Place | Mutant | Class |
|---|---|---|
| `chest-discard.ts` 34, 35 | `<` to `<=` | gap in the tests, finding 3 |
| `chest-discard.ts` 17, 37, 59 | `events: []` with a made-up event | not asserted; low value, no finding |
| `gear.ts` 170, 171 | condition to `true` | older gap, finding 6 |
| `gear.ts` 205, 217 | the guard before a `throw` to `false` | guards of a state that cannot arise; no finding |
| `gear.ts` 206, 218 (not covered) | text of those errors | the same |
| `gear.ts` 173 (not covered) | `-1` to `+1`, a chosen piece of another kind | goes with line 171, finding 6 |

## Declined to judge

- Whether a real phone's on-screen keyboard scrolls the page and so closes the sheet when the number field takes focus. `over-screen.tsx` closes a sheet on a scroll of the page, and this is the first field in such a sheet. The author discloses it; a headless browser shows no keyboard. It needs one try on a phone.
- The number field having no visible label, and at 1280×720 the lower button of the details standing at the edge of the window, as the author's screenshots show. The window's missing height limit is older than the change, and the author names it.
- The two layout fixes (rows of fixed height, the focus ring drawn whole) have no automated test. I judged them from the author's screenshots alone.

## Parts neither checked nor named

None. D-984 and D-985 name their unchecked parts; the parts of D-983 have tests; the changed sentences of D-503 and D-507 have tests or are named. That „Zacznij od nowa” is destructive in its window is held by `tests/view/start-anew-window.test.mjs` (line 237 on), which I opened and ran. The range changes no invariant test and takes no invariant away.

## Checks the product gives this review

- Mutation testing of changed simulation functions (D-94): **run**, on `chest-discard.ts` whole and the changed functions of `gear.ts`, `pieces.ts` and `trip.ts`. It ran in a working copy whose `stryker.config.json` had the missing file added (finding 1).

## Checks run

| Command or method | Result |
|---|---|
| `git rev-parse HEAD`, `git status`; `.the-way` against its pin | head as dispatched, tree clean, pin agrees |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 error, 0 warn, 150 info |
| `python -B tests/quality/test_mutation_test_selection.py` | **exit 1**, finding 1 |
| `python -B tests/quality/test_node_test_selection.py` | OK |
| `python -B tests/quality/test_function_and_file_size.py` | OK, nothing over a threshold |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | ran; no file made notably large by the change |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs"` | exit 0, 3007 pass; content-identifiers and simulation-inputs included |
| `node --test` on the view tests chest-discard, headquarters-screen, knowledge-kind-tab, shared-controls, accounts-screen, start-anew-window | exit 0, 314 pass |
| `node --test .runs/review-whole/focus-probe.test.mjs` | **exit not 0, 2 of 2 fail**, finding 2 |
| `stryker.js run --concurrency 3 --mutate "src/browser/sim/chest-discard.ts,src/browser/sim/gear.ts:161-175,src/browser/sim/gear.ts:187-235,src/browser/sim/pieces.ts:307-315,src/browser/sim/trip.ts:24-34"` | exit 0, score 90.24 % |
| Ten hand-made faults in the built view (no cap to the stock, details left open after a piece, typing not followed, field not reset to 1, focus after a throwing out not moved, no catch-up of time for a counted item and for a piece, question not focused, warning class gone, confirm button not destructive) | each makes `tests/view/chest-discard.test.mjs` fail |
| The author's four screenshots, opened | they show the states the report claims |
| Search repeated for `accounts-confirm` and for the chest in `src`, `tests`, `foundations`, `guidelines` | no place found that the change left stale |

Not run:
- `npm test` whole: the dispatch leaves it to CI. By finding 1 it fails there.
- The other tests of `tests/quality` and `tests/invariants`, ESLint, Prettier and the type check among them: left to CI.
- The game in a real browser: not run by me; the browser behaviour rests on the author's walk, the screenshots and the jsdom tests.
- `progression`: finding 5.

## Long commands

None over 15 minutes and none stopped. The mutation run took 9 min 7 s, the simulation tests about 4.5 min.

## Reaches beyond the dispatch

- `src/browser/view/over-screen.tsx` and `over-screen.css`: when the details close and where focus returns.
- The store of the game state: whether `act` passes the time first (D-409).
- `stryker.config.json`: finding 1.
- `balance/campaign.mjs`, `balance/character.mjs` and `.claude/skills/loop2-balance/SKILL.md`: who uses `putOnPiece` and which measurement is due.
- The shared queue's `heavy.py`: how to call it.
- The author's screenshots were downloaded from their public address.

## Working copies

- `.runs/review-whole/head`, a detached worktree of the head with a link to `node_modules`: link removed first, worktree removed, `git worktree prune` run.
- `.runs/review-whole`, with the probe, logs, index and screenshots: removed.
- Nothing remains. The reviewed worktree is clean and its `node_modules` is whole.

## Unread material

Decisions read whole: 17 of the 76 the index listed in full — D-44, D-50, D-207, D-395, D-396, D-409, D-441, D-461, D-463, D-474, D-475, D-484, D-503, D-507, D-983, D-984, D-985. The others I read as the index gives them. No decision that I found to bear on the change stayed unread.

- Part-map entry `simulation`: read in part, its list of files cut.
- Glossary: the entries headquarters, earning loop and gear read; the others by heading.
- Guideline files not opened, since their row does not match the change: those on content data, the saved game and the browser API client.

## Searches not found or unclear

- Unclear: the task says no `progression` measurement is due, while the balance skill asks for one where a function of the simulation is rebuilt (finding 5).
- Otherwise none.
