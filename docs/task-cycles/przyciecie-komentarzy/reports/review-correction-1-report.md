FAIL 736af1b783b0831057f8a066fbd26c32fa6939c8

# Review of correction 1 — the decisions of the pattern files read whole

Reviewed range: base `90de073b0ab6070d1c2a55d338574e4f9e8939ba` .. head `736af1b783b0831057f8a066fbd26c32fa6939c8`.
`git rev-parse HEAD` in the worktree is `83e54e59c6f0de1c0edd2a6ce53f5dba2e744d00`; `git diff --quiet 736af1b7 HEAD` exits 0 (the two trees are equal), so the commits after the head only add and remove the cycle record, as the handoff says.

Counts: 3 blocking (Important), 8 Minor, 0 out of scope.

## Remarks

- Remark 1 (read whole the decisions of the pattern files, of destructive buttons and of the size limit, and check each rewritten comment of those files for a lost or changed reason): **made** by this review. Every decision it names was read whole (see Unread material). The check found three rewritten comments in `src/browser/sim/game.ts`, the exemplar of simulation modules (D-35), that lost a reason or now state what the code does not (findings 1–3), and eight lesser losses of a qualifier or a contract detail (Minor findings 4–11). The other pattern files the change touched — `src/browser/sim/saved-game.ts`, `balance/engine.mjs`, `src/browser/view/account-card.tsx`, `src/server/account-policy.ts`, `src/server/database.ts` — and the comment of `src/browser/styles.css` lost no reason I could find; their lesser losses are among the Minor findings. No comment of the range touches D-425.
- Remarks 2–4: accepted by the human; nothing to make.

## Findings

### Important

**1. `src/browser/sim/game.ts:252-260` — the comment of `nowAndNext` states the forecast for a minute in which the code does not forecast.**

The rewritten comment says: „Potem” (D-335) is forecast by running the game's own minutes up to the minute the action under way ends and reading the pick there; only where an attack, a discovery, a death or the completion falls in those minutes, or the run has ended, is it the winner of `ruleSigns`. The base comment held a third case, word for word: "In the minute an attack resolves, it is the rule of the action that started in that minute." The rewrite removed it. The code still has that case: `nextLine` (`src/browser/sim/game.ts:280-285`) returns `pickedLine(current)`, the rule of the action started in this minute, before any forecast, when `run.lastCombat.resolveMinute === run.minute && current?.startMinute === run.minute`. For that minute the comment now promises the pick at the end of the action, and the code gives the action now under way. D-335, third paragraph: "In the minute an attack resolves, where „Teraz” still reads the fight, the row names the rule of the action that the game started in that minute." The comment of the exemplar now restates D-335 without that qualification; the task about splitting `game.ts` copies and moves this function, so an agent that trusts the comment may "fix" the early return away.
Evidence: `git diff 90de073b 736af1b7 -- src/browser/sim/game.ts`, the hunk at `@@ -257,20 +251,12 @@`; the branch at `game.ts:280-285`; D-335 in `foundations/decisions.md:12406-12408`.
Contradiction: yes — D-335 (the minute an attack resolves names the rule of the action started in that minute).

**2. `src/browser/sim/game.ts:252-253` with `src/browser/sim/now-next.ts:38` — the contract of „Teraz” and its reason now stand nowhere, while `nowLine` still refers to `nowAndNext` for it.**

The base comment of `nowAndNext` described the row „Teraz” — its precedence (death, completion, the creature fought from the minute of an attack through the minute of its resolution, also where an ordinary action starts in the latter, then the action under way) and one reason: "The game minutes left to an action run from the game minute of the map run to its end, so a paused map run reads as a running one at the same minute". The rewrite keeps only "What the rows „Teraz” and „Potem” ... name ... (D-147)" and says nothing more of „Teraz”. The function that computes „Teraz”, `nowLine` in `src/browser/sim/now-next.ts` (a file this change did not touch), has as its whole comment "The row „Teraz” of a map run, as `nowAndNext` gives it." — it sends the reader to the comment that no longer describes the row. The reason why the minutes left count from the game minute (so that a paused run reads the same as a running one) is lost from the code, and I found it in no decision (search below). The task's second acceptance criterion: "Żadne uzasadnienie nie znika".
Evidence: the same hunk of `game.ts`; `now-next.ts:38-57` (`minutesLeft: Math.max(0, current.endMinute - run.minute)`); search of `foundations/decisions.md` for a sentence on pause and „Teraz” or minutes left: no match.
Contradiction: no.

**3. `src/browser/sim/game.ts:766-774` — the comment of `withSaveTime` cut its reason short and lost the reason the saved copy may differ from the state.**

Base: "... so a count lowered in the data later refuses only a save with more uses spent at its own moment than the new count; from `nowMs` on the game reckons the same uses from the copy as from the state (`resurrectionAt`), by the one clock of D-190." Head: "... so a count lowered in the data later refuses only a save with more uses spent at its own moment." Two things are lost. (a) The reason clause now ends without its comparison ("more uses spent ... than the new count"), so it no longer says what the refusal is measured against. (b) The sentence that says why rewriting the uses in the saved copy, and not in the state the view holds, is safe — from that moment the game reckons the same uses from either — is gone; it is the justification of the next sentence ("Whoever saves applies it on the way to the saved document only ..."). Also narrowed: "not the one the last settled death or first solving left" became "not the one the last settled death left", though the first completion of a map also changes the count (D-190, last paragraph). `saved-game.ts` (`resurrectionUses`) points to `withSaveTime` for this, so the saved-game exemplar relies on the reason too.
Evidence: `git diff 90de073b 736af1b7 -- src/browser/sim/game.ts`, hunk `@@ -808,16 +764,13 @@`; D-190 in `foundations/decisions.md:6766`.
Contradiction: no.

### Minor

**4. `src/browser/sim/game.ts:643-655` (`teamAfterDeath`) — a qualifier of D-190 and two details of the clock lost.** Base: the gear is "given back otherwise, the death that spends the last use included". Head: "taken where no use is left at `nowMs` ... and given back otherwise". The code decides by `noneLeft` computed before the death spends its use (`game.ts:663-665`), and D-190 says "a death that uses up the last use takes none of it"; without the qualifier, "no use left at `nowMs`" can be read as after the spend. Also lost: "the uses that returned up to `nowMs`, that moment included, count first", and "a death with the clock running leaves its moment as it runs" is narrowed to "never moves it back".

**5. `src/browser/sim/game.ts:568-574` (`restart`) — the general case lost, the exception kept alone.** Base: "The new map run takes the skills of the one it replaces, its repertoire with them; after a death that took everything, the skills the team's character was left with." Head keeps only the exception, so it no longer says what the rule is.

**6. `src/browser/sim/saved-game.ts:2003-2012` (`loadSavedGame`) — "in this order" lost.** The base listed the reasons of a refusal "in this order"; the head lists them without saying that the order decides between reasons (for example a document of another version naming an unknown archetype gets `version`). `guidelines/coding-saved-game.md`, rule "Odmowa zamiast wyjątku", gives the order ("Kolejność powodów"), so the loss is a lesser one.

**7. `src/browser/sim/saved-game.ts:1676-1681` (`earningLoop`) — "goes on" lost and D-241 moved onto another clause.** Base: "a `MapRun` that is that character's, goes on (D-241) and stands on a map the character has completed (D-490)". Head: "a `MapRun` of that character that stands on a map it has completed (D-241, D-490)". The code still refuses an ended run (`mapRunEnded(run)`); D-241 now stands next to a clause that is D-490's, with no explanation of its own, against "Numer decyzji stoi obok wyjaśnienia, nigdy zamiast niego" (`guidelines/coding.md:319-321`).

**8. `src/browser/sim/game.ts:434-443` (`setProgram`) and `game.ts:594-600` (`end`) — what "differs" and "the same" mean is lost.** Base `setProgram`: a copy differs where "groups and rules in order with their identities, conditions and actions, and the identity counters" differ, "paused or not"; a change in the identity counters alone resets the streak, which the head's "A copy that differs" does not tell. Base `end`: a rule keeps "the count of the copy's rule of the same identity where the two have the same condition and action"; the head drops "of the same identity".

**9. `src/browser/sim/game.ts:823-837` (`advanceMinutes`) — "and no other program" lost.** The base said the rule of the first chill enters the copy, its base and the copy's program, "each by `withFirstChillRule` on its own content, and no other program"; the head drops the bound.

**10. `balance/engine.mjs:304-310` (`runOnce`) — the seed no longer named.** Base: "the layout from `seed`". D-437 names the explicit seed as one of the things the engine shows a new file of the kind; the comment of the exemplar's main function no longer mentions it (the parameter still carries it).

**11. `src/browser/sim/game.ts:117-120` (`resurrectionHasUse`) — the boundary lost.** Base: "the uses whose moment has come count as returned, that moment included". The inclusive boundary is a part of the contract that neither the name nor the types give.

## Checked and found sound

- `startRun` (`game.ts:313-319`): matches D-214 whole — judged by the state at the start, practice by D-489, the use of the resurrection by D-190, so to its end, on the screen and after a load, a restart after the first completion paying no practice.
- The added reason of `nowAndNext` ("so that the row does not betray an attack, a discovery or an end before it comes") matches the Rationale of D-335 ("gives no hint of the change before it comes").
- `advanceMinutes`: the added `(D-221)` matches D-221 (a load refuses a state holding a death unsettled).
- `SAVED_GAME_VERSION` (`saved-game.ts:107-115`): the first eight lines on when to raise the version stay; the history of versions 13–22 is gone, as the task asks; agrees with `guidelines/coding-saved-game.md`, rule "Wersja podnoszona razem z kształtem".
- `PIECE_NUMBER_BOUNDS`, `wear`, `wrap`, `currentActivity`, `exchanges`, `lostGeneration`, `mapRun`, the game-state comment (`save time ... a device clock set before 1970`) in `saved-game.ts`: each "since"/"so" reason of the base is still there.
- `account-card.tsx`: the header keeps D-36's "exemplar of a screen in React", D-260's reason for local form state and the reason the page is called only from a handler or an answer.
- `account-policy.ts`: D-105, D-155 and D-102 keep their reason; "changes no client-address entry" left the comment of `clearEmailAttempts`, but the name and D-102 hold it.
- `database.ts`: the reasons of the write lock in `resetPassword` and `writeSavedGame` stay; the order of the refusals (D-210, D-209) stays.
- `balance/engine.mjs`: the header comment, which `guidelines/coding-balance-instrument.md` ("Komentarz na początku pliku") requires, is unchanged; `startOf` keeps "made as the game makes it".
- `styles.css`: the comment points to D-507 for the members and keeps D-44's reason (seen at rest by a phone player, D-279).
- Tests: the D-411 line quotes the start of D-411's sentence word for word; the D-44 line now quotes D-44's first sentence whole, through "and is the plain button in all else".
- `src/server/app.ts`, `src/server/passwords.ts`, `src/server/session-store.ts`, `src/browser/account-api.ts`, `src/server/account-mail.ts`, `src/browser/sim/data/resources.ts`: the range does not change them (`git diff --stat` empty), so no comment of theirs was rewritten or removed.

## Declined to judge

none

## Checks run

- `git diff --quiet 736af1b7 HEAD` — exit 0: the reviewed head and the worktree's HEAD have equal trees.
- `node .runs/review-correction-1/tokens.cjs 90de073b 736af1b7 <12 files>` — exit 0. The script parses base and head of each file with the TypeScript compiler 6.0.2 and prints it back with `removeComments`, and compares the prints; CSS is compared with its `/* */` comments and whitespace removed. `SAME` for `src/browser/sim/game.ts`, `src/browser/sim/saved-game.ts`, `balance/engine.mjs`, `src/browser/view/account-card.tsx`, `src/server/account-policy.ts`, `src/server/database.ts`, `src/browser/styles.css`, `src/browser/sim/run.ts`, `src/browser/sim/types.ts`, `src/browser/view/game-view.ts`, `src/browser/view/maps-screen.tsx`, `src/browser/view/program-editor.ts`: code outside comments is identical.
- Positive control of the same script: `game.ts` at an older commit that changed code against `90de073b` — exit 1, `DIFF`, so the script does see a change of code. (A first version that used the bare token scanner gave false `DIFF`s, since without the parser it misreads template literals; it was replaced before the result above.)
- Manual: each removed or rewritten comment of the pattern files and `styles.css` in `git diff 90de073b 736af1b7` read against the decisions below; the removed lines searched for reason words (`since`, `because`, `so that`, `, so`) and each hit compared with the head.
- Not run: the test suite — the cycle's own run; this range changes comments only and the code check above passed.

## Reaches beyond the dispatch

- D-214 (`foundations/decisions.md:6297-6321`), whole — the reason the rewritten `startRun` comment now gives.
- D-335 (`foundations/decisions.md:12394-12439`) — the reason and the exception of `nowAndNext`.
- D-190 (`foundations/decisions.md:6758-6766`), its four sentences-paragraphs — the gear and clock of `teamAfterDeath` and `withSaveTime`.
- D-221 (`foundations/decisions.md:6955-6966`) — the citation added to `advanceMinutes`.
- D-147 (`foundations/decisions.md:7596-7600`) — the citation kept on `nowAndNext`.
- D-241 (`foundations/decisions.md:10053-10062`) and D-490 (`:10553-10555`) — the citations of `earningLoop`.
- D-102 (`foundations/decisions.md:2681-2683`) — the comment of `clearEmailAttempts`.
- `src/browser/sim/now-next.ts`, whole — `nowLine`, to which `nowAndNext` hands „Teraz”.
- `src/browser/sim/gear.ts:350-410` — `teamAtRunEnd` and `teamAtRunStop`, to check the comments of `teamAfterDeath` and `end`.

## Working copies

- `.runs/review-correction-1/` held the script `tokens.cjs` and the diff `pattern.diff`; removed after the report was written. No worktree, clone or screenshot was made.

## Unread material

Read whole: D-28, D-34, D-35, D-36, D-37, D-44, D-113, D-114, D-115, D-116, D-117, D-162, D-213, D-362, D-411, D-425, D-437, D-507 — every decision the dispatch names, 18 of 18. Of the reaches: D-214 read whole; D-335 read through its Rationale up to the sentence on the stopped game minute, the rest of the Rationale and its Rejected not read; D-190 its four paragraphs, not its Verification, Rationale or Rejected; D-221 its sentence, Scope, Relations and the start of Verification; D-147 its first two paragraphs; D-241 its first paragraph; D-490 its sentence; D-102 its sentence.

Guidelines: `guidelines/coding-balance-instrument.md` and `guidelines/coding-saved-game.md` read whole (the first has a rule on the header comment, the second the rule of the version that the comment of `SAVED_GAME_VERSION` touches). `guidelines/coding.md`: only lines 300-340, the rule `### Comments` and its neighbours. The other kind guidelines — `coding-simulation-module.md`, `coding-content-data.md`, `coding-browser-module.md`, `coding-http-application.md`, `coding-password-hashing.md`, `coding-database-access.md`, `coding-session-store.md`, `coding-account-policy.md`, `coding-browser-api-client.md`, `coding-mail-sending.md` — not read whole; searched for `comment`, `komentarz`, `nagłów`, `header`, `JSDoc`, `docstring` and found no rule on comments or on a file header in them.

The comments of the five non-pattern files (`run.ts`, `types.ts`, `game-view.ts`, `maps-screen.tsx`, `program-editor.ts`) were not compared with decisions: outside the remark; only their code was checked unchanged.

## Searches not found or unclear

- A decision that states why the game minutes left in „Teraz” count from the game minute, so that a paused map run reads as a running one: searched `foundations/decisions.md` for pause with „Teraz” or "minutes left" in one sentence; not found (finding 2).
- A comment of the range that touches D-425 or the size limit: searched the diff for `D-425`, `800 lines`, `200 lines`, `size`; not found.
- Which sha the first line should carry where the dispatch's head (`736af1b7`) and the worktree's HEAD (`83e54e59`) differ by record-only commits: unclear; the report gives the dispatch's head, the trees being equal.
