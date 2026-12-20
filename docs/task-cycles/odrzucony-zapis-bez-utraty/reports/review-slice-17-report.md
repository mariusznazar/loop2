FAIL a1d1e44e99626b801d341883858184c828b6680d

# Review of Slice 17 — the saver carries the mark until a save is stored

Range: `e1fba4b34ce8e528c227f72b1c061f02450b1732..a1d1e44e` (one commit, `a1d1e44e`). `git rev-parse HEAD` in the worktree gives `a1d1e44e99626b801d341883858184c828b6680d`, the head given. Files: `src/browser/view/game-saver.ts` (+13/-1), `tests/view/game-saver.test.mjs` (+92).

## Findings

### Critical

none

### Important

**I-1. A game built after a refused load loses its mark at a save that finds no session, so after the player signs in again the first save is sent unmarked and the refused saved game state is replaced, with no copy kept.**

- Place: `src/browser/view/game-saver.ts:120` (`let marked = options.afterRefusedLoad === true;`), `:226-228` (a `signed-out` answer halts the saver with `marked` still `true`), and the `GameSaver` type `:81-111`, which gives the page no way to read that the mark is still pending. On the page side: `src/browser/view/state-store.ts:224-230` (`keep()` hands on only `document` and `revision: saver.revision()`), `src/browser/view/app.ts:261-266` (`expire` keeps that) and `:286-297` (`enter` builds the game again from the kept document with `startFrom(...)` and `showGame(page, named, start, true)`). Plan Slice 19 (`plan.md:638-639`) sets `afterRefusedLoad` only "wherever the load refused (`start.refused !== null`)".
- What goes wrong, as the player meets it: the load refuses the saved game state, the game starts anew, and its first save does not get stored before a save is answered that there is no session (D-211). One way: the first save fails, the retries go on, and then the session expires or the password is reset. The page keeps the unsaved state (D-211). After the player signs in to the same account, that state loads without a refusal, because it is a game the game itself wrote. So `start.refused` is `null` and, under the plan, the new saver is built unmarked. The save sent at once has `basedOn` equal to the revision of the refused saved game state, because `revision` changes only on `saved` (`game-saver.ts:230-231`). The server accepts it, moves nothing because the version is the same, and the refused saved game state is overwritten. This is the loss the task exists to prevent.
- Why it matters: To do 1 of the task (`task.md:29`) says the first save after a refused load carries the mark. Choice 2 (`plan.md:700`), which the slice must make hold word for word, says the saver of a game built after a refused load sends the mark "with every save request until one is answered `saved`". Here the same game, built after a refused load, sends a request before any is answered `saved`, and that request is unmarked. D-206 puts exactly this case among its violations: "the first save after a refused load of the same version sent unmarked, so the refused saved game state is replaced and kept nowhere". `guidelines/testing.md:178-183` also says the decisions about a refused save cover the unsaved state kept in the page's memory.
- Where the fix lies: the saver is the only code that holds the pending mark (`marked`). Recommended: (a) the saver exposes it, for example a read `marked()` beside `revision()`, with a case in `tests/view/game-saver.test.mjs` showing that a marked saver halted as `signed-out` before any stored save still reports the mark, and that one answered `saved` does not. Then Slice 18 carries it in `KeptGame` and Slice 19 builds the game from the kept state with `afterRefusedLoad` where the kept state carries it, and its new test file holds the case "refused load, 401 before a stored save, sign-in, save carries the mark". Alternative: (b) leave the saver as it is, and let `state-store.ts` derive the mark in `keep()` as `afterRefusedLoad && saver.revision() === options.revision`. That is correct today, because a `saved` answer always raises the revision, but it is a second copy of the saver's rule. Either way, the plan's Slice 19 passage "wherever the load refused (`start.refused !== null`)" needs amending, so the orchestrator should change the plan too.
- Evidence: reading the code paths above. A probe at the page level is not possible on this head, because the wiring (Slices 18 and 19) is not written yet. Within the saver, the test case "a saver built after a refused load marks its first save and the retry after a failure…" shows that the mark lives only in the saver instance, and nothing in `GameSaver` reads it.
- Scope: within the task (To do 1; Settlements row 5). Its fix may land partly or wholly outside this slice's files, as given above.

Contradiction: yes — D-206 ("The browser marks the first save after every refused load … whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211)", and its *Verification* violation "the first save after a refused load of the same version sent unmarked, so the refused saved game state is replaced and kept nowhere"); task *Settlements to record*, row 5.

### Minor

**m-1. No case covers the mark staying on after a save refused as too large; a mutation that clears the mark there survives.**
`game-saver.ts:236-239`: the branch for `too-large` correctly leaves `marked` as it is, because Choice 2 says "until one is answered `saved`". But no case checks this. I ran the mutation `marked = false;` in the `too-large` branch, in a working copy of the head: `npm test -- tests/view/game-saver.test.mjs` exit 0, 29 of 29 pass. Without the mark, the next save after a refusal as too large would replace the refused saved game state with no copy. This is Minor because the slice's Goal lists the cases it requires and all of them are present, and because D-206's pair of examples ("that first save and its retries after a failure marked until one is stored") covers this behaviour for a reviewer. Still, one more case (marked save → `too-large` → next moment still marked) would let a test catch the break.

**m-2. The `decision:` lines of the four cases quote D-204 only, and the fourth claims sentences of the server the case does not hold.**
`tests/view/game-saver.test.mjs:705, 731, 752, 771`. The plan gives D-206 (Foundation entries row 7) as the entry this slice makes hold. The cases hold D-206's binding sentence "The browser marks the first save after every refused load…": a break of that sentence (the first save sent unmarked) fails case 1. Yet no `decision:` line cites D-206. A `git grep` shows that no test anywhere cites that D-206 sentence yet. Quoting D-204 is not wrong in itself: the cases hold its browser half ("The body of the first save after a refused load (D-206) holds as well the field `afterRefusedLoad` with the value `true`"), and the foundation check accepts it. The fourth case, however, quotes the whole D-204 sentence, including "the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`". The browser's saver cannot break any of that. Suggested: add a line for D-206 quoting "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game" to cases 1 to 3. In case 4, cut the D-204 quote, or replace it with the line case 1 has, because an unmarked body is the browser half of that sentence. This settles the executor's open question about row 7: the plan's row 7 is D-206 changed (`plan.md:24`), and the foundation report's numbering differs from the plan's.

## D-209 and the marker's behaviour at retries and conflicts

I read D-209 whole. The saver keeps `revision` unchanged until an answer is `saved` (`game-saver.ts:230-231`). So a marked retry after a stored save whose answer was lost names a stale basis, meets the refusal of D-209 (409 `save-conflict`), and moves nothing twice. This agrees with the cost the plan's Choice 2 accepts. On a conflict the saver halts and sends nothing more (`:222-225`). The game the page builds from the server's saved game state gets the mark only from its own load (Slices 18 and 19), so a mark never carries over to a saved game state another browser wrote. That is right, because whatever that browser's save replaced is outside this browser's reach. The header sentence of D-209 and the mark both end at the first `saved` answer and at no other, and the logout case with both options checks that they do not interfere. The mark stays in the body, which D-209's rationale gives as "the save's only input". I found no departure from D-209.

## Trust boundary

The mark is set only by `options.afterRefusedLoad === true`, so a truthy value other than `true` does not mark. It is sent only as `true` and otherwise absent, never as `false`. That agrees with D-204: a body of three fields is read as unmarked, and a tab open across the deployment saves on. The submission spreads `savedGame(stamped)`, which returns only `version` and `game`, then `basedOn`, then the mark, so no key of the document can override `basedOn` or the mark. Nothing from a document reaches the new code. The server-side checks of the field are Slices 14 and 15, reviewed before.

## Against the guidelines

- `guidelines/coding.md`, Size: `createGameSaver` stays under the threshold (`tests/quality/test_function_and_file_size.py` OK). Comments: the new comments give the contract and the decisions, and tell no history. Checking a document from outside: does not apply, because the saver reads no outside document.
- `guidelines/coding-browser-module.md`: no rule is reached, since the change has no screen, hook or DOM.
- `guidelines/testing.md`: the expected values are written out (`submissionOf` / `markedOf` built from `savedGame` and the clock, as the existing cases do). Each case names a break. There is one behaviour per case, or a table of named variants. Nothing is touched for Trust boundaries or Mutation testing: `browser-view` is not under StrykerJS, so I ran mutations by hand (below).
- `src/browser/AGENTS.md`: tokens. Not reached.

## The executor's report, checked

- The test-first claim cannot be repeated on the head. The case texts and the assertions agree with the reported failures at `sent[0]`.
- Own-work check: the mutations it lists as reasoned. I ran (b), the mark only on the first request: case 1 fails, as claimed. It does not list the `too-large` mutation, which survives (m-1).
- Walk: none due. The saver shows the player nothing new, which agrees with the change.
- Other places that state what changed: I repeated the search (`git grep` for `afterConflict`, `afterRefusedLoad`, "marks the first save" and "retries after a failure marked" in `*.md` outside `.the-way`). The only hits are D-204 and D-206, as the executor says.
- The executor's choice to make `afterRefusedLoad` independent of `afterConflict` agrees with D-206 ("a saved game state loaded after a conflict is marked as well" only where its load refused) and with the plan's Slice 19.

## Declined to judge

- The wiring of the option through `game-view.ts`, `state-store.ts` and `app.ts`, for the case of a refused load and a conflict. It belongs to Slices 18 and 19, outside this range. I-1 touches it only where the saver's state must reach it.

## Checks run

- `npm test -- tests/view/game-saver.test.mjs`, in a worktree of the head under `.runs/review-slice-17/wt`, started 09:05:23: exit 0, tests 29, pass 29, fail 0.
- Mutation, `marked = false;` added to the `too-large` branch of `answered`: same command, exit 0, 29 pass. It survives (m-1).
- Mutation, `marked = false;` right after the `saveGame` call, so only the first request is marked: same command, exit 1, 28 pass, 1 fail ("a saver built after a refused load marks its first save and the retry after a failure…"). Caught. The working copy was restored with `git checkout` afterwards.
- `npm test -- tests/quality/test_function_and_file_size.py`, in the working copy: exit 0 (2 tests OK).
- `npx prettier --check src/browser/view/game-saver.ts tests/view/game-saver.test.mjs`: exit 0.
- `npx eslint src/browser/view/game-saver.ts tests/view/game-saver.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, from the reviewed worktree's root (the working copy had no initialized `.the-way`; the reviewed worktree's `.the-way` is at `fad4c659…`, the pinned commit): exit 0, "0 errors". The reviewed worktree was left clean (`git status --short` empty).
- Not run: the full gate `npm test` without a file (held back by the handoff); a page-level probe of I-1 (the wiring does not exist on this head).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-204 (3871-3915), D-206 (3946-4018), D-207 (4020-4106), D-208 (4108-4138), D-210 (4187-4221) and D-211 (4223-4240, read up to its *Verification*): the mark's form, its rule and the saver's other rules, to judge the retries, the too-large branch and the 401 path.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md:24` (row 7), `:590-664` (Slices 17 to 19) and `:699-701` (Choices 1 to 3): to settle row 7 and to see where the wiring marks the game.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` whole (131 lines): the dispatch named line 29; I read the rest for the settlements and the decisions in play.
- `src/browser/view/app.ts:170-319`, `src/browser/view/page-game-acts.ts:160-210`, `src/browser/view/state-store.ts` (grep for `keep`, `224-234`) and `src/browser/view/game-view.ts` (grep for `keep()`): the callers of the saver, to trace the 401, conflict and reset paths for I-1.
- `.the-way/task-cycle/change/SKILL.md:125-160`: the rule on `decision:` lines, to grade m-2.
- `scripts/test.py:1-80`: how a focused test builds, to choose a working copy.

## Working copies

- A worktree of `a1d1e44e` at `.runs/review-slice-17/wt`, with a junction `node_modules` pointing to the reviewed worktree's `node_modules`. The junction was removed first with `rmdir`, and the target was checked as intact. Then the worktree was removed with `git worktree remove --force`, and the directory `.runs/review-slice-17` was removed. `git worktree list` no longer shows it. Nothing remains.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole. I read its section headings (all 1762 lines' `#` lines) and grepped for saving terms (`zapis`, `game-saver`, `afterConflict`). Its rules are visual (roles, tokens, focus, layouts, screens), and the slice changes no screen, style or sentence, so I judged the unread rules not reached.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: not read. The entries themselves (D-204, D-206) were read whole in `foundations/decisions.md`.
- D-211: read through its *Verification* opening (to line 4240), not its rationale.

## Searches not found or unclear

- A test anywhere that quotes D-206's sentence "The browser marks the first save after every refused load…": none found (`git grep 'decision: D-206' tests`). See m-2.
- The row numbering: the plan's row 7 is D-206 changed (`plan.md:24`). The executor reports that the foundation report labels D-206 as row 5. I did not open the foundation report to check this.
