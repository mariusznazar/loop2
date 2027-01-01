PASS 3c22b051623cbfd9ff86eafb88b007c215f7a57c

# Review of the whole change — proby-podrozy

Range `a8b0afe256a4b8114e4135a9c917a5b8976d454c..3c22b051623cbfd9ff86eafb88b007c215f7a57c`, three commits, no plan and no slices.

## The unmet threshold (open, not settled by this PASS)

One acceptance criterion is not met by these numbers. On the seeds 101-200 the character with the sensible program dies before minute 1800 in 89 of 100 worlds (fresh) and 79 of 100 (grown); the task asks for at least 90 for each. The second half of the same criterion, more than half of those deaths in a fight, is met (84 of 89, 79 of 79).

I do not grade it as a blocking finding, because the task itself says what happens then: "To do" 5 sends the task back to the advisor with the results and the best numbers, in a draft request marked as blocked, and "To do" 3 allows no fifth round. The change did that, and the author could fix nothing without that decision. PASS therefore means "the change is sound as it stands", not "the acceptance criteria are met" and not "ready to merge". The request stays blocked until the advisor decides, and the walks of "To do" 6 follow that decision.

For that decision:

- The fresh character misses by 1 world, the grown one by 11.
- The grown character gave 91 on the tuning seeds and 79 on the check seeds, 170 of 200 together. The 91 was the edge of the threshold on the seeds the numbers were tuned on, so 79 to 91 is what the numbers give, not a fault of one run.
- None of the 21 grown characters that passed minute 1800 was alive at minute 3600: the opponents do stop all of them, only later than asked.
- The other three criteria hold on 101-200 for both characters. The ratio of the fresh one is exactly at its edge (21 to 14 tiles, 1.50).
- No stop on cold and hunger, on 40 rounds or on health fires (fox 98 and wolf 79 at 99 tiles).

## Findings

Critical: none.

Important: none.

Minor: none.

## What was judged

- **"To do" 1, 2, 4.** The probe plays through the game's own `startJourney` and `advanceJourney`, minute by minute, stops at 3600 and writes the farthest tile, the minute, the killer and the tile. Both programs of a character share one character, one set of branches, gear and "Zabierz". The digests of `programs.mjs` and the two characters match `frozen.sha256`. I played the seeds 101-115 of all four pairs again on a fresh build of the head: each output is byte for byte the start of the saved result. The summary recomputed from the saved lines equals the saved summary, and its thresholds are counted as the task words them. The tables of the author's report agree with it.
- **"To do" 3.** Only the three numbers named first changed (growth 2 to 2.3, quiet per tile 2 to 4, shortest quiet 40 to 5). Four rounds at most were used. No number of a map, no temperature or resource of a land, no rule of a fight changed. Tests, comments and both copies of the play skill follow; the two copies are identical.
- **`src/browser/sim/opponent.ts`.** The change was not in the list of the task; it is needed, since with 2.3 the old formula rounds an exact half down (fox at 350 tiles: 271 instead of 272), against the rule the file states. It changes no result for the old growth of 2. More than one decimal would be rounded silently; the comment at the number says so, and no number does it today.
- **D-1162.** A shortest quiet of 5 keeps "toward a shortest time between two attacks that the data give"; 0 would have met the rejected way. After the quiet an attack is still drawn at 0.01 to 0.025 a minute.
- **Settlements 1 and 2.** In D-151 and D-146 with the meaning of the rows and the accepted costs and ways not chosen of questions 4 and 5. Nothing invented.
- **D-1625.** Its question, binding sentence, rationale and rejected way equal the entry of the project's definition word for word; the relations and the pair of examples fill its two `TODO`.
- **Changed tests.** Each changed expectation follows from a changed number of the data and was checked by hand arithmetic (66 × 1.575 = 103.95; 24 × 1.46 = 35.04; 30 × 9.05 = 271.5; 24 × 1.414 = 33.9). No assertion was weakened: the boundary of the quiet gained a case (28 and 29 tiles). `opponent-row` moved from 20 to 18 tiles to keep the bar at one half, and still tells the health of the distance from that of the map. No changed invariant test.
- **Own-work check of the author.** It names the weakest requirement and its check caught it unmet.
- **Walk.** Not made by the author, with the reason; rightly judged as a change a user sees. No screenshot in the range. No reserved choice. No trust boundary touched, no operation that cannot be undone.
- **Other places that state the old numbers.** Searched again by the three names, `JOURNEY_QUIET`, "2 fewer", "never under", "two percent", the Polish words for the percent, the quiet and the tile: none left.
- **Structure.** `opponent.ts` 35 to 36 lines, `lands.ts` 267 to 267, `journey-attacks.test.mjs` 354 to 375, `data.test.mjs` 3641 to 3642 (lines with comments and blank ones); nothing over a threshold, nothing unused, nothing repeated.

## Declined to judge

- A fight that ended just before the update and stands in a saved journey reads its old turns against the new most health of the creature (34 then, 35 now): outside the task, the same happens at every change of a creature's numbers, and it lasts to the next fight.
- The character of the grown mage was built from the best programs of a measurement of an older commit, as the author's report says: the probe is outside the repository and no condition of the merge; its effect on the numbers was not measured.

**Parts neither checked nor named:** none

- D-146, limit of 40 rounds on a journey: the new test in `tests/sim/journey-attacks.test.mjs`; seen failing below.
- D-151, 0-100 on a journey too: the test of the thresholds in `tests/sim/data.test.mjs`. The range is one number of the data for maps and journeys alike, so the test holds it without playing a journey.
- D-1625: its *Verification* names every part unchecked.

## Checks the product gives this review

- StrykerJS on the altered statements of a rule of the simulation (D-94), once for the request: run. `src/browser/sim/opponent.ts:21-25` with `tests/sim/journey-attacks.test.mjs`, 2 processes: 10 mutants, 10 killed, exit 0, 22 s. Nothing left out; `lands.ts` is data alone.
- Where each expected value comes from, and whether a changed expectation has its cause in the data or a requirement: run, above.
- Whether a condition of return of "Not tested on purpose" came: run, none did.

## Checks

- GitHub run 53197093231 on `3c22b0516`, all four parts and `tests-manual`: success. It is the full suite, the browser tests and `tests/quality` included, ordered by hand on the branch. By `AGENTS.md` the run on the merge request is still the one required before a merge.
- `npm test -- tests/sim/journey-attacks.test.mjs`: exit 0, 16 tests.
- Deliberate break, the limit doubled beyond 50 tiles (`number <= BALANCE.combatTurns * ((run.activeCombat?.tilesToCamp ?? 0) > 50 ? 2 : 1)` in `src/browser/sim/combat.ts`), same test file: exit 1, only the new test fails, 80 rounds for 40.
- `LOOP2_TREE=<copy of the head> node probe.mjs --who <fresh|grown> --program <careless|sensible> --seeds 101-115 --out <file>`, compared with the first 15 lines of `results/final-101-200/`: the same four times.
- `node summary.mjs results/final-101-200`: the same as the saved summary.
- `node tests/quality/eslint-size-rules.mjs`, the script the size test reads, run alone since the handoff holds `tests/quality` back: 0 over a threshold. The test itself ran on GitHub.
- ESLint on the two changed source files and the two changed simulation tests: exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn. `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>`: exit 0, numbers above.
- Held back by the limit of the handoff and given by the GitHub run: the full suite, `tests/quality`, the browser tests, the other changed view tests, the whole directories `tests/sim` and `tests/view`.
- Unverified: how a journey looks and plays in a browser with these numbers; the handoff leaves it to a separate agent.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- The entry "Is the difficulty of a journey measured?" in the project's definition, through the key `projects` of `~/.the-way/locations.json`: to compare D-1625 with its source.
- `src/browser/sim/attack-cooldown.ts`, `combat.ts`, `saved-game.ts` in part: the readers of the changed numbers.

## Working copies

`.runs/review-whole/`, with a worktree of the head in `wt`, the outputs of the probe and the index: removed, `git worktree prune` run.

## Unread material

Of the index (82 decisions in full, 353 by heading) I read 17 decisions whole: D-82, D-94, D-128, D-142, D-143, D-146, D-151, D-438, D-1160, D-1161, D-1162, D-1240, D-1264, D-1510, D-1512, D-1575, D-1625. D-376 was read but for the end of its rationale and its *Rejected*. No other decision that bears on the change stayed unread. Of the invariants of the touched parts I read the sentences of all, not their fields; of the part-map entries of `browser-view` and `agent-workflow` not the whole lists of files. Guidelines read whole: `coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `testing.md`, save a stretch of the table of trust boundaries in `testing.md`, which the change does not touch. `styleguide-browser-view.md` was not read: no file of the user interface changed, only numbers in its tests.

## Searches not found or unclear

none
