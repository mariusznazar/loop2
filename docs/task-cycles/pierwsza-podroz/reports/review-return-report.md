PASS 48d6b4d4c1283b314f36a17eb2e515f895a32f95

Range: 8e429d6ac..48d6b4d4c, the one commit of the return step.

## Findings

Critical: none. Important: none.

Minor:

1. **D-21 and D-130 now derive from each other.** `foundations/decisions.md`, D-21, *Relations*: `derives from D-130`, added by this commit; D-130 already holds `derives from D-21`. By the template `derives from` names "a higher decision this one serves", so neither can be read as the higher. The mention of D-130 in the sentence on the pace needs no relation of this type. Evidence: a comparison of all *Relations* at the base and at the head shows this pair as the one new mutual pair (seven older pairs stand in the log already). Mend: take the relation out of D-21.
2. **"What was weighed is unknown" where the ways weighed are on record.** D-21 (*Rejected*, "for the time of a journey") and D-164 (*Rejected*, "for what a change of the program takes from a journey"). The report says both sentences come from the project's answers, and the project definition keeps the ways not chosen of both: for the time, the paces up to 16×, one pace with no doubling, and two on the journey in the background; for the program, a record that counts only up to the first change, and no change during a journey. The template lets ways that a statement of the human names stand in place of `unknown`. An agent that later proposes 16× for journeys finds nothing in the log that says it was weighed. Mend: write the ways that bear on the sentence (for D-21 the two on the pace; for D-164 no change during a journey). In the other direction, the way D-1475 gained ("two sets of marks for one program") comes from the plan's choices, so by the same rule it would read `unknown`.
3. **A comment the step missed contradicts D-41.** `src/browser/tokens.css:51` says of `#3f6f54` "the orchestrator's provisional choice, not approved by the person who asked for the cycle". The day's advisor has since answered, and the *Rationale* of D-41 says so: "an answer of the agent that advises the author of the game, given in his name, which he has not confirmed". The `Source:` comment is where the styleguide has a reader look for the origin of a value. Mend: name the advisor's answer, still unconfirmed by Mariusz.
4. **Two comments corrected only in part.** `src/browser/run-screen.css:233`: the header comment now names a journey and „Podróż”, yet goes on with "the bar of the solving condition"; on a journey the land and the distance from the camp stand there (D-1473). `src/browser/view/rule-picks.ts:380`: the twin of the sentence corrected in `item-target-pick.ts` ("The reason „robi to {archetyp}” … in a map run … Null outside a map run") still tells of the map run alone. The report names the second kind as left. Comments only.
5. **The time of a journey stands under a question on map runs.** D-21 asks "How does time pass in a map run the player starts?". The time of a journey can change on its own, and the project plans it as a decision of its own in its task 10, so by "Changing a decision" it is a question with its own number. The report names the choice and its cost; the sentence itself is true of the code. To be settled by task 10, if not now.

## What was verified

- **Time (D-21):** at 1× 6 s give 6 minutes, at 2× 12, whatever the pace of the maps; it stands under „Pauza” and at a discovery; a fight slows the clock. True of the code and held by the four tests named.
- **Saving (D-207):** the end of a journey and the rhythm of 30 seconds are held by the two tests named.
- **Marks (D-1475):** apart from those of the map run, gone at „Zakończ”; held by the two tests named. That Programy shows none: unchecked, and *Verification* says so.
- **Counts (D-93):** a scratch run shows the counts of the journey gone at „Zakończ” and no program of counts left. Unchecked by a test, and *Verification* says so.
- **Change of the program (D-164):** in a scratch run a change of the program and of its trip plan in minute 40 altered only the copy, the counts and the field `streak` of the journey, not the backpack. Unchecked by a test, and *Verification* says so.
- **D-332:** its removed description is right to go. The parts on the address are held by the tests with its lines in `screen-address.test.mjs` and `map-catalog.test.mjs`; the part that no file of the view names a map by its identifier is no binding sentence of D-332 but the invariant `content-identifiers`.
- **New words in *Verification*** of D-41, D-1015, D-1471 and D-1473: no test found holds the parts they name as unchecked. Las's value stands in `tokens.css` and D-41 alone.
- **The advisor's four answers** stand in D-41 (`#3f6f54`), D-310 („Wyczuj”), D-1015 with its test (the character of the switch) and D-1476 (the character's tile).
- **Settlements 1-17:** each has its entry in the foundation as compared with the base of the whole change.
- The changes of `src` are comments alone; the changes of `tests` are `decision:` lines alone. No invariant and no invariant test changes in this range. No reserved choice. No screenshot among the files.
- **The author's own-work check** fits the weakest place, parts left without a check. Its judgment that the step alters nothing a user sees agrees with the diff.

## Declined to judge

- „Zbierz” reading „nie znasz jeszcze celu” where its targets read „nie ma go w odkrytym świecie”: behaviour of the code before this range, passed to the orchestrator by the author.
- The seven older mutual pairs of *Relations*: not of this range.
- Long comment lines in `scene-view.tsx:6` and `styles.css:308`: found by the review of the fix, and not touched in this range.

## Checks

In a detached checkout of 48d6b4d4c, `LOOP2_INVARIANT_PROCESSES=2`:

- `npm run build`: 0.
- `node scripts/test-node-file.mjs` on sim/journey-faults, sim/journey-pace, sim/journey-run, view/journey-clock, view/journey-saving, view/journey-screen, view/screen-address, view/map-catalog, view/journey-program, view/item-verb-panel: 0 each.
- Six breaks made one at a time in the built code, each of which the test with the new line caught (exit 1): the marks kept at „Zakończ” (journey-faults); the pause ignored (journey-run and journey-screen); the pace of the maps taken (journey-pace); a fight not slowing (journey-clock); no save at the end of a journey, and the 30-second rhythm read from the map run (journey-saving).
- The scratch run on the change of the program and the counts, above: 0.

In the reviewed worktree: `foundation_check.py` 0, 0 errors; `check_instructions.py` 0 errors, 0 warnings; `.the-way` at the pinned commit 05c7b272; `git diff --check` 0.

Not run: the whole `npm test` and `tests/browser` (limits of the handoff; CI runs them); `prettier` and `eslint` (the author's result not repeated). Commands over 15 minutes: none.

**Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md`, passages on relations, *Rejected*, changing a decision and *Verification*, to judge the entries; D-130, D-281, D-830 and D-1014 in the foundation; the project definition `definicja_projektu_7_loop2.md`, its two entries on the time and on a change of the program, for finding 2; lines of `plan.md` and `cycle.md` found by search, for the source of D-1475 and the advisor's answers; the review of the fix, whole; `styleguide-browser-view.md`, lines on `Source:` found by search.

**Working copies:** `.runs/review-return/head`, removed with its directory; the junction to `node_modules` was removed first, and the original stands.

**Unread material:** the guideline files were not read whole (the handoff names none): of `coding.md` its first 60 lines, of the styleguide the lines above. The foundation diff of the whole change was read with its long *Rationale* and *Rejected* lines cut. The test bodies for entries this range does not alter were not opened again.

**Searches not found or unclear:** none.
