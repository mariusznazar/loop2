# Findings to fix — review of the whole change at 18dff0c49 (reviewer's words)

Finding 1 blocks; 2-7 are Minor within the task.

### Important

**1. After a reload, a window brought back stands at the band it is forbidden to stand at.** Blocks. Slice: none.

- Place: `src/browser/view/tutorial-tracker.ts`, `SPENT_AT_RESTORE` and `restore` (the loop that marks occasions as spent), against the construction of `createTutorialTracker`.
- What is wrong: that the meeting was already going on when the hints were brought back is kept only in the tracker's memory (`spent`). A reload of the page builds a new tracker. The saved game still holds the band "Poznano: ..." and a `hints.shown` without the window, so the new tracker takes the old band for a new meeting and the window stands on the screen of the map run.
- What the player does: meets the craftsman, closes the window, clicks "Pokaż podpowiedzi od nowa" while the band stands, reloads the page and stands on that map run again. The window comes up at once.
- Why it matters: the change itself writes into D-528 that the window "stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands", and To do 2 of the task says the same ("także gdy pasek „Poznano: …” jeszcze stoi"). The code does what the entry it writes forbids (WAY-263). The author names this case in the report as seen in the code and not tried; it is real.
- Evidence: the probe `reports/review-whole-probe-reload.test.mjs`. It uses the harness of `tests/view/tutorial-archetype-window.test.mjs`: restore at the standing band (no window, correct), then a new store on the same state. Result: `standing: {"id":"craftsmanWindow"} title: Rzemieślnik`, 1 fail. Run it by copying the file to `tests/view/` of a built checkout and `node --test tests/view/review-whole-probe-reload.test.mjs`.
- A possible direction: when the tracker is built on a state with `hints.restored` true and a meeting's band already standing, take that meeting as spent, as `restore` does. Weak point: after an earlier restore, a player who reloads at a fresh meeting before closing its window then gets it at the next entry to Siedziba instead, which D-1019 allows ("Where the player has not closed it there"). A reload at a first meeting in a game whose hints were never brought back must keep showing the window.

### Minor

**2. Two rule groups with the same name and reason give two identical lines.** `src/browser/sim/unusable-rules.ts`, the `lines.push({ of: "group", ... })` branch: rule lines pass the check for a repeat, group lines do not. D-1020 says "a line that repeats another once", and also "A rule group whose condition the character cannot use has one line", so both readings can be defended; hence Minor. The card would show e.g. „Grupa „Walka” — gałąź niewykupiona” twice, which happens only where the player gave two groups one name (`renameGroup` checks no uniqueness). Either put group lines through the same check, or say in D-1020 that each group has its own line. Evidence: `reports/review-whole-probe-groups.test.mjs` (copy to `tests/sim/`), which prints the two equal lines. No test holds either reading.

**3. The order of the causes is not tested in two places of the rebuilt function.** `src/browser/sim/understanding.ts:731` (`outsideCondition`) and `:690` (`outsideRule`). Mutation testing with every `tests/sim` file: `judged.find(() => true)` in place of the cause check survives, and so does `<=` in place of `<`. The behaviour is right today: a one-time probe gave `undiscovered` for a branch part before an undiscovered part, and `gone` for a gone part standing last. Missing assertions, both of D-310: (a) a condition of two parts whose first part is of a later cause, e.g. „Czas do możliwej napaści” not bought and then an undiscovered item, or an undiscovered item and then a gone part, names the earlier cause; (b) a rule with a gone condition and a gone action names the condition. `unusable-rules.test.mjs` cannot catch these by comparing the card with the map run, since both ask the same function.

**4. A comment names a test file that does not exist.** `tests/sim/unusable-rules.test.mjs`, header: `tests/view/unusable-rule-words.test.mjs`. The file is `tests/view/unusable-rules-card.test.mjs`.

**5. The test whether a map keeps an item out stands twice.** `src/browser/sim/trip.ts:67` (`letsIn`) and `:73` (`admittedTake`) each hold `!map.keepsOut?.includes(...)`. A change of that rule can miss one, and the card would then advise a flint the entry refuses. `admittedTake` could ask one shared function.

**6. Double spaces left in D-482** where sentences were cut: "does not use the hint up.  A step" in the Rationale and "met too;  a hint" in Rejected.

**7. The move made for the size threshold stands in the same commit as the addition.** `screenLets` was taken out of `createTutorialTracker` after the function had reached 204 lines of 200. WAY-365 asks the author of a change without a plan to make such a move the first commit of code and to name it among the choices. The report names it only under what was not checked. The cut itself is sound: the part answers one question, and its behaviour is covered. Nothing in the tree has to change.
