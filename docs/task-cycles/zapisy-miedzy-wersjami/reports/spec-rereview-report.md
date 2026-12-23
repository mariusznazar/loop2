FAIL

# Second review of the spec — zapisy-miedzy-wersjami

The eight earlier findings are resolved. The revision broke one thing: the fix of finding 6 contradicts D-04, which the spec does not list as changed. It is one line in *Foundation entries*; no choice of the spec has to move. All of this comes from reading; nothing was run.

## Finding

### 1. A new moment of making for every restored game contradicts D-04, which the list of changed decisions lacks

- **Spec:** choice 4, *What the restored game shows*: "Every restored game, carried or strictly loaded, takes a new moment of making, the moment of the restore."
- **D-04:** "The game state stores the moment of the browser's clock at which the page made the game, which the page passes to the function that makes a new game, every save and load keeps, and which tells one game of an account from another (D-441)." Its rationale calls it "a moment of an event stored once, at the making", and its verification names a test of "a loaded game keeping its own moment through the save and the load".
- **What goes wrong:** a restore is a load, and it now gives the game another moment. The change to D-04 is in neither the spec's list nor the task's *Decisions in play*. A builder who follows the spec leaves D-04 saying the opposite; one who follows D-04 keeps the moment and brings the earlier finding 6 back. A carried game has the same need: the task's default already gives it a new moment, and D-04 does not allow for it.
- **Needed:** D-04 among the changed decisions: the moment is kept by every save and by the strict load of a stored game, and a carried or restored game takes the moment of the carrying or the restore. The verification of D-04 gets those two paths.

## The earlier findings

| # | Earlier finding | Resolved | Why |
|---|---|---|---|
| 1 | Sums and counters that leave the safe integers | yes | *Numbers* gives one rule for a sum (it stops at the bound), one for a number that hands out the next (readable up to 2^52) and one for the resurrection's clock. The inputs are among the tests. See the note below. |
| 2 | Unsaved changes of the copy lost | yes | *The unsaved changes of the copy* follows Q15 for carrying, „Mapy” and „Postacie”, with „Programy” the copy goes too, the source stays untouched, a taken name is numbered, and the notice and the window say it. Its measure is the game's own, so a copy whose program was deleted is kept. That no limit exists on a name's length or on the number of programs agrees with D-169 and the code. |
| 3 | False conflict during a restore | yes | *Standing still* stops the clock, the store and the saver from the last request of step 1, and starts them again on a failure. |
| 4 | Reason of a gone part against D-308 | yes | The text in the element's own place is kept apart from the reason of the rule, and the bars of the rule, the group and the other rules of the group are each given as D-308 has them. |
| 5 | No business event for a partial reset | yes | The event covers the whole reset alone, with the reason, and the line in `guidelines/coding.md` is among the changes. |
| 6 | A judging beside a character of the other game | yes, in behaviour | A new moment at every restore keeps the two games apart, also in another browser. D-441 is listed; D-04 is not, which is the finding above. |
| 7 | Reader's code throws during a restore | yes | The present game stays and goes on, one sentence, one console line, and the opening gives the error to its caller. |
| 8 | Decisions missing from the list | yes | D-169, D-118, D-195 and D-441 stand there now, with D-173 and D-207 besides; D-308 is named as unchanged. |

**Note to 1, not a finding.** *The test of the fields* says that the strict load of the document's own version admits all the edge inputs. For a character or a program numbered 9007199254740991 it does not: the load refuses a number that is not below its counter, and no safe counter is above that one. The inputs stay good tests of the reader, which gets refused documents too; only the clause is untrue for those two.

## Reaches

- `foundations/decisions.md`, by identifier, the rule text: D-04 (with its verification and part of its rationale), D-131, D-165, D-168, D-169, D-172, D-173, D-207, D-308, D-310, D-323, D-402 and D-441, to judge the fixes of findings 2, 3, 4, 6 and 7. A search of the foundation and the guidelines for the moment of making led to D-04.
- Code, in part: `src/browser/sim/saved-game.ts`, `programs.ts`, `game.ts` and `types.ts`; `src/browser/view/game-saver.ts`, `state-store.ts`, `clock.ts` and `judging-cache.ts`; a search for the size limit in `src/server/`. Read to check the claims the revision rests on.
- `reports/designer-revision-report.md`, `reports/spec-findings.md` and `spec-reviewed.md`, named by the dispatch.

**Unread material:** none

**Searches not found or unclear:** none

## Working copies

None was made; `.runs/spec-review/` does not exist, so nothing was left to remove. The only file written is this report.
