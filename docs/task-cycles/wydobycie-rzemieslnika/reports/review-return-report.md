FAIL 9a27b59d7f370002e85f997f20076918119b8642

# Review of the return step, `43135518..9a27b59d`

Two blocking findings, both in the *Verification* fields of `foundations/decisions.md`. The code, the rewritten sentence of D-956, the environment facts and the skill text hold.

## Critical

None.

## Important (blocking)

### 1. D-456 says no test checks what a test does check, and does not name the part that no test checks

- **Place:** `foundations/decisions.md:15185` (*Verification* of D-456), the binding sentence at `:15178`; `tests/sim/extraction-tools.test.mjs`, test "the pickaxe fits the main hand and is no target of a strike or a throw, and the whetstone fits no place".
- **What is wrong:**
  - The field still reads "No invariant and no test checks the place of the pickaxe, or that no strike and no throw takes it", with a pair of examples for it. The test above asserts exactly this (`fits` is `mainHand`; not among the targets of `strike` and `throwWeapon`), and this range itself puts the line `decision: D-456` at it. The range does not touch the entry.
  - The same sentence of D-456 says a character holding the pickaxe "has „Kopnij” and „Odskocz” in a fight". No test does this with a pickaxe in the hand, and *Verification* does not name it as unchecked. The new `decision:` line quotes this half of the sentence at a test that does not check it.
- **Why it matters:** the return step has to remove from the pair and from the unchecked part what a test holds (`return_step.md`), and to name each part that nothing holds (WAY-419). The entry now sends an agent to compare by hand what is tested and is silent on what is not.
- **Evidence:** the test body. A search for `"kick"` and `"dodge"` in every test file that names the pickaxe gives lists of actions and fights without a pickaxe, no fight with one in the hand. The author's report lists D-456 under "Parts and their checks" but not among the trimmed fields.
- **Fix:** drop the tested part and the example of a pickaxe in a pocket and of „Uderz — Kilof”; name „Kopnij” and „Odskocz” with a pickaxe in the hand as unchecked, or add a test. Decide the same for "a weapon comes into the hand in its place" (the present `complies:` about „Załóż — Kilof”).

### 2. D-957 no longer names the details of a chest tile as unchecked, and no test holds them

- **Place:** `foundations/decisions.md:15669` (*Verification* of D-957); `tests/view/extraction-tree.test.mjs`, test "the chest names the pickaxe and each whetstone with its uses left".
- **What is wrong:** both sentences of D-957 put the words of the pickaxe and of the whetstone "in the name **and the details** of its tile in the chest of Siedziba". At the base the field named all of "where the player reads the wear of a pickaxe and of a whetstone" as unchecked. The range narrows this to the pickaxe on the map run screen and on „Postać”. The test asserts only `tile.label`, the name. The details are drawn separately, by `pieceNumbers` in `src/browser/view/item-details.tsx`.
- **Why it matters:** the part is left with no invariant, no test and no mention, so no later review can see it broken (WAY-419).
- **Evidence:** the only tests that open the details of a tool of the chest are in `tests/view/chest-pieces.test.mjs`, for the hatchet and the flint. No test of `ItemDetails` takes a pickaxe or a whetstone.
- **Fix:** name the details of the two tiles as unchecked, or assert `.item-details-piece` for both, as the flint's test does.
- **Note:** the code is right by reading; the fault is in the entry.

## Minor

1. **D-289, `foundations/decisions.md:11654`:** "a material that is taken by extraction alone is no target of „Zbierz” or „Obchód”" is held by `tests/view/extraction-pick.test.mjs`, but only under a D-953 line, so by the template it reads as unchecked, and *Verification* does not name it. The author's stated reason, that the sentence also holds an untested part, does not prevent a line: the range adds such lines elsewhere (D-479, D-495, D-367). Add the line.
2. **`src/browser/sim/data/items.ts`, comment of `genitive`:** it now says that a tool whose use stands in a price holds the name. The whetstone holds one (`genitive: "osełki"`) though its use stands in no price (D-363), and nothing reads it there. Say so in the comment or drop the value with its assertion in `tests/sim/data.test.mjs`.
3. **D-27, `foundations/decisions.md:5319`:** a curly apostrophe, "icons’ source files", where the rest of the text uses a straight one.

## Declined to judge

- On the real maps the mage gets no ore in its stock, since the supplier of Zbocze — żleb is measured with the mage. The behaviour is code from before this range, the task asks for the mage's ore on trial maps only, and D-956 now states the cost. It is for the orchestrator to pass on to task 13.
- Zbocze — żleb II measured without a whetstone, against To do 8: not in this range. It still needs the human's word.
- `AGENTS.md` not naming D-954 among the prices that need a measurement: standing instructions, left to the human as the author says.

## What was compared and holds

- **D-956:** the new sentence, its rationale and the quotation agree with `extractionSourcesOf` in `balance/extraction-stock.mjs` and with the test of a supplier the mage measures too (`feed` null, stock incomplete). It narrows nothing the spec's decision 3 asks for.
- **The other trimmed fields:** I compared each entry the range changes with its `decision:` lines by script, sentence by sentence, and read the tests where a sentence had none or where the field became `none`. Only the findings above came out. For the twelve removed descriptions of tests (`tests:`) I checked the lines that quote each sentence, not every test body.
- **Environment facts:** the five headings on the live pages read as quoted; the five archive addresses answer 200; `license.txt` at the quoted commit names Faithtoken at line 19.
- **`loop2-balance` skill:** the refusal of a rung that adds an extracted material is in `src/browser/sim/data/maps.ts`; the two copies are identical.
- **Drawings page label:** „toporek” is the game's word for the item.
- No invariant test changed. No reserved choice, screenshot, trust boundary or irreversible operation in the range.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given; worktree clean before and after |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 135 info |
| `heavy.py -- node --test --test-concurrency=2` on the 10 test files the range changes, on the `dist` already built (no source file newer than it) | exit 0, 13 s; 17.1 GB free before |
| Live pages, archive addresses and `license.txt` with `curl` | as above |

Not run: the full gate, lint and Prettier (the cycle's own run). The archive pages were checked for their answer, not for their heading. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification" and the rules on *Rejected*: to judge the changed fields.
- `foundations/decisions.md`: the entries the range changes, and D-425, D-456, D-930 and D-959, which the author's report names.
- `balance/extraction-stock.mjs`, `src/browser/sim/data/maps.ts`, `items.ts`, `src/browser/view/chest-lines.ts`, `item-details.tsx` and the tests named above: to compare the entries with the code.

## Working copies

`.runs/review-return/` in the task's worktree: two scripts listing the sentences of the decisions with their `decision:` lines, and outputs of the checks. Removed. No worktree was made.

## Unread material

- `task.md`: read by search for the whetstone, the suppliers, the stock, D-438, D-477 and D-982, not whole.
- `guidelines/coding.md`, `guidelines/testing.md` and the styleguide: not read. The handoff names none, and the range changes comments, one label and text. The comments were not compared with the rules of those files.

## Searches not found or unclear

- No test of „Kopnij” or „Odskocz” with a pickaxe in the hand, and none of the details of a pickaxe or a whetstone in the chest (findings 1 and 2).
