FAIL a989be25f573f146e07a6d415b0709d07ffe9c27

Review of the fix, range `47f566f0a..a989be25f` (6 commits, 12 files). Both blocking findings of the whole review are fixed. The fix brings one new Important finding, a false half-sentence in `guidelines/testing.md`. HEAD is the head given; the tree is clean.

## Blocking finding

### 1. Important, new — the row of `assets/sprite-sources/` now says it is no boundary

- **Place:** `guidelines/testing.md:247`, last sentence, commit `e348a6064`: "Bez niezmiennika: granicą nie jest, a zastępują ją D-273 i przegląd każdej zmiany skryptu."
- **What is wrong:** `foundations/part_map.md:30` names `assets/sprite-sources/**` under *Trust boundary* of `browser-view`, and this same change added it there (slice 21). The row stands in the table whose first column is "Granica z mapy". So the guideline denies what the map says. The row also contradicts itself: one sentence earlier it says that D-273 does not ask for a check of this script, and then it gives D-273 as what stands in for the invariant.
- **Why it matters:** `guidelines/testing.md:165` asks of every boundary of the map a rule of refusal and a permanent test of it. An agent who reads that this is no boundary may drop the refusals of the two tests the row names, or leave the next materials without one.
- **What mends it:** take out "granicą nie jest" and the reference to D-273 as the stand-in. Say that the boundary has no invariant and what stands in for it, for example: "Granica nie ma niezmiennika; zastępuje go przegląd każdej zmiany skryptu i materiałów." The refusals stay as the row gives them.

## Minor findings that remain

2. **Finding 5, D-317:** the line is now at `tests/view/scene-fight-end.test.mjs:130` and the test holds the part, but *Verification* of D-317 still lists "that a creature running off is gone after 300 ms" among the parts no test checks. Take it out of the list.
3. **Finding 5, D-337 (the contested item):** the contest does not hold. The report says that only `shared-controls.test.mjs:859` checks the name of the open cell. The test at `tests/view/shared-controls.test.mjs:768` checks both halves of the sentence of D-337: the name in `text-strong` under the pointer and when the cell stands open, and the background unchanged under the pointer. The line of D-337 belongs there, quoting its last sentence whole, and the part then leaves *Verification*. No sentence needs splitting and no decision is needed. The touch case at `:859` does not go against D-337 either: it concerns a device with no pointer that hovers, for which the styleguide's rule "Two layouts and one threshold between them" gives the grey name. Left as it is, D-337 only asks an agent to compare by hand what a test holds, so this does not block.
4. **Finding 10, the name with `?`:** the new case does not hold the refusal it was added for. With no file on disk the build stops at the next check, "assets/sprites/ holds no …", which names the picture too. Probe: with the refusal taken out of a copy of `scripts/drawings.mjs`, the case `loop2-probe?.png` still passes, while `loop2-probe#.png`, the control, fails. The suggestion came from the review of slice 21 and I passed it on, so the fault is not the fixer's alone. Either the case also asks for the words "the page cannot ask for" in the output, or it goes and the comment says why `?` has no case.

## The findings, one by one

| Finding | Judgement |
|---|---|
| 1 (D-518) | Fixed. The line is gone from the snapshot test, and the part is named as unchecked with a pair of examples. |
| 2 (D-331) | Fixed. The attacker's icon on a map with several attackers is named as unchecked, with a pair. |
| 3 | Fixed. Both quotations now reach the words each test holds. Leaving the two lines of `page-screens-by-address.test.mjs` is right. |
| 4 | Fixed. I compared the removed clause of each decision with its tests: D-273 and D-321 lose nothing. |
| 5 | D-349 fixed: each part taken out has a test with a line of D-349. D-317 and D-337: points 2 and 3 above. |
| 6 | Fixed. See the choice on D-400 below. For D-346 and D-383, each part of the removed clauses is held by a test I read that carries the decision's line, save the filter kept on leaving the screen, which D-383 still names as unchecked. |
| 7 | Fixed: `tests/mage-sprites.test.mjs` refuses bad materials and writes no sprite. |
| 8 | Not fixed rightly: the blocking finding above. |
| 9 | Fixed. Dropping "a rescue" is right: D-399 lists the same cases, and a rescued game goes through the carrying in `src/browser/view/app.ts`. |
| 10 | Point 4 above. |
| 11 | Fixed: the name now holds `%41`, a valid code. |
| 12 | Fixed: the reader refuses when it is not handed the label, before it looks at the disk, and a test covers it. |
| 13 | Fixed. |
| 14 | Fixed; the reason left in the line still fits it. |

**The choice on D-400: accepted.** The sentence in *Rationale* names the memory in the decision of the thing it serves, which is what D-532 asks for, and it is true of the page. It binds nobody, but the rule that such a memory enters neither the game state nor the save is already binding in D-532. Moving the sentence to the binding words would mean removing the clause `tests:` of D-400 and comparing it with its tests: work worth doing at the next touch, not for this.

## The material the fixer did not read

I judged the range against `guidelines/testing.md`, `coding.md`, `coding-node-script.md` and `styleguide-browser-view.md`, all read whole in this review, and against D-402 and D-332, whose binding words and fields I read. D-402 and D-332 give nothing against the fix. `testing.md` gives the blocking finding.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | no error |
| `npx prettier --check` and `npx eslint` on the changed `.mjs` and `.ts` files | 0, 0 | clean |
| `git diff --check` on the range | 0 | clean |
| `npm test -- tests/drawing-variants.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/region-strips.test.mjs` | 0 | 29 pass |
| `npm test -- tests/view/run-screen-state.test.mjs` | 0 | 18 pass |
| `npm test -- tests/view/scene-fight-end.test.mjs` | 0 | 19 pass |
| `reports/whole-fix-review-probe.py`, through `heavy.py` | 0 | the `?` case passes without the refusal, the `#` case fails |

Not run: the whole gate, the type check, the rule of size and the three build tests as they stand. The listed CI runs show none on this head: the last successful run was on `47f566f0a`. Before the merge CI has to run on the last commit.

## Working copies

The probe worked on temporary copies outside the repository and removed them. The script stays as `reports/whole-fix-review-probe.py`. No tracked file changed.

**Unread material:** *Rationale* and *Rejected* of the decisions touched, save the sentence added to D-400.

**Searches not found or unclear:** none
