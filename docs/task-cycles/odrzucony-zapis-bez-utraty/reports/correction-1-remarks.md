Uwagi doradcy dnia w imieniu Mariusza

Fix or let through:

1. Screen-reader label "stopnie 3 z 2" on the screen Postać (Minor findings, 1) — **fix in this request.** The label of the branch tile reads the rank the same way the dots read it: a rank above the number of prices of its branch is read as full (for example "stopnie 2 z 2"), with a test for such a rank. Reason: a wrong value shown to the player is a defect, and the fix is small.
2. An untouched program condition matched by kind and number, not by position (Minor findings, 2) — **let through**, no task. It admits no value the program does not already hold.
3. The full tests take 25 minutes (Checks, 3) — **let through**, no task. Shortening the local gate is already point 5 of the task of group B (`zadanie_loop2_testy_karty_i_python`); the measurement of this request was added to that task's context. The gate runner already runs folders side by side (D-406).

Also in this round: Minor findings 3 — rewrap the header comment line of `tests/sim/over-limit.test.mjs:14`.

