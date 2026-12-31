# Author report: fix of the findings of the whole change

**Status:** done. Range `e953709be..c839ff90a`. No code of `src` changed.

## Commits and files

```
c839ff90a docs: :memo: name the walk to the camp among the walks and what was weighed for the journey
aaf0bc2fb test: :white_check_mark: hold each direction of the way round the camp and whose gear a journey gives back

12	10	foundations/decisions.md
7	0	tests/sim/journey-beside.test.mjs
54	0	tests/sim/journey-paths.test.mjs
54	0	tests/sim/journey-run.test.mjs
1	1	tests/view/doing-movements.test.mjs
```

## Findings

**M1, fixed.** Three tests added to `tests/sim/journey-paths.test.mjs`: a goal straight through the camp loses a tie in each of the three directions; a goal on a line with the camp that the way reaches without it (short of the camp, and beyond the character on the far side) wins by its row; a campfire on the camp tile loses a tie.

**M2, fixed.** Two tests added to `tests/sim/journey-run.test.mjs`, with character 2 on the journey wearing a stick: the return leaves the gear at that character, „Restart” sends that very one off and returns `journeyEnded` and then `journeyStarted`; a death that takes everything takes it from that character alone, and neither „Zakończ” nor „Restart” gives the gear back. One test added to `tests/sim/journey-beside.test.mjs`: setting off clears the note of a stopped loop of that character alone.

Each survivor the findings name was broken in a copy of the build, and only the file that is to detect it was run. All exit 1:

| Survivor | Test that failed |
|---|---|
| `journey-paths.ts` 37:7, 37:35 | the campfire on the camp tile |
| 41:5 (`false`, and minus), 41:25 | the three directions |
| 44:5 | the goal on a line reached without the camp; the campfire |
| `journey.ts` 377:7 | the return leaves the gear |
| 194:7, 396:17 | the death that takes everything |
| 213:17 | both |
| 105:24 | the note of a stopped loop |
| 226:13 | the return, by the events of „Restart” |

**M3, fixed.** The limit of D-720 allows the walk when it joins the sentence on „Idź — wędrowcy”: "„Idź — wędrowcy” and „Idź — obóz” are shown as „Idź — ognisko” is." My first report said it did not fit; that held only for a sentence of its own. D-443 gained "The camp a journey starts from is no item of the data either, so „Idź — obóz” keeps a kind of its own." `tests/view/doing-movements.test.mjs` quotes the new sentence of D-720; no assertion changed.

**M4, fixed.** *Rejected* of D-1010, D-290 and D-368 says that what was weighed for the added sentence is unknown, since questions 5 and "To do" 4 of the task keep no way not chosen. D-1010, D-200, D-389 and D-453 derive from D-1160.

## Foundation entries of the fix

| Entry | Mark | English | Polski |
|---|---|---|---|
| D-720 | the cycle's | The scene shows „Idź — obóz” as „Idź — ognisko”. | Scena pokazuje „Idź — obóz” tak jak „Idź — ognisko”. |
| D-443 | the cycle's | „Idź — obóz” keeps a kind of its own, since the camp is no item of the data. | „Idź — obóz” ma własny rodzaj, bo obóz nie jest rzeczą z danych. |
| D-1010, D-290, D-368, D-200, D-389, D-453 | unchanged | *Rejected* or *Relations* alone. | Tylko *Rejected* albo *Relations*. |

## Checks run

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2` on `tests/sim/journey-{paths,run,beside}` and `tests/view/{doing-movements,scene-picture}` | 0 | 147 pass |
| `npm run typecheck`, `npm run -s build` | 0 | |
| `npx eslint` and `npx prettier --check` on the four changed test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | 0 | 2 tests pass |

Not run: the whole suite, as ordered. The comparison of map runs was not repeated, since `src` is unchanged. No check ran longer than 15 minutes.

**Reaches beyond the dispatch:** none.

**Working copies:** `.runs/author/` held `mut` (a copy of the build and the tests) and two scripts; removed.

**Other places that state what changed:** searched tracked files outside `.the-way` for the sentence on „Idź — wędrowcy” in D-720 and D-443 and for `D-443`. One place quoted the changed sentence, `tests/view/doing-movements.test.mjs`, and was changed. `tests/sim/saved-game-fed.test.mjs:304` quotes the sentence of D-443 that stays.

**Defects left uncorrected:** all in *Rejected* of `foundations/decisions.md`, all of my change, none named by the findings:
- D-71 holds a way I derived from the column "What the cycle would otherwise guess" (the return checked before the body). The template keeps such ways out; "what was weighed is unknown" should stand there.
- D-200 gives, for a rank bought at any moment, a cost of my own wording, not the one kept under question 3.
- The sentences of the cycle in D-128, D-387, D-389, D-200 (purchases of another character) and D-1166 („Przywołaj”) lack the line that what was weighed is unknown.

**Unread material:** `review-whole-report.md` was not read; of `review-mutation.txt` only the survivors the findings name. The two probes were not read.

**Searches not found or unclear:** none
