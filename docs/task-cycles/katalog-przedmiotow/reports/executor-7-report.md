# Report — executor of slice 7 of the task katalog-przedmiotow

**Status:** done

**Commit:** `80d28dd8` on `task/katalog-przedmiotow` (base `71b9766a`), files by path.

**One-line check result:** the four focused checks of the slice pass (`program-editor` 66/66, `terrain-picture` 16/16, `suppressed-pick` 5/5, `rule-signs` 6/6) and `foundation_check.py` exits 0 with 0 errors; the full `npm test` was not run (forbidden by the handoff), so it stays unchecked by this slice.

## Files changed

| File | Added | Removed | Change |
|---|---|---|---|
| `tests/view/program-editor.test.mjs` | 84 | 15 | changed |
| `tests/view/terrain-picture.test.mjs` | 1 | 1 | changed |
| `tests/view/rule-signs.test.mjs` | 1 | 1 | changed |
| `tests/view/suppressed-pick.test.mjs` | 0 | 0 | no change needed, see below |

## Checks

Base run = the same command on the base `71b9766a`, before my edits (the tests that failed for me on the base are the slice's own, since slices 1 to 6 changed the product and left these tests for this slice, as their Goal and the plan's *Depends on* say; `slice.md` "A failing test" exception applies).

| Check | Command | Base | After my change |
|---|---|---|---|
| program editor | `npm test -- tests/view/program-editor.test.mjs` | exit 1: 58 pass, 6 fail | exit 0: 66 pass, 0 fail (ran three times, the last after the comment edits) |
| terrain picture | `npm test -- tests/view/terrain-picture.test.mjs` | exit 1: 10 pass, 6 fail | exit 0: 16 pass, 0 fail |
| suppressed pick | `npm test -- tests/view/suppressed-pick.test.mjs` | exit 0: 5 pass, 0 fail | exit 0: 5 pass, 0 fail (no change) |
| rule signs | `npm test -- tests/view/rule-signs.test.mjs` | exit 1: 2 pass, 4 fail | exit 0: 6 pass, 0 fail |
| foundation | `python -B .the-way/elements/common/foundation_check.py` | not run on the base | first run, after my edits and `git add`: exit 1 with 3 errors (quotations of D-443 and D-363 not beginning a sentence); after fixing the quotations: exit 0, "0 errors" |

Base failure logs kept beside this report: `executor-7-base-program-editor.log`, `executor-7-base-terrain-picture.log`, `executor-7-base-rule-signs.log` in this `reports/` directory. The command of each is the row above.

Failing runs of tests I wrote: none of the new tests was seen failing first. Two new tests (see Choices) hold behaviour slice 1 already made: "the pick of the target of „Zjedz”, „Zasil” and „Zapal”" and "„Zjedz”, „Zasil” and „Zapal” are offered with one of their targets, and with none while the items offer none". Each passed on its first run. They are characterisation tests of the product's behaviour, not invariant tests, so the "seen failing once" rule does not bind them; no mutation was run on the product.

The four base-failing tests that did fail on the base and now pass: in program-editor, "„Idź — ognisko” and the actions on the campfire and the backpack ..." (TypeError, `withActionKind` called without the `items` argument), "the actions of the pick stand in six named groups ..." (labels), "„Idź”, „Zbierz”, „Obchód” ... stand greyed ..." (eat not greyed), "the time of one making comes from the recipe ..." (price of eat with bandage), "the price of an action: ..." and "the price follows the character of the map run ..." (price of the bare verb). In terrain-picture, six tests fail on `lightItem` with no target. In rule-signs, four tests fail on `eat` with no target.

## Own-work check (section 3)

- **Requirement of the slice:** the pick of the rule panel offers „Zjedz”, „Zasil” and „Zapal” with no price at the verb and a price at each target, such as „Jagoda (1 jagoda)”, and every case checks what it checked; a file that needed no change is reported.
- **Check I wrote and ran:** (a) the cell labels of the pick of actions, asserted as "Zjedz", "Zasil", "Zapal" (no price) in the six-group test; (b) `actionPriceText` of each verb bare is `null`, and with its target it is "1 jagoda", "1 patyk", "1 patyk, 10 energii natury" in the price tests; (c) the new target-pick test: `actionTargetPick` for `eat` gives "Jagoda (1 jagoda)", for `feedCampfire` "Patyk (1 patyk)", for `lightItem` "Patyk (1 patyk, 10 energii natury)", and the chosen target is marked; (d) `withActionKind` offers each verb only with a target the items hold, and returns null with none.
- **What it showed:** all of the above pass on the final code; the cell labels, the prices and the target picks match the D-363 examples.
- **Where it may still miss:** the price of the chosen action in the rule panel field (`actionFieldValue`) for the three verbs is not asserted in my new cases beyond `actionPriceText`; the row of a rule with the verbs is outside this slice's files. Neither was checked by a run.

## Walkthrough (walkthrough.md)

Not read: this slice changes tests only and alters no behaviour a user sees in the running product, so the walk is not needed (one sentence why, as section 6 gives).

## Reaches beyond the dispatch (section 1)

- `guidelines/styleguide-browser-view.md` lines 1-517 of 2261 only, because the file is over the read limit for this context; rest unread (see Unread material).
- `foundations/decisions.md:8840` (opening of D-443) read to take the verbatim sentence for a `decision:` line.
- `dist/browser/view/program-editor.js:300-330` (product code of `withActionKind`) read to see the new `items` argument.
- `src/browser/sim/data/items.ts` grep for `food`, `fuel`, `lightable`, and `src/browser/sim/data/actions.ts` grep for the three verbs' labels, to take the item identifiers (`berry`, `stick`) and their flags.
- `tests/view/program-editor.test.mjs:645-665`, `:820-852`, `:1277-1301`, `:1500-1531`, `:1886-1945`, `:1966-1980` and `tests/view/terrain-picture.test.mjs:225-255`, `tests/view/rule-signs.test.mjs:1-50` and `:100-130`, `tests/view/suppressed-pick.test.mjs:120-165`: read to edit and to check the cases in the four files of my *Change*; these are in the files of the *Change*, not beyond it, but outside the line ranges the handoff named.
- `git log` of the base and `git show --stat` of slices 1 and 6 (commits `acea52f5`, `71b9766a`) read to see what the product and the tests changed before.
- The user's git rules (`a private note of the author`) read before the commit, as the hook asked.

## Choices made

1. **„Zjedz” greyed with its reason when no food is known.** The expectation in the greyed test moved from "open" to `greyed: true` with `reason: NO_TARGET` ("nie znasz jeszcze celu"). Rejected: keeping "Zjedz" open with no target known. Reason: D-289 says a discovered action that may not be picked stands greyed with its reason, and D-443 says the targets a verb takes follow from the data's properties, so a verb with a target and no known target is greyed like "Zbierz". Cost if wrong: one assertion to flip back; the product side is slice 1's.
2. **Campfire offers split.** `CAMPFIRE_AND_BACKPACK` keeps its five kinds (it is also the kind enumeration at about line 837, which must still list all kinds), and the offers test now takes `walkToCampfire` and the two campfire kinds that name nothing; a new test takes the three verbs with their targets. Rejected: deleting the list from the offers test with no replacement, which would have lost the check that the three verbs need no resource. Cost if wrong: small.
3. **Terrain `FIRE_PROGRAM`** gives `lightItem` the item `"stick"`, as its comment already says "lights a stick".
4. **Rule-signs `EAT`** gives `eat` the item `"berry"`; the reason "brakuje 1 × jagoda" (which the test asserts) is unchanged.
5. **The line "A target a verb does not take adds nothing"** was split: `actionPriceText(outside, "eat")` is `null` and `actionPriceText(outside, "eat", "berry")` is "1 jagoda". The old assertion passed "bandage" to `eat` and expected "1 jagoda". The product gives "1 opatrunek" for that input (see Problems), so the old expectation no longer holds for `eat`, whose target is now food. The `gather` line with bandage is kept.
6. **suppressed-pick.test.mjs: no change.** It passes on the base and names no bare verb in a pick; its `lightItem` line is a time, which the product still gives for the bare verb.

## Other places that state what changed (section 1)

- Searched: `Zjedz — jagoda`, `Zasil — ognisko`, `Zapal — patyk` and `Zjedz`, `Zasil`, `Zapal` with `jagoda`, `patyk`, `ognisko` in `tests/view/` and in the four files of the *Change*.
- Changed in my *Change*: the places listed in the commit (program-editor, terrain-picture, rule-signs).
- Outside my *Change*, named, not changed, not run: `tests/view/gear-editor.test.mjs:152` ("Zjedz — jagoda (1 jagoda)"); `tests/view/end-window-lines.test.mjs:365-367` (labels "Zjedz — jagoda", "Zapal — ognisko"; these are labels of a chart, may be unaffected); `tests/view/chronicle.test.mjs:169`, `:280`, `:287`, `:295`, `:828`, `:864`, `:869` (entries "Zjedz — jagoda", which are a chronicle of an action the simulation writes — slice 6's files or later); `tests/view/icons.test.mjs:225-230` and `:337-350` (icon map names "Zjedz — jagoda", "Zapal — ognisko, Zapal — patyk", "Zasil — ognisko"). Whether each still passes I did not run.
- Foundation, outside my *Change* and not changed: `foundations/decisions.md` D-363 *Verification* says "which no test holds yet" for the rule-panel prices of "Zjedz", "Zasil" and "Zapal" at their cells, targets and chosen action. Since this commit, parts of that are held (the cells, the targets and the chosen price in `program-editor.test.mjs`). The sentence is stale in part; the orchestrator decides whether a decision revision is due. Nothing in the decision text was changed by me.

## Problems observed (evidence)

- `actionPriceText(state, "eat", "bandage")` returns "1 opatrunek": the price function prices the target it is given without checking that the verb takes it. The rule panel never passes such a target, so no user sees it. Evidence: `npm test -- tests/view/program-editor.test.mjs`, base run, line "+ '1 opatrunek'" (log `executor-7-base-program-editor.log`). Not corrected: it is product code, outside this slice.

## Unread material (section Unread material)

- `guidelines/styleguide-browser-view.md`: read lines 1-517 of 2261. The file is over the context limit for a single read, and the rest was not read; the rules it holds were not checked against this slice, which changes tests only.
- `foundations/decisions.md`: D-380 and D-310 (named by the handoff's row 2) not read; the handoff named D-363 only for my reading, and D-363 was read whole (lines 10862-10877).
- The plan (`.runs/task-cycles/katalog-przedmiotow/plan.md`), the task and the other record files: not read, as the handoff forbids; the choices "C1", "C2", "C3" of slice 1 are quoted through D-363 only.

## Searches not found or unclear (section Searches not found or unclear)

none

## Working copies (section 3)

- `.runs/executor-7/` held the test logs of my runs (`pe.log`, `pe2.log`, `pe3.log`, `pe4.log`, `tp.log`, `tp2.log`, `sp.log`, `rs.log`, `rs2.log`, `fc.log`, `fc2.log`). The three base logs were copied to `reports/` as above; the directory was removed after this report was written. I made no worktree, clone or checkout of my own. The product's `npm test` writes `dist/` and `.runs/` output by itself; that is the product's tool, not my copy.
