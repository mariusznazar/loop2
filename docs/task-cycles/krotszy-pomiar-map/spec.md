# Spec — loop2: krótszy pomiar trudności map

- Task: `.runs/task-cycles/krotszy-pomiar-map/task.md`
- Open choice: the grain of a saved record and the names of the two flags; how the fingerprint leaves out map data that lives in code; what the fingerprint cannot cover; whether a change of comments invalidates; whether the comparison with the opener may take the main table's result.

## Intent

The mode `progression` answers the same question with less work. By default it stops counting a program on a map once the program can no longer match the best one, and with a directory of saved results it takes from it every map run whose inputs did not change. A full measurement stays, behind a flag, as the check of the quick one. A saved result taken wrongly gives no symptom, so wherever soundness and reuse pull apart, this spec takes soundness.

## Goals and non-goals

Goals:

- the quick measurement as the default, with the same second table, sentence on the stocks, line of the rules and best rows as the full one;
- the full measurement behind `--full`, with today's tables and two fingerprints under them;
- saved results behind `--saved <dir>`, shared by all worktrees;
- the rules of when each is run, in the instruction files;
- last and on its own, the stock runs cut short (point 9 of *To do*).

Non-goals: which programs are candidates of a map (D-438 stays); `check-map` and the other modes; the numbers of the maps, the programs and the conditions; tracking which functions of the game a run executed (rejected in question 3 of the task); a command that cleans the directory of saved results; any change of the game's code. The simulation is not touched.

## Constraints

- The second table, the sentence on the stocks, the line of the rules and each best row are the same to the character in the three kinds of measurement, on any number of threads (`balance-instrument-threads`).
- Only `balance/cli.mjs` writes a file or makes a directory (`balance-instrument-file-writes`); nothing reads the clock or draws outside the seed (`balance-instrument-repeatability`).
- `runSeeds`, `stockAttempts` and `fedAttempts`, the functions the workers call, already get what they count from as plain data: the program's content, the skills, the gear, the chest and, for a stock, the candidate with its feed. `stockAttempts` is given the whole candidate and reads only its map, its program and its passive branches. Beside those arguments they read the game's code and tables.
- `src/browser/sim/data/maps.ts` holds the rows of the maps and also the code that composes the rungs; D-465 names that file as the place of that code, and a test quotes it. The simulation imports from it, as a value, only `MAPS`.
- Two readers of the game look at maps other than the one played, on every start of a run: `allowedResources` and `resourceTargets` take the set of the resources that lie on any map. The instrument's `existsOnMap` reads the order of the maps and the figures.
- `bestOf` compares shares rounded to a tenth of a percent, not counts of solved seeds.
- A file outside `tests/` holds at most 800 lines of code (D-425); `balance/progression.mjs` holds about 720 and `balance/cli.mjs` about 650.

## Decisions

### 1. Flags

`--full` is a switch: the full measurement. `--saved <dir>` names the directory of saved results. Both belong to `progression` alone. Both together are refused with a sentence for the person before anything is counted; a `--saved` path that is a file, or that cannot be made a directory, is refused the same way. Without `--saved` the instrument saves nothing and takes nothing from disk.

Rejected: a choice of kind with a value (`--measure quick|full`) — a longer flag for two states; a default directory — D-429 lets the instrument write only where a flag names. Cost if wrong: a rename.

### 2. The unit of counting and saving is a line

A **line** is all that one start gives: one kind of chunk with one set of arguments, less the seeds or the take list. A line of map runs holds a result per seed. A line of stock runs of one candidate holds an attempt per take list. A line of a fed attempt holds an attempt per take list, its own items being part of the start.

One saved record is one line, in one file named by the line's key. It may hold only some of the seeds, those counted so far; each entry stands under its own seed or list, so an entry never stands for another one, and a later measurement adds what it lacks. This is what lets a program that dropped out after 60 seeds drop out again from the record, with no run (decision 9, *Saved entries come first*).

A result of a map run is cut, when it is counted, to what the quick measurement reads: the outcome, the minute, the cause and the practice. The quick measurement reads the cut result also without `--saved`, so both ways go through the same data.

Everything derived from the lines — which program is best, the medians, the practice a map pays, the choice among stock attempts, the three conditions — is computed anew each time and never saved.

Rejected:

- a record per map with its summary — one changed or added program throws away the map for all of its programs, against point 5 of *To do*, and derived values would be saved;
- a record per program with its complete result only — the programs that dropped out would play again in every measurement, on Martwa strefa III about 20 thousand runs;
- a file per seed — hundreds of thousands of files.

Cost if wrong: more files and disk than needed; the key and the soundness do not depend on the grain.

### 3. What the key covers

The key is a digest of all of the following, and two starts with the same key are the same start:

1. **Code of the game**: the bytes of every built file that the chunk functions load, import after import, starting from the files that define them, less the data of the maps as decision 4 gives.
2. **Code of the instrument**: the bytes of every code file of `balance/`, and the version of Node.js it runs on. All the files and not only the ones a run needs: a simpler rule that errs towards counting.
3. **Data of the game after the overlays**: the values of every table an overlay can change, other than the maps. Tables no overlay reaches are covered by the code.
4. **The maps played**: the whole data, after the overlays, of each map the line makes runs on — the measured map, or the candidate and, in a fed attempt, its supplier — and the identifiers of the maps that open each of them one after another. A rung is taken as composed, so a change of its opener's numbers reaches it.
5. **One fact of all the maps together**: the set of the resources that lie on any map.
6. **The start**: the arguments of the chunk whole, less its seeds or take lists. A chunk is therefore given only what its function reads, so that the key holds neither less nor more:
   - map runs: the map, the program's content, the skills with practice and ranks, the gear, the chest and the pieces of both;
   - stock runs of one candidate: its map, its program's content and passive branches, the practice, the caller's gear and the bound of runs — not its feed, nor the gear and enchantments its program names;
   - a fed attempt: the same, and the candidate's gear, enchantments and standing craftsman's things (decision 5), its feed (the supplier's map, program and branches, and the target of a fill) and the own items.

The seeds are covered by each result standing under its seed.

Values are turned to text without sorting, since the order of the entries can matter to the game. A value that is not plain data — a function, an accessor, an object of a class, a number JSON cannot give back — has no text; the line then has no key.

The list of files loaded comes from esbuild, which the same npm command has just used for the build (D-263): it is asked for the list of inputs of a bundle, with nothing written. Three kinds of file may stand in the list: the built simulation, the instrument, and `tests/sim/reference-programs.mjs`, each hashed whole but for the case of decision 4. Any other file or package in it, and a warning or an error of the listing, means that no line has a key.

Rejected: importing patterns read from the text by an expression of our own — a missed form of import is a silent hole; hashing all 99 files of the simulation — sound, but a change of code that no run loads would throw everything away; the commit as the key — a dirty tree has the same commit; the declaration of an author — refused by question 3 of the task.

### 4. Map data that lives in code

`data/maps.js` is left out of the digest of the code, and the maps enter by value, as decision 3 gives, only while this holds, checked at every start of a measurement: every file in the list of loaded files that imports `data/maps.js` imports from it the one name `MAPS`, and `MAPS` is plain data. Then no function of that file can run after it has loaded, and what its code did while loading is in the values. Where the check fails — another name, a namespace import, a re-export, a function inside the data — the file is hashed as code: every change of a map then throws everything away, which is slow and never wrong.

The reference programs reach the chunk functions as arguments. For this to be true of their code too, what reads `tests/sim/reference-programs.mjs` leaves `balance/character.mjs` for a file that the chunk functions do not load. While that file does stand in the list, as it does today and may in an earlier piece of this change, lines have keys, and the file is hashed whole as code: a change of any program then throws everything away, which is slow and never wrong.

Rejected: moving the rows or the composing code of the rungs to a file of their own — it changes the simulation, D-465, the test that quotes it and the path the skills name, and collides with the coming maps, for no gain in soundness; cutting the rows out of the file's text — it rests on the layout of the text.

### 5. What a run reads of other maps

A key that names only the maps played is right only if a run reads nothing more. This is watched, not assumed. While a chunk is counted for a line that may be saved, each map that is not played stands behind a **watch**: a read of the identifiers of its resources, or of the opener of a map in the chain of openers, passes; a read of any other field, or a read the key does not cover, passes too, with the true value, and marks the chunk. A marked result is right, is used in this measurement, and is never saved.

A mark belongs to everything counted from the marked state. Where a line is counted in steps that hand a state on (decision 12), the mark goes with the state: no entry that ends in the marked step or after it is saved, a given-up list among them. Entries settled in earlier, unmarked steps may be. A value derived from a marked result that enters the start of another line needs no mark, since that line's key holds the value itself.

So that the fed attempts are not marked, whether the craftsman's things stand on the candidate's map is settled by the caller, where the order of the maps is known, and goes to the chunk as part of the candidate.

The full measurement counts without the watch, which makes it an independent check.

Rejected: the data of all the maps in every key — one changed map would throw everything away, against the acceptance criteria; a list of known readers kept by hand — a new reader makes no symptom.

### 6. What the fingerprint cannot cover

Counted anew: a line with no key (decision 3), and a marked chunk (decision 5).

Four things remain that no check at run time sees. The skill names them:

- code of the game that computes a value from `MAPS` while it loads and keeps it, or that reads only the list or the number of the maps, without a field of any. No code of a run does either today. A test of the balance part reads the loaded files and fails when one does;
- code that takes from another map's resources more than the set, such as which map a resource lies on. The fact in the key is the set alone, so the review of a change of the simulation holds this one;
- a build made in the same worktree while a measurement starts;
- a person who edits a record and its digest by hand.

The nightly full measurement stands behind all four.

### 7. Comments

A change of comments alone invalidates, since the bytes of the files are hashed. Rejected: stripping comments before hashing — it adds a transformation whose fault would be silent, for a gain nobody has measured. Cost: a merge that changes only comments of loaded code costs one quick measurement without records.

### 8. The comparison with the opener shares lines

In the quick measurement the comparison may take the results of the main table, and the other way round, exactly when the lines have the same key material: the same map, program content, skills, gear and chest. No special rule is needed, since both ask for the same line; it holds without `--saved` too, within one measurement, and a seed already being counted is waited for, not counted twice. The full measurement does not share: it counts as today.

### 9. Choosing the best program

On a map only the programs that count on it play (D-438), and with `--thing-program` the thing program too, whatever map it is written for.

- A program stops when the share it would have after solving every seed left is smaller than the share the best one has already. Both are the rounded shares that `bestOf` compares, not counts: with more than 1000 seeds two counts can round to one share, and a program stopped by its count could have won on the minutes. A program that can still draw plays on.
- At the end the best is chosen by today's `bestOf` among the programs with every seed counted. So the best one always has every seed, and a map nobody solves is counted whole, with no rule of its own.
- With the comparison of a wall there are two contests on the same lines: among all the counting programs, and among those allowed in the row without the thing. The thing program is counted on every seed.
- The program to play first is the best one of the last measurement of that map in `--saved`; else the first in the list of those written for the map; else the best of the map that opens it; else the first in the list. Its seeds are handed out before the others'. The others follow in the order `balance/best-share.mjs` gives today, each with at least one step, so a program that cannot be run still ends the measurement with its error.
- The best program of the last measurement of a map is kept in the same directory as a hint, not as a result: it has no fingerprint, an unknown name in it is passed over, and a wrong one costs time alone.

The comparison with the opener needs only a best share, and keeps today's rule of stopping.

**Saved entries come first.** Every contest — the main one, the one of the row without the thing and the one of the opener — first takes in all the entries its lines already hold for its seeds, from the records and from this measurement, and only then chooses what to count. A program that holds an entry has had its first step; the order of play concerns only what is still missing. So a contest over the records of a finished measurement with the same inputs and flags asks for nothing, on any number of threads: the best program holds every seed, and each other one either holds every seed too or can no longer match it, or, for the opener, pass it. Without this rule a rerun can count new seeds, because which seeds were counted depends on the order in which the answers came.

A map's stocks are brought out together, as today, for the programs that play on it and for those that play on a requested map it opens, since that comparison uses the stock of the opener's list also for a program written after the opener.

### 10. What is printed

Quick: the first table has one row per map, the best program's. With `--thing-program` the two rows of each wall stand in the third table, as today, and not in the first. The line of the enchanted things names the rows shown in the first and the third table, each once. Everything else is as today.

Full: today's text, and under all of it two lines, each with a fingerprint: one of the game — its code, all the tables and all the maps in their order after the overlays, the reference programs measured with their maps and needs, and the resolved choice of maps, programs, seeds, tuning seeds, gear, thing program and holders — and one of the instrument, as point 2 of decision 3. The number of threads is in neither.

Both are settled before the counting starts, each on its own. Where one cannot be made — for the game, the cases in which no line has a key by decision 3, or a value among those listed above that is not plain data; for the instrument, a file of its code that cannot be read — its line says in words that there is no fingerprint, for what reason, and that this file cannot serve as the "before" of a rebuild. The measurement goes on and its tables stand; nothing partial is ever printed as a fingerprint. The skill says that two such lines are no agreement, even when they read alike.

The quick measurement writes the same two lines on standard error before it counts, the words in place of a missing fingerprint included. Without this the check of point 6 of *To do* would cost what it is to save: an agent could learn the fingerprints of its base only by a full measurement of it.

With `--saved`, one line on standard error says how many map runs and how many stock attempts were taken from the records, how many were counted, and how many of the counted ones could not be saved. The second measurement of an unchanged tree with the same flags shows nothing counted, whatever the number of threads of either, as long as nothing was unsaved; a number of unsaved ones above zero is a sign that the game began to read something new.

### 11. The directory of saved results

- A record holds its key, its entries and a digest of itself. One that cannot be read, does not parse, carries another key or fails its digest counts as absent, and the line is counted and written anew.
- A record is written whole beside its place and then renamed onto it, so a reader never meets half of one. Two measurements that write one line both write right results, and the later one stands; what the earlier one had more of is counted again some day.
- A line is written when the map or the comparison that asked for it is done, with every entry it holds by then, and again when a later asker added to it, so a measurement that was stopped leaves what it counted.
- A write that fails ends the command with its error, as any failure (D-252). The records written before it stay, so the repeat is short.
- Nothing is ever deleted by the instrument. Records of old code stay until a person or an agent deletes the directory, which is always safe.

The shared place is under the ignored `.runs/` of the main checkout, not of a worktree: `.runs/pomiary/saved/` for the records and `.runs/pomiary/full/` for the files of full measurements, each named with its commit. The skill names it that way, with how to find the main checkout from a worktree.

### 12. Stock runs cut short — the last piece, revertible alone

A line of stock runs of a candidate is counted in short steps, its state handed back as data between them, with the mark of decision 5 where a step or one before it was marked. Before the first step every saved entry of all the candidates is taken in, and before each step the line learns the fewest runs of a complete attempt found so far for each list, the saved ones among them. A list is given up on this candidate once as many runs are made and the chest does not hold it: it needs at least one run more, so it loses whatever the order of the candidates, and a draw is never cut. While no candidate completes a list, nothing is cut, so the choice of the nearest attempt and of the fed attempts sees what it sees today.

A given-up list is saved as "not within so many runs", and is used only where the limit now is no larger. How many runs were made before the cut may depend on the threads; the stock does not. The rule serves the quick and the full measurement alike.

It is one commit or an unbroken run of commits after everything else, and no earlier piece knows of it. Reverting it changes the code of the instrument, so no record of either version is taken by the other.

Rejected: telling a running chunk the limit through shared memory — a second way of talking to the threads for a small gain; running the likely best candidate alone first — it puts the threads in line behind one.

### 13. Units

| Unit | What it does | Depends on |
|---|---|---|
| Fingerprint (new file of `balance/`) | Gives the code part, the data part, the key of a line and the two printed fingerprints; says when there is no key. Takes the root of the tree to read, so a test can give it a changed copy | esbuild, the tables, the reference programs |
| Watch over the maps (new) | Counts a chunk with the maps not played watched, and says whether it was marked. Works after the overlays are laid, in a worker and in the main thread, and leaves the table as it was | the table of maps |
| Lines (new) | Says which entries of a line are already there, counting nothing; gives the results of a line for some seeds or lists, from this measurement, from the records or by counting; keeps the numbers of the line on standard error. Reads records; hands what is to be written to a function it is given | fingerprint, watch, the counting functions |
| Contest (grown from `balance/best-share.mjs`) | Is given, before it chooses anything, the entries each program already holds; then chooses whom to count next and stops those that cannot match; serves the best share and the best program | none of the above; the measurement hands it the entries and a way to ask for more |
| Measurement (`balance/progression.mjs`) | Builds characters and derives the result, as today; quick or full | contest, lines |
| Text of the result (moved out of `balance/progression.mjs`) | The tables, sentences and lines | the result alone |
| Command line (`balance/cli.mjs`) | The flags, their refusals, making the directory and writing | all |

### 14. Checks the change must pass

- The three kinds of measurement on one tree of overlay maps give the same second table, sentence, line of the rules and best rows; cases with a draw on the share, with shares that round alike, with a map nobody solves, and with a wall and its thing. One and several threads give the same.
- With records: a second measurement counts nothing, also where the first ran on few threads and the second on many; the contests are tested for this with answers that come in another order. One changed number of a map, of a program and of the starting character each invalidates exactly the lines that use it, with those of later maps whose character changed, and no other; a changed program of a supplier, or changed gear or enchantment of a candidate's program, leaves the candidate's stock runs from an empty chest in use where its practice and program stay. A changed byte in a loaded file of the game invalidates every line; one in a file no run loads invalidates none.
- A damaged, cut, renamed and foreign record each count as absent.
- An importer of `data/maps.js` with another name makes the file count as code. The file of the reference programs in the list of loaded files leaves lines their keys, and a change of any program then changes all of them; a file of another kind in the list leaves no line a key. The finished change has the file of the programs out of the list. A chunk that reads a field of a map not played is marked and not saved, with a right result. With the piece of decision 12: a line whose first step is marked and whose later steps are not saves nothing from that step on; a stock measured again from complete records counts nothing.
- A full measurement whose game fingerprint cannot be made prints its tables and says so in that line, with the instrument's fingerprint beside it.
- `--full` with `--saved` is refused before counting; `--full` and a run without `--saved` touch no directory.
- On the real maps: full before and after the change identical in their tables; quick without records against the instrument before the change, for the 60 % of processor time, before the piece of decision 12 is added; quick with complete records, with nothing counted and nothing unsaved.

Existing tests that expect a row for every program ask for the full measurement; that is a changed requirement (the new decision D-980), not a weakened check.

## Foundation entries

- New decision, D-980: the quick and the full measurement of `progression` — a program stops only when it can no longer match the best, the first table shows the best program alone, and the full one counts everything, takes no record and writes none.
- New decision, D-981: when a saved result may be taken — only with the same fingerprint of the game's loaded code, the instrument's code, the data, the program, the seed and the starting character; what the fingerprint does not cover is counted anew.
- Changed decision D-477: one sentence on a manual-run attempt given up once it needs more runs than the best complete one, the stock staying the same. It comes with the piece of decision 12 and goes with it.
- New environment fact: esbuild's metafile lists the input files of a bundle, on which decision 3 rests.
- Unchanged, and to be compared by the review: D-429, D-438, D-448, D-468, D-483, D-488, D-794 and the four invariants of the instrument.
- Part map: no new pattern, since new files stand in `balance/` and `tests/balance/`.

Not of the foundation, in the same change: both copies of the skill `loop2-balance`, `AGENTS.md`, `guidelines/coding-simulation-module.md` (points 7 and 8 of *To do*), and the table of files in `guidelines/coding-balance-instrument.md`.

## Left to the maker

- The names of the new files and functions, the digest, the form of a record and of the hint, and the wording of every message.
- The size of a step of map runs and of stock runs, and how the watch is laid on the table.
- How the lines, which take part of their work from records, sit between the measurement and the pool of threads, with today's ranks kept.
- How the test of decision 6 reads the loaded files.
- The order of the pieces, but that the piece of decision 12 is the last and the 60 % is measured before it.
