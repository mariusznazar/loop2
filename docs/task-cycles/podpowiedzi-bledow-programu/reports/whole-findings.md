# Findings to fix: review of the whole change (85bbb507)

## Blocking

### W1. „Pokaż obie reguły” can put the rule that is the cause under the bar of tabs in the phone layout

- **Place:** `src/browser/view/rule-list.tsx:273-289`, the Effect that scrolls.
- **What is wrong:** it takes the pair as fitting when `bottom - top <= window.innerHeight` and centres it in the whole window. On the screen of a map run in the phone layout the bar of tabs („Program”, „Kronika”, „Plecak”) is held at the top of the window (`.tab-bar`, `position: sticky`, about 52 px at 360 x 740). A pair taller than about 636 px and at most 740 px therefore has its upper row, always the cause for a covered rule, partly or wholly under the bar, while the code counts it as in sight.
- **Requirement missed:** To do 5 of the task, „przewija do reguły, która jest przyczyną, i wyróżnia obie reguły; gdy nie mieszczą się razem, widać tę drugą”; plan, Slice 10: "Where both fit in the window both are in sight, otherwise the cause". Here neither holds: the cause is the row that is hidden, and it is the row the button exists to show.
- **Evidence:** a walk in Chromium at 360 x 740 with `reports/review-whole-probe.test.mjs`: „Zawsze → Wędruj” in group A, three rules in group B, the covered „Eksploruj” in group C. After the click the cause stands at 9-78 px, and the point at the middle of its row belongs to the bar (`tab-counter`), not to the row. With two rules between, the cause stands at 58-127 px and is in sight; with four or more the pair does not fit and the cause is centred, in sight. At 1280 x 720 all seven programs show the cause.
- **How wide it is:** only the phone layout of a map run, for a band of about 100 px of distance; one such program is three ordinary rules between the two. The player can scroll by hand, and the explanation names the covering rule in words. It is Important as a stated requirement that fails in an ordinary program, not for heavy damage.
- **Fix:** take the height that sticks at the top off the room, both in the test of the fit and in the centre, and add a case at this distance to the layout test in the real browser. The walk of Slice 10 had only a pair that stands close. The comment at `:272` cites D-811 for the scroll; D-811 says nothing of scrolling, so the citation goes with the fix.

Contradiction: no. Slice 10, commit 3c2e14f0.

## Minor (of the review of the whole change, within the task)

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

