FAIL 12b1d46cb9b70d330f7f66e3367b7866cf1540fe

# Review of slice 1 and the plan's Foundation entries, range b36ae9aa2..12b1d46cb

The move of the code is clean: nothing blocks in it. The one blocking finding is in the foundation
commit 9e65fe75c.

## Important (1, blocking)

1. **D-447: the new binding part about the tutorial has no test, no pair and no mention that it is
   unchecked (WAY-419).** `foundations/decisions.md:5246` adds „It … is not … one at which the steps
   of D-520 stand” and *Relations* adds `narrows D-520`. *Verification* (`decisions.md:5251` and the
   lines under it) names unchecked only „how a character whose earning loop waits looks”, the place of
   the header button and the line after a stop. Whether the tutorial's steps stand at a waiting
   character is not how the character looks. Neither new pair covers it (they speak of the frame, the
   dot, „Zatrzymaj”, the work line and „Wybierz mapę →”). D-520 is unchanged and its `tests:` text
   speaks of „a character … at the camp”, a term this range widens to the waiting character, so a
   reader takes the opposite behaviour for tested. A change that starts the steps at a waiting
   character would be seen by nothing here. Fix: name the part in D-447's *Verification* (for example
   „… or that no step of D-520 stands at it”), or add it to the pair.

## Minor (6)

1. **D-179, complies example says the loop does not start.** `decisions.md:10318`: „with a flint
   missing of three things listed, the earning loop not starting”. The same range makes D-243 say the
   loop starts with waiting. What is meant is that no map run starts.
2. **D-244, „takes from the chest or wears”.** `decisions.md:10814`. The task (point 7) means a thing
   the rule takes or wears out („bierze ją ze skrzynki albo ją zużywa”). The same range uses „what the
   character wears” in D-179 for gear put on, so „wears” reads as „has on”. „or wears out” fixes it.
3. **D-246, the Rationale now says less than the task needs.** `decisions.md:10935`: each character's
   chest change is added up from what it took and brought „at the ends of its map runs”. Task point 13
   counts in „skrzynka: …” also the things taken at a start after a wait, which has no end of a map run
   beside it (task, Context, the line on `catchUpPart`). No binding sentence or pair says so; the
   return step or Slice 7 or 19 should correct the sentence.
4. **D-246, the format of the time waited.** `decisions.md:10907` says only „says how long”. Task
   point 9 binds „minutes below an hour, whole hours rounded down” for the report too („tak samo w
   raporcie”); D-244 carries it for the card only. The pair shows „3 godz.” alone. D-246 is at its
   word limit, so a reference to D-244's form is the cheap fix.
5. **`textKeys` is now an exported helper of the closing file** that checks object type and own keys
   (`src/browser/sim/carried-closing.ts:38`), and the reader imports it from there.
   `guidelines/coding.md`, „Checking a document from outside”, puts such a check in
   `document-checks.ts`. The function existed before the move; the export is new.
6. **Header comment of `carried-closing.ts` (lines 1-4).** „The reader of saved game states
   (`carried-save.ts`)” reads as the loader of current saves (`saved-game.ts`); `carried-save.ts`
   reads older versions. „takes this part out” also tells the history of the file, which the comment
   rule of `guidelines/coding.md` excludes.

## Verified

- The move: a line-multiset comparison of the base `carried-save.ts` with the two head files shows
  only `export` keywords, the imports, the header comment and `Part` written as `"run" | "loops"`.
  Function bodies are unchanged, so crafted input at the reader meets the same code as before. No
  re-export; `carried-closing.ts` imports nothing from `carried-save.ts`.
- The new file stands in both guideline tables, the testing table and the part map. A search for
  `carried-outings` and `carried-*` found no further list of the reader's files.
- The projected texts of D-179, D-239, D-241 and „at the camp” match the handoff's quotes of the task
  and the lines of the definition file. The sentences of D-439 and D-440 match the task.
- The test files of the range change only `decision:` comment lines of D-241 (every added or
  removed line of `tests/` holds `decision: D-241`); no invariant test is changed.

## Declined to judge (out of scope)

- D-1022's number: the foundation report says another branch holds it. `origin/main` holds no D-1022;
  the renumbering belongs to the step before the request.
- Task point 5 „Przejście liczy się od następnej minuty” is in no entry. It is no row of the plan's
  Foundation entries, and plan.md carries the timing in its slices.
- The identical `sweep` proof for a move in the simulation (`guidelines/coding-simulation-module.md`,
  opening section) was not run by the executor or by me: it is not among the slice's checks and
  belongs before the merge. It stays unchecked.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run build` (through `heavy.py`) | 0 | built |
| `node --test --test-concurrency=2` on the six files the slice names | 0 | 187 tests, 187 pass |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` | 0 | 2 tests OK |
| the same with `-p test_guideline_tables.py` | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/task-cycle/handoff_rows_check.py` on this handoff | 0 | no row with words missing |

The build and tests ran in the reviewed worktree; they write only ignored output (`dist/`). The full
suite was not run, by the handoff. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: the whole diff of the range by changed segments, with D-241, D-244,
  D-246 and D-520 whole and the *Verification* and *Rationale* of D-179 and D-460 — to judge the
  foundation entries. D-520 because D-447 narrows it.
- Searches over `foundations/decisions.md` for other sentences on a map run of an earning loop, and
  the passage around line 12860 (the sentence of ranks).
- `tests/`: the `decision:` lines of the ten entries whose `tests:` text left *Verification* (each has
  at least three; bodies not compared).
- `plan.md`: searched for the report and next-minute timing, to tell a gap of an entry from one of the
  plan.

## Working copies

`.runs/review-slice1/` in the worktree (base copy of `carried-save.ts`, two small scripts, diffs and
logs). Removed.

## Unread material

- The diff of `foundations/decisions.md` was read as changed segments with about 110 characters of
  context on each side, not as whole entries, save those named above.
- The diff of the six test files was read in part (its start) and filtered for lines other than the
  D-241 comment, of which there are none.
- `task.md`, the named guideline files, the two reports and the new source file: read whole. Of
  `carried-save.ts` only the comparison against the base. Of the invariants `function-and-file-size`
  and `saved-game-reader` and the decisions D-425, D-206 and D-546 of the slice's *Read*: not opened
  apart from D-546's changed lines; the moved code is unchanged and the size test ran.
- The definition file: only the lines a search for the four projected entries returned, long lines
  cut.

## Searches not found or unclear

- `.the-way/elements/decision/template.md` is not at that path; the form of *Verification* was judged
  by the review method's own rules.
