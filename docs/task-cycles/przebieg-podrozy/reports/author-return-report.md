# Author report: return step of przebieg-podrozy

**Status:** done. Commit `7930d9bb3` on top of `c839ff90a`. No code of `src` changed; nothing pushed, `origin/main` not merged.

```
8	8	foundations/decisions.md
1	1	foundations/part_map.md
1	1	guidelines/coding-browser-module.md
1	0	tests/sim/camp-walk.test.mjs
6	0	tests/sim/journey-beside.test.mjs
16	9	tests/sim/journey-run.test.mjs
2	1	tests/sim/journey-tiles-run.test.mjs
16	0	tests/view/camp-picture.test.mjs
```

## What was compared

The entries the change writes (D-71, D-128, D-170, D-200, D-290, D-368, D-387, D-389, D-443, D-453, D-720, D-1010, D-1160, D-1166, the glossary term "at the camp"), those the task names, and those a search of the foundation, the guidelines and the code found by: journey, „podróż”, "equally near", "manual map run or an earning loop", „nie ma tu …”, the words of the refusal of gear, `purchaseOpen`, deletion of a program. Also the parts simulation and browser-view of the part map.

## Corrected

| Entry or place | What | Mark | English | Polski |
|---|---|---|---|---|
| D-1166 | D-25 settles the tie of „Wyczuj” by the list of the map's tiles, which a journey has not. The sentence spoke of „Przywołaj” alone; it now holds both, as "To do" 3 of the task asks. Relation to D-25 added. | the cycle's | On a journey ties of „Wyczuj” and „Przywołaj” go by row, then column. | W podróży remisy „Wyczuj” i „Przywołaj” rozstrzyga wiersz, potem kolumna. |
| `foundations/part_map.md`, simulation | The part named the world of a journey, not the journey, which it now computes. | the cycle's | The part computes the journey and its world. | Część liczy podróż i jej świat. |
| `guidelines/coding-browser-module.md:349` | The buttons „Kup” and „Cofnij” are off also while a journey of that character goes on. | no entry | | |
| *Rejected* of D-71, D-200 | A way I had derived, and a cost of my own wording, are gone. | no meaning changed | | |
| *Rejected* of D-200, D-128, D-387, D-389, D-1166 | "What was weighed is unknown" for the sentences of the cycle. | no meaning changed | | |

The last two rows are the defects my fix report left uncorrected.

## Settlements and projected entries

| Row | Place |
|---|---|
| 1 | D-170 |
| 2, 9 | D-1166 |
| 3 | D-453 |
| 4 | D-200 |
| 5 | D-71 |
| 6 | D-1010 |
| 7 | D-290 |
| 8 | D-368 |
| projected: every start draws a new world | D-1160 |
| projected: "at the camp" | glossary |

None missed. The task gives three more projected entries to tasks 4, 7 and 9 of the plan and only lists which of their sentences this code makes true, so they are not written here.

No environment fact: the change rests on no source outside the product. No new glossary term: "journey" and "land" have entries, and the code's "ground" is a name inside the module.

## Choices that stay in the questions table

- Where the state holds a journey: one value `GameState.journey`, which the writer of the saved game leaves out. It lasts until `zapis-podrozy`.
- The words of the refusal of gear, „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.”: no screen shows them until `pierwsza-podroz`.
- The reasons „już w obozie” and „nie ma tu obozu”: given by the task, question 5.
- „Restart” after a return hands no satiety or nature energy to the camp, as on a map.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-71: the return in place of completion; a death in that minute is a death | `journey-run`, the death of cold or hunger on the camp tile (hunger added now) |
| D-71: cooling by the ambient temperature | `journey-run`, body by the tile left and entered; `surroundings` |
| D-128: an action no event reveals is marked, and a new game does not hold it | `data` |
| D-170: the program of the start becomes the map program | `journey-run` |
| D-200: a rank in a pause or after the end alone; acts from the next journey or map run | `journey-beside` (the map run added now) |
| D-200: „Restart” with the skills of the journey, or those left after a death | `journey-run` |
| D-200: another character's purchases stay open | `journey-beside` |
| D-290: place of „Idź — obóz” in Ruch | `rule-pick-view`, `rule-picks` |
| D-368: its minutes in „W drodze” | `fed-end-window` |
| D-387: the temperature of the journey's tile | `journey-run`, `surroundings` |
| D-389: nobody on a journey in the picture band | `camp-picture` (added now) |
| D-443: „Idź — obóz” a kind of its own | `camp-walk` |
| D-453: no change of gear until „Zakończ” | `journey-beside` |
| D-720: shown as „Idź — ognisko” | `doing-movements`, `scene-picture` |
| D-1010: values of the end after a return | `journey-run` |
| D-1010: values of the start after a death or „Zakończ” before the end | `journey-run` (the second added now) |
| D-1160: a new world at every start, „Restart” included | `journey-run` |
| D-1166: the way round the camp; through it where no other is as short | `journey-paths` |
| D-1166: the choice among equally near goals | `journey-paths` |
| D-1166: ties of „Wyczuj” and „Przywołaj” | `journey-tiles-run`, `journey-paths` |

No part is unchecked. The change took no invariant away. No pair of examples had to be shortened: the gaps of D-58 and D-120 went with the first commits.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2` on `camp-walk`, `journey-beside`, `journey-run`, `journey-tiles-run`, `camp-picture` | 0 | 55 pass |
| `npm run -s build`, `npm run -s typecheck` | 0 | |
| `npx eslint` and `npx prettier --check` on the changed tests; Prettier on the guideline | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Broken on purpose in a copy of the build, only the detecting file run, each failed: a journey not counted as away (`camp-picture`), the camp always taking over the end values (`journey-run`), the order of rows, that of columns and the tie of the nearest tile (`journey-tiles-run`). The added checks of hunger and of the rank in a map run were not broken on purpose.

Not run: the whole suite, as ordered.

**Working copies:** `.runs/author/` held `mut`, a copy of the build and tests, and one script; removed.

**Unread material:** decisions outside the search were read by the sentences it found, not whole.

**Searches not found or unclear:** none

**Problems observed:** a reset of the game during a journey is untouched; the task leaves it to `zapis-podrozy`.
