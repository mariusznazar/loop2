# Reconcile report: czekaj-na-komplet (document base e93e1c49, code at b36ae9aa2)

Since the base, `main` took PRs 282-289: camp work (284), furnace (283), cook and lantern (287), pick of a thing (288), rules the character will not carry out (289). Paths are relative to `src/browser/` unless they start with `foundations/`.

## Corrections

### Code references ("Context")

1. `sendTake` is `sim/trip.ts:85`. The users are: the judging (`sim/judging.ts:83`), a manual entry and "Restart" through `takeTrip` (`sim/game.ts:198`), the loop through `takeTrip` (`sim/loop.ts:92`), and the line "Wejdzie: ..." (`view/trip-lines.ts:39`). Holds.
2. `takeEnd` (`sim/loop.ts:337`) still starts the next run (`:406-415`). It now also gives the camp the satiety and nature energy of each completed run (`:403-405`, `returnedToCamp`, `sim/camp-state.ts:54`). The body rule of point 8 therefore already comes out of the camp entry, provided the start after waiting calls `leftCamp` (`sim/camp-state.ts:70`), as `startLoop` does (`sim/loop.ts:169`) and `takeEnd` does not.
3. `restart` is `sim/game.ts:460`, `judgeOnSeeds` is `sim/judging.ts:61`. Holds.
4. `inCamp` is `view/character-status.ts:9`, `atCamp` is `view/camp-picture.ts:58`. Holds.
5. `takesPick` (`view/send-lines.ts:33`) uses `inCamp`: holds. The claim that widening `inCamp` would give a waiting character "Wybierz mapę →" does not hold: `CardFoot` returns nothing first for any character with a loop (`view/team-cards.tsx:161`), and `view/character-screen.tsx` chooses "Zatrzymaj" first (`:170-180`). Widening would still allow the pick, drop the green frame (`team-cards.tsx:206`) and change `statusLine`'s second branch (which returns null for a loop before asking `inCamp`).
6. New user of `inCamp` not named: `view/headquarters.tsx:455-458` builds `campLines` (used to decide whether Siedziba is drawn again) from `inCamp` characters only. A waiting character's "W obozie · robi: ..." line, missing things and waiting time need to be in that comparison. Also `view/tutorial-tracker.ts:297`.
7. The chest change of the report is computed in `catchUpPart` (`sim/loop.ts:710`, lines 728-746), not in `catchUp` (`:692`, which only calls it). It reads only the chest before and after loop ends, so things taken at a start after waiting are not counted.
8. Closing of loops: `sim/closed-outings.ts:122-139` reads `loop.run.character`. Holds. Other readers of a loop's run: `sim/gear.ts:110,127,242` (they treat any loop entry as "in a loop": changed slots, gear held by the run), `view/send-lines.ts:103`, `view/team-lines.ts:100`, `view/away-report.ts:117`, `sim/saved-game.ts`, `sim/carried-save.ts`.
9. `pieceOfKind` is `sim/pieces.ts:179`. Holds (a lantern gets its full 360 minutes).
10. `passTogether` is `sim/loop.ts:604-654`. A loop run is still passed at once to its end, but the function now also walks every minute for the camp (`campFrame`, `campMinuteStarts`, `campCharacterMinute`, `campFrameOver`; `sim/camp-minutes.ts:62,123,278,83`). "Like the characters at the camp" is now real code: the komplet check of an acting character belongs between `campLanded` and `pickedNext` (`camp-minutes.ts:294-300`).
11. `EarningLoop` is `sim/types.ts:746`; it still always has a run. Holds.
12. Events: a save after loop ends hangs on the event `loopRunEnded` (`view/state-store.ts:231`). A start after waiting ends no run, so D-207's addition needs its own trigger.

### Decisions

13. Settlement 11 names the wrong entry. The return satiety and nature energy are held by **D-1010** (new, "With what satiety and nature energy does a character come back to the camp?"), not only by D-1004. D-1010 says "from an earning loop with those at the end of its last completed map run. Where it has no such end [...] those it left the camp with", which is what point 8 means; the sentence belongs there.
14. Quoted words that still match: D-179 (paragraph to add), D-239, D-241, D-329 ("„Wejdzie: …” in `text-secondary` always"), D-439 (quoted sentence and rejected way), D-440, D-985. The glossary "at the camp" still reads "and in no earning loop", so the replacement applies.
15. D-439: the reason "stock is [...] gained by manual play" also stands in its Rationale ("equipment from nowhere would not last: the result tells what the earning loop really gets at its start"), not only in the rejected way; the change has to cover it.
16. D-243 also says "The judging of „Puść w pętlę” takes what the earning loop would take from the chest at that moment". With "Czekaj na komplet" that sentence changes too.
17. D-329 changed: the card now lists the rules the character will not carry out between the warnings and the main button, and the phone bar shows their count (D-1020).
18. D-447 changed: "W obozie" now carries the work after it. D-207 now also saves every 5 real minutes where camp work changed the state. D-206 now carries part of the camp. D-246 now has a camp line beside it (D-1009), and D-240 and the invariant `catch-up-state` include the campfire of the camp.
19. Entries added since the base that bear on the task and are not named in the document: D-1002 (camp time), D-1004 (camp work and stops), D-1007 (campfire), D-1008 ("Zostaw co najmniej"), D-1009 (report line and the camp-only sentence), D-1010 (return state), D-1011 (reset and camp), D-1015 (card pick with a character picked on Mapy; a waiting one "takes no pick"), D-1016 (lantern), D-1020 (unusable rules).

### What the merged work put in the code

20. **The phone bar never shows "Wejdzie: …"** (`view/maps-phone-bar.tsx:59-84`): it has name, program, the note "nie wykona n z m reguł" and "Wejdź →". Point 3's "na pasku telefonu ... zamiast „Wejdzie: …”" describes something that is not there; the missing-things sentence would be a new line in the bar, beside that note.
21. **The camp also takes things to light the fire.** "Rozpal latarenką" wears the first lantern of the chest by 60 minutes and can use it up (`sim/camp-landing.ts:147-150`, `sim/burning-pieces.ts`); a flint lighting wears the flint. So a lantern or flint in the list can leave the chest through camp work. "Zostaw co najmniej" binds them (`sim/camp-pick.ts:165-183`).
22. **The campfire is common** (`camp.campfireMinutes`): one minute burns per minute before any character; a lighting takes sticks from the chest (only when it is out), "Zasil" takes fuel. Sticks and fuel of a komplet go this way.
23. **A character with no camp program eats by itself** the food the chest holds most of, past "Zostaw co najmniej" only (`sim/camp-pick.ts:298-316`). Matches point 7.
24. **"Zostaw co najmniej N"** (`sim/camp-pick.ts:142-151`, `sim/chest-leave.ts`): the camp takes `count` only if `held - N >= count`; N is 0 to the chest's capacity. Map runs and loops do not read it. Matches points 2 and 7.
25. **Camp programs hold no furnace work** (`programMayHold`, `sim/camp-programs.ts:44`), so for a thing that needs a furnace "robi {imię}" can never appear.
26. The line of a making reads with the plural (`view/camp-lines.ts:58-63`): "W obozie · robi: sznury", not "robi: sznurek" as in point 9 (the item is "sznur").
27. The camp report line appears only for characters with a camp program (D-1009), already under the loop lines (`view/away-report.ts:110-148`). The last sentence of point 13 is already in the code.
28. Saved game version is now **38** (`sim/saved-game.ts:124`); the task's new version is 39. A saved camp action under way is part of the current version; the carried reader of older saves (D-206) keeps the camp's campfire, "zostaw" numbers, satiety and nature energy.

### Point 15

29. Card order now (`view/send-card.tsx:214-261` and `:393-463`): heading, tiles, "Program" with the judging mark, "Wejdzie: …", trip warnings, unusable rules (lead sentence and one line per cause), main button, run note, foot row (practice line, judge, loop). The card is sticky with `max-height: calc(100vh - 2 * var(--space-m))` and scrolls in itself (`maps-screen.css:581-586`).
30. Whether the figures hold: PR 289 is the HEAD merge, so the card's layout is what the PR describes. The PR body confirms only: three characters at 1280 × 720, button below the window with the list, one pixel above the bottom edge without it, two lines plus "jeszcze N" not enough. It does not state 878, 719 or 857-868 px, nor the program used; these are unverified here (nothing was measured). The last fix commit of that PR (8e3ac742e) gave equal rule-group lines one line, which may change the list's height if the figures were taken before it.

## Open points (not settled by the document or the code)

1. **Where the missing-things sentence stands on the card.** Point 3 and question 9 want it directly under the button "zamiast „Wejdzie: …”", but "Wejdzie: …" stands above the button, with trip warnings and the unusable-rules list between them (D-329). Either the sentence moves below the button (and "Wejdzie: …" disappears above), or it replaces "Wejdzie: …" in place and is not under the button.
2. **The hint "zostaw co najmniej N" cannot be followed when the chest holds none of the thing.** "Zostaw co najmniej" is set only in the details of a thing of the chest, which close when the chest holds none (`view/chest-grid.tsx:55-66`, `view/chest-leave.tsx`). That is the usual case for a missing thing ("krzesiwo 0 z 1").
3. **What "the camp uses the thing" covers.** Point 7 lists a rule that eats it, burns it or takes it as an ingredient. A lighting with a flint or a lantern (correction 21) is none of these words; whether the hint stands there is open. Also whether sticks for a lighting count as "burns" (likely, not said).
4. **Point 15 cannot be guaranteed by smaller tiles.** The unusable-rules list and the number of characters have no upper bound, so "so that the button is visible" needs a stated case (which window, how many characters, which program). The measured figures name no program. The point is also marked unconfirmed by Mariusz.
5. **The minute a run ends and waiting begins.** Point 5 says the komplet is checked in every minute before the next action; the end of a run takes the character's slot of that minute (`sim/loop.ts:632-650`), so whether the first camp pick (and camp hunger) falls in that minute or the next is not said.
6. **The card pick and the phone bar with the unusable note.** Whether the missing-things sentence and "nie wykona n z m reguł" both stand in the pinned phone bar is not said.

## Unread material

- The design and plan of camp work, cook and lantern; only the code and `foundations/` were compared.
- `foundations/decisions.md` entries outside those listed, and the Rationale/Rejected parts of the newer entries beyond what was searched. D-64, D-187, D-474, D-547 and D-1006, D-1013, D-1014 were not re-read in full.
- `foundations/invariants.md`: the text of `trip-transfer` and `loop-practice-payment` was not re-read; only the diff was searched.
- The definition and plan of the project (outside the repository).

## Searches not found or unclear

- 878 px, 719 px, 857-868 px: not found in the body of PR 289 (`gh pr view 289`).
