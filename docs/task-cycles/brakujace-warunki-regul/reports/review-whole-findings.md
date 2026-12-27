# Findings of the review of the whole change

No blocking finding.

### Minor, within the task

M1. **`src/browser/sim/rule-faults.ts:251` (Slice 12) — no test holds that „Zapas poniżej N” asks for no pieces.** `lacksOf` counts a condition as a demand for pieces only in the direction „co najmniej” (`condition.kind === "itemBelow" && isOpposite(condition)`). With the direction taken out, a rule „Zapas poniżej 8 szt. · Patyk → Eksploruj” under „Zapas poniżej 4 szt. · Patyk → Zbierz — Patyk” gets a false „!” („needed 8, below 4”), against D-305 („where the game is not certain it shows no mark”), and every test of the marks still passes. Before the change the two stocks were two kinds, so the direction read is new here. The code itself is right: on the head the probe gives no mark. Fix: one case in `tests/sim/condition-contradictions.test.mjs` beside „„Zapas” from a number up asks for pieces and bounds no gathering”: that program gives `{}`. Evidence: `reports/review-whole-probe-stock-below.mjs`; surviving mutants of StrykerJS at the line.

M2. **`tests/view/item-at-least-editor.test.mjs:210-213`, `tests/view/program-editor.test.mjs:846-850`, `tests/view/rule-picks.test.mjs:60-65` (Slices 16-18; R19-1) — filters and comments of a state that is gone.** The filters `!== "itemAtLeast"` take nothing out since Slice 19, and two comments say „The data still hold the old condition of the stock from a number up”, which is false. They would also hide the old kind if it came back. Fix: take the filters and the comments away.

M3. **`foundations/decisions.md:9884` D-376, *Verification* (Slice 24) — says no test checks what tests check.** It names as unchecked „the number field of the rule panel taking each condition's range and step” and „the number a condition starts with in the program editor”. `tests/view/rule-editor.test.mjs:1162` checks the range and the step of the field for eight of the ten kinds with a number (not „Wolne miejsca w plecaku” and „Czas do możliwej napaści”), and `tests/view/item-at-least-editor.test.mjs:78-95` and `tests/view/program-editor.test.mjs:453` check first numbers of „Zapas” and „Tu leży”. The base's entry named both as tested, and those tests stand. Fix: name only those two kinds of the field and the other first numbers as unchecked, or add the two rows to the test.

M4. **`foundations/decisions.md:8082` D-151, last binding sentence (Slice 2; R1-1).** „while ordinary world conditions keep their meaning in combat; the opponent-health condition is false there in both its directions” — „there” reads as „in combat”, where the condition does hold. The start of the sentence and D-376 say it right („outside combat”). Fix: write „outside combat” in place of „there”.

M5. **`foundations/decisions.md:9869` D-376, first sentence (Slice 2; R1-5).** It says that a condition with a number „holds while the value it reads is below the number”, and names the second direction only near the end of the same long sentence; the next paragraph (`:9871`) tells the case of „mam co najmniej N sztuk” again, now one direction of „Zapas” as any other. Fix: name both directions at the start and drop the repeated paragraph.

M6. **`foundations/decisions.md:9892` D-376, *Rejected* (Slice 2; R1-4).** „„Mam co najmniej” starting with 5 and not 1” is rejected because players lower the number, while the first number is now 8 and nothing here says so (D-423 does). Fix: a word that this was weighed for the former separate condition, with a pointer to D-423.

M7. **`guidelines/coding-saved-game.md:92-95` (Slice 8; R8-1).** The list of the keys a saved document may leave out („nieobowiązkowe są tylko `enchantment` …, `madeHere` …, `creatureEffects` … i `power` …”) lacks `opposite` of a condition, which this change adds, so „tylko” is no longer true. Fix: add it.

M8. **`src/browser/sim/carried-programs.ts:183-186` and `:264` (Slice 11; R11-1).** A carried `itemAtLeast` whose `opposite` is a value other than `true` becomes a gone part named „Zapas poniżej 3 szt. · Patyk”, the reverse of what it was; `tests/sim/carried-programs.test.mjs:201` fixes that name. Only a crafted document reaches it, and the rule is passed over either way, so nothing acts wrongly. Seen in the probe of crafted documents (rows `atLeastFalse`, `atLeastObj`).

M9. **`balance/describe.mjs:32-38` (Slice 13; R25-1).** Its own `directionPiece` repeats the one `src/browser/sim/element-words.ts:43` exports since Slice 25, in a file that already imports from that module (`describe.mjs:18`). `guidelines/coding-balance-instrument.md` asks for one place of a shared thing. Fix: import it.

M10. **`src/browser/view/rule-sentence.ts:101` and `src/browser/view/rule-pick.tsx:306` (Slices 9 and 13).** Both write out again the test `"opposite" in condition && condition.opposite…`, which `isOpposite` of `src/browser/sim/rule-conditions.ts:70` holds. Fix: call it.

M11. **`src/browser/view/condition-edits.ts:93-109` (Slice 1; R1-2).** `newCondition` builds a condition with four casts `as Condition`, so the compiler no longer says when a new kind needs a field the function does not give. The walk „every program the editor builds passes setProgram” in `tests/view/program-editor.test.mjs` catches it for every kind of today, so this is polish.

M12. **`tests/sim/carried-decisions.test.mjs:308-321` (Slice 22; R22-1).** The title says „keeps every other condition”, while the body checks `always` and `healthBelow` alone. The task's point 8 asks that the other known conditions stay known. The code keeps them. Fix: compare the whole list, starting from all conditions of version 33.

M13. **Old names of conditions left in tests (none; the plan's slices pass them over).** `tests/sim/element-words.test.mjs:43-49` („Puste — Głowa”), `tests/sim/completed-understanding.test.mjs:171` and `tests/sim/carried-versions.test.mjs:456` („Napaść możliwa za mniej niż”), `tests/view/extraction-pick.test.mjs:58,60` („Tu leży mniej niż” as the name of the condition). In `src/`, `balance/`, `guidelines/` and the skills none is left, and in the decisions only in *Rejected*.

M14. **`src/browser/sim/data/conditions.ts:200` (Slice 10).** The description „Porównuje liczbę wolnych miejsc w plecaku z liczbą. Poniżej 1: plecak jest pełny.” is two sentences, and the only such one among the conditions, actions, items, resources and creatures, while D-487 asks for „one short sentence”. What it says is what the task's point 4 asks for, and it stays true whatever the numbers of the data are. Fix: join the two, for example with „, a poniżej 1 znaczy, że plecak jest pełny”.

M15. **`foundations/decisions.md:9149` D-121 (Slice 21).** A space is left at the end of the paragraph on „Wytwórz” where a sentence was taken out. No effect on a reader.

