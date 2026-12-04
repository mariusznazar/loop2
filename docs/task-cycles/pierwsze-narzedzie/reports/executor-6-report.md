# Executor report — slice 6 — the version of the saved game state rises to 17

- **Status:** `done with concerns`
- **Task:** pierwsze-narzedzie. **Slice:** 6. **Base:** 63f611702c58fa8127b157a174fc420cfeeaef03. **Worktree:** the task's worktree, branch task/pierwsze-narzedzie.
- **Commit:** `c6dda771` — `feat: :sparkles: the saved game is of version 17, which holds the toporek in the backpacks and the chest, ... (slice 6, D-206, D-469, D-471)`. Six files, 235 lines added and 34 removed in total.

## Concerns

1. **Walk of the running product not performed.** The change alters one thing a user sees: a saved game of version 16 is now discarded at the load (D-206), so the player starts anew. I did not start the product or the browser; the verdicts below rest on the load's tests, not on the running product. See "Walkthrough".
2. **D-443 Verification names a test case I renamed.** `foundations/decisions.md:8898` says "one of version 16 holding one of the three with no target skipped and named". I renamed the test "a program of a version 16 document holding one of the three verbs..." to "a program of a current-version document ...", because the test reads the current version. The decision's Verification still names the old case. That is a place outside my Change, and I did not change it (foundation entries go through skills).

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/saved-game.ts` | `SAVED_GAME_VERSION` 16 → 17; history comment gained a sentence on version 17 |
| `tests/sim/saved-game.test.mjs` | version-16 document kept as `DOCUMENT_V16`; new current `DOCUMENT` (version 17, toporek in the map run's backpack with its piece 4/30, wear 9); `HEADQUARTERS_V16` kept, current `HEADQUARTERS` derived; helper `withHatchetCounts`; new case "the document of version 16 is refused as version, whatever its game holds" beside the version-15 case; the version tests and the other-version list updated |
| `tests/sim/saved-game-pieces.test.mjs` | new cases "a toporek kept piece by piece loads at the edges of its numbers, with a wear below its uses, in each place" and "a toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place"; the version guard now 17 and the refusal list 13–16 |
| `tests/sim/previous-programs.test.mjs` | the table reads versions 1 to 17, 17 the current one; the loop over versions includes 17; the verb test renamed to "a program of a current-version document ..." |
| `tests/sim/saved-game-spells.test.mjs` | version guard 16 → 17 |
| `guidelines/testing.md` | rows of `saved-game.ts` (version-16 case, version-17 current, slice 2's tool cases, the two toporek cases) and of `previous-programs.ts` (versions 1 to 17, 17 current, renamed verb case) |

Prettier was run on the changed test file (`tests/sim/saved-game.test.mjs`); `prettier --check` passes on all changed files.

## Checks (command and exit code)

Base, before my edits, same worktree at 63f61170:
- `npm test -- tests/sim/saved-game.test.mjs` → exit 1; 62 tests, 33 pass, 29 fail. The failures are the current-version documents, which hold no `stoneHatchet` count and are refused as shape. This is the target of the slice.

Fail-once run of the invariant test (after writing the tests, before the bump):
- `npm test -- tests/sim/saved-game.test.mjs` → exit 1; 63 tests, 25 pass, 38 fail. The new case "the document of version 16 is refused as version, whatever its game holds" fails (`SAVED_GAME_VERSION` still 16, so the version-16 document is accepted); the version-17 document's assertions fail too.

Final checks, after the commit's content:
- `npm test -- tests/sim/saved-game.test.mjs` → exit 0; 63 of 63 pass.
- `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 0; 23 of 23 pass.
- `npm test -- tests/sim/previous-programs.test.mjs` → exit 0; 36 of 36 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs` → exit 0; 16 of 16 pass. (First run exit 1: the version guard `SAVED_GAME_VERSION, 16` in its test "a turn of „Iskra”, ..."; I changed it to 17 and reran.)
- `npm test -- tests/sim/saved-game-suppression.test.mjs` → exit 0; 5 of 5 pass.
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, "6 errors". The same count the handoff gives for the head. Its lines are quotations in `tests/sim/gear-combat-wear.test.mjs:215,399`, `tests/sim/gear-wear.test.mjs:250,320`, `tests/sim/pressure.test.mjs:224`, `tests/sim/skills.test.mjs:899`, plus one `foundations/invariants.md:968` entry on `action-duration-minimum`. None is in this slice's files. I did not confirm the head's list line by line.

Own-work mutation probe (not a failing check):
- Loosened the bound of `shortening` from 1 to 0 in `PIECE_NUMBER_BOUNDS`, ran `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 1, 2 fail: the old refusal case of slice 2 ("a tool kept piece by piece with no shortening or use ...") and the new toporek refusal case. Restored the bound, reran → exit 0, 23 of 23.

Not run:
- `npm test -- tests/view/account-screen.test.mjs`, `tests/view/previous-save.test.mjs`, `tests/view/judging-cache-page.test.mjs`: they use `SAVED_GAME_VERSION` only relatively (`- 1`, `+ 1`), so I expect no change, but I did not run them (not in this slice's checks).
- The whole suite: not run, as the handoff forbids.
- `python -B .the-way/instruction-files/check_instructions.py`: not run (not in this slice's checks).

## The own-work check (SKILL.md section 3)

- Requirement that my work most likely does not meet: the version bump must reject every version-16 document as version, and the current document must load while the toporek's numbers stay inside their bounds at every place. Check: the new refusal case and the edge-load and refusal cases above, plus the mutation probe. Result: pass after the bump; the mutation is caught.
- The walk (below) is the part I did not do.

## Walkthrough (`.the-way/task-cycle/change/walkthrough.md`)

I read the method, which the handoff did not name. The change alters one user-visible behaviour: a saved game of version 16 is discarded whole at the load, and the player starts anew, as D-206 requires for a raised version. It alters no screen, no command text and no answer of the API except for documents of version 16.

Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| A save of version 16 loads as a new game in the browser (the player starts anew) | the running product, the browser on a server with a version-16 save | not checked: I did not start the product; the cost and the handoff's focused checks led me to leave it to the orchestrator |
| A save of version 17 with the toporek in its backpack loads back whole | the load function, as the tests call it | checked at the load's level: `saved-game.test.mjs` "a document of the current version loads into the state it describes" passes |
| A toporek at its edges (shortening 1, uses 1, wear below uses) loads in each place | the load function | checked at the load's level: `saved-game-pieces.test.mjs`, pass |
| Side observation | reading of the foundation and the tests | the D-443 Verification mismatch in Concerns 2 |

What I did not check: the running product, the browser, the server's handling of a version-16 save, and the view tests listed above. The walk belongs to the orchestrator's decision: it needs a running product and a version-16 save on the server.

## Reaches beyond the dispatch (SKILL.md section 1)

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `.the-way/product-guidelines/testing/SKILL.md` (whole): the method and the testing guideline, as the handoff names; `walkthrough.md` was not named but the method requires it for a user-visible change.
- `guidelines/coding.md`, `guidelines/coding-saved-game.md`, `src/browser/AGENTS.md` (whole), as named.
- `foundations/decisions.md` D-206, D-386, D-401, D-471 and D-469 quoted in the test comments, at the ranges named; `foundations/invariants.md` `save-version` and `previous-save-programs-reader` at the named ranges.
- `src/browser/sim/saved-game.ts` lines 98–130 (version comment), 715–760 (piece bounds and reader) and the reader's `version` check: to place the change, which is a one-line constant.
- `src/browser/sim/data/items.ts` lines 503–535 (the hatchet's row: `tool: { shortening: 4, uses: 30 }`, `fits: "pocket"`); `src/browser/sim/data/balance.ts` (`chestCapacity: 60`).
- `tests/sim/saved-game-pieces.test.mjs` lines 1–170 and 690–820 (fixtures and the slice-2 tool cases), `tests/sim/previous-programs.test.mjs` 120–140 and the verb test.
- `guidelines/testing.md` rows 176–177 (long rows, read whole).
- `docs/task-cycles/pierwsze-narzedzie/plan.md` lines 1–5 only, to confirm the base; the rest of the plan and the task were not read.
- Searched the foundation and guidelines for stated version numbers (see the search below).

## Choices made

1. **The toporek's place in the current document.** Chosen: one toporek in the backpack of Ala's manual map run (count 1, piece 4 minutes/30 uses/wear 9), added to `DOCUMENT`. Rejected: a toporek in the chest, or in a pocket — the backpack is the place the task names. Cost if wrong: none for the load; the tests would show it.
2. **Counts by a fixture walker, not by hand.** `withHatchetCounts` adds `stoneHatchet: 0` to each backpack and the team's chest of the new document. Rejected: writing the key by hand in about 20 places across the version-16 document and the mutation cases. Cost if wrong: a missed count keeps the document refused as shape, which the tests show; the walker copies, so the version-16 document stays as written. The walker does not touch the away report's `chest`, which is a change of items (the first draft did, and the test showed it).
3. **Version-16 documents kept as written.** `DOCUMENT_V16` and `HEADQUARTERS_V16` keep their old contents, so the refusal case tests the old shape under the version. Rejected: adding the toporek to them. Cost: none.
4. **Two mutation cases touched.** "a combat result whose backpack holds the whole carrying capacity" and "... holds 16 pieces, over the carrying capacity" now carry `stoneHatchet: 0`, so each refuses for its named reason and not for a missing key. Rejected: leave them, which would make them refuse for the new key. Cost if wrong: they would pass for the wrong reason.
5. **Other-version list.** `[0, 10 … 15, 17, -1]` became `[0, 10 … 16, 18, -1]`, and the case "version 17 of another shape" became "version 16 …". The archetype case "version 17 with an archetype absent" became "version 16 …" with the expected reason `version`, since it names a version that is now another one. Cost if wrong: the case would test a different refusal.
6. **Previous-programs verb test renamed** to "a program of a current-version document ...", since it reads the current version. This left the D-443 Verification mismatch named in Concerns 2.

## Other places that state what changed

Search: `SAVED_GAME_VERSION`, `version: 16`, `wersji 16`, `wersja 16`, `version 16` and `version 15` in `foundations/`, `guidelines/`, `src/`, `tests/sim/`, `tests/view/`.
- Changed: `src/browser/sim/saved-game.ts` (constant and comment); `tests/sim/saved-game-spells.test.mjs` (guard); `tests/sim/saved-game-pieces.test.mjs` (guard and refusal list); `tests/sim/previous-programs.test.mjs` (table, loop, renamed case); `guidelines/testing.md` rows 176–177.
- Named, not changed: `foundations/decisions.md:8898` (D-443 Verification, "one of version 16 ... skipped and named"), outside my Change and a foundation entry, see Concern 2.
- Not changed, no number stated: `foundations/decisions.md:4331` (D-401 Verification, "from 1 to the game's current one"); `guidelines/coding-saved-game.md:100` (says the constant stands beside the reader, no number).
- View tests use the constant only relatively; not changed.

## Searches not found or unclear

- The codes D-478 and D-479 in my new comment in `saved-game.test.mjs` and D-456 in `saved-game-pieces.test.mjs` are copied from comments already in those files; I did not read the decisions to verify them.
- The 6 errors of the foundation check: I did not confirm the head's list line by line; I am relying on the handoff's count and on none of the listed lines being in this slice's files.

## Working copies

- `.runs/executor-6/` — a copy of the base test file made with `git show` and the test outputs of the probes. Removed; its contents are summarised above.
- No worktree of mine was created; the worktree is the orchestrator's and was not removed.

## Problems observed

- None in the product code beyond the version bump. The slice 2 tool bound and tests were already in place and passed the mutation probe.
