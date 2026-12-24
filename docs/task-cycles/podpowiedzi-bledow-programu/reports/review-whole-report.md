FAIL 85bbb50769ae738a2b09927b8f31390741de5c1c

# Review of the whole change, range 6f6a61a5..85bbb507

Counts: 1 blocking (Important), 14 Minor, 0 out of scope.

## Critical

None.

## Important

### W1. „Pokaż obie reguły” can put the rule that is the cause under the bar of tabs in the phone layout

- **Place:** `src/browser/view/rule-list.tsx:273-289`, the Effect that scrolls.
- **What is wrong:** it takes the pair as fitting when `bottom - top <= window.innerHeight` and centres it in the whole window. On the screen of a map run in the phone layout the bar of tabs („Program”, „Kronika”, „Plecak”) is held at the top of the window (`.tab-bar`, `position: sticky`, about 52 px at 360 x 740). A pair taller than about 636 px and at most 740 px therefore has its upper row, always the cause for a covered rule, partly or wholly under the bar, while the code counts it as in sight.
- **Requirement missed:** To do 5 of the task, „przewija do reguły, która jest przyczyną, i wyróżnia obie reguły; gdy nie mieszczą się razem, widać tę drugą”; plan, Slice 10: "Where both fit in the window both are in sight, otherwise the cause". Here neither holds: the cause is the row that is hidden, and it is the row the button exists to show.
- **Evidence:** a walk in Chromium at 360 x 740 with `reports/review-whole-probe.test.mjs`: „Zawsze → Wędruj” in group A, three rules in group B, the covered „Eksploruj” in group C. After the click the cause stands at 9-78 px, and the point at the middle of its row belongs to the bar (`tab-counter`), not to the row. With two rules between, the cause stands at 58-127 px and is in sight; with four or more the pair does not fit and the cause is centred, in sight. At 1280 x 720 all seven programs show the cause.
- **How wide it is:** only the phone layout of a map run, for a band of about 100 px of distance; one such program is three ordinary rules between the two. The player can scroll by hand, and the explanation names the covering rule in words. It is Important as a stated requirement that fails in an ordinary program, not for heavy damage.
- **Fix:** take the height that sticks at the top off the room, both in the test of the fit and in the centre, and add a case at this distance to the layout test in the real browser. The walk of Slice 10 had only a pair that stands close. The comment at `:272` cites D-811 for the scroll; D-811 says nothing of scrolling, so the citation goes with the fix.

Contradiction: no. Slice 10, commit 3c2e14f0.

## Minor

New in this review:

- **m1.** `guidelines/styleguide-browser-view.md:1581`: „`src/browser/view/rule-fault.tsx`, którego jeszcze nie ma; zmiana, która wyświetla znak, go tworzy”. The file stands since Slice 9, so the sentence is untrue at the head. Slice 8, 65ee63e6. Drop the clause; best done with W1.
- **m2.** `src/browser/view/tutorial-shared.ts`, `nextShared`: a report of the panel that holds the advice moves the step to any other advice, of another group or of another program, with no editing closed. The plan (Slice 13) says the moment "lasts while the program still holds that group", and D-810 that a drag alone or an entry to a screen brings no advice. Evidence: with the step standing on Programy at rule 4's group of program 1, going to `#/programy/2` puts the step at rule 21 of that program; and a program in which a drag breaks the first fitting group moves the held step to the second. The advice shown is correct for the group it stands at, and the step dims the screen, so the player reaches this only by the address or while the step waits hidden. Slice 13, 50cb1833.
- **m3.** `src/browser/view/rule-fault-words.ts:127`, `coveringCondition`: the conditions of the group and of the rule are joined with „i” with no bracket, so where one of them is a list joined with „lub” the quoted condition can be read two ways. The task gives this wording („oba połączone „i””), so it is the task's own gap; the row itself uses round brackets (D-288). Slice 7, 3afb4261.
- **m4.** `src/browser/view/rule-fault-words.ts:45-71`: the entries of `DOING_NOUN` for actions that need one piece are never reached by a threshold, and `?? ""` would write a sentence without its subject for a new kind of action, silently. A table that must name every kind it can meet would fail in the compiler. Slice 7.
- **m5.** `src/browser/sim/data/actions.ts:61`: "(settlement 7)" points at a document of the task that no reader of the code has; `guidelines/coding.md`, "Comments". Slice 1, c4b40d41.
- **m6.** Two exported types bear the name `RuleFault`: the kept entry in `src/browser/sim/types.ts` and the derived fault in `src/browser/sim/rule-faults.ts`. A reader of an import cannot tell them apart by name. Below any threshold of size.
- **m7.** `foundations/decisions.md`, the Rationale of D-93 (line 9726): a rule covered by one above it "stays silent for a whole map run, giving no other sign of it". The mark is now such a sign. The entry was not in the change's list; the executors noted it for the return step.

From the slice reviews, graded again; each still stands at the head:

- **m8 (slice 4, M1).** `src/browser/sim/types.ts`, about line 831: the comment says a contradictory rule "contradicts another rule"; by D-305 its own condition and that of its group contradict. Minor.
- **m9 (slice 4, M2).** `tests/sim/saved-game.test.mjs:614`: `// invariant: save-version` was cut from the test it stood over. Minor; other tests cite the invariant.
- **m10 (slice 4, M3; slice 5, M1).** Version 29 is refused directly in no simulation test: `tests/sim/saved-game.test.mjs:238` and `:645-650`, `saved-game-pieces.test.mjs:284-286`, `saved-game-spells.test.mjs:230` and `:299-303`, and their comments are stale. Minor, because tests of the view catch that fault.
- **m11 (slice 4, M4).** `tests/sim/saved-game.test.mjs:342` gives no reason, and `tests/sim/saved-game-documents.mjs:27` reads as a rule that does not hold. Minor.
- **m12 (slice 4 fix, F2).** The name of the test "a game with no map run and no faults loads, and one with a fault and no map run is refused as shape" leaves out the mark with an outing it asserts to load. Minor.
- **m13 (slice 5, M2).** `tests/sim/carried-versions.test.mjs:307-352`: a thinner copied test for version 29 instead of a place in the loop of 27 and 28. Minor.
- **m14 (slice 5, M3).** Stale comments in `carried-document-29.mjs:4-5` and `carried-documents.mjs:1-8`, and about 450 lines of copied exports nobody uses; the plan mandates the copy. Minor.

No Minor finding of slices 4 and 5 is raised, and none lies outside the task.

## Declined to judge

- On a phone the lit sentence of the advice can lie partly under the held bar of tabs in a map run (concern of Slice 14): the scroll of every step is general behaviour (D-536), which this task does not change.
- A rule covered by several rules together, or by another action than „Wędruj”, gets no mark: D-305 accepts it.
- „Wędruj” is quoted as something that can be done "prawie zawsze": wording of the task.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `.the-way` against the gitlink | match |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 6f6a61a5 85bbb507` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs`, at the base and at the head | exit 0 both, nothing over a threshold |
| `npx eslint` on every changed code file | exit 0 |
| `npx prettier --check` on every changed code file | exit 0 |
| `node --test`, 14 new or changed test files of the faults, the marks, the words and the advice | exit 0, 275 pass |
| `node --test --test-concurrency=3`, 13 files: saved game, carried versions, data, tracker and layer of the tutorial, program panel, editor, drag, counts (through the queue) | exit 0, 445 pass, 295 s |
| Search for a false mark: `reports/review-whole-fuzz.mjs`, four runs with seeds 7, 99, 5, 1234 | about 5 670 random programs over the maps, up to 900 game minutes each; no rule started after its fault had begun an entry. In the last two runs (2 877 programs, 1 939 faults judged at the send) no rule judged faulty at the send ever started |
| Walk in Chromium, headless, 1280 x 720 and 360 x 740: `reports/review-whole-probe.test.mjs` | W1 and m2; otherwise as the task says: the folded group unfolds, both rows get the outline and keep their backgrounds, entry to the screen brings no advice, a closed editing brings it and the step does not cover its rule |

All ran on the existing build in `dist`, whose files are newer than the sources. The probes are kept beside this report; to run one, copy it to a directory two levels under the root, such as `.runs/x/`; the walk writes its screenshots to `.runs/review-whole/`.

Not run:
- `npm test`: the limit of this cycle; CI on the request is the gate.
- The typecheck and `npm run build` on their own, `tests/quality`, `tests/invariants`, `tests/browser/screen-layout.test.mjs`: left to CI.
- `progression`: the orchestrator runs it. `reports/` holds only the measurement before (`progression-before-4d842ba6.md`); I saw none after, so that play did not change is unverified by me. `guidelines/coding-simulation-module.md` asks for the pair.
- My own mutations of the new tests: the reviews of slices 4 and 5 made them for the saved game; for the other slices I read the tests only.

No check command ran longer than 15 minutes.

Changed invariant tests: none in `tests/invariants` or `tests/quality`. Tests that cite the invariant `save-version` changed in `tests/sim/saved-game.test.mjs`, see m9 and m10.

## Reaches beyond the dispatch

None outside the worktree, but for the queue `heavy.py` the handoff names.

## Working copies

- A worktree of the base at `.runs/review-whole/base`, and the probes, logs and screenshots in `.runs/review-whole`. Both removed.

## Unread material

6 of the 77 decisions my selection printed in full were read whole as entries with rationale and rejected ways: D-305, D-811, D-295, D-810, D-425, D-530. The other 71 I read as the index prints them.

- Bearing on the change and read only through its diff: D-288, D-296, D-306, D-396, D-482.
- Bearing on the change and read in the index alone: D-39, D-93, D-206, D-213, D-279, D-280, D-308, D-310, D-499, D-500, D-525, D-528.
- Guideline files not read whole: `guidelines/styleguide-browser-view.md` (the changed parts and the section on a line at a text), `guidelines/testing.md` (not read), `guidelines/coding-saved-game.md` (not read), `guidelines/coding-browser-module.md` and `guidelines/coding-simulation-module.md` (without most of their tables of files). `guidelines/coding.md` was read to its rules, not all examples.
- Reports of slices 4 and 5: `review-slice-4-report.md` and `review-slice-4-fix-report.md` read by their findings.

## Searches not found or unclear

- A measurement `progression` after the change: not found in `reports/`.
- A walk of „Pokaż obie reguły” with rules far apart: not found in the reports of Slices 10 and 14.
