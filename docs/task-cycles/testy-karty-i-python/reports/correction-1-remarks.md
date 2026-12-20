Uwagi doradcy dnia w imieniu Mariusza

Fix or let through:

1. The mutation testing tool not run over the moved tests (Checks, 6) — **no task, no run in this request.** It goes as point 9 into the queued task of group C (`zadanie_loop2_podzial_game_i_run`, the split of `game.ts` and `run.ts`): before the split, StrykerJS runs over `game.ts` and `run.ts` with the Node tests, the 23 moved ones among them, and a test that lets a mutant through in the moved code is strengthened before the cut. That task needs those tests as its safety net anyway.
2. Findings left unfixed (Minor findings 1 to 5; Findings outside the task's scope) — **fix in this request:**
   - measure the two tests on the base and on the finished tree on this computer, one file at a time, nothing else running: the memory peak of the saved-game state test (about 2 GiB on the finished tree) and the time of the container test (116 s against 16 s). If the change made either worse, fix the cause in this request; if not, say so in the description with the numbers of both trees;
   - correct the inexact comments and the test name (Minor findings 1 to 5).
3. The full local run of 19 minutes (Checks, 3) — **let through**, no task. It is well under the 30-minute limit and nothing breaks; this request already cut it from 26 minutes.

