# Foundation step, report 1: slices 2 and 3

## Status

done with concerns

## Commits and files

| Commit | Slice | `foundations/decisions.md` |
|---|---|---|
| `c7878f4d` docs: :memo: record the direction of a condition in the decisions whose content changes | 2 | +136 -145 |
| `6bc74183` docs: :memo: drop the single exception from the numbers of conditions | 2 (follow-up on D-376) | +1 -1 |
| `142c371a` docs: :memo: name the conditions by their new names in the decisions that only carried the old ones | 3 | +28 -40 |

Nothing else changed. The worktree is clean; nothing pushed.

## Concerns

1. Quotations in tests whose sentence is gone, not only renamed. The later slices must drop or move these lines, a changed name alone will not do:
   - D-289, the sentence "„Mam co najmniej” with no target to point at stands greyed …, as „Zapas poniżej” does." is deleted (the first sentence of D-289 now says it for „Zapas”). Quoted at `tests/view/item-at-least-editor.test.mjs:184`.
   - D-121, "The same event brings the condition „Mam co najmniej”." is deleted. Quoted at `tests/sim/craft-and-tend.test.mjs:818`, `tests/sim/item-at-least.test.mjs:143` and inside the longer quotations at `:166` and `:219`.
   - D-423, the second paragraph is replaced by one on „Zapas”. Quoted at `tests/sim/item-at-least.test.mjs:142`, `tests/view/item-at-least-editor.test.mjs:70`, `:90`, `:160`.
   - D-376, "It is „Mam co najmniej”, from 1 to 50 pieces …" now says „Zapas” in „co najmniej” with the range and first number of „Zapas”. Quoted in `tests/sim/item-at-least.test.mjs` and `tests/view/item-at-least-editor.test.mjs`.
2. D-376, first sentence: it still opens with "holds while the value it reads is below the number and not at it" and names the other direction only at its end, to keep the quoted words. It reads less plainly than a rewrite would.
3. D-288 and D-376 stood at the 600-word limit. In D-288 the switch is named in the sentence on `selected` ("A condition's open row, holding its direction's switch (D-306), …"), which was shortened to make room; D-306 carries where the switch stands.

## Entries

Meaning in English / in Polish. Mark as `foundation_step.md` gives it.

| Entry | Mark, plan row | English | Polski |
|---|---|---|---|
| D-306 | the cycle's (row 1 and more), Foundation entries, row 1 | A condition's name holds no direction; its pick holds the switch, which keeps number and target; a fresh pick starts in today's direction. | Nazwa warunku nie ma kierunku; przełącznik w wyborze warunku zostawia liczbę i cel; świeży warunek zaczyna w dzisiejszym kierunku. |
| D-491 | row 2, row 2 | A single condition is reversed, a list or bracket is not. | Odwraca się pojedynczy warunek, nie nawias. |
| D-376 | the cycle's (rows 3, 4 and more), row 3 | Every number has both directions; both are false with nothing to ask about; free places read the backpack, below 1 is full. | Każdy warunek z liczbą ma oba kierunki; gdy nie ma o co pytać, oba są niespełnione; „poniżej 1” wolnych miejsc to pełny plecak. |
| D-121 | the cycle's (row 5 and more), row 4 | The first moss also brings „Zdrowie”, the first full backpack „Wolne miejsca w plecaku”, the first exploration „Zapas”. | Pierwszy mech przynosi też „Zdrowie”, pierwszy pełny plecak „Wolne miejsca w plecaku”, pierwsza eksploracja „Zapas”. |
| D-128 | row 6, row 5 | More than one event may reveal one thing; the first that happens does. | Jedną rzecz może odsłaniać więcej niż jedno zdarzenie; działa pierwsze. |
| D-305 | row 7, row 6 | The mark covers every condition with its opposite that cannot both hold, with different numbers too. | Znak „!” obejmuje każdą parę warunek i przeciwieństwo, której nie da się spełnić, także przy różnych liczbach. |
| D-423 | row 8, row 7 | „Zapas” is one condition, known from the first exploration, starting with Patyk and 8 in both directions. | „Zapas” to jeden warunek, znany od pierwszej eksploracji, z Patykiem i 8 w obu kierunkach. |
| D-151 | the cycle's, row 9 | Outside combat the opponent's health is false in both directions. | Poza walką zdrowie przeciwnika jest niespełnione w obu kierunkach. |
| D-143 | the cycle's, row 10 | „Zdrowie” comes with the first attack only where no moss brought it. | „Zdrowie” przychodzi z napaścią tylko, gdy nie przyniósł go mech. |
| D-290 | the cycle's, row 11 | The four groups hold the conditions under their new names, with free places in Plecak. | Cztery grupy z nowymi nazwami, w Plecaku także wolne miejsca. |
| D-459 | the cycle's, row 12 | „Miejsce wyposażenia” is „puste” or „zajęte”; „zajęte” only with every slot taken. | „Miejsce wyposażenia” puste albo zajęte; zajęte dopiero, gdy pełne są wszystkie miejsca. |
| D-345 | the cycle's, row 13 | The example of a discovery's entry gives names with no direction or number. | Przykład wpisu o odkryciu podaje same nazwy. |
| D-549 | the cycle's, row 14 | A successor of a condition may carry a direction. | Następca warunku może nieść kierunek. |
| D-288 | the cycle's, row 15 | The open row of a condition holds the switch. | Rozwinięty wiersz warunku ma przełącznik kierunku. |
| D-289 | the cycle's, row 16 | New names; „Zapas” stands for „Mam co najmniej”. | Nowe nazwy; „Zapas” w miejsce „Mam co najmniej”. |
| D-958 | the cycle's, row 16 | Ore brings „Wytwórz”; „Zapas” is known from the first exploration. | Ruda przynosi „Wytwórz”; „Zapas” znany od pierwszej eksploracji. |
| D-125, D-140, D-175, D-316, D-380, D-404, D-455, D-772 | the cycle's, row 17 | New names only; nothing decided changes. | Same nowe nazwy; rozstrzygnięcia bez zmian. |
| D-145 | the cycle's, row 17 | Rationale: „Zdrowie” is known from the first moss or attack. | Uzasadnienie: „Zdrowie” znane od pierwszego mchu albo napaści. |
| D-178 | no mark (only the `tests:` clause dropped), row 17 | No change of meaning. | Bez zmiany znaczenia. |

Listed in row 17 and left unchanged: D-144, D-291, D-295, D-300, D-309. Each names a condition only inside a sentence or rule of the game, with its direction („Zdrowie poniżej 8 → Odskocz”, „Zapas poniżej 8 szt. · Patyk”), which is still the right text.

### Pairs of examples the cycle added (kept until a test of a later slice holds the sentence)

Each is in the *Verification* of its entry, word for word, in `foundations/decisions.md`: D-306 (switch and starting direction), D-491 (reversing inside a bracket, no switch at a bracket), D-376 (`co najmniej` at the number, nothing to ask about, free places), D-121 (moss brings „Zdrowie”, full backpack brings free places), D-128 (two events), D-143 (no second „Zdrowie”), D-151 (opponent's health in both directions), D-305 (opposite conditions), D-423 (one „Zapas” with 8), D-459 („zajęte”), D-549 (successor with a direction), D-288 (place of the switch). Quoted for the request:

- D-306 complies: „„Zapas” picked anew standing in „poniżej”, and its switch moved to „co najmniej” leaving 8 and Patyk in the rule”; violates: „a change of the direction that puts the first number of the condition back”.
- D-491 complies: „„Zdrowie co najmniej 50” chosen for one condition inside a bracket, the other conditions of the bracket as they were”; violates: „a switch at a bracket that reverses it”.
- D-376 complies: „„Zdrowie co najmniej 50” holding at 50 points; „Zdrowie przeciwnika co najmniej 40” false outside combat; „Wolne miejsca w plecaku poniżej 1” holding with a full backpack and not with one place left”; violates: „„Energia natury co najmniej 30” holding for a character with no nature energy; „co najmniej” holding only above the number; a number field that takes 51 places”.
- D-121 complies: „the first gathered moss bringing „Zdrowie” before any attack; the first game minute with a full backpack bringing „Wolne miejsca w plecaku” with „Wyrzuć””; violates: „a character attacked before it gathered any moss that does not get „Zdrowie”; „Wolne miejsca w plecaku” known from the first exploration”.
- D-128 complies: „„Zdrowie” known after the first gathered moss, and an attack that follows bringing it no second time”; violates: „a thing with two events in the data that only the second of them reveals”.
- D-143 complies: „the first attack after the first gathered moss naming „Zdrowie przeciwnika” in its discovery and not „Zdrowie””; violates: „that attack announcing „Zdrowie” a second time”.
- D-151 complies: „„Zdrowie przeciwnika co najmniej 40” holding in a turn against a creature of 40 points and false outside combat”; violates: „„Zdrowie przeciwnika co najmniej 40” holding outside combat”.
- D-305 complies: „the mark at a rule of „Zdrowie poniżej 30” whose group holds „Zdrowie co najmniej 50”, and at „Ognisko tutaj: jest” joined by AND with „Ognisko tutaj: nie ma””; violates: „a mark at „Zdrowie poniżej 50” joined by AND with „Zdrowie co najmniej 30”, which 40 points fulfil”.
- D-423 complies: „„Zapas” switched to „co najmniej” at once after its pick, the rule holding Patyk and 8; an item added at the start of the data, a new „Zapas” still starting with Patyk”; violates: „a second cell for the stock of an item in the pick of conditions; „co najmniej” starting with 1”.
- D-459 complies: „„zajęte — Kieszeń” false while one of the three pockets is empty”; violates: „„zajęte — Kieszeń” true with one pocket taken”.
- D-549 complies: „a condition that left the data for one direction of another, its entry naming that identifier and that direction, and a carried program reading it so”; violates: „a carried condition taken in the direction it did not have”.
- D-288 complies: „the switch of „Zdrowie” under the cells of the conditions and over its number field”; violates: „the switch of the direction standing over the list of conditions”.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, on the base | 0 | 0 errors |
| the same, after `c7878f4d` | 1 | 96 errors, all quotations in test files |
| the same, after `142c371a` | 1 | 121 errors, all quotations in test files; every one of those files is named in the Goal for a later slice |
| `git ls-files -z -- foundations \| xargs -0 rg -U` with the pattern of slice 3's *Checks* | 0 | 6 matches, all in *Rejected* passages (D-143, D-290, D-376, D-423) |

Not run: any test or build (only the decision log changed; the person's limits leave the full gate to CI).

## Own-work check

Requirement most likely missed: a part of an entry that says what the game does today still under an old name or an old rule. Check: a search of the changed entries, *Rejected* left out, for all twelve old names with and without their direction, and a search of the log for statements on the health condition, "below the number" and revealing events. It showed two misses, both corrected: D-376 still called the making condition "the exception" that holds from the number up (`6bc74183`), and D-145 still said „Zdrowie” is known only from the first attack (`142c371a`). The other hits are sentences or rules of the game with their direction.

## Choices made

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Removed the `tests:` clause of each altered entry that had one (D-125, D-128, D-143, D-151, D-175, D-178, D-288, D-345, D-376, D-423, D-455, D-459, D-491, D-549, D-772); a sentence that a `decision:` line quotes, a prefix included, counted as held. | Opening every test against every phrase of each clause. | A part of a long sentence may read as checked while no test checks it. The tests were not compared clause by clause. |
| D-345 *Verification* is `none`; its example reads „Tu leży, Zapas.” | Keeping „… szt.”. | The example differs from the band the later slice writes; task point 10 says the name with no number. |
| D-958 says „Zapas” is known from the first exploration instead of naming it among what ore brings. | Putting „Zapas” where „Mam co najmniej” stood, which would say ore brings it. | One sentence to reword. |
| D-376 *Relations* gained `derives from D-64` (the cap the free places are read under). | No link. | None beyond one link. |
| D-121 *Rejected*: the old way "„Zdrowie poniżej” brought by the first bandage" now carries the reasons of question 6, and the way „Mam co najmniej” from the first exploration left, being now chosen. D-143 *Rejected*: the old way on the health conditions is narrowed to what is still rejected. | Keeping the old reasons, one of them now false. | Wording only. |
| D-423 asks "Which item and number does the condition „Zapas” start with in the program editor?" | Keeping a question that names two conditions. | Wording only. |

## Other places that state what changed

Searched: the old names of the conditions, with any whitespace between words, over the files git tracks outside `.the-way` and `foundations`; in `foundations`, the old names and the statements named under the own-work check.

- Changed: inside `foundations/decisions.md`, as above.
- Named, outside my *Change*: `src/browser/sim/data/conditions.ts`, `program.ts`, `program-check.ts`, `element-words.ts`, `rule-faults.ts`, `rule-conditions.ts`, `types.ts`, `src/browser/view/condition-edits.ts`, `program-editor.ts`, `rule-sentence.ts`, `rule-pick.tsx`, `rule-picks.ts`, and 89 files under `tests/`. These are code and tests of the later slices; some hits are game sentences that keep their direction.
- No repeat of code taken over: no code changed.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `foundation_step.md`, as the handoff names; `tests/view/chronicle.test.mjs` around the first-chill entry, to see whether the sentence about the written rule is tested (it is); `src/browser/sim/data/conditions.ts`, for today's directions and descriptions.
- The second slice's handoff, `foundation-1b-handoff.md`, on the orchestrator's message.
- No decision index was written: the plan names the entries, and the search of the whole foundation was made by words.

## Working copies

`.runs/foundation-1/` (edit scripts and check outputs) in the task's worktree; removed after this report was written. One check output, `.runs/foundation-1-base.txt`, was written beside that directory by mistake; removed too.

## Unread material

none

## Searches not found or unclear

- The plan says „Zapas” stands in D-958 where „Mam co najmniej” stood, but the ore cannot bring a condition that the first exploration already brought.
- D-144, D-291, D-295, D-300 and D-309 are listed for new names but name conditions only in game sentences with a direction, which need no change.
