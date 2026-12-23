## Critical

### 1. A reset with „Mapy” or „Postacie” during a map run writes a save the game refuses, and the next load destroys the game the player was promised back

- **Place:** `src/browser/sim/reset-scope.ts`, the returned state of `resetByScope`. When the outings end it sets `run: null` and `paused: false`, but keeps `state.realMsCarry` always and `state.discovery` unless „Odkrycia” is ticked. The load refuses exactly that: `src/browser/sim/saved-game.ts:1767`, `if (!run && (paused || discovery !== null || realMsCarry !== 0)) refuse();`. `end()` in `game.ts:472-490` clears both.
- **Reach:** ordinary play. `realMsCarry` is the part of a second since the last game minute, so it is seldom 0 in a run that is going on, and `discovery` is held whenever the game stopped at a discovery. A run played with `send`, `setPaused` and `passRealTime` and stopped at its first discovery gave a refused save for „Mapy”, „Postacie” and „Mapy” + „Programy”. Scopes with „Postacie” (also through „Odkrycia”) fail the same way when the carry is not 0. „Skrzynka”, „Programy” and the two together keep the run and load; „Wszystko” is a new game.
- **What the player gets (walked in the real game):** a run in progress with changed copy and a loop, reset with „Mapy”.
  1. After the reset the previous save held the old game (run on Las, loop, „Skraj lasu” solved). Correct.
  2. After one reload the game showed „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”, which is false.
  3. The save that follows a refused load is marked, so the server moved the reset game into the previous save. The game from before the reset was gone from both places, though the window had said „da się ją z niego przywrócić”. No restore can bring it back.
- **Fields at fault:** the reset state is refused; with `discovery: null` and `realMsCarry: 0` it loads. Either field alone is enough for the refusal.
- **Why the tests miss it:** `outings()` in `tests/sim/reset-scope.test.mjs` starts its run and passes no time, so the carry is 0 and no discovery is held. „every combination of the five fields…” therefore passes. Over the repository's own `tests/sim/saved-game-documents.mjs`, 52 of 217 resets are refused, all on the two documents with a run going on.
- **Fix:** clear both fields wherever the outings end, and run the 31 combinations over a run with a carry and over one with a discovery.
- **Evidence:** `reports/review-whole-reset-probe.mjs` (output under *Checks*); the walk under *Checks*.
- **Unmet:** acceptance criterion 2 of the task („Każda kombinacja pól … daje grę, którą ścisłe wczytanie przyjmuje”) and To do 10.
- Contradiction: yes — D-402 (the present game "goes to the place of the previous save, from which it can be restored") and D-544 ("a restore takes the reset back").
- Slice: 23 (3e8ac6d9).

## Important

### 2. The window „Zacznij od nowa” says two false things before a destructive confirmation

- **Place:** `src/browser/view/start-anew-lines.ts`, `startAnewConsequences`.
- **a.** `if (copyUnsaved && scope.programs)` does not ask whether the run ends. With „Programy” alone, or with „Skrzynka”, the window says „Niezapisane zmiany z wyprawy przepadną razem z programami.” They do not: the run goes on with its copy unchanged (probe: copy content identical for every document with a run; walk: run and copy still there after the reset). The line of the field in the same window says the opposite, „Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.”
- **b.** `else if (scope.maps && !scope.chest)` does not ask about „Postacie”. With „Mapy” + „Postacie” the window says „Co nie zmieści się w skrzynce, przepadnie.”, so the player expects the rest in the chest. `resetByScope` skips the closing there and the whole backpack goes. The window warns of less than is lost.
- **Tests:** `tests/view/start-anew-window.test.mjs` checks the „Programy” line only with „Mapy” ticked as well, and has no case of „Mapy” + „Postacie” for the chest line.
- **Fix:** line a only where `maps` or `characters` is ticked too; line b only without `characters`.
- Contradiction: yes — D-402 („Programy” leaves "the map run and the loops going on with their copies"; "with „Mapy” alone what does not fit in the chest is [lost]") and D-546 (the copy goes with „Programy” in a reset with „Mapy” or „Postacie”).
- Slice: 28 (11df392f).

### 3. What does not fit in the chest at a reset of „Mapy” is computed and then dropped without a word

- **Place:** `src/browser/view/page-swap-acts.ts`, `resetPart`: `const { state, keptName } = resetByScope(...)`. `lost` is never read, and `partResetSentence` has no place for it.
- **Why it matters:** D-546 says "what does not fit is lost and named" and that „Mapy” of a reset "closes the map run and the loops in the same way". The window warns in general beforehand, but the player never learns what went. Probe: a chest of 55 berries and 9 sticks in the backpack gives `lost {"stick":4}`; the sentence after the reset is only „Poprzednia gra czeka jako poprzedni zapis.”
- **Fix:** name the lost things in that sentence, or, if the warning is meant to be enough, change D-546. That second way is a decision for the human.
- Contradiction: yes — D-546.
- Slice: 26 (42b304a9).

## Minor

All within the task. "Carried over" marks a finding of a slice review that I kept at Minor.

1. `start-anew-lines.ts`, line of „Mapy”: leaves out the task's „więc pierwsze przejście znów daje wprawę” (To do 9).
2. `src/browser/view/condition-edits.ts:366`: where the whole condition is an element that no longer works, „+ warunek” and „+ nawias” do nothing and say nothing (probe: `addedPart` gives `null`). Replacing or deleting the element works.
3. `src/browser/sim/carried-outings.ts`: a run whose end cannot be read names as lost gear its character still wears. Damaged documents only. Carried over (18, no. 2).
4. `src/browser/view/page-swap-acts.ts:117`: `refused()` ends the session without letting the held game go on. Carried over (26, M1).
5. Stale comments: `programs-entry.ts:39` ("the screen draws no control for it"; it does), `programs-entry.ts:230` (entering Programy "asks about the previous save"; nothing asks any more), `program-list.tsx:38` (a missing `reset` hides "none of the saved game's controls"; the restore has its own option), `tests/sim/program-closed-lists.test.mjs:201-202` (a translation of `strikeWithStick` that is gone).
6. D-547's example reads „Wytwórz — tłuk”; the game writes „Wytwórz — Tłuk”, as a rule reads today. The rule of the entry agrees with the code, so no reader is misled about behaviour. The same lower case stands near `foundations/decisions.md:11531` and in the task. Carried over (12, M6), still to correct in the return step.
7. Left without a use: `CarriedPrograms.withGone` (the composition works the names out again) and `CarriedRun.mapId`. `rule-sentence.ts` re-exports `goneWords` for four importers.
8. Structure, below the size threshold: `carried-save.ts` is new with 807 lines and a long `carriedGame`; `database.ts` stands at 799 of 800 counted lines; `page-swap-acts.ts` has overlong lines in its header comment.
9. `guidelines/coding.md`, `coding-saved-game.md`, `testing.md` and the styleguide carry re-padded tables that hide the real edits; in `coding-saved-game.md` the paragraph „Dokument w teście wolno przepisać…” has slid into item 5 of a list.
10. The chronicle and the end window write „nie działa w tej wersji: …” without the warning colour the rule panel gives it (left by slice 7). The words are there, so nothing is lost.
11. A character with no readable name or archetype is named „nieczytelny przedmiot” (`carried-team.ts`, `UNREADABLE`). Carried over (16, M-3).
12. `carried-programs.ts`: two nameless broken programs are both reported as „Program 2”, a name a kept program can bear; and a crafted list of 60 000 broken entries took 31 s in that review. It costs only the owner of the save. Carried over (12, M3 and M4), not measured again.
13. Tests that would not notice a break, carried over and not re-run one by one: a settled end settled twice and further mutation gaps (18, no. 3 and 4); closing one of two notices, and a carried game after a conflict (22, no. 1 and 2); the game removed while the previous save is fetched (30, no. 3); the reader's branches of 12 M1 and M2, 16 M-1 and M-4; `closeSentence` repeating the registry's selector (22, no. 4). Slice 20 leaves trip positions, waiting practice and renames in the full documents uncovered.
14. Missing `decision:` lines for D-399 and D-441. Carried over (30, no. 1).
15. `tests/sim/carried-fields.test.mjs` took about 115 s in review 18. My own run of it was not timed separately.

Closed since their reviews: 11 no. 1, 26 M2, the blocking findings of 12, 16 and 17, 17 no. 3 (the composition does not use the raw pile), and 30 no. 2 (the wiring in `app.ts` worked in my walk). Slice 31's report says the server writes version 24; it writes 26, so its "previous save of version 24" case was not what it claims. I walked that case and it holds.

