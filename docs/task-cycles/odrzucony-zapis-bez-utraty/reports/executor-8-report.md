Status: done with concerns

# Executor 8 report — the tests of spells, pieces and weapon wear follow the new load

Worktree `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base `dc209dc6`. `.the-way` not touched.

## Commit

- `b76dcd0b` test: :white_check_mark: let the saved game's spells, pieces and weapon wear cases load the states beyond today's rules and data
- Range: `dc209dc6..b76dcd0b` (one commit). Author `mariusznn@gmail.com`, as the earlier commits of the branch.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/saved-game-spells.test.mjs` | 60 | 56 |
| `tests/sim/saved-game-pieces.test.mjs` | 44 | 13 |
| `tests/sim/weapon-wear.test.mjs` | 9 | 5 |

Total 113 added, 74 removed (`git show --stat b76dcd0b`). No case was deleted outright: every change is a refusal expectation turned into a loading assertion, or a refusal entry dropped from a list of refusals whose other entries stay. No product file, no foundation file, no `stryker.config.json`.

## What changed, and why

The basis for each change is D-213 row 1 (a load refuses only a badly formed document; a well-formed state beyond today's rules and data loads as it stands), and the list of refusals Slice 5 dropped (`reports/executor-5-report.md`, "Gone", items 1, 2, 7, 8, 9, 10, 12). Each converted case now asserts `ok: true` with the state equal to the document's game, so a load that trimmed or repaired a number would fail.

Spells (`saved-game-spells.test.mjs`):
- Otulina of 101 minutes, in both places (Slice 5 item 9): moved to the edges test, which now loads 100 and 101 minutes.
- Otulina of 4 blows, one beyond „Druga skóra”, in both places (item 9): added to the edges test as a load.
- Energy of a result 100.5 above its cap (item 8): added to the energy edges list, and removed from the refusal list.
- Zawierucha turn for a character without its branch, and another branch of the same tree bought (item 10): the test at about line 652 is now a loading test. Its title and comment changed; the decision line D-120 was removed because the test no longer guards it.
- Refill of a pocket by a spell, in a turn of spark and of gust (item 12): removed from the crafted-turn refusals; loads added to the spell-turn test.
- Mage first with no „Rozbłysk”, and with „Mocniejsza iskra” alone (item 10): moved to the flare loading test; removed from the crafted-order refusals. The decision line D-140 stays on the flare test, and was removed from the crafted-order test, which no longer guards the Rozbłysk sentence.
- Flight with no creature action and no „Rozbłysk” (items 10 and 13): moved to the flare loading test; its refusal removed.
- The refusal test about Otulina (about line 308) lost its D-58 decision line and its comments about the most minutes and the 3 blows; the other refusals stay.

Pieces (`saved-game-pieces.test.mjs`):
- Chest of 61 pieces, backpack of the map run of 16 pieces, combat result's backpack of 16 pieces (items 1 and 2): removed from the holder refusals; a new test loads them as they stand (decision line D-213 quoted: "The load refuses a document only where it is badly formed"). The count against the list stays refused, in the holder refusal test.
- Stick at its limit of 8 blows at the team's character, the map run's character and the combat result (item 7): removed from the count refusal test; a new test loads it at each place. The count refusal test keeps its other cases.

Weapon wear (`weapon-wear.test.mjs`):
- Stick at its limit at the three places (item 7): the test about the counts of blows now also loads the count at the limit at each place; its title says so. Removed from the refusal test, whose title no longer says "at its weapon's limit".
- Kick that broke a weapon: NOT converted. See the concern below; the refusal stays.

## Checks

Before the edits (base `dc209dc6`, each run in full):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 1 | 4 tests fail, each at its first refused case (the assertion stops the test) |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 1 | 2 tests fail: the holder refusal test (first case: the 61-piece chest) and the count refusal test (the stick at its limit) |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 1 | 1 test fails: the count refusal test at its first case (the stick at its limit, `at the team's character`); the broken-mark test passes on the base |

To list every failing refused case rather than the first, I ran probe copies (`.runs/executor-8/probe/`, the test files with the import paths made absolute and `assertRefused`/`assertLoads` replaced by printing wrappers), each with `node --test ... ; exit 0`. Failing refused cases on the base: spells 12 (101 minutes and 4 blows, each in two places, 4 entries; energy 100.5; Zawierucha branch not bought and another branch of the tree, 2; refill of spark and of gust, 2; mage first with no Rozbłysk and with Mocniejsza iskra alone, 2; the flight with no Rozbłysk, 1); pieces 6 (chest 61, backpack 16, combat backpack 16, and the stick at its limit at three places, which the probe reports as `the stick's count at its limit of 8 blows` in each place).

After the edits (commit `b76dcd0b`):

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass, 0 fail |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 25 pass, 0 fail |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 pass, 0 fail |
| `npx prettier --check` on the three files | 0 | all formatted (after `npx prettier --write` of the spells and pieces files, which had my hunks out of format; the diff stayed inside my hunks) |
| `npx eslint` on the three files | 0 | no report |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all expected and none from my files: quotes of D-399 at `tests/account-storage.test.mjs:1569`, `:1686`, `:1774` and `tests/http.test.mjs:4619` (Slices 14 and 15); `over-limit-game-state` cited by no test at `foundations/invariants.md:1512` (Slice 10); the listed line for `previous-save-slot` at `foundations/invariants.md:1378` (named in the foundation report). The two D-386 quotes of `team.test.mjs` from before are no longer among the errors. My new quote of D-213 passes. |

The full gate (`npm test` with no file) was not run; the handoff holds it back.

Every check ran in the worktree; no check exceeded 15 minutes.

## Own-work check

- Requirement most likely unmet: a refusal that Slice 5 restored (the eight in the handoff, among them "the broken-weapon mark only on a strike", "the place of a turn without a creature action" and "a rank only in a tree the Understanding holds") or D-403 was converted. Check: each converted case was compared against the handoff's list of the eight and against Slice 5's "Gone" items. The kick refusal (the broken mark on a kick) is the one case that matched the restored list, and it is kept; the place-of-turn refusals stay (the crafted-order test still refuses the wolf-first turn without a creature action, and the other no-creature-action cases, and all pass). Result: no restored refusal was converted.
- Second requirement: each loading assertion proves the load changes nothing. Check: each new or moved loading assertion compares `loadSavedGame` with `{ ok: true, state: document.game }`; the three files pass.
- Mutation: not run. The change is in test files only; no product code changed, so there is no changed simulation file for the mutation tool to check.

## Concern: the broken-mark refusal on a kick

The handoff and Slice 5's base report (item 12, "the mark of a broken weapon only on a strike") disagree on this case. The handoff's list of the eight restored refusals includes "the broken-weapon mark only on a strike", so the kick refusal stays, and the code refuses it: I tried converting the kick case, the test failed, and I restored it. Consequence: `tests/sim/weapon-wear.test.mjs`, the test "the mark of a broken weapon of a turn is a boolean, and only a strike holds it true", keeps its "a kick that broke a weapon" refusal, as on the base. The same refusal applies to a broken mark on a spell turn (`saved-game-spells.test.mjs`, "a broken weapon by a spell", kept). The orchestrator should confirm which list is right; the code and the handoff agree.

## Walk

Not applicable: the change alters tests only, and the handoff says no slice of this change is walked in a browser.

## Reaches beyond the dispatch

- `the author's rules on scripts` and `the author's git rules`: read because the hook required them before a probe script and before the commit.
- `reports/executor-5-report.md` read whole; the Slice 5 fix reports and `reports/executor-7-report.md` read by the relevant parts only (the Slice 7 report's three Zawierucha lost-turn cases lie in Slice 7's files, not mine, so nothing of them changed here).
- `foundations/decisions.md` line 695 (D-213 binding paragraph) by grep, to confirm the quoted sentence; `reports/foundation-report.md` lines 40 to 65 read; the rest by search only.

## Working copies

- `.runs/executor-8/` held the probe copies (`probe/*.probe.mjs` with their outputs), the check logs and the prettier and eslint logs. The directory was removed with `rm -rf`; it no longer exists.
- Three log files I had written directly under `.runs/` (`executor-8-saved-game-spells.test.mjs.log`, `executor-8-saved-game-pieces.test.mjs.log`, `executor-8-weapon-wear.test.mjs.log`) were removed by name; `ls .runs` shows none of them.
- No git worktree was created; `git worktree list` shows none of mine. `git status` is clean.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -F` on the old and new titles and the distinctive phrases ("a chest of 61 pieces", "a refill of a pocket by a spell", the Zawierucha branch title, "the stick's count at its limit", "the mage first with no", "the energy of a result above its cap", "a kick that broke a weapon", "101 minutes left", "a backpack of the map run of 16"). Hits are only inside the three files, which I changed. Nothing outside states the old wording. `rg` exit 123 means only that a batch had no match.

Within the three files, decision lines removed because the test no longer guards their sentence: D-58 from the Otulina refusal test (spells, about line 308), D-120 from the Zawierucha branch test (spells, about line 652), D-140 from the crafted-order test (spells, about line 897). D-140 stays on the flare loading test. Quotes of D-120, D-140 and D-58 elsewhere in the repository are not mine and are unchanged.

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` line 35 (the *To do* line): not read.
- `foundations/decisions.md` D-58 (lines 6677–6706) and D-145 (lines 7520–7588): not read.
- Foundation entry row 9 (the field agreement): not read; the handoff's wording was used.
- `plan.md`: not read; the handoff copies my section.
- `reports/executor-5-fix.md` to `executor-5-fix4-report.md`: not read whole; their restored list is taken from the handoff.
- `guidelines/testing.md` and `guidelines/coding.md`: read whole.

## Searches not found or unclear

- Whether the broken mark on a kick is restored or gone (the handoff and Slice 5's base report disagree); see the concern above.
- Whether the broken mark on a spell turn (`broke: true` on spark or gust) is refused by the same restored rule: the probe shows it is refused today, and I kept the case, but I did not check the reason in the code.
- Whether the count-against-list refusal of holders (chest, backpack) is a field agreement under row 9 or a capacity check: I kept the count against the list refused, since its agreement reads no data.

## Choices made

- Converted refusals to loads, not removed cases, where the case still checks a state the load admits (the three-place stick, the Otulina edges, the Zawierucha branch). Rejected: deleting the cases. Cost if wrong: the cases assert more admission than a reviewer wants; the decision lines removed would have to come back if the rule changes.
- New tests in the pieces file for the holders beyond capacity and the stick at its limit, rather than adding to existing refusal tests, so that each test has one purpose. Rejected: adding the loads to the holder refusal test, which would mix a refusal and a load in one test. Cost: two small tests more.
- Kept the `invariant: save-version` line on the new pieces tests, as the neighbouring tests carry it. If the invariant's citations are counted differently, a reviewer may want it removed.
- Left "a broken weapon by a spell" and the kick refusal as they stand, since the code and the handoff agree on them. Rejected: converting them on Slice 5's base list. Cost if wrong: a refusal that D-213 would drop stays in the test, and a later slice would have to remove it.
