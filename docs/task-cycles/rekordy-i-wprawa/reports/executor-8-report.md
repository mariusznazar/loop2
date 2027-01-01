# Report: executor of slice 8

**Status:** done with concerns

The concern: `tests/sim/journey-practice.test.mjs` has 2 failing cases on the slice's base (`2efc9e328`), before any change of this slice. It is not in this slice's *Change* and I did not touch it (see "Failing on the base").

## Commits and files

Branch `slice/rekordy-8`, base `2efc9e328`:

- `bcbd35153` test: :white_check_mark: expect a carried journey to pay its practice and raise its records
- `0faf42cf9` feat: :sparkles: pay and record a journey the carrying of a saved game ends

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/carried-closing.ts` | 19 | 1 |
| `src/browser/sim/carried-outings.ts` | 23 | 1 |
| `src/browser/sim/carried-save.ts` | 17 | 6 |
| `src/browser/sim/closed-outings.ts` | 75 | 35 |
| `tests/sim/carried-fields-fixture.mjs` | 3 | 4 |
| `tests/sim/carried-journey.test.mjs` | 236 | 5 |
| `tests/sim/carried-versions.test.mjs` | 1 | 1 |
| `tests/sim/closed-outings.test.mjs` | 30 | 1 |
| `tests/sim/reset-scope.test.mjs` | 23 | 0 |

`src/browser/sim/reset-scope.ts`, named in *Change*, is unchanged (see choice 1).

## Checks

- Tests first, before the code: `node --test --test-concurrency=2 tests/sim/carried-journey.test.mjs tests/sim/closed-outings.test.mjs tests/sim/reset-scope.test.mjs`: 50 passed, 12 failed. The exit code was not captured (piped). The new reset case passed, as the reset already behaved so. One of the 12 (the lost character) also failed after the code, through a wrong expectation of mine (carried characters gain newer skills with no practice); I corrected the expectation to the skills the document holds.
- Invariant `journey-practice`, the new case, with the payment broken for a moment (`null` passed as the returned character): `node --test --test-name-pattern="begun with a threshold" tests/sim/carried-journey.test.mjs` exit 1; restored and rebuilt, same command exit 0.
- `npm run build`: exit 0.
- After the last edit: `node --test --test-concurrency=2 tests/sim/carried-journey.test.mjs tests/sim/closed-outings.test.mjs tests/sim/reset-scope.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs tests/sim/waiting-loop.test.mjs`: exit 0, 218 passed.
- Through the shared queue: `node --test --test-concurrency=2 tests/sim/carried-fields.test.mjs tests/sim/carried-fields-50.test.mjs tests/sim/carried-fields-51.test.mjs tests/sim/carried-fields-52.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-trees.test.mjs tests/sim/carried-waiting-loop.test.mjs`: exit 0, 110 passed. Only comments and a reason string of the fixture may have changed while it ran; no logic changed after it.
- `npm run typecheck`: exit 0.
- `npx eslint <the 9 changed files>`: first exit 1 (an import left unused in `closed-outings.ts`), after its removal exit 0.
- `npx prettier --check <the 9 changed files>`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. The broken quotations of D-200 that the plan allows for did not show.
- `npx eslint -c tests/quality/eslint-size-rules.mjs <files>`: stopped unfinished after about 2 minutes, so not run. Instead: every changed source file is under 800 raw lines (largest `carried-save.ts`, 749); `carriedGame` is 157 raw lines, `closed` 84.
- Not run: the full set of tests, the directories `tests/sim` and `tests/view`, `tests/quality`, the gate (limits of the user).

### Long check

The queued batch of nine files above took 1348 s (about 22.5 min, node's `duration_ms`) with `--test-concurrency=2`. The current-version case of `carried-fields.test.mjs` alone took 406 s. Node's `--test-concurrency` is its parallel switch; it was held at 2 by the handoff.

### Failing on the base

`node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs` on a detached worktree of `2efc9e328`: 8 passed, 2 failed, the same as on my branch. Both stop at `precondition: the return`:

- "a return pays the practice of the actions farther from the camp than the threshold, once"
- "the next journey takes its threshold from the record the return raised, „Restart” included"

Guess, not verified: the attacks of the lands merged from main stop the composed journey from returning (these cases do not use `nobodyAttacks`).

## Own-work check

Requirement most likely missed: "a value that cannot be read reads as 0" together with the reader never throwing, since the payment of a return in play (`paidPractice`) has no cap and a document's practice has no bound. Check: the case "practice and a distance of a carried journey that cannot be read count as 0, and a sum stops at the largest safe integer", which passes; the load takes each of these games. The carrying therefore pays the practice with a capped sum.

## Walk through the running product

The change alters what a player sees: after a new version, the records of the character whose journey went on, and its practice.

Where: Windows 11, the built game of this worktree behind the HTTPS proxy of `npm run local`, headless Chromium of the pinned `playwright-core`, driven by a one-off script on the helpers of `tests/browser/local-game.mjs`, at 1280 x 720 and at 360 x 740 with touch. I used these helpers and not Playwright CLI of the skill `loop2-play`.

| Case | By what | Verdict |
|---|---|---|
| A saved game of version 52 with a going journey: the sentence of the safe return shows | Siedziba, computer and phone | passed in both |
| The same: the character's card shows both records | Siedziba, computer and phone | passed: „Podróże: najdalej 5 kafelków, z powrotem 5”, no sideways scroll |
| The same: the practice of the journey is paid, and only to its character | the saved game state the server holds after the carrying | passed: exploration 4, cooking 42 (40 + 2), the others unchanged, no journey |
| A reset of „Mapy” with a going journey: both records stay, no practice is paid | window on Programy, then the server's state and Siedziba, computer only | passed: „Najdalej” 7, „z powrotem” 2, exploration 0; card „Podróże: najdalej 7 kafelków, z powrotem 2” |
| Side observation | | nothing |

What I did not check: the practice numbers on the screen Postać (the skill trees were not opened, the numbers were read from the saved state); the reset in the phone layout (no screen changed by this slice); versions 50, 51 and the current one in the browser (held by tests). No screenshot, since no screen's look changed.

Left to Slice 11: nothing named by me; the plan gives it the walk of the whole change.

## Choices

1. `closedOutings` takes a fourth parameter `returned: CharacterId | null = null`: the carrying names the character of the going journey, a reset names none. This is how the caller tells which of the two closes the journey; the default is why `reset-scope.ts` and the older test calls stay as they are. Way rejected: a required flag, which touches every caller, `tests/sim/waiting-loop.test.mjs` outside *Change* among them. Cost if wrong: a future caller that should pay and forgets the argument pays nothing.
2. The parameter is an identifier and not a flag because a damaged document may put one character on a loop and on the journey; the closing then numbers the journey's holder as unlisted for its gear, and the practice and records still go to the real character. Way rejected: a flag, which would silently pay nothing there. No test covers this damaged case.
3. The records are raised by `teamHavingBeen` and `teamAfterReturn` of `journey-records.ts`, the latter given a journey with no practice; the practice is then paid with the capped sum. Way rejected: changing `paidPractice` in `skills.ts` or `journey-records.ts`, both outside *Change*. Cost if wrong: a later change of what a return does in `teamAfterReturn` also acts on the carrying.
4. The cap of the loops' payment and of the journey's is one function, `paidSkills`, in `closed-outings.ts` (the former one, generalised). It repeats the shape of `paidPractice` of `skills.ts` and differs deliberately by stopping at the largest safe integer.
5. The journey's practice, gone skills and distance are read by a new `carriedTravel` in `carried-outings.ts`, only for a journey that goes on. Practice that cannot be read is silent, as for a loop.
6. A changed expectation for a requirement's cause (D-546): the case "a carried journey takes no use of the resurrection, and its practice is lost as that of a map run" now expects the practice paid and has a new name. The quotations of D-546 in the three test files have its new words.
7. In `carried-fields-fixture.mjs` the practice and `farthest` of a journey left the skipped list; the reason of the two bound numbers, which said "skipped for now", now says why they stay skipped.

## Other places that state what changed

Searched over `git ls-files` without `.the-way` and the kept carried documents, with `rg -U -i` and `\s+` between words: "no practice paid", "practice is lost", "bez wprawy", "skipped for now", "not carried with them", a journey losing its practice; and in `foundations/decisions.md` "practice lost / not paid / no practice".

- Changed, inside *Change*: the quotations of D-546 in the three test files; the reason in `carried-fields-fixture.mjs`; the head comment of `carried-outings.ts`; the comment of `lostGoneSkills` in `carried-save.ts`.
- Found and left: `foundations/decisions.md:4659` (*Rejected* of D-546, a record of what was rejected); D-1530 states the new rule; `guidelines/coding-saved-game.md:436` says a going journey ends as a safe return, which still holds.
- Calls of `closedOutings` in product code: `carried-closing.ts` (changed) and `reset-scope.ts:77` (unchanged, as intended). `tests/sim/waiting-loop.test.mjs:311`, outside *Change*, calls it with three arguments and stays right.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`: the method.
- `src/browser/sim/journey-records.ts` whole, `closed-outings.ts`, `carried-*.ts` of my change whole; by search: `carried-team.ts` (`carriedRecords`), `skills.ts` (`paidPractice`), `resurrection.ts` (`teamAfterDeath`), `journey.ts` (`settleJourneyDeath`), `saved-game.ts` (records), `types.ts`: to see what the document's records and practice already get.
- `foundations/decisions.md` D-200, and the limits of D-425 by search: the allowed foundation errors and the size rule.
- `tests/sim/journey-fixture.mjs`, `journey-practice.test.mjs`, `waiting-loop.test.mjs`, `saved-game-fixture.mjs`: fixtures for the new cases.
- `.claude/skills/loop2-play/SKILL.md` (lines 1-200) and `tests/browser/local-game.mjs`: the walk.

## Working copies

- `.runs/executor-8/base` (detached worktree of `2efc9e328` with a junction `node_modules`): junction deleted, worktree removed and pruned; the side worktree's `node_modules` is intact.
- `.runs/executor-8/walk.mjs`: removed, and the directory with it.
- Against the rule, my edit scripts and two test logs first stood in the session's scratch directory, and one npm log in the side worktree's root; all are removed.
- Left: `.runs/local-start/` in the side worktree, made by the product's own local start.

## Unread material

- `.claude/skills/loop2-play/SKILL.md` is not named by the dispatch; read in part. Of what the dispatch names: none. The guideline files were read whole, some of them after the code was committed; nothing in them called for a change.

## Searches not found or unclear

- The failing cases of `journey-practice.test.mjs` on the base are announced neither in the handoff nor in my section of the plan.
