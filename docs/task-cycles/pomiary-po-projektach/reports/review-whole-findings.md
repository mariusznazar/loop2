# Findings of the review of the whole change (PASS 476b622a2), in the reviewer's words

## Minor, within the task

1. **The half-and-half layout on „Las — głębiej” does not use the same loops as the all-in-loops layout, and nothing says so.**
   - Place: `foundations/decisions.md`, D-247 *Rationale*, „5.2 s and 6.8 s with six of them in such loops and six at such work”; `scripts/measure-away.mjs`, the branch `atCamp > 0`; the table of section 3 of the request text.
   - What is wrong: for the camp work the script puts 1 000 000 sticks, berries, moss and fiber in the shared chest. `forestDeepBest` takes 8 sticks and 7 berries from that chest (`tripPlan.take`), so the six loops always set off supplied. In the layout of 12 loops the chest starts empty.
   - Evidence: `away.txt` gives 443 map runs for 6 loops (74 each) against 1895 for 12 loops (158 each). My run with the sticks, moss and fiber of the chest at 0 gave 598 in place of 443. On Las, `forestBest` takes nothing and the runs per loop agree (71 and 71).
   - Why it matters: the next reader compares the layouts as if only the number of loops differed. The verdict, over 5 s, does not change.
   - Fix: say in D-247 and in the request that in this layout the chest never runs out for the loops either.

2. **One layout over 5 s has no account of where its time goes.**
   - Place: the request text, section 3, „Co trwa najdłużej w układach ponad limit”.
   - What is wrong: five measurements are over 5 s and four of them were profiled. Las, half and half (5.2 s), was not. The text gives „30 % w układzie pół na pół” and „praca w obozie: 24 %” without saying that they come from „Las — głębiej” alone. The task asks for the parts of each layout over 5 s.
   - Evidence: `profile.txt` holds forest loops, forestDeep loops, forestDeep mortal, forestDeep half and forest camp.
   - Why only Minor: both halves of that layout were profiled on Las separately.
   - Fix: profile it, or name the map beside those shares and say that Las, half and half, was not profiled.

3. **The request text does not say which full measurement the best programs come from.**
   - Place: the request text, section 2, „najlepszy program wzorcowy mapy według pełnego pomiaru równowagi” and the command `node best-programs.mjs . <pliki pełnego pomiaru>`, beside „Wszystkie pomiary: kod z commita `060e67a25`”.
   - What is wrong: the files are `progression-4836552c-1.txt` to `-4.txt`, counted on `4836552c`. Only the author's report says so. The acceptance criterion asks for the commit and the command of each measurement, so that it can be repeated.
   - Why only Minor: the result is right. The code of `src/` and `balance/` differs between the two commits in comments alone (checked), `characters.mjs` confirmed every best program and share on the base, and `best-programs.json` and `characters.json` lie in the record, so the later commands can be repeated.
   - Fix: name `4836552c` and the four files, and say why they hold for `060e67a25`.

4. **The saves with the journey do not load, and the script passes over that silently.**
   - Place: `scripts/save-size.mjs`, `bodyWith`: the load is checked only in the branch without the journey. Neither the author's report nor the request says that the check is left out for the other half of the figures.
   - What is wrong: `loadSavedGame` refuses each such save as `shape`. The copy of the journey holds functions while the account never had one, it names a program the account does not list, and the character's record of the farthest tile is below that of the journey.
   - Effect on the figures: none on the number of loops. With those fields made to agree, all nine saves tried load and each grows by 34 bytes; the tightest, the comparison account on Zbocze with 5 loops, goes from 64 407 to 64 441 B and still fits.
   - Evidence: `reports/review-whole-journey-load-probe.mjs`, run as `node <probe> . <characters.json>` from the root of the built copy.
   - Fix: make the fields agree and check the load there too, or say in the request that the save with the journey is put together for its size and differs by about 34 bytes from one the game loads.

5. **„whose earning loop is the largest of all maps” says more than was measured.**
   - Place: `foundations/decisions.md`, D-208 *Rationale*.
   - What is wrong: on „Pustkowie” and „Pustkowie — legowisko” no map run was going on at game minute 300, so those two maps have no figure. The request text says so; the decision does not.
   - Evidence: `save-size.txt`, rows `wasteland` and `wastelandDen`, 0 lived.
   - Fix: „the largest of the 51 maps on which a map run lived to that minute”.

