# Diagnosis of To do 4: less processor time, no shorter wall at 4 threads

- **Status:** done with concerns. No tracked file changed, no commit.

## Conclusion

1. The cut works: it takes work away and the result is the same. In everything I could replay, the code leaves no thread idle at 4 threads, so the missing gain does not come from the wait in `nextOf`, the steps of 10 seeds, one long piece, the start of threads or the transfer of results.
2. What is left is the load beside the runs. That is a guess by elimination, not proved: I did not see the load, and the last 7 maps are not covered.
3. I propose no mend. At 19 threads little gain is to be expected anyway, since there the wall is the chain of maps waiting for one another, which To do 4 does not touch.

## Checked

| Suspect | What was seen | Verdict |
|---|---|---|
| The last thread waits for one long piece | The stock of a map is the only work that cannot be cut into seeds. On the first 22 maps its longest piece took 1 to 8 s (12 s in a second recording), among 40 to 58 pieces from the 16th map on. A chunk of 25 map runs took at most about 3 s. | no |
| Start of threads | Four threads started, one map run each, and ended: 0.34 s, once for a command | no |
| Transfer of results | A chunk of 25 runs: 253 ms of work, 36 KB, 1 ms there and back. A step of 10: 105 ms, 14 KB, 0.4 ms. | no, 0.4 % |
| The wait and the steps of 10 | Each of 18 comparisons replayed alone, with nothing to fill a gap: 5 thread-seconds idle of 452 s of work at 4 threads, 55 of 454 at 19 | no |
| The order against the other maps, and a tail | The first 16 maps with their comparisons, 500 seeds: no idle time at 4 threads before the change or after it | no |

The size of the gap: the run after the change had 3344 s x 4 threads less 9382 s, about 4000 thread-seconds, without processor time; the run before it had about 1300. The code explains almost none of the 4000 in what was replayed.

A sign that the wall times carry other load: the replay of the narrow pair gives 12 % less work at 1 thread and at 2. The real pair gave 29 % and 14 %. The cut hands out nearly the same steps at both, so the 29 % cannot come from the cut alone; my own single runs were beside other sessions.

## What the replay gives

Wall in seconds, before and after, first 16 maps, 500 seeds. "Ideal" lets each thread work at full speed; "shared" uses the skill's own figure that threads together count about 3 times the work of one.

| Threads | Ideal | Shared |
|---|---|---|
| 1 | 3274 to 3100 | 3274 to 3100 |
| 2 | 1637 to 1550 | 2438 to 2308 |
| 4 | 819 to 775 (-5 %) | 1614 to 1528 (-5 %) |
| 19 | 184 to 184 (0) | 971 to 927 (-5 %) |

- These maps lose only 5 % of their work, against 22 % of processor time in the full run, so more of the saving must stand in the later maps.
- **At 4 threads, full run:** with threads as busy as in the run before the change (3.6 of 4), 9382 s would take about 2600 s against 3317 s, about -22 %. This is arithmetic, not a measurement.
- **At 19 threads, full run:** not predicted. In the replay the wall ends with the chain of maps, and the comparisons only fill gaps that are there anyway. So between nothing and a few per cent on the replayed maps; the processor time is still freed for other sessions.

## Why no mend

Within To do 4 only the comparison with the opener may be cut. At 4 threads it leaves nothing idle to win back, and at 19 the wall is set by work the tables need. A shorter chain would mean changing how a map waits for the maps before it, which is another task. I also saw no step size or order that would do better: the counted share is already the same at 19 calls at once as at one.

## If it has to be settled

One cheap way needs no quiet computer: count in the pool, in a scratch copy, how long each worker has no chunk, during one run at 4 threads. Near zero proves load; a large number proves me wrong and shows the place. I did not run it, because the invariant measurement had begun. The other way is to repeat the pair with nothing beside it.

For the request, what can be said today: identical files, 22 % less processor time, no shorter wall in the one pair measured, with a load beside it that varied. The criterion of 20 % shorter is not met; the task lets the cycle go on with both times stated.

## Limits

- Costs come from 20 seeds repeated to 500, on one thread of a computer in use; they are weights, not times.
- Maps 17 to 22 were recorded for their stocks alone, on 10 seeds, with no comparisons. Maps 23 to 29 were not recorded: that would have been a full progression, or many more minutes beside your measurement.
- The replay leaves out the work of the main thread.
- My two recordings ran one process each, about 9 and 20 minutes, partly beside the start of the invariant measurement. I ended the second myself.

## Kept beside this report

`diagnosis-record.mjs` (records), `diagnosis-replay.mjs` (replays: costs file, seeds, number of maps or 0), `diagnosis-alone.mjs`, `diagnosis-transfer.mjs`, and the data `diagnosis-costs.jsonl` and `diagnosis-stock.jsonl`; all run from the root of the tree. `.runs/author/` is removed; no worktree was made.

- **Unread material:** none
- **Searches not found or unclear:** what else ran on the computer during the two full measurements
