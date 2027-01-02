FAIL 47f566f0afc4ff342e8bebff24a86890a5a4c3d7

Review of the whole change, range `a42951e35...47f566f0a` (97 files, +999/-723), with the resolution of the merge `0cb028389`. HEAD is the head given; the tree is clean.

Two blocking findings, both on a new part of a binding sentence that nothing holds and *Verification* does not name. Neither concerns working code: the code does what both sentences say.

## Blocking findings

### 1. Important — D-518: the new sentence on the running play of the pick is cited at a test that does not hold it

- **Slice:** 15 (the plan's *Goal* of slice 15 names that test).
- **Place:** `foundations/decisions.md`, D-518, second paragraph, last sentence, and its *Verification*; `tests/view/run-screen-state.test.mjs:380`.
- **What is wrong:** the sentence "The running play of the pick is a memory of the page, in neither the game state nor the save." is cited at the test "the snapshot is one value while the question and the window do not change, and a new one after each change". That test never starts a play: `pick` is `null` in both snapshots it compares, and it reads neither the game state nor a save. *Verification* reads `invariants: rule-state-from-pick.` and names nothing unchecked, so the entry says that the sentence is held. The twin sentence of D-502 on the chosen tab of Siedziba is rightly named as unchecked, with a pair of examples.
- **Why it matters:** a later change that puts the play into the game state passes, and the entry tells its reviewer that a test would have caught it (WAY-419).
- **Evidence:** `reports/whole-review-probe.patch`, first hunk: `playPick()` also writes the play into the game state. With it `tests/view/run-screen-state.test.mjs` (18), `pick-animation.test.mjs` (9), `pick-animation-hint.test.mjs` (6) and `pick-animation-button.test.mjs` (8) all pass. These are all the files of `tests/view/` that cite D-518; the files of `tests/sim/` that cite it quote only its first sentence.
- **For the return step:** either a test that starts a play and then shows that the game state and the document saved from it do not hold it, carrying the line; or the line leaves that test and *Verification* names the part as unchecked, with a pair of examples. Naming it as unchecked is allowed, since the base had no such sentence.

### 2. Important — D-331: "the first attacker the map's data give" is held by nothing and not named as unchecked

- **Slice:** 11 (the words are the task's own, row D-331 of "Decisions in play").
- **Place:** `foundations/decisions.md`, D-331, first paragraph, and its *Verification*; the code is `src/browser/view/strip-lines.ts:114`.
- **What is wrong:** the change replaces "the icon of the creature that attacks on it" by "the icon of the first attacker the map's data give". No map has two attackers, as the task says, so no test can tell the first from another. *Verification* lists as unchecked only the badge and the sign at an edge. Slice 11's report does not mention the gap.
- **Why it matters:** the new word is the whole content of the change of this sentence, and it reads as held by a test (WAY-419).
- **Evidence:** `reports/whole-review-probe.patch`, second hunk: `attackers?.[0]` replaced by `attackers?.at(-1)`. `region-strips.test.mjs` (29), `strip-lines.test.mjs` (12) and `page-screens-by-address.test.mjs` (23) all pass.
- **For the return step:** name in *Verification* that no test checks which attacker's icon stands where a map has several, or add a test on a map with two attackers that carries the line. Naming it as unchecked is allowed.

## Minor findings

All within the task unless a line says otherwise.

3. **The test of the waiting circle cites a sentence about the solved circle** (slices 5 and 11). `tests/view/region-strips.test.mjs:465` and `:671` quote D-331 only up to „in `positive`", the half on a solved map. The first test checks the waiting circle (frame in `accent`, icon, „●"), the second the click. The plan shortened the lines so that they survive the change of slice 11, and no slice lengthened them again. The whole sentence is now quoted only at `tests/view/page-screens-by-address.test.mjs:429` and `:677`, which check addresses and clicks, not the frame, the icon or „●". The tests themselves are unchanged and still hold the parts. Mend it together with finding 2: quote the sentence up to the words each test holds.
4. **The clause `tests:` stayed in two decisions the change touches.** D-321 (slice 13): its *Verification* was edited ("the mage's head" to "the character's head") and the clause kept. D-273 (commit `4696c15fc`): a new test with its line was added in `tests/invariants/test_sprite_file_content.py` and the clause kept. *To do* 2 and the decisions' template remove the clause at such a touch. Form only, the content agrees with the code (WAY-364).
5. **Parts that a test checks are listed as checked by no test** (slices 2, 11, 13 and 14, by the plan's choice). *To do* 2 says that a part whose test has no line gets one, and that only a part with no test goes to the unchecked ones. The plan gives a line only where the slice changes that test file. Example: D-317 now says that no test checks that a creature running off is gone after 300 ms, and `tests/view/scene-fight-end.test.mjs:129` checks it under a line of D-316. The same holds for the frame of 336 × 152 px, the smaller trees and the camera of a fight in D-349, and for the name of the open cell in D-337, which the removed clauses described as tested. The template reads a part without a line as unchecked until somebody adds the line, and the tests stay, so nothing is lost today. An agent compares by hand what a test already holds.
6. **D-532 now asks that a decision name each memory, and two decisions do so only indirectly** (slice 14; the handoff's concern a). D-383 and D-346 say that the filter and the tab last through the map run and not through a reload, which describes a memory of the page without naming it. D-400 and D-402 say that the answer with the account holds `previousSaveAllowed` and that the controls stand by it; neither says that the page keeps it. The code breaks nothing that matters, but a strict reader of D-532 would find the kept privilege not allowed. One sentence in D-400 and one in D-383 would close it.
7. **From the review of slice 19:** `guidelines/testing.md:247`, the row `assets/sprite-sources/` covers the materials of the mage, the craftsman and the cook, but names only the refusals of the craftsman's test. The refusals of bad materials stand in `tests/mage-sprites.test.mjs`.
8. **From the review of slice 19:** `guidelines/testing.md:247`, the row has no invariant and does not say so, though the paragraph above the table asks for the decision or review that stands in for one.
9. **From the review of slice 20:** `src/server/saved-game-access.ts:105-110` beside `:24-28`, two comments of one file list the marked saves differently; the first names "a rescue", the new one does not. No case is lost.
10. **From the review of slice 21:** `tests/invariants/test_application_build_drawings.py:217-225`, the refusal of a picture with `?` in its name has no case, though `name_in_list` needs no file on disk (that review's reading of the script, not run), so the reason in the comment does not hold.
11. **From the review of slice 21:** `tests/invariants/test_application_build_output.py` and `test_application_build_kitchen_sink.py`, the name `invariant%probe-41` holds no valid code such as `%41`, so the case fails on an invalid address and not on the decoding that the comment in `scripts/static-files.mjs` describes.
12. **From the review of slice 22:** `scripts/drawing-variants.mjs:178` and `scripts/drawings.mjs:166-171`, where `known.presentLabel` is missing, the comparison is never true and a variant named `obecny` is accepted with no sign; no test covers the handing over of the label.

13. **The *Verification* of D-276 still names parts that the change took out of the entry** (commit `15d8a29cc`). The binding words no longer name the tabs of any screen, but *Verification* still lists "the four tabs of Wiedza" and "that a further section of Siedziba takes a tab of its own" among the parts that no test checks, and two of its examples speak of them. The four tabs now stand in D-416, and `tests/view/knowledge-view.test.mjs:79` checks them under a line of D-416, so the clause names a part the entry does not hold and a test does hold. A reviewer compares by hand for nothing; no behaviour is lost. Take the two parts out of the clause; the examples may stay, since they also show the rule on sections used one at a time and the bar that scrolls sideways.
14. **The styleguide repeats what D-331 now says** (slice 11). `guidelines/styleguide-browser-view.md:1278`, in the list of the screen Mapy, says that the icon of a waiting map is the icon of the first attacker in the map's data. That list holds only rules "których nie mówi decyzja ani reguła ogólna" (the styleguide's rule "Sections of screens"), and since this change D-331 says it. Two places to change in place of one; they agree today. Take the half-sentence out of the list. The styleguide is a rule an agent reads, not a test and not an invariant, so it does not answer finding 2.

The Important finding of slice 19 (the deferral of the test of D-273) is fixed at the head.

## Out of scope

- **Styleguide rule "A number stays with its unit or noun"** (foundation commit): it says "in every string of the view", and by the foundation report 64 lines in 19 files of the view join them with a plain space. The task lets the player see no change but the hint, so the rule is right to stand and the strings are a task of their own. Name it in the request.
- **Step „Ruszamy"**, `src/browser/sim/data/hints.ts:521`: it still promises a stop at a discovery "żeby można było dopisać regułę", the promise that „Odkrycie" no longer makes. The task names only „Odkrycie".
- **`src/browser/account-api.ts:131`**: the comment on the mark of a save names only the first save after a refused load. The task names only the comment of the server.

- **`guidelines/styleguide-browser-view.md:1039`**, the rule "A screen is entered by a change of its address": its reason says that a screen lives as long as the page. That is no longer so for the entries with `lives: "while-shown"` (`character-entry.ts`, `knowledge-entry.ts`, `maps-entry.ts`, `accounts-entry.ts`, `journey-entry.ts`, `journey-page-entry.ts` in `src/browser/view/`), and `guidelines/coding-browser-module.md` says so of Postać. The rule itself holds; only its reason is stale. The change does not touch the passage and the task does not name it.

## The concerns of the handoff

- (a) Finding 6.
- (b) D-550 and D-532: no finding. D-532's paragraph on the scene still lists what the scene may remember, so the pointer of D-550 leads to a list.
- (c) D-04, the hints of the tutorial among the unchecked parts: the base of `main` already listed the memory of the page for the hints as unchecked; the change says it in more words. What remains is finding 5.
- (d) The match in *Rejected* of D-276: no finding; it is a record of a rejected way.
- (e) The second use of `page` in the styleguide's table: no finding. The row describes what the styleguide's own rule on the focus ring already asks (`guidelines/styleguide-browser-view.md:312`), and adds no rule.
- (f) Out of scope, above.

## The merge `0cb028389`

Judged by `git show --remerge-diff`. D-04, D-532, D-502 and the list of files in `guidelines/testing.md` are resolved right. The sentence `main` had added to the list of D-532, on the memories of the camp picture and its close-up, went with the list; D-1690 and D-1691 name those memories themselves, so the new condition lets them in. *Rejected* and *Verification* of D-532 and D-502 keep what both sides added. The removed line of D-502 in `tests/view/headquarters-screen.test.mjs` quoted words `main` had replaced. No finding.

## What holds

- The tabs taken out of D-276 stand in the decisions of their screens: D-502, D-446, D-325, D-416, D-311 and D-515.
- The withdrawn invariant `action-duration-minimum` is held by D-374 and its tests with lines.
- No changed decision exceeds 600 binding words; the longest have 599 (D-340, D-363, D-466).
- The player sees no change but the words of „Odkrycie". The role `"carried"` renamed to `"started"` changes no drawing.
- No pin moved, no reserved choice, no operation that cannot be undone.

Changed invariant tests: `test_application_build_output.py`, `test_application_build_kitchen_sink.py` (one test added in each), `test_application_build_drawings.py` (one wrong line `decision:` removed), `test_loop2_container_isolation.py` (words of the docstring), `test_sprite_file_content.py` (one test added). No assertion was weakened.

## Declined to judge

- The author's choice of values measured in December (D-268, D-405): out of scope; the change corrects dates and names, and I measured nothing.

**Parts neither checked nor named:**

- D-518: "The running play of the pick is a memory of the page, in neither the game state nor the save." (finding 1)
- D-331: "first" in "the icon of the first attacker the map's data give" (finding 2)

D-276, "the decision of each screen names its tabs", says where a rule stands and is no behaviour; I checked it by reading, as above, and do not count it.

**Checks the product gives this review:**

- StrykerJS on changed rules of the game (`guidelines/testing.md`, "Mutation testing"): not run. The change touches no condition, threshold or count of the simulation, only the text of a hint, which the rule leaves out.
- Review of third-party configuration (`compose.yaml`, `Dockerfile`, `deploy/cloudflared.Dockerfile`, the workflows): not due, none of them is in the range.
- The return condition of the excluded categories (D-89): looked at; the change to `tests/browser/screen-acts.test.mjs` strengthens a test of the set of D-75 and adds no scenario.
- Where an expected value comes from, and what a changed test lost: looked at for every changed test; findings 1, 3, 10 and 11.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 146 info |
| `python -B .the-way/task-cycle/change_file_sizes.py a42951e35 HEAD` | 0 | 97 files, +276 lines |
| `git diff --check a42951e35 HEAD` | 0 | clean |
| `git -C .the-way rev-parse HEAD` against the gitlink | 0 | the same commit, `bbcd3b94e` |
| `gh run view 53303823585` | 0 | success, on the head commit |
| Probe of findings 1 and 2, seven test files one at a time on the changed copy | 0 each | all pass, so neither change is noticed |

Not run: the whole gate, the rule of size (`tests/quality/test_function_and_file_size.py`) and the quality tests, since CI ran them on this commit; the new test of a folder named like a sprite was not seen failing by me; no game was played in a browser. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-294, D-324, D-339, D-346, D-371, D-383, D-400, D-402, D-441, D-486, D-544, D-550, D-661, D-1690 and D-1691: whether they name the memories D-532 no longer lists.
- `.the-way/elements/decisions/template.md`, section "Verification": when the clause `tests:` leaves.
- The reports of every slice and of the slice reviews.

## Working copies

`.runs/review-whole/wt`, a worktree of the head with a junction to this worktree's `node_modules`: the junction was removed first, then the worktree and the directory. No remainder. The patch of the probe stays as `reports/whole-review-probe.patch`.

**Unread material:**

- Decisions: I did not build the whole index of the decisions of the touched parts, so I cannot give its count. I read the binding words and the fields of 68 decisions: 54 of the 86 the change alters, among them each one whose binding words or *Verification* it alters, and 14 others. Of the other altered decisions I read the diff by word. *Rationale* and *Rejected* I read only where the diff touches them.
- Read whole since, in their binding words and fields: D-145, D-147, D-311, D-325, D-416, D-482, D-515, D-661. They gave finding 13 and no other.
- Guidelines: nothing unread. Read whole: `guidelines/testing.md` (the ends of its longest lines and its last lines included), `coding.md`, `styleguide-browser-view.md`, `coding-browser-module.md`, `coding-content-data.md`, `coding-database-access.md`, `coding-simulation-module.md`, `coding-node-script.md`, `coding-browser-api-client.md` and `src/browser/AGENTS.md`. The full reading gave finding 14 and one line out of scope. The styleguide has 162,139 characters against the limit of 170,000 of D-931.

**Searches not found or unclear:** none
