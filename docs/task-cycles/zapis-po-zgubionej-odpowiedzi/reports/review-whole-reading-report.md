PASS bc3b8dddba701e0ffcac16b8334db7b99eb5a755

The reading left open in `review-whole-report.md` (*Unread material*), and the change `c7bb6455..bc3b8ddd` judged against it. `git rev-parse HEAD` is the head given. The last commit, `224bec13..bc3b8ddd`, was read whole too: it changes wording only, in D-206, D-208, D-323, three comments and one quotation in a test.

## Findings

Critical: none. Important: none. Minor: none. Out of scope: none.

What the reading put to the test, with the answer:

- **D-97, D-208.** The save sent after the own save is found decides about the logout; the sentence and the retries last until it is saved (`src/browser/view/game-saver.ts:277-281`, `:311-312`). Agrees.
- **D-204, D-206, D-399.** The mark goes out until one marked save is known to be stored. An own marked save found on the server has already moved the stored one into the previous save, so sending on unmarked is right, and a second mark would push the player's older save out. Agrees.
- **D-210.** The refusal of a lower version is answered before any comparison and leads to no fetch. Agrees.
- **D-212, D-247.** The own save found builds no game, so nothing is paused and no catch-up runs; another browser's save still goes the way of a load. Agrees.
- **D-402, D-544.** A swap stands still through the comparison and takes the revision of the save after it. After the swap the new game starts with an empty list, so a reset with a lost answer still heals itself as D-402's rationale says. Agrees.
- **D-441, D-463.** The remembered judgings are cleared only where a game is built after another browser's save; with an own save found they stay, rightly, since the state stays. Agrees.
- **D-386, D-248.** A clock reading that is no safe integer is refused before the request leaves, so it never enters the list. Agrees.
- **D-407, D-532.** The list of save times is kept in the saver and nothing is drawn from it, so it is no member either decision has to name. Agrees.
- **D-07, D-109, D-202.** The fetch is the signed-in account's own read, and the server computes and learns nothing new. The table of *Trust boundaries* in `guidelines/testing.md` needs no new row. Agrees.
- **D-117, D-351, D-425.** `signedOut` keeps no state in the client; the import from the simulation follows the part map; the split into `save-failures.ts` adds no exception to the size rule. Agrees.
- **D-78, D-82, D-84, D-264, D-268.** The new cases name behaviour and condition, take expectations from decisions, use the harness's `assert` and `press`, and the round trip of a document runs on a real server and database. Agrees.
- **`guidelines/styleguide-browser-view.md`.** The change adds no control, role, value, style or player's sentence; the sentence of a failed save stays in its row under the menu bar, and „Wyloguj” keeps its waiting text through the comparison. No list in the guide has to name `save-failures.ts`.
- **`guidelines/testing.md`, *AI in tests*, *Mutation testing*.** No simulation file changed, so no mutation run is owed. D-75 and D-88 ask for a check in a browser; `review-whole-report.md` holds the one of point 10.

## Checks run on this head

- `npm test -- tests/view/game-saver.test.mjs`: exit 0, 44 of 44 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- Not run on this head: the other test files, ESLint, Prettier and the size test (last run by me on `224bec13`), the browser check (last run on `a0b50122`), and `npm test` whole, which the handoff leaves to CI.

## Working copies

No worktree was made. The three checks ran in the reviewed worktree; the test's build writes only ignored files, and `git status` is clean. `.runs/review-whole/` held printouts for reading and logs; removed.

## Unread material

- Read whole now, with rationale and *Rejected*: D-97, D-204, D-206, D-208, D-210, D-212, D-399, D-402, D-544.
- The questions of all 388 decisions were read one by one. Those that bear on the change were opened whole: D-07, D-28, D-39, D-42, D-73, D-75, D-78, D-81 to D-84, D-88, D-96, D-104, D-109, D-112, D-117, D-137 to D-139, D-202, D-203, D-205, D-213, D-219, D-221, D-240, D-242, D-247, D-250, D-252, D-253, D-262, D-264, D-268, D-285, D-286, D-351 to D-353, D-386, D-400, D-407, D-409, D-411, D-417, D-422, D-425, D-435, D-441, D-463, D-482, D-514, D-532. The rest were judged by their question alone as not bearing on it.
- `guidelines/styleguide-browser-view.md` and `guidelines/testing.md`: read whole.

Nothing named in the earlier report stays unread.

## Searches not found or unclear

none
