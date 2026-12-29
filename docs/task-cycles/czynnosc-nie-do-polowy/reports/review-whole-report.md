FAIL fe91478d32625aa2ca18c2e7dc972ebb94be30d1

# Review of the whole change `090605bd1..fe91478d3`

The code does what the task asks and I found no change in how the game plays. Both blocking findings are in the text of the new foundation entries; one edit of D-1070 and of the invariant settles them.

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

## Out of scope

- **O-1.** `waited-things.ts:55`: with the check `cooksAt` replaced by `true`, `waited-things.test.mjs` passes. The gap stood before the change, which only rewrote the first half of the condition. I ran no other test file against it.

## Declined to judge

- `flintUsed` and `toolKindsTaken` in `landing.ts`, `campProgramFor` and `hungerOf` in `camp-pick.ts`, and the line on `eat` in `run.ts` still name single actions. They are rules of one named action and none stands in the task's list of places; the author's report names them.
- The full `progression --full` measurement after the change: ordered on GitHub and compared by the orchestrator. The guideline asks for it because `sweep` plays no enchanted things.
- The merge with `main`: the orchestrator makes it after this review.
- What the request's description must state (the compared states): the request does not exist yet.

## Against the task

- **To do 1 and 2:** each named place is forced by the type check or reads its answer. The compiler reports exactly the 15 listed places for the made-up kinds, no more and no fewer (`review-whole-probe.py`).
- **To do 3 and 4:** the test reads the list from the rule and checks each place by itself. With a silent answer written into `landUse`, `refusalOf`, `READ_BY_CONDITION` and `checkKind`, one at a time, exactly that place drops out of the compiler's reports, so the test fails for it. I did not repeat this for the other 11 places, which the author reports.
- **To do 5:** creatures stand in the test, in its tripwire and in the invariant.
- **Settlements:** rows 1 and 2 stand in D-1070, the invariant and the guideline, with I-1 and I-2; row 3 stands in `content-identifiers`.
- **Same play:** I read each rewritten function against its old form and found no difference. `actionTarget` now names a resource for every action that has one; that changes no minutes, since the only tool row with a target serves „Zbierz — patyk” and every `grownDuration` branch serves makings, cookings or furnace work. I read the author's comparison counts but did not rerun the comparison or `sweep`.
- **Trust boundary:** `checkAction` and `checkKind` still refuse an unknown kind by throwing `ProgramCheckError`. `movesCharacter` runs only on an action already checked, and a step that disagrees with the kind of action is still refused as `shape`, so `stepTo!` in `run.ts` cannot meet `null` from a loaded save. An action outside the camp's lists as the one under way at the camp still ends with nothing and no reason. I checked this by reading and by `saved-game-moves.test.mjs`; I built no crafted documents of my own.
- **Author's own-work check and walk:** the check fits the weakest point (that the camp asks nothing of a map action), and my probe confirms it. No walk is right, since no behaviour a user sees changes.
- **Changed invariant test:** `tests/sim/content-identifiers.test.mjs`, widened, nothing weakened.
- **Reserved choice:** none taken.

## Structure of the code

- `program.ts` 989 to 759 lines, `action-price.ts` new with 276, `run.ts` 830 to 873, `landing.ts` 517 to 552, `understanding.ts` 1087 to 1050, `saved-game.ts` 2424 to 2395 (all lines, comments included).
- The rule of size reports 0 functions and files over a threshold.
- The move of the price fits WAY-365: it came first, with an estimate, takes out a part that changes by itself, leaves no re-export, and `action-price.ts` imports nothing from `program.ts`.

## Parts neither checked nor named

- D-1070, "stands once" (I-2). No other.

## Checks the product gives this review

- **StrykerJS on the altered rules (D-94):** run, in two batches, about 5 minutes together, 2 processes.
  - Camp, waiting, faults, kinds of action: 192 mutants, 179 killed, 10 survived, 3 without coverage (93.23 %). Real gaps: M-2 and O-1. The others I judged from their place alone: the survivors in `action-kinds.ts:47` and the uncovered `chip` and `split` in `rule-faults.ts` belong to paths of the map that the chosen files do not play.
  - Price, start, revealing, landing, understanding: 437 mutants, 284 killed, 97 survived, 56 without coverage (64.99 %). I chose few test files, and the tests of extraction, cooking prices, summoning and the view were not among them, so this score does not show a gap by itself. I did not classify these survivors one by one. Most are the names in the shared "nothing" cases and prices, which the author's comparison covers.
  - Left out: `program-check.ts`, `saved-game.ts`, `camp-minutes.ts`, `cooking.ts`, `landing.ts`, the `refusalOf` part of `camp-pick.ts`, `takenBy`, and the altered lines of `understanding.ts` past 414.
- **Deliberate exclusions from testing (D-89):** the change touches none.
- **Boundary and size review:** done, as above.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B tests/invariants/test_new_mechanic_entries.py`: OK, 4 s.
- `node --test --test-concurrency=2` on `saved-game-moves`, `content-identifiers`, `camp-landing`, `camp-pick`, `waited-things`: 60 pass, 0 fail.
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold in 1206 files.
- `npx eslint --max-warnings 0` on the changed files of `src`: 0. `npx prettier --check` on the changed `.ts` and `.mjs`: clean. Ruff check on the new Python test: clean.
- Not run: `npm test` (left to CI by the handoff), the browser, server and balance tests, and the rest of the sim and view tests, which the author reports green on this head.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- WAY-419 and WAY-365 in `.the-way/foundations/decisions.md`, for the grade of I-2 and the judgment of the move.

## Working copies

- No worktree was made. The probes ran on temporary copies that the test's own helper makes and removes.
- `review-whole-flint-lantern.mjs` changed the ignored file `dist/browser/sim/camp-landing.js` in this worktree for one run and put it back.
- `.runs/review-whole/` and `.runs/stryker/` of this worktree: removed. The three probes stay beside this report.

## Unread material

- Decisions of the index read whole: 14 (D-18, D-28, D-35, D-83, D-94, D-213, D-393, D-425, D-443, D-992, D-1004, D-1007, D-1040, D-1070). D-386 I read but for the end of its *Rejected*. The index has 93 decisions in full and 497 by heading; parts of its output were cut, so some headings, mostly of the scene, I did not see.
- Invariants read whole: 8 that bear on the change, not every one of the touched parts. Glossary: headings alone.
- `guidelines/styleguide-browser-view.md`: not read; the change alters only import lines in four view files.
- `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-saved-game.md` and `coding-browser-module.md` read whole.

## Searches not found or unclear

none
