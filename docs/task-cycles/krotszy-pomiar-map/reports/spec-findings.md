# Findings of the spec's review, in the reviewer's words


### 1. The contest does not know which seeds are saved, so "a second measurement counts nothing" is not guaranteed

- Spec: decision 2 (a program that dropped out "drops out again from the record, with no run"), decision 10 ("The second measurement of an unchanged tree should show nothing counted"), decision 14 (the check for it), against decisions 8 and 9 and the unit table of decision 13, where the contest depends on "none of the above" and picks whom to count next without being told what the records hold. The comparison with the opener "keeps today's rule of stopping".
- What goes wrong: which seeds are counted depends on the threads and on the order the answers arrive. A rerun can hand a losing program a step the first run never gave it, before the winner's saved seeds are in.
- Evidence: `spec-review-rerun-probe.mjs` beside this report runs today's `bestShareOf` over made-up programs, records the first run and answers saved seeds at once in the rerun. Output in `spec-review-rerun-probe.txt`: first run with `atOnce` 19 and rerun with 19, 7 of 60 reruns counted new seeds; first 4 and rerun 19, 31 of 60 did (810 seeds); 1/1, 4/4 and 19/4, none. The default number of threads follows the free memory (D-483), so 4 then 19 is an ordinary case.
- Decision 9 plays the hinted program first in the main table, which lowers the risk there but does not state the guarantee; the opener comparison has no such order.
- Why it matters: the test of decision 14 would fail now and then, and the timing "with complete records" (point 8 of *To do*) would not be one.
- Needed: say that each contest, the main one and that of the opener, first takes every saved entry of its lines and only then chooses what to count. With all entries of a finished run in, the best share is known and no other program can reach past it, so nothing is asked for. The interface between lines and contest has to carry that.

### 2. The key takes the chunk's arguments whole, so stock lines are thrown away by things they do not use

- Spec: decision 3, point 6 ("the arguments of the chunk whole", and *Constraints*: "for a stock, the candidate with its feed"), against decision 14 ("invalidates exactly the lines that use it … and no other") and the task: point 5 of *To do* ("zmiana jednej mapy albo jednego programu nie unieważnia zapisów, które z nich nie korzystają") and the fourth acceptance criterion.
- Code: `stockSteps` in `balance/stock.mjs:302-305` gives `stockAttempts` the whole candidate: `mapId`, `program`, `branches`, `gear`, `enchanted`, `feed`. `stockAttempts` (`balance/stock.mjs:89-111`, with `stockState`, 59-67) reads only `mapId`, `program` and `branches`. `feed` holds the content of the supplier's best program and a target cut from the candidate's own stock.
- What goes wrong: a change of the supplier's program, or of the gear or enchantment the candidate's program names, throws away the candidate's one-map stock line, which uses neither. The same start also gets two keys.
- Needed: say that the start of a line holds only what its counting function reads: for one-map stock runs without the feed, the gear and the enchantments of the candidate; for a fed attempt, with them. Or say that the chunk gets only those.

### 3. With the stock runs cut in steps, a mark can be lost between two steps

- Spec: decision 5 marks a chunk and saves no marked result; decision 12 counts a line of stock runs in several steps, "its state handed back as data between them".
- What goes wrong: a step that read another map is marked, and hands its state on. The next step starts from that state, may read nothing uncovered itself, is unmarked, and its attempt is saved, though it rests on the uncovered read. This is the silent wrong record the spec sets out to prevent, and the full measurement at night would be the only guard.
- Needed: say that a mark belongs to the line from that step on and travels with the state, so nothing counted after it is saved.

### 4. Decisions 3 and 4 disagree on `tests/sim/reference-programs.mjs` in the list of loaded files

- Decision 3: "an import that is not a file of the built simulation or of the instrument, means that no line has a key."
- Decision 4: "Should the file of the programs ever come back into the list of loaded files, the rule of decision 3 hashes it whole, so the measurement slows down and does not lie."
- The file is neither of the two kinds, so by decision 3 nothing is ever saved, while by decision 4 lines have keys that change with any program. Both are sound, but a test can hold only one, and the file is in the list today (`balance/character.mjs:20-23`, reached from `balance/stock.mjs`), so an intermediate piece meets the case.
- Needed: one of the two.

### 5. What the full measurement prints where the fingerprint cannot be made

- Decision 3 gives cases with no key: a warning or error of the file listing, a foreign import, a value that is not plain data. Decision 10 has the full measurement always print two fingerprints, and the quick one write them on standard error. Nothing says what stands there in those cases.
- Why it matters: an agent compares these two lines to take an old full measurement as the "before" of a rebuild (points 6 and 7 of *To do*). A fingerprint made of what could be read would agree where the game differs; ending the command would lose a measurement of an hour if it came at the end.
- Needed: say it, for instance a line that no fingerprint could be made and that the file cannot serve as a "before", settled before the counting starts.

