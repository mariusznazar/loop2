# Executor report: Slice 6 — „Przywołaj — {jedzenie}”

## Status

done with concerns

Concerns:

1. The view does not treat `summon` as an action with a resource target. `src/browser/view/rule-sentence.ts:47-52` (`RESOURCE_ACTION_KINDS`) lists `walkTo`, `gather`, `patrol`, `sense`. By reading `src/browser/view/program-editor.ts:228-245`: switching a rule to „Przywołaj” writes `{ kind: "summon" }` with no resource, which `checkAction` refuses; `rule-picks.ts` would show „Ta czynność nie potrzebuje celu.”. Not run. Those files are outside my *Change*. A later slice has to add `summon` there, and its pick has to take the targets from `resourceTargets("summon")` (foods only): `resourcePick` today lists every known resource, `actionProbes` every resource, and `ownCellReason` greys on any known resource of the map, so a player who knows only the stick would get an open cell instead of „nie znasz jeszcze celu”. „leży na tej mapie” (`targetNote`) follows from `takesResource`. I did not check that the plan has a slice for this (the plan is not mine to read).
2. No walk in the running product (below).

## Commits

- `94e13f37` feat: add „Przywołaj”, which brings a food from a known tile nearby (D-25, D-772, D-775). Base `e837992c`. Not pushed.

## Files (added / removed)

- `src/browser/sim/branch-actions.ts` 73 / 2 (`summonRefusal`, `summoned`, both take the reach)
- `src/browser/sim/data/actions.ts` 16 / 0
- `src/browser/sim/data/branches-without-number.ts` 8 / 0
- `src/browser/sim/data/skills.ts` 3 / 2 (657 lines that are neither blank nor comment, by an awk count)
- `src/browser/sim/program-check.ts` 24 / 1
- `src/browser/sim/program.ts` 7 / 0
- `src/browser/sim/run.ts` 26 / 0 (`summonedHere`)
- `src/browser/sim/types.ts` 2 / 0
- `src/browser/sim/understanding.ts` 15 / 10
- `tests/sim/summon.test.mjs` 363 / 0 (new)

## Checks

- Red run 1, before any code: `npm run build` (exit 1 of the shell line, the build itself passed) then `node --test --test-concurrency=2 tests/sim/summon.test.mjs`: 12 of 13 failed, on `TypeError` for the missing action row. The attack test passed: the interruption is existing behaviour.
- With the action row and the type only: `npm run build` exit 1 (`program.ts(633,54): TS2366`, the missing case).
- Red run 2, with empty cases in `program.ts` and `run.ts`: build exit 0, test exit 1, 10 of 13 failed, on assertions, on „action kind summon is not on the closed list”, on the missing branch, and one on a fault of my own test (`send: map forest is not available`; the test now sends to `forestDeep`).
- `npm run build` exit 0; `node --test --test-concurrency=2 tests/sim/summon.test.mjs tests/sim/sense-renew.test.mjs tests/sim/gather.test.mjs` exit 0, 43 of 43.
- `npm run typecheck` exit 0.
- `python -B tests/quality/test_function_and_file_size.py` (through the queue) exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1, 4 errors, „the quotation does not begin a sentence of `D-775`” in my test's `decision:` lines; fixed; second run exit 0, 0 errors.
- Wider batch through the queue, 23 files (`action-targets, actions, program, program-closed-lists, program-rule-pick, discovery, spells-discovery, spells-actions, understanding-order, former-names, tiers, skills, deeper-branches, effect-branches, dismantle, great-renewal, completed-understanding, carried-save, carried-trees, saved-game-tiers, suppression-reasons, archetype-reason, summon`), run after the last edit: exit 1, 376 of 392, 16 failed.
- The same files without `summon` on the base `e837992c`: exit 1, 365 of 379, 14 failed. (A first base run is void: the build found no `node_modules` in the copy; linked and run again.)
  - 14 tests fail on the base and after the slice alike (earlier slices' announced reds). I compared names, not messages.
  - 2 fail only after the slice, both in `tests/sim/discovery.test.mjs`: line 372 „the first finished exploration reveals …” and line 1052 „the Understanding stands after death, Restart and Zakończ …”. Each has a hand-written list that lacks `summon`, which now enters with the tree of „Wyczucie” (D-121). This is the red the *Goal* announces for tests listing content by hand; I did not change them.
- Not run: the whole gate (forbidden), `tests/view`, `tests/balance`, `tests/browser`, the other `tests/sim` files, stryker (the reviewer's). `tests/sim/spells-data.test.mjs:196` writes the old thresholds of „Wyczucie” and, by reading, will fail; not run.

## Own-work check

Requirement most likely unmet: „Przywołana rzecz odsłania w Wiedzy to samo co zebrana” and „Do Wiedzy wchodzi razem ze swoim drzewem”. Checks: the test „a summoned berry reveals what a gathered one reveals” (`eat`, `craft`, `itemAtLeast` come back after one summon) passes; the two `discovery.test.mjs` failures show `summon` entering with the tree. For a save whose Understanding already holds the tree, a new discovery gives nothing: `newlyRevealed` unlocks only with a tree that is new. I found that `completed-understanding.ts:52` reads `treeDiscovered` for documents of earlier versions but did not test it for `summon`. The second likely gap is the view (concern 1).

## Walk of the running product

The slice alters behaviour a player sees (a branch on Postać, a new action in the program). Not performed: the pick of the action is not wired in the view (concern 1), so the cases below cannot be reached through the product as it stands. I did not start the game or a browser; no screenshot.

| Case | By what | Verdict |
|---|---|---|
| „Przywołanie” shows in the tree of „Wyczucie” for 3 points from level 4 | screen Postać | unchecked |
| the pick offers „Przywołaj (35 energii natury)” after „Wyczuj”, with „Co przywołać?”, foods only | program editor | unchecked, expected wrong today |
| a rule brings a berry after 5 minutes; „Teraz” shows the rule's sentence | map run | unchecked |
| the four reasons on the rule's row | map run | unchecked |
| side observation | — | none |

The walk of these cases is left open for the slice that wires the view; my *Goal* does not itself say which slice that is.

## Choices

- `summonedHere` in `run.ts` pays the price and gives the practice, as `sensedHere` does, because `finishUse` does not change tiles. Rejected: tiles in `Landing`. Cost if wrong: small, local.
- The source tile is found by a loop of its own over grid steps in `branch-actions.ts`. `nearestTile` (`hex.ts`) measures walking minutes, and `sensed` (`spells.ts`) takes unrevealed tiles and several of them: similar, deliberately different, left apart.
- The check of a program refuses a non-food by `resourceTargets("summon")` (`checkFoodResource`), so the row of the data decides.
- The borrowed icon is `radar-sweep` of „Wyczuj”.
- An arrival gives no game event, as „Wielka odnowa” and „Rozbierz” give none.

## Reaches beyond the dispatch

- `action-targets.ts`, `gathering.ts`, `program.ts`, `program-check.ts`, `understanding.ts`, `run.ts`, `hex.ts`, `skills.ts` passages: to find where resource targets are handled.
- `view/rule-picks.ts`, `rule-sentence.ts`, `program-editor.ts`: to learn what the screen does with the new kind.
- D-121 and D-380, whole: the sentences the tests quote.
- `tests/sim/great-renewal.test.mjs`, `dismantle.test.mjs`, the fixtures: the shape of the tests of the slices before.

## Working copies

`.runs/executor-6/base` (worktree of `e837992c`, with a junction `node_modules` to the task worktree's): junction removed first, then `git worktree remove --force` and `git worktree prune`; `.runs/executor-6` removed. Logs of the test runs lie in the session's scratch directory, no copy of the repository there.

## Other places that state what changed

Searched: the old thresholds `10, 30, 70, 130, 220, 340` with any whitespace (`git ls-files | xargs rg -U`), and in `src` „Wyczuj” takes, „takes a resource”, „gathering or a patrol”, „walking, gathering”, „„Otul”, „Wielka”.

- Changed: `understanding.ts`, the comment of `happened` (a gathering or a „Przywołaj”).
- Named, outside my *Change*: `tests/sim/skills.test.mjs:141` and `tests/sim/spells-data.test.mjs:196` (old thresholds); `tests/sim/discovery.test.mjs:372` and `:1052` (lists of actions); `tests/sim/former-names.test.mjs`, the register of identifiers, which `guidelines/coding-content-data.md` asks to extend in the same change (`summon`, `summoning`; the test already fails on the base); `src/browser/view/rule-sentence.ts:47` (`RESOURCE_ACTION_KINDS`).
- Repeat: the sentence „nie znasz miejsca, gdzie leży {rzecz}” now stands in `program.ts` (`walkTo`) and `branch-actions.ts` (`summonRefusal`). `branch-actions.ts` cannot import `program.ts` (cycle), so a merge would move the sentence to a third place; not merged.

## Unread material

none. The range `guidelines/testing.md:1-215` was shown only as a preview at first, and I read it after the commit; nothing in the change needed altering for it. Its table places `program-check.ts` under the existing invariant tests (`saved-game-reader`, `save-version`), so the stick refusal test carries no `invariant:` line.

## Searches not found or unclear

- The plan's *Change* lists of Slices 13 and 17-23 are not in the handoff, so I could not match each red test to its repairing slice.
