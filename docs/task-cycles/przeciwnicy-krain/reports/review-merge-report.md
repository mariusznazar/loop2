PASS 713b1bea30b20e25576a5fa496bd9c2e0662c27c

Reviewed: the return step `1930389db..d3edc4c9f`; the merges `e3dab1961` (main `c194ad0fa`) and `713b1bea3` (main `52232642d`), by their conflict resolutions and by how main's changes meet attacks on a journey. Main's own code was not reviewed.

## Findings

### Critical

none

### Important

none

### Minor

- **R1** (within the task, return step). `tests/sim/journey-attacks.test.mjs:186`, the test "an attack interrupts the action, and the quiet is counted again from the end of the fight" has no `// decision: D-142 "…"` line, while the author's table names it as what holds two parts of D-142. Other tests of the file that hold a part of an entry name it. A later change of D-142 that looks for its tests by that line does not find this one. The test itself is sound (see Checks).

## What was judged

**Return step.** One test added, no entry written or corrected. It closes the gap it names. It is in the task: "napaść przerywa trwającą czynność" and "czas spokoju liczy się … od końca każdej walki". No code, text or entry changed, so no walk was due.

**Conflict resolutions** (`git show --remerge-diff` of both merges).
- `saved-game.ts`: only the version number conflicted; 55 stays, as the requester set it. The code that reads the distance of a journey's fight is unchanged by the merge.
- Version 53: a document of 53 is an older version, so it is carried and its journey ends as a safe return. `carried-document-53.mjs` is equal to `WITH_JOURNEY` at `c194ad0fa`. Version 54 stays listed as having no document, which is true of a branch not yet on main.
- `carried-document-52.mjs`, `carried-versions.test.mjs`, `guidelines/testing.md`: main's wording, no check lost; the loop with the pace for each document is stricter than the branch's.
- `loop2-play/SKILL.md`: both texts kept, no contradiction, the two copies identical. No conflict mark is left in the tree.
- Second merge: no conflict of text. Four tests got `nobodyAttacks(t)`. Their subjects are the order of two ends, the save of both and the hints, not a fight, so the change hides nothing. Fights of a journey beside a map run and off its screen are held by two other tests of `journey-clock.test.mjs` (lines 234 and 256), which the change leaves alone.

**Where the journey in the background (D-1550) meets attacks.**
- Clock: each outing has its own followed fight and its own carry, so a journey's fight slows the journey alone (D-830). An attack met in a long gap splits the time as on a map.
- Events: one reading gives the map run's result and then the journey's, as two results. The screen of the map run drops events that came with no change of its own run (`run-entry.ts`, `drawResult`), so a blow of a journey's fight sets no marker there. The chronicles tell the two apart by the states.
- An attack by an unknown creature off the screen pauses the journey alone and puts „Podróż: nowe odkrycie →” in the menu (D-118, D-250, D-1472). A death in a fight off the screen is settled once and saved.
- Border passage (D-1490, D-1491) and a fight that begins in it: main's own test in `journey-scene-host.test.mjs:327` covers it; the change adds no other path into the scene.
- Entries: D-142, D-1161, D-1162, D-1264, D-1470 and D-1510 to D-1513 read true beside D-1550, D-1551, D-1595, D-1193, D-1490 and D-1491. No number is taken twice. Main's sources hold no remaining text that says a journey has no attacks.
- Simulation: main's changes under `src/browser/sim` (dishes, two maps with no attackers, the landscape of a land) touch neither the draw nor the numbers of an opponent.

**Trust boundary** (the saved game document). The distance is required on a journey's fight, refused on a map run's, must equal that of the character's tile for a fight going on and may not pass the farthest tile. The merge loosened none of it.

## Declined to judge

- Main's own code and entries of PRs 337 to 340: outside the dispatch.
- The balance of the starting numbers: task 15 of the plan.

## Checks

- CI run 53144628130: read with `gh run view`; head `713b1bea3`, success, all five jobs. Not repeated.
- `node --test tests/sim/journey-attacks.test.mjs`: exit 0, 15 of 15. That file is in the CI run too; I ran it to have a base for the next check.
- The added test against a broken build (a copy of `dist`, the attack leaving `current` as it was): the test fails, as it should. For the quiet I broke a wrong line (the one of the return to the camp), which the test rightly ignores. The line that matters was not broken; by reading, `attackCooldownStart` starts at 0 and the test wants the minute of the fight's end, so the test fails without it.
- Document 53 compared with main's fixture by `assert.deepEqual`: equal.
- Probe `reports/review-merge-probe.mjs`: 3 of 3 pass. It plays a journey by the rules to its first drawn attack, with a map run of another character beside it and the journey's screen not shown. It showed: a fox 4 tiles out with 32 health; the sign of the journey in the menu; a save in the middle of the fight that loads with the same fight; the fight in the chronicle of the journey and not in that of the map run; the map run the same as with no journey; a hidden tab of 5 minutes giving the same journey as one in front; the discovery stopping the journey alone. To run it, copy it to `.runs/<directory>/probe.test.mjs` and call `node --test` on it after a build. Its first version, with a journey put together by hand, was refused at the load as `shape`; I took that for the hand-made minutes and did not trace which check refused it. The journey played by the rules loads.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Not run: the whole suite, whole directories and the gate (rule of this computer; CI gave them), and a browser (dispatch). How the merged screens look rests on the author's walk.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-142, D-1511, D-250, D-283, D-1472, D-1160 and D-1161 whole, and the diff of the other entries of the change: to judge them beside main's.
- `view/clock.ts`, `state-store.ts`, `journey-store.ts`, `journey-entry.ts`, `run-entry.ts`, `chronicle.ts`, `fight-followed.ts`, `scene-readings.ts`, `sim/journey.ts`: the places where the two sides meet.
- `review-whole-findings.md`, in part: what the earlier review had settled.

## Working copies

`.runs/review-merge/` in the task's worktree (the probe, main's fixture, a copy of `dist` and of `tests/sim`): removed. The probe was moved to `reports/`. No worktree was made.

## Unread material

- `guidelines/testing.md`: read at the lines on versions of the save and on `decision:` comments, not whole. The dispatch named no guideline file.
- `guidelines/coding-saved-game.md`: only its diff.
- D-1162, D-1264, D-1470, D-1510, D-1512 and D-1513: their changed text in the diff, not each entry whole.
- `author-handoff.md`, `author-report.md` and `author-fix-report.md`: not read, since they concern the change already passed.

## Searches not found or unclear

none
