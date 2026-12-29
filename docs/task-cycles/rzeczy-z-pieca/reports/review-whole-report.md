PASS ff1822fa3c03170a672f93e88df5814460768f1b

Review of the whole change: `git diff origin/main...HEAD` (origin/main = merge-base = 7c87b2e14), 127 files, +5291/-550. No blocking finding, 9 Minor within the task, 0 out of scope.

## Findings

### Critical

none

### Important

none

### Minor (all within the task)

1. **D-959 states without a word of reserve what the product measures as nearly level.** `foundations/decisions.md`, D-959: "All of this holds with the iron pickaxe as with the pickaxe". "All of this" includes a larger share than without sharpening with „Bogata żyła”, and the *Rationale* of D-959 measured the pickaxe of a maker of the fourth level. For such an iron pickaxe (56 uses) on `slopeFurnace` with „Bogata żyła” my runs give:

   | Method | Seeds | With sharpening | Without |
   |---|---|---|---|
   | slice 18's script, `reports/executor-18-measure.mjs` (engine of the instrument) | 1-500 | 50.4 % | 50.6 % |
   | the same script | 501-2500 | 50.0 % | 49.1 % |
   | the set-up of `tests/sim/iron-pickaxe-ore.test.mjs` (the game's own `send`) | 500 | 51.2 % | 45.2 % |

   Together about 50 % against 49 %. The sentence is not shown broken, so this does not block, but the gain there is hardly any. That is the very ground on which D-959 rejects an iron pickaxe of 80 uses. The cycle settled the numbers (Q10); the entry does not carry the outcome. One sentence "Accepted with it" in the *Rationale* would do. Slice 18, commit cf10ebb8.
2. **Two more *Verification* lines are stale, beyond the known list.** `foundations/decisions.md`. For the return step:
   - D-959 says "No invariant and no test checks any part of this decision", while `tests/sim/iron-pickaxe-ore.test.mjs` and `tests/sim/furnace-maps-two.test.mjs` hold its new sentence with `decision: D-959` lines, and `tests/sim/furnace-long-slope.test.mjs` plays the program of the new map with both pickaxes. The line should name what is left: the shares on `slopeLong`, and new pickaxes against sharpening.
   - D-995 says no test checks "which branches act on a thing of the furnace other than the sword", while `tests/sim/furnace-tree.test.mjs` and `tests/sim/reforge.test.mjs` do.
   Slices 7, 13, 17, 18.
3. **Two measured acceptance criteria of `slopeLong` rest on reports alone.** That sharpening beats no sharpening and new pickaxes there, and that the first furnace map's program with only the number of swords changed wins at most half as much, were measured in slices 17 and 19 and are held by no test. D-959 names itself as unchecked, so WAY-419 is met. A later change of the ore or of the prices would break them unseen until the measurement at the end of the project.
4. **The comment of `SAVED_GAME_VERSION` lists what the version added.** `src/browser/sim/saved-game.ts:122`, "The iron pickaxe and the breastplate are two more items of the data, …". `guidelines/coding.md`, "Comments", gives a comment listing what each version added as its bad example; the sentence above it already gives the rule. Carried over from slice 3's review, finding 4; still holds.
5. **A comment still speaks of one tool of extraction.** `src/browser/sim/extraction.ts`, above `toolInHand`: "takes weapons and the tool of extraction alone (D-456, D-953), so a tool there is that tool". Two tools of extraction fit the main hand now. The code reads the piece in the hand and is right. Carried over from slice 3's review, finding 5; its other half, in `program.ts`, is fixed.
6. **The rows of worn items lost a type check in the move.** `src/browser/sim/data/items-worn.ts:5` is `as const` with no `satisfies`; `items.ts:654` spreads it into the object that has one. TypeScript does not report an unknown key in a spread, so a misspelled optional field of a worn item now compiles, where before the move it did not. `as const satisfies Record<string, ItemRow>` on the constant brings it back, if the type can be imported without a cycle. Slice 1.
7. **The set-up of a craftsman on a furnace map is written four times in the tests.** `ready()` or `prepared()` in `tests/sim/furnace-forge.test.mjs`, `furnace-long-slope.test.mjs` and `iron-pickaxe-ore.test.mjs` (new here) beside `furnace-program.test.mjs`. A shared fixture, as `understanding-fixture.mjs` is, would hold it once. Structure, below the threshold of size.
8. **The description of „Ostrzenie” does not name the iron pickaxe.** `src/browser/sim/data/branches-of-making.ts:88`, "… cofa 10 użyć zużycia toporka i 20 kilofa." The three branches of the furnace do name all three things. A player with an iron pickaxe has to guess that „kilof” covers it; the number is right.
9. **The tests of slice 18 and those the second merge added (commit 90daf0da) were not seen failing.** Their reports say so. Neither is the test of a refusal at a trust boundary.

Slice 3's finding 2 (D-998, D-469) is on the return step's known list. Its findings 1 (the unit word of the reforge refusal) and 3 (the maker half of the D-1021 test) are fixed by slice 7. Finding 6 (walk cases left open) is covered by the later walks: Postać, the chest, Wiedza and the phone layout.

### What was judged and holds

- Every item of *To do* and every projected entry has its commit, by the diff and the reports of every slice without a review of its own.
- **Blow order**, `combat.ts`: dodge, power, shield, armour, then the cut of „Kopnij w łapę”. The breastplate alone never brings a blow to 0, wears on a blow the shield takes whole, and its break gives one event after its own turn.
- **Trust boundary, the saved game:** version 38; the load stays strict and changes nowhere but the constant and its comment. The document of version 37 kept in the tests equals `DOCUMENT` of main, compared value by value. Icons: two files with one path each, no script and no outside reference; the invariant's test passes.
- **Merges 6f7afe13 and 5ad118c16:** the second needed no hand resolution. In the first the comment on version 36 is taken from main, main's version 37 is kept whole and ours became 38, and the camp programs keep both new things out, held by tests in `sim` and `view`.
- **Renumberings e0239fc0 and f2703b852:** all 631 decisions of main stand under their numbers; ours adds D-1021 alone; only the question of D-956 is reworded, by slice 20. No D-1002 or D-1012 is left meaning the breastplate. The D-996 comments turned into D-992 point at the right decision.
- `.claude` and `.agents` copies of the two changed skills are equal.

## Declined to judge

- `slopeForge` measures 39 % against 35 % of the map that opens it, so not harder (D-448): settled by Q11, goes into the request.
- 12 ore take 12 of the 15 backpack places on `slopeForge`: settled by Q11.
- A map whose least distance from the furnace leaves no tile for the resource makes `drawLayout` throw: no map of the data does so, and the choice stands in the plan.
- The known list of the handoff (Verification lines of D-953, D-24, D-1021, D-481, D-450; sentences of D-998, D-469, D-561, D-376, D-71, D-58): I found none of them wrong in a further way.

**Parts neither checked nor named:** none

**Checks the product gives this review:** (from `guidelines/testing.md`, read whole)

- Mutation testing of the changed simulation (StrykerJS) — **run, in a narrowed form.** `concurrency` 2 in place of 4, and chosen test files of `tests/sim/` in place of all.
  - Range: `worn.ts` and `layout.ts` whole; the changed functions of `combat.ts`, `run.ts`, `body.ts`, `furnace.ts`, `skills.ts` and `pieces.ts`; and `program.ts` lines 193-256. `saved-game.ts` and `camp-programs.ts` changed by a constant or a comment alone, and the data files by data.
  - Run 1, 22 test files, 547 mutants: 436 killed, 11 timed out, 81 survived, 19 not covered. Of the last two groups, 10 touch a line of this change and 90 do not. The 90 come from the narrow set of test files (for example the shield, clothing, death in a fight and completion, whose tests stood outside it).
  - Run 2, the changed lines with survivors and their surroundings, 44 test files, 58 mutants: 50 killed, 8 survived.
  - The survivors on lines of this change, classified:
    - `broken: []` turned into `["Stryker was here"]`, in `combat.ts` 207, 251, 256 and 472: no item of that name, does not compile.
    - `draw() <=` in `layout.ts` 48: equivalent for the densities of the data.
    - the condition on the target of „Rozłup” in `program.ts` 254: a rule with no material is never priced; not worth holding.
    - `worn.ts` 111 and 165 and the block at `combat.ts` 468 are killed or covered in run 2.
  - The other survivors of run 2 (`combat.ts` 203 and 214, `worn.ts` 109) lie on lines this change did not write. 203 and 109 are equivalent: a waiting dodge always has a reduction, and only a shield fits the second hand. 214 leaves the mark of a dodge with a reduction of 0, which the same condition cancels.
  - No real gap found. The survivors outside the changed lines that run 2 did not repeat were not classified one by one.
- Every expectation has a source, each changed expectation a reason, and the level fits (Where the expected value comes from; Changing an existing test; Choosing the level): done by reading. The changed lists follow the two new items and the two new maps; none was weakened.
- Trust boundaries, a refusal seen for `save-version` and `icon-file-content`: run, below. The comparison of the table of boundaries: no new boundary.
- The changed screen seen in a browser: by the walks of the executors, not repeated. I looked at the pictures of the craftsman's breastplate and of the held iron pickaxe as files.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git status --short` | 0 | the head named above; clean before and after |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main HEAD` | 0 | largest growth of code: `items-worn.ts` new, 164 (moved out of `items.ts`, -85), `landscape-slope.ts` +88, `map-rows-furnace.ts` +75, `worn.ts` +40, `combat.ts` +37 |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | 2 pass; nothing over a threshold, so no run on the base |
| `npm run typecheck`; `npm run build` | 0; 0 | |
| `node --test --test-concurrency=2` on the focused files of `tests/sim`, `tests/view`, `tests/balance` and the sprites (new files, changed files and their neighbours) | 0 | 1408 pass, 0 fail, 4 min 12 s |
| `python -B scripts/test.py tests/invariants/test_icon_file_content.py` | 0 | 2 pass |
| `python -B scripts/test.py tests/invariants/test_sprite_file_content.py` | 0 | 6 pass |
| `stryker run` twice, as above | 0; 0 | 6 min 46 s and 4 min 59 s |
| first run of the mutation tool over all of `tests/sim` | stopped | its initial run passed on all 252 test files (without `rules.test.mjs`) |
| the version 37 document against main's `DOCUMENT` (`isDeepStrictEqual`) | 0 | equal |
| questions of all decisions, main against head | 0 | D-956 reworded, D-1021 new, no other difference |
| `git show --remerge-diff` of both merges | 0 | as described above |
| shares of finding 1 (three runs) | 0 | the table there |

The size test ran in the reviewed worktree, which is at the head and which it changes in nothing, and not in a worktree of its own.

**Not run:** the full gate and `tests/quality` as a whole (the human's instruction; CI on the request is the final gate), `tests/browser`, the invariants of containers and formatting, Prettier and ESLint apart from the size rules, and the balance measurement of the maps (slices 19 and 20 ran the short check).

**Longer than 15 minutes, or stopped at a limit:** the mutation tool over all of `tests/sim`: its initial run alone took 16 min 11 s in 2 processes, while other work of mine ran beside it, and 1840 s of test time. A survivor would have cost up to that much each, so I stopped it and ran it on 44 files. It runs in parallel by `concurrency`; choosing the test files by the changed module is what shortens it.

## Reaches beyond the dispatch

- `reports/executor-18-measure.mjs`, run from a copy with other seeds, for finding 1.
- `balance/engine.mjs` (passages) and `stryker.config.json`, `scripts/stryker/parallel-tap-runner.mjs`, to narrow the mutation run.

## Working copies

`.runs/review-whole/` (index, logs, configurations, probes) and `.stryker-tmp/`: removed. No worktree made. No command of mine is left queued or running.

**Unread material:** I read whole 24 decisions of the 119 that the index of my selection lists in full (the entry's binding sentences in the index, the rest of the entry in the log): D-24, D-58, D-136, D-144, D-187, D-206, D-213, D-316, D-438, D-448, D-450, D-466, D-477, D-481, D-540, D-561, D-562, D-953, D-956, D-959, D-995, D-997, D-998, D-1021. The other 95 I read as the index gives them, and the 429 listed by heading alone I read as their questions, opening none of them. Decisions that bear on the change and stayed at their index text: D-456, D-469, D-479, D-487, D-622, D-994, D-996, D-1001. Guidelines: `guidelines/styleguide-browser-view.md` read by its headings and the sections on the drawings page, the two layouts and the style of the figures (the change adds no style, control or screen); in `guidelines/coding-browser-module.md` the table of files was left out; the files of the server, scripts, mail and database were not read, no file of theirs being changed. `tests/sim/carried-document-37.mjs` compared by program and not read. The PNG files seen in two cases only.

**Searches not found or unclear:** none
