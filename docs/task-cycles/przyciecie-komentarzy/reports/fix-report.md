# Fix report — przyciecie-komentarzy (findings I-1, I-2, M-1..M-4)

**Status:** done. **Commit:** 562d7c7d (one commit, comments and one `decision:` line only; worktree clean).

## Fixed

I-1 (reasons restored, each shortened):
1. `src/browser/sim/game.ts` `advanceMinutes`: "…calls `settleDeath` and `settleCompletion`, as a saved document holding a death unsettled is refused at the load (D-221)".
2. `src/browser/sim/saved-game.ts` `neverPicked`: the middle link back ("one and its end adds to the campfire there, one that burns no more included (D-69, D-71), so it would light there what nothing else could").
3. `saved-game.ts` in-body comment of `resurrectionUsed`: "From one, as the death spent one, up to the data's count: …" as at base.
4. `saved-game.ts` `lostGeneration`: "from 2 up, as such a death leaves".
5. `src/browser/view/game-view.ts` `createGameView`: the registry draws from the clock's latest reading "which the times to the next resurrection need and the state never holds".
6. `src/browser/view/maps-screen.tsx` `useVerticalPlace`: "The screen entered from another screen opens at the top, since it begins with no place kept."

I-2 (qualifiers restored or claim made true):
1. `restart`: "A run ended before its completion and a death gives its gear to the character first…" (base qualifier).
2. `end`: same qualifier, plus "at a completion the gear and the bring list went already" (matches D-183 and `teamAtRunStop`, which changes nothing for an ended run).
3. `teamAfterDeath`: the no-practice sentence now says "the uses and the character stay as they are", and the gear sentence says "taken where no use is left at `nowMs`, a character with no practice included".
4. `advanceMinutes`: "at the first chill, where the copy holds no rule with the action "Eksploruj", the rule … enters the copy".
5. `loadSavedGame`: the order of reasons now reads as the code and `guidelines/coding-saved-game.md`: no whole `version` is `shape`, another version `version`, then `archetype`, anything else `shape`.

M-1: `startRun` now gives the two marks (practice, D-489, and a use of the resurrection, D-190) and the reason D-214 gives (stays judged so to its end, on the screen after it and after a load; a restart after the first completion pays no practice). Two sentences' worth, in one block.
M-2: `nowAndNext`: "so that the row does not betray an attack, a discovery or an end before it comes (D-335, D-308, D-309)".
M-3: `tests/view/accounts-screen.test.mjs` the `decision: D-411` line now quotes "„Zablokuj” is a destructive button and opens a confirmation".
M-4: `src/server/account-policy.ts`: the two comments no longer copy the numbers of the constants: "The limits of account messages (D-105), counted for the account, whose address never changes (D-159, D-161)." and "A link lives from the moment it is recorded (D-155)."

## Sweep for the same fault in the rest of the rewritten blocks (orchestrator's note)

I read the diff of every rewritten comment of `saved-game.ts` and compared the rest of the files with the base comments I had read earlier. Further places where a qualifier or a contract was dropped, now restored:
- `saved-game.ts`: `agreeCountsWithPieces` (count of each kind kept piece by piece equals its pieces), `agreeGearWithPieces` (a slot of a kind kept piece by piece holds a piece of that very kind, any other none), `piece` ("from 0"), `wrap` ("from 1 up to", and the blows form that a character without „Druga skóra” has none of), `wear` ("every such weapon present and no other item"), `resurrectionUses` (no moment with none spent, a moment with some spent).
- `game.ts` `settleCompletion`: "returns one use … where one is spent, and leaves a full stock as it is" (base qualifier; I had written an unconditional "returns one spent use").
- `types.ts` `DeathSettlement`: "(from 1 up to the data's count)".
- `program-editor.ts` `actionPriceText`: "branches of a skill the map suppresses left out (D-120)".
- `balance/engine.mjs` `makeState`: defaults (skills of a new character, empty gear) back.
- `src/server/database.ts` `resetPassword`: "returns the account's address" back (a return contract I had dropped).
Checked and judged to keep their qualifiers: `restart`/`settleDeath`/`withSaveTime`/`passRealTime`/`setProgram`/`send` of `game.ts`, `landUse`/`minuteBeforePick`/`newMapRun` of `run.ts`, the rest of the rewritten blocks of `types.ts`, `program-editor.ts`, `account-card.tsx`, `maps-screen.tsx`, `game-view.ts`. Where a block lost only an enumeration of what the code does (what, not why), I left it out.

## Checks

- Code identical to base: every touched code file passed through the TypeScript 6 emitter with `removeComments: true` and compared with 90de073b → SAME for all 11 files (exit 0).
- `npx prettier --check` on the 10 touched files → exit 0. `npx eslint --max-warnings 0` on the 9 touched code files → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0 errors.
- `node --test tests/view/accounts-screen.test.mjs` → 26 tests, 26 pass (build from the earlier run stood in the worktree).
- Not run: the full gate.

## Defects left uncorrected

none.

## Unread material

Same as in the author report (reads of the code files were by comment blocks); additionally `src/browser/sim/gear.ts` lines 395–410 and D-221, D-214, D-335 passages were read only as quoted by the findings and by a search (D-214 lines 6297–6312 read).

## Searches not found or unclear

none.

## Other places that state what changed

none — each fix is a comment of one place; no count, name, list or path changed.

## Working copies

`.runs/author/` (the script of replacement and the comparison script) removed.
