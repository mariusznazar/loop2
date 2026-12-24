PASS f50e8bf1

# Review of the merge of origin/main (fc4ebfe9..f50e8bf1)

HEAD was f50e8bf1; second parent d93b9cc1, still `origin/main` during the review. The two sides hold together.
I compared the result with git's own automatic merge of the two parents, so what I read is exactly what was
written by hand, and checked each side's added sentences and lines against the result.

## Critical

None.

## Important

None.

## Minor

1. **Two decisions name D-71 twice in *Relations*.** `foundations/decisions.md:8259` (D-480) and `:15541` (D-481).
   Both sides had added the same relation at another place of the line and both copies stayed. No reader is misled
   and the foundation check does not report it. Evidence: the two lines. Fix: drop the second copy.
2. **A comment says what the data do not do.** `src/browser/sim/data/movements-branches.ts`, above `THROWS`: "The
   play gives the hand the weapon thrown". `BRANCH_PLAYS.throwWeapon` is `{ movements: "throwWeapon" }` and gives
   nothing, so the hand is empty on the drawings page. The merge report states the gap rightly; the comment should
   say the weapon is still to come with the pictures of PR 260. It becomes true or goes at the second merge.
3. **A stale count in a header.** `tests/sim/carried-documents.mjs:1-2`: "The six full documents of the carried
   versions, 24, 25, 26, 27, 28 and 29"; the file now holds seven, with 30, which the same header describes below.
4. **D-791 rests on decisions its *Relations* do not name.** The merge wrote D-774 into its binding sentence on the
   throw, and *Relations* has neither D-774 nor D-771. Its sentence on the order names only the waiting reduction and
   the shield; the place of the third of „Kopnij w łapę” stands in D-771 ("after the shield") and in D-791's
   *Verification*. The two agree with each other and with the code; an agent who changes D-774 finds D-791 only by a search.

## What was asked, point by point

- **Both sides kept:** no decision section lost; every sentence a side added stands, or was reworded on purpose with
  its content kept (D-71, D-58, D-379, D-450, D-495, D-496, D-791). In code and tests each line of a side that is
  missing is a list, count, comment or expression replaced by the united one. No assertion weakened; test cases by a
  count of `test(` lines: 6249 and 6377 on the sides, 6511 in the result.
- **Changed expectation in `tests/view/body-row-explanation.test.mjs`** (40 + 40 % no longer gives the sentence):
  has its source, the amended D-450 (C10); the former case lives on at 40 %.
- **Throw of an enchanted weapon:** the power acts after the damage, is lost with the weapon, is silent on a beaten
  creature; the reader's refusal of the game's own save was a real defect and its fix is right. Probe of 20 000 random
  fights (throws, blows, kicks, spells, all powers): no crash, no save refused, at most one power a fight, no weapon
  piece lost or doubled other than by a throw or a break.
- **„Wielka odnowa”** keeps the enchantment; tested, D-791 says it.
- **Order of subtraction:** waiting reduction, „płomyk”, shield, the third. The expected numbers of the new test
  ([10, 6, 1, 2] and [5, 3, 0, 1]) I counted by hand; both differ under another order.
- **Warm meal:** the sentence shows exactly where a game minute really cools less. Compared with the body's own step
  on every map at eight insulations: 232 cases, 0 differ. It stands after the sentence of the clothing.
- **Movements:** each of the three actions outside a fight has its own movement and thing. I drew all 15 images at both
  characters from the head's data (`a screenshot of the walk, kept with the original record`), including the last grip of the crowbar, which the
  author had not seen: readable. The tip of the crowbar reaches 4 px below the line of the feet in one image, in front
  of them, as the ring of light does; it is not a fault, though the commit message says it "stays off the ground".
- **Version of the save:** 31, main has 30 and PR 256 is open. `DOCUMENT_OF_29` is main's unchanged; `DOCUMENT_OF_30`
  is main's document of version 30 plus the skills its header names, nothing else.
- **Size:** `skills.ts` 664 code lines. D-121 has 599 words and D-144 594, under 600: the next change of D-121 has no room.
- **Changed invariant tests:** the tests of `save-version` and `icon-credits` were united and extended, not weakened.
  `scene-picture-coverage` is unchanged and now covers the three actions.
- **No reserved choice, no code made for a test, no screenshot in the commits.**
- **Author's walk:** agrees with the change; the cases left unseen give a reason.

## Foundation entries main brought

The new ones are named rightly: D-790 to D-794, D-620 to D-622, D-950, D-951. The merge report's list of changed entries
is short. Also changed by main and by this task: D-120, D-144, D-147, D-290, D-306, D-318, D-365, D-367, D-379, D-380,
D-479, D-480, D-481, D-495, D-496, D-581, D-582. All were united; I compared their sentences and found no contradiction.

## Declined to judge

- The thing thrown does not show in the hand, and no fight plays „Rzuć” or „Kopnij w łapę” yet: main has no pictures of
  weapons; it belongs to the merge after PR 260.
- The balance instrument gathers no hammerstone for the dead zone: a known defect of main.
- Balance of an enchanted weapon thrown: play and the later measurement judge it.

## Checks

| Check | Result |
| --- | --- |
| `node --test --test-concurrency=2`, through the queue, `tests/sim` files 1–93 | exit 0, 1447 passed, 557 s, 14.1 GB free before |
| the same, `tests/sim` files 94–186 | exit 0, 1218 passed, 214 s, 14.3 GB |
| the same, `tests/view` files 1–121 | exit 0, 1697 passed, 224 s, 14.5 GB |
| the same, `tests/view` files 122–242 | exit 0, 2052 passed, 236 s, 14.6 GB |
| the same, `tests/balance`, 17 files | exit 0, 243 passed, 155 s, 15.0 GB |
| `node scripts/build.mjs --check` (typecheck) | exit 0 |
| prettier `--check` and eslint on the changed files of `src`, `tests`, `scripts`, `balance` | exit 0 |
| `test_function_and_file_size.py`, `test_mutation_test_selection.py`, through the queue | OK |
| `foundation_check.py`, `check_instructions.py` | 0 errors |
| probes `fuzz.mjs`, `meal.mjs`, `layers.mjs` with `draw.py` | as above |

The tests ran on the worktree's `dist`, built at 13:34:18, after the last edit of the sources in f50e8bf1 (13:33:56).
No check ran longer than 15 minutes.

**Not run:** the browser (the author's walk and my drawing from the data stand for it; the phone layout stays unseen);
`tests/browser`, `tests/deploy`, the rest of `tests/invariants` and `tests/agent_workflow`, the account server's tests
(CI's gate); stryker (belongs to the review of the whole change); any `progression` measurement (forbidden here; D-772
and D-793 still need one before the merge of the request).

## Reaches beyond the dispatch

- `podzial-11-8.md` and rows C1–C11 of `cycle.md`: named by the merge's handoff, for point 6 and C10.
- `guidelines/coding.md`, `testing.md`, `coding-saved-game.md`: `AGENTS.md` asks for them at a review of tests, and the merge changed the last.
- D-120, D-144, D-318, D-337, D-365, D-367, D-450, D-582, D-720, D-771, D-773, D-774, D-790 to D-794: what both sides touch.
- Section "Movements" of the skill `loop2-scene-art`: the new movements.

## Working copies

`.runs/review-merge/` (logs, scripts, extracted fixtures): removed. No worktree made. The probes are kept in
`reports/review-merge-probes/`; to run them, copy them to `.runs/review-merge/` and start them from the worktree's root.

## Unread material

- `task.md`: read to line 140 with long lines cut, the rest by its headings and the lines on enchanting, limits and the parallel cycles.
- `guidelines/styleguide-browser-view.md`: only the lines the merge changed. `guidelines/testing.md`: a part of its table of trust boundaries was cut in my reading.
- *Rationale* and *Rejected* of the decisions both sides changed: compared by sentence, not all read.
- The diff of main itself, reviewed in its own cycle.

## Searches not found or unclear

None.
