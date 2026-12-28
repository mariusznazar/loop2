FAIL 818de4c0739e5a9f1e56b59f1cfb6c75c4176355

# The nine decisions left unread by the review of the whole change

Read whole at `818de4c0`: D-213, D-288, D-289, D-290, D-329, D-376, D-439, D-547, D-988. Judged against the change `db66b5da..818de4c0`. Of the two commits after `6a2ed802` only their part of `foundations/decisions.md` was read; they are not reviewed here.

## Findings

### Critical

None.

### Important

1. **The change goes against D-213 and does not say so.** `src/browser/sim/program-check.ts`, `checkStoredProgram` with `refuseOutsideKind`; `src/browser/sim/camp-programs.ts`, `fitsCamp`; `foundations/decisions.md`, D-992, *Relations*.
   - What D-213 says: the load „loads as it stands a well-formed game state that today's rules and data of the game would not make”. Its *violates* names „a new refusal of a well-formed game state that the load gains with no change of this decision”. D-376 repeats it for the numbers of a condition, and the code's own comment says that a stored condition is read „by its identifier and type alone (D-213)”.
   - What the change does: the strict load now compares each condition and action of a camp program with `CAMP_CONDITIONS` and `CAMP_ACTIONS`, two lists in the game's data, and refuses the whole document where one is not on them. A camp program with the condition „Zdrowie poniżej 40”, known to the data and of the right type, is refused (the crafted input of the first review).
   - Why it matters: no save the game makes today is refused. Once a later change takes something off a camp list without raising the version of the save, the load refuses every save that holds it. The save is then carried, which ends the manual map run and every earning loop (D-546). That is the cost D-213 gives as its reason. The furnace task is close to this: it is to keep things out of „Wytwórz” at the camp, and `fitsCamp` is a likely place for it.
   - What speaks the other way: the load already refuses an action on an item its data do not give it as a target, and D-992 says „the program check refuses every other”. So the refusal may be meant. D-992 then has to say so, since a decision that goes against another in a narrower area names it.
   - Remedy, one of two: (a) D-992 takes `narrows D-213` and says that the load refuses such a camp program too, and `guidelines/coding-saved-game.md` („Niczego innego z danymi gry nie porównuje (D-213) (…)”) names the exception; or (b) the load takes a camp program with such a part as it stands, and the check of an edit alone refuses one the player adds. (a) is the smaller change and leaves the code as it is; the cost above then stays, accepted in writing.
   - The trip plan of a camp program and the list with no map program are not part of this: they are the agreement of fields of one document with each other, which D-213 has the load refuse.

### Minor

2. **D-547 speaks of an element „that the game's data no longer hold”, and the reader now makes one of an element the data do hold.** `src/browser/sim/carried-programs.ts`, `carriedAction` and `carriedClosedCondition`: a map action or condition in a camp program becomes „nie działa w tej wersji: Eksploruj”, though „Eksploruj” works in a map program. No entry gives this; the test cites `saved-game-reader` and D-992, which do not say it either. Only a damaged or crafted save, or a camp list narrowed later, reaches it, and keeping the rule under its name is a sensible answer. Remedy: one sentence in D-992, with `narrows D-547`.

## The nine decisions

| Decision | The change against it |
|---|---|
| D-213, the load of a save | goes against it, finding 1 |
| D-288, the editor of a rule | agrees: camp programs use the same editor, unchanged |
| D-289, what the pick shows greyed | agrees: D-992 names it as narrowed; the reasons of a map run do not reach a camp program |
| D-290, the groups of the pick | agrees: D-992 names it as narrowed, for the left-out groups and „Skrzynka” |
| D-329, the card „Wyślij na wyprawę” | agrees: the list shows and changes the map program of the picked character, and holds map programs alone |
| D-376, the numbers of a condition | agrees: D-992 names it as narrowed, for the two larger ranges; for its sentence on stored numbers the change keeps the reading |
| D-439, the judging | agrees: a camp program is refused before any seed is run, and nothing else of a judging changed |
| D-547, elements the game no longer has | an uncovered case, finding 2; the rest agrees |
| D-988, the suggestion of a condition | agrees: D-992 now names it as narrowed; what the camp does not take is passed over and nothing else changed |

## Declined to judge

none

## Checks run

None, as the dispatch asks. The refusal in finding 1 was shown by the crafted input of the first review, on `5f49d350`; `src/` has not changed since.

## Working copies

none

## Unread material

Decisions read whole for this report: 9 of 9. The two commits `77a273e2` and `818de4c0`, apart from their change of `foundations/decisions.md`: not read, not dispatched.

## Searches not found or unclear

none
