# Findings to fix (review of the whole change, `090605bd1..fe91478d3`, the reviewer's words)

## Important (blocking, within the task)

### I-1. D-1070 and the invariant promise more than the compiler does

- **Place:** `foundations/decisions.md`, D-1070, first sentence; `foundations/invariants.md`, `new-mechanic-entries`. Slice: none (no plan); commit `c5402d35c`.
- **What is wrong:** D-1070 says that a new kind "with no entry in a listed common place of the simulation's rules does not compile", and the invariant that a new kind without its case fails "at each place that the rule … lists". Neither has the qualification that the place must concern the kind. A place asks only for the kinds it handles: the camp places for kinds in `data/camp-programs.ts`, `stepOf` for moves, `gatheredAtOnce` for gatherings, and the condition places for conditions.
- **Evidence:** `review-whole-probe-map-action.py` adds one ordinary action of the map. The compiler asks for it at 5 listed places (`priceOfKind`, `landUse`, `checkAction`, `worldRefusal`, `revealedByEnd`). It says nothing at the 10 others, 6 of which concern actions: `stepOf`, `gatheredAtOnce`, `refusalOf`, `endRefusal`, `landedUse`, `takenBy`.
- **Why it matters:** the task requires the opposite of the literal sentence ("Czynność spoza obozu nie potrzebuje wpisów w miejscach obozu"), and the rule in the guideline has the qualification ("które ich dotyczą", and the paragraph on the camp). The binding entries are therefore broader than the code and the guideline (WAY-263). A reader of D-1070 alone would take the missing camp entry of a map action for a fault, or trust the compiler to report it. The wording of row 1 of *Settlements to record* has the same gap; that does not make the sentence true.
- **Fix:** say in both entries that the place is one that concerns the kind, for example "with no entry in a listed common place that concerns it".

### I-2. "The list … stands once" is neither checked nor named as unchecked

- **Place:** `foundations/decisions.md`, D-1070, second sentence and *Verification*. Commit `c5402d35c`.
- **What is wrong:** the test reads the list from the rule, so it holds that the list stands there. Nothing checks that no second list stands elsewhere, and *Verification* names only two other parts as unchecked. The pair of examples has no case of a second list either.
- **Why it matters:** WAY-419 grades such a part of a new binding sentence Important. "Once" is what the settlement of question 4 asked for ("żeby nie było dwóch list"), and a second list in a test, a skill or a comment would pass every check with nothing telling a reviewer to look.
- **Evidence:** `tests/invariants/test_new_mechanic_entries.py`, `listed_places`, reads one rule of one file; no other test cites D-1070.
- **Fix:** name the part as unchecked in *Verification*, best with an example of a violation.

## Minor (within the task)

- **M-1. Some answers are read from fields a row may leave out.** `action-price.ts:33` `pricedInEnergy` reads `natureEnergy?`, `action-price.ts:39` `pricedByRecipe` and `cooking.ts:28` `cooksDish` read `itemTargets?`, and `action-price.ts:249` reads `resourceTargets?.extraction`. The task ("pole, które wolno pominąć, byłoby znowu ciszą") and the new sentence of the guideline ("odczyt opiera się na polu, które wiersz danych musi mieć") ask for a required field. I found no wrong answer from it: the price reads the same `natureEnergy`, so the camp's wake-up and the price cannot disagree, and a cooking without `itemTargets` falls outside the type `CookingAction`. What stays silent, as before the change, is a new spell whose row forgets `natureEnergy`: it compiles and costs no energy. Either make the field required or say in the guideline that these fields are an exception.
- **M-2. No test holds that a lighting by flint spares the lantern in the chest.** `camp-landing.ts:130`: with the body of `case "flintCampfire"` removed, the case falls into that of the lantern and wears the chest's lantern, and all 18 files of camp, cooking and waiting tests pass (`review-whole-flint-lantern.mjs`, 265 pass, 0 fail). The code is right, and the author's comparison of old and new covers it, but that script does not enter the repository. The new `switch` makes this slip easier than the old single condition did. One case with a lantern in the chest would hold it.

