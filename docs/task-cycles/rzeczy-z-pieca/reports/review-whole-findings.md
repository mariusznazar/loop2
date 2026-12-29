# Findings to fix — the Minor findings of the review of the whole change (PASS ff1822fa3)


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

