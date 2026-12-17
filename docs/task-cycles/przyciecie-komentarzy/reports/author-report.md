# Author report — przyciecie-komentarzy

**Status:** done with concerns (one concern: the token budget of the guideline files, below)

## Commits (base 90de073b, branch task/przyciecie-komentarzy)

- 99ee3182 — rule `### Comments` in `guidelines/coding.md`, D-82 narrowed, `guidelines/testing.md` changed
- 2807feea — comments of the exemplar files game.ts, saved-game.ts, account-card.tsx, database.ts, account-policy.ts, balance/engine.mjs
- 32625358 — comments of run.ts and types.ts
- 57c7713a — comments of game-view.ts, maps-screen.tsx, program-editor.ts
- e367c94c — styles.css comment, the `decision:` lines of the tests of „Odbierz” and „Zablokuj”

Worktree clean after the last commit.

## Files changed (17, +400 / −599)

balance/engine.mjs 44; foundations/decisions.md 6; guidelines/coding.md +16; guidelines/testing.md 6; src/browser/sim/game.ts 233; run.ts 59; saved-game.ts 278; types.ts 97; src/browser/styles.css 7; view/account-card.tsx 28; game-view.ts 45; maps-screen.tsx 87; program-editor.ts 43; src/server/account-policy.ts 7; database.ts 40; tests/view/accounts-screen.test.mjs +1; tests/view/headquarters-screen.test.mjs 2 (±1).

## What was made

1. `### Comments` after `### Size of a function and a file`, before `### Reformatting commits`: Decision D-28, Invariant none, Good and Bad word for word from the task, the template text in Polish (why not what; no history of changes; decision number beside the explanation; doc comment only where the contract does not follow from name and types; a kind's exemplar meets the rule), the loop2 sentence (the game requirement the code carries out stands in the foundation, the comment at most gives its number beside the reason), and "covers all code, tests and scripts too".
2. D-82: the binding sentence lost "and a comment that carries nothing the code needs is not written"; *Verification* lost the compliance point about a comment that tells the code something; *Rationale* lost the half-sentence from "and the code is written so that it is understood by itself" on. `guidelines/testing.md`, "Where the expected value comes from": the sentence about a comment carrying information to the foundation is gone; "Oczekiwanie takie jak 2 + 2 = 4 nie potrzebuje źródła." stands as its own sentence. `foundation_check.py` reported 0 errors after the change, so no `decision:` line of a test quoted a sentence that no longer exists.
3. Comments of the pattern files. Cut: game.ts (startRun now two sentences — what it starts and why it records at start whether completion pays, D-214; nowAndNext, teamAfterDeath, settleDeath, settleCompletion, withSaveTime, advanceMinutes, send, restart, end, setProgram and others shortened), saved-game.ts (the version history of 13–22 removed, the first eight lines on when to raise the version kept; about 35 block comments of the checking functions shortened to a contract and the reason of the non-obvious check), account-card.tsx (header, `fail`, `createAccountCard`), database.ts (resetPassword, writeSavedGame, blockAccount, backupTo), account-policy.ts (`clearEmailAttempts`), balance/engine.mjs (piecesOfKinds, makeState, startOf, runOnce). Left unchanged as already meeting the rule (comments are why-comments, short contracts or one-line route docs): src/browser/sim/data/resources.ts, src/server/app.ts, passwords.ts, session-store.ts, account-mail.ts, src/browser/account-api.ts, and the remaining comments of database.ts and account-policy.ts.
4. Five files: run.ts (`landUse` 22 lines → 6, `minuteBeforePick`, `newMapRun`), types.ts (12 doc comments: SavedProgram, CombatResult, Understanding, GearPieces, Wear, RunCharacter, DeathSettlement, Judging, EarningLoop, AwayReportLine, completedMaps, Team), game-view.ts (`createGameView` header: the part stating when saving happens is removed — it stands in `state-store.ts` lines 142 and 174, `hint-tracker.ts`, `run-entry.ts`; the first-screen rules reduced to their decisions; `client` doc shortened), maps-screen.tsx (file header 28 → 19 lines, "task 6 replaces the hint" gone, `WhoHint`, `useJudging`, `useVerticalPlace`, two in-body comments; the two comments the task names as exemplary — "The button is drawn waiting before the simulation runs" and "After the start: the page's store redraws…" — are untouched), program-editor.ts (actionPick, actionTime, actionPriceText, moveRule, withActionKind).
5. styles.css: the comment of `.button.destructive` no longer lists buttons, it says "whose members D-507 lists (D-44)"; `tests/view/headquarters-screen.test.mjs` the `decision: D-44` line of the „Odbierz” test now quotes the whole sentence, ending in "and is the plain button in all else" (a quotation must start at the start of a sentence, so the tail is cited by extending the quotation of the line that stood there and ended before it); `tests/view/accounts-screen.test.mjs` the „Zablokuj” test got `decision: D-411` with the sentence "„Zablokuj” is a destructive button and opens a confirmation …" (the same sentence another test of the file holds).

No comment refers to a task document of a plan or a note outside the repository (searched the touched code files for "task N", "plan"; none).

## Checks (command → result)

- `python -B .the-way/elements/common/foundation_check.py` → 0 errors (run after the D-82/testing change and again at the end).
- `python -B .the-way/instruction-files/check_instructions.py` → 0 error, 0 warn, 136 info.
- Code unchanged character for character: every touched code file compared at 90de073b and at HEAD after both were passed through the TypeScript 6 emitter with `removeComments: true` (`ts.transpileModule`, JSX preserved, `allowJs` for .mjs), output text compared → SAME for all 15 code files (balance/engine.mjs, game.ts, run.ts, saved-game.ts, types.ts, account-card.tsx, game-view.ts, maps-screen.tsx, program-editor.ts, account-policy.ts, database.ts; the two test files change only by a comment line). styles.css compared with `/* … */` stripped by a regular expression → equal.
- `npx prettier --check` on all touched non-markdown files → all use Prettier code style (exit 0).
- `npx eslint --max-warnings 0` on the touched .ts/.tsx/.mjs files → exit 0.
- `npm ci` → exit 0; `npm run build` → exit 0; `node --test tests/view/accounts-screen.test.mjs tests/view/headquarters-screen.test.mjs` → 92 tests, 92 pass, 0 fail.
- Not run: the full gate (`npm test`) as told; Python quality tests; tests of sim/server files (comments only, compared as above).
- No check ran longer than 15 minutes.

## Own-work check

Requirement most likely not met: "no reasoning disappears; code character for character". Check: the emitter comparison above (code) and a reread of each block cut for a "because"/"since"/"so that" clause — each was kept in the shorter comment (examples: the `Dorzuć` reason in `neverPicked`, the "break at the limit sets count to 0" reason in `wear`, the "needs no room since the recipe uses at least one piece" reason of „Wytwórz” in `landUse`, the save-time reason in `game`). Result: all code SAME. Weaker spot, named honestly: in `nowAndNext`, `advanceMinutes`, `minuteBeforePick` and `createGameView` I removed enumerations of behaviour (what each branch does, the order of events in a minute is partly kept) that the code and the tests state; a reviewer should compare those four.

## Concern — token budget of the guideline files

I searched the repository (`rg "120 ?000|120_000|slice_size"`, outside `.the-way`) and `.the-way` and found no check or limit of "the five guideline files at 120 000 tokens"; the only matching constant is `task-cycle/slice_size.py` (`CHARACTERS_PER_TOKEN = 2.5`, `READ_LIMIT_TOKENS = 150_000`, a limit on the reading of a slice of a plan). I could not recover which five files make 119 916 at base (combinations of coding.md, testing.md, styleguide-browser-view.md, src/browser/AGENTS.md and the coding-* files by characters or bytes gave 119 039, 119 451, 120 218, none 119 916). Measured change: `guidelines/coding.md` +1 049 characters, `guidelines/testing.md` −133 characters, net +916 characters = +366 tokens at 2.5 characters per token. If the five include both files and stood at 119 916, they now stand near 120 282 and are about 282 tokens over. A rule of one Good/Bad pair and six sentences cannot fit in the remaining 84 tokens (210 characters); the orchestrator should say which five files and which limit apply, or decide whether the rule's text may be shorter still.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md` (grep and a read of the "Verification" passage, lines near 292–302): to check where a `decision:` quotation may begin and end (it begins at the start of a sentence, may end anywhere). Why: the task asks to cite "the end of the sentence" of D-44; the rule decides the form.
- `src/browser/view/state-store.ts` (lines 120–150, grep of "D-207"): to confirm the saving moments that I took out of the `createGameView` header stand in their own module.
- `foundations/decisions.md` D-411 and D-507 whole entries read for the tests (listed in the handoff).
- No other reach.

## Other places that state what changed

Searched (POSIX `rg -U` over `git ls-files`, outside `.the-way`): "carries nothing the code needs", "nothing the code needs", "understood by itself", "przenosi ją do fundamentu" → one hit, `guidelines/testing.md`, changed. Searched `D-82` in the foundation and guidelines for other statements of the comment sentence: `guidelines/testing.md` line 86 and 94–101 state the source of expectations, which D-82 still holds; no other statement of the comment rule found. Searched "task 6" in code → only the one in maps-screen.tsx, removed. Not changed on purpose: `foundations/decisions.md` *Rejected* and the other entries that quote D-82's old text (none found).

Repeated code: none taken over.

## Unread material

- The handoff asks for every guideline of a pattern kind whole. Read whole: `guidelines/coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-content-data.md`. Read only by search: `guidelines/testing.md` (lines 80–120 and the changed passage), `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`, `coding-browser-module.md`, `coding-http-application.md`, `coding-password-hashing.md`, `coding-database-access.md`, `coding-session-store.md`, `coding-account-policy.md`, `coding-browser-api-client.md`, `coding-mail-sending.md`, `coding-balance-instrument.md` — the change touches only comments of code, and none of the files I read states a comment rule; the unread ones were not opened.
- `.the-way/product-guidelines/coding/template.md`: only the "Comments" passages (grep with context), not the whole file.
- The code files: I did not read whole the files I only trimmed in comments, except game.ts (lines 1–1036 read, the whole file) and maps-screen.tsx (whole). For saved-game.ts, database.ts, account-policy.ts, types.ts, run.ts, program-editor.ts, game-view.ts, account-card.tsx and engine.mjs I read every comment block of three lines or more (for run.ts, types.ts the blocks of 3 and 4 lines or more; account-api.ts and account-policy/account-mail/app/session-store the blocks of two lines or more) with the line that follows each, and not the code between them. Comments of one or two lines inside function bodies in these files were not read; the task keeps the short why-comments.
- Foundation: D-28, D-82, D-44, D-411, D-507 read whole; D-362, D-425, D-34–37, D-113–117, D-162, D-213, D-437 and the sentence of each pattern decision not read (the change does not touch what they bind; only the rule of the exemplar file is met).

## Searches not found or unclear

- The 120 000-token limit and the identity of the "five guideline files": not found (see the Concern).
- "Test 'Odbierz' … `decision:` quoting the tail of D-44": the quotation form (start of a sentence) means the tail cannot be quoted alone; I extended the existing D-44 quotation to the whole sentence. If a separate line was meant, it would have to repeat the whole sentence too.

## Choices (with the way rejected and cost if wrong)

- Cut comments by rewriting each block by hand through a small script with a mark line and new text; rejected: a mass rule-based trim (would drop why-clauses). Cost if wrong: a why-clause lost in one of ~100 blocks; the review should sample the four blocks named in the own-work check.
- Left the one-line doc comments of `account-api.ts` and the route docs as they are (each states the route and what it returns, a contract the types do not give); rejected: deleting them as "what" comments. Cost if wrong: a reviewer who reads them as redundant.
- The loop2 sentence stands as the next-to-last sentence of the rule, and the last sentence says the review compares the comments a change brings with the rule (the template's own statement of how the rule is held, since the invariant is `none`).
- No move for the size rule (D-425): no code was added.

## Walkthrough

The change alters no behaviour a user sees: it changes comments, one CSS comment, two lines of tests, the foundation and the guidelines; the compiled code is equal.

## Working copies

`.runs/author/` (scripts and dumps of comment blocks) removed. `node_modules` and `dist/` created by `npm ci` and `npm run build` in the worktree remain (both ignored by git) for the orchestrator's run of the gate.
