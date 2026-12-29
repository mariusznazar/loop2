# Handoff: review of the whole change

- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review the whole change of the task;
  you made none of it. Read-only.
- Range: b36ae9aa2..e9ed291ed.
- Frozen task, read whole: .runs/task-cycles/czekaj-na-komplet/task.md
- Plan: .runs/task-cycles/czekaj-na-komplet/plan.md (19 planned slices; 20 and 21 added for repeats the
  executors named). Spec: none. Pin not moved.
- You select the foundation and guidelines yourself, by the parts of the change (simulation,
  browser-view). Read guidelines/testing.md whole and list in your report the checks the product gives
  you.
- The saved game read from outside is a trust boundary; check crafted input there. No operation that
  cannot be undone.
- Settled in this cycle and binding: the missing-things sentence stands directly under the main button
  and „Wejdzie: …” does not stand then; point 15 (the button in sight at 1280 x 720) may stay as it is
  where only a rebuild of the card would do it - slice 14 measured 934 px and left the look; the
  catch-up limit of 5 s is for the two arrangements of the acceptance criteria.
- D-1022 is a new decision of this branch; its number will change at the merge with main (not your
  concern). main has moved (saved game 39 there): do not compare with it.

## Slices, their ranges and reviews

| Slice | Base | Class | Risk | Head | Mechanical check | Review |
|---|---|---|---|---|---|---|
| Foundation entries | b36ae9aa2 | the-way-stage, asked for opus | none | 9e65fe75c | foundation_check 0 errors; no place outside to settle but comments of Slice 16's files | judged with slice 1 |
| 1 | b36ae9aa2 | cheaper, worked on haiku | trust boundary | 12b1d46cb (fix daedc4d6c) | passed; testing.md row added on send-back | FAIL (D-447 Verification), fix daedc4d6c, PASS; 6 Minor and 3 out of scope in reports/review-slice1-report.md |
| 2 | daedc4d6c | cheaper, asked for haiku | none | 3678c6639 | passed; report was written into the main checkout's .runs and moved | judged by the whole-change review |
| 3 | 3678c6639 | same, asked for sonnet | trust boundary | b49f332a4 | passed; 157/157 and 256/256 focused | PASS b49f332a4, no findings (reports/review-slice3-report.md) |
| 4 | b49f332a4 | same, asked for sonnet | none | 9030ca7dc | passed; src/browser/sim/tutorial.ts changed outside Change (a refused send left a broken run), for the whole-change review | judged by the whole-change review |
| 5 | 9030ca7dc | strongest, asked for opus | none | b7d5a3fec | passed; camp-minutes.ts changed outside Change (stale satiety at the camp); Verification fields of D-179, D-241, D-243, D-453, D-460, D-546, D-1010 left for the return step | judged by the whole-change review |
| 6 | b7d5a3fec | strongest, asked for opus | none | 17adaad3d | passed; 197/197; did part of Slice 7 (things taken at a setting off counted in the report's chest change) | judged by the whole-change review |
| 7 | 17adaad3d | strongest, asked for opus | none | c8e45ed57 | passed; 140/140; catch-up 2.9-4.0 s median (max 4.6 s) in the task's two arrangements, limit 5 s | judged by the whole-change review |
| 8 | c8e45ed57 | same, asked for sonnet | trust boundary | e1c120f68 | passed; 157/157; D-546 Verification sentence left for the return step | PASS e1c120f68; 3 Minor, 1 out of scope (reports/review-slice8-report.md) |
| 9 | e1c120f68 | same, asked for sonnet | trust boundary | a75f4a3b5 | passed; 352/352 and 312/312 | PASS a75f4a3b5; 2 Minor (reports/review-slice9-report.md) |
| 10 | a75f4a3b5 | same, asked for sonnet | none | afdfc7abe | passed; 173/173; sweep of two programs with a take list identical to the base | judged by the whole-change review |
| 11 | afdfc7abe | same, asked for sonnet | none | a44bf54b8 | passed; 53/53 | judged by the whole-change review |
| 12 | a44bf54b8 | same (raised from cheaper), asked for sonnet | none | 958b90398 | passed; 91/91, walk in both layouts | judged by the whole-change review |
| 13 | 958b90398 | same, asked for sonnet | none | 13442fb01 | passed; 280/280, walk in both layouts; D-1022 Verification left for the return step | judged by the whole-change review |
| 14 | 13442fb01 | same, asked for sonnet | none | a5486c9c5 | passed; 99/99, walk passed except point 15: button bottom at 934 px (817 without the rule list), 820 px with the smallest tiles; look unchanged | judged by the whole-change review |
| 15 | a5486c9c5 | same, asked for sonnet | none | c630a00ce | passed; 308/308 and walk; styles.css, pick-samples.tsx, shared-controls.test.mjs, run-entry.ts (comment) changed outside Change; repeat with game.ts got slice 20; end window not re-measured when the sentence appears | judged by the whole-change review |
| 16 | c630a00ce | same, asked for sonnet | none | 50a6cf632 | passed; 158/158 and walk; headquarters.tsx comment given to slice 17, repeat in waited-things.ts to slice 20 | judged by the whole-change review |
| 17 | 50a6cf632 | same, asked for sonnet | none | c35754c7f | passed; 118/118 and walk 6/6; team-lines.ts untouched (slice 18 moves the screen Postać); waiting-character.test.mjs changed outside Change | judged by the whole-change review |
| 18 | c35754c7f | same (raised from cheaper), asked for sonnet | none | 107176e4f | passed; 91/91 and walk; repeat of the card's lines and unreachable loopLine branch got slice 21; on a phone „Zatrzymaj” stands below the waiting lines, for the review | judged by the whole-change review |
| 19 | 107176e4f | same, asked for sonnet | none | 0e7bf2f63 | passed; 67/67 and 106/106, walk; game-saver.ts and state-store.test.mjs changed outside Change; two concerns for the review (a loop stopped by death says nothing of waiting; setting off in the last minute counts as waited whole) | judged by the whole-change review |
| 20 | 0e7bf2f63 | cheaper, asked for haiku | none | 63a64d162 | passed; 75/75 | judged by the whole-change review |
| 21 | 63a64d162 | same, asked for sonnet | none | e9ed291ed | passed; 148/148 and walk identical before and after; waiting-block.css and index.html added outside Change | judged by the whole-change review |

The slices 2, 4-7 and 10-21 had no review of their own: judge them, and name for each blocking finding
the slice it comes from, or that it comes from none.

## Reports of the slices without a review (in .runs/task-cycles/czekaj-na-komplet/reports/)

executor-2-report.md, executor-4-report.md, executor-5-report.md, executor-6-report.md, executor-7-report.md, executor-10-report.md, executor-11-report.md, executor-12-report.md, executor-13-report.md, executor-14-report.md, executor-15-report.md, executor-16-report.md, executor-17-report.md, executor-18-report.md, executor-19-report.md, executor-20-report.md, executor-21-report.md

Also foundation-report.md (slice 1's review covered the foundation entries).

## Minor and out-of-scope findings of the slice reviews

### Slice 1: Minor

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
### Slice 1: Declined to judge

- D-1022's number: the foundation report says another branch holds it. `origin/main` holds no D-1022;
  the renumbering belongs to the step before the request.
- Task point 5 „Przejście liczy się od następnej minuty” is in no entry. It is no row of the plan's
  Foundation entries, and plan.md carries the timing in its slices.
- The identical `sweep` proof for a move in the simulation (`guidelines/coding-simulation-module.md`,
  opening section) was not run by the executor or by me: it is not among the slice's checks and
  belongs before the merge. It stays unchecked.
### Slice 3: Declined to judge

- `SAVED_GAME_VERSION` stays 38 while the shape of `TripPlan` changes, and the full document of the current version does not yet hold the key, against "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md` and D-206: out of this slice, Slice 9 of the plan raises the version, keeps the version 38 document and puts the switch into the current one. The branch must not be merged without it.
- The switch on the screen, „czeka na komplet” in the folded line and what the switch does to a start: later slices of the plan; nothing in this range can set it.
### Slice 8: Minor

**M1. D-546 *Verification* now says something that is not true.**
- Place: `foundations/decisions.md`, D-546, *Verification*: "No invariant and no test checks the closing of an earning loop that waits, ...".
- Wrong: `tests/sim/carried-waiting-loop.test.mjs` checks that closing for a carried game. It carries `decision: D-546 "An earning loop that waits ..."` and `invariant: saved-game-reader`.
- Why it matters: a reader of the entry would think this part has no test and would compare it by hand.
- Evidence: the test header, lines 1-4, and the entry. The range does not change the entry and the file is outside the slice's *Change*; the executor named it and no slice of the plan picks it up (no mention found in plan.md).

**M2. The tests do not hold two bounds of the new validation.**
- Place: `src/browser/sim/carried-closing.ts`, `readableWait`; `tests/sim/carried-waiting-loop.test.mjs`, the table of damaged waits.
- Wrong: no case has a negative or non-number `sinceMs`, and no case has the largest valid seed `0xffffffff`.
- Evidence: two mutants of the built file each left the new test file green: `finite(sinceMs, 0)` -> `finite(sinceMs)`, and `<= 0xffffffff` -> `< 0xffffffff`. The code itself is right: the probe shows `sinceMs: -1` named "Pętle" and seed `0xffffffff` with `sinceMs: 0` not named.
- Consequence if broken: only whether the notice names "Pętle".

**M3. The seed bound is written a second time.**
- Place: `carried-closing.ts`, `readableWait`: `count(ownField(waiting, "seed")) <= 0xffffffff`.
- Wrong: it repeats the private `uint32` of `src/browser/sim/saved-game.ts:245`, next to `count` and `finite`, which this function already imports from there.
- Why it matters: structure only; Slice 9 will read the same wait in the strict load, so the two readings can drift apart. `saved-game.ts` is outside this slice's *Change*.
### Slice 8: Declined to judge

- The strict load at this head (`saved-game.ts`, `earningLoop`) reads no `waiting`, so a document of the current version with a waiting loop is refused by it and goes to the reader. Out of scope: the plan gives the load to Slice 9.
### Slice 9: Minor

1. `guidelines/coding-saved-game.md:91-101` and `:296-298` — the guideline of the saved game does not say that an earning loop has two shapes.
   - What: the strict load now admits `run: null` with `waiting: { mapId, seed, sinceMs }` in place of the map run, only for a program with the switch and with no changed slots. The guideline names `waitForAll` and `waited` among the keys a document may leave out and never names `waiting`; its section on the map run after a load says the run of an earning loop "wraca trwający, bo dokument z zakończonym przebiegiem pętli to `shape`" and says nothing of a loop with no run.
   - Why: the paragraph reads as the full list of what may be absent ("każdy klucz obecny i żaden obcy (nieobowiązkowe są tylko ...)"), so a reader would take a loop without a run for a badly formed document. No later slice of the plan lists this file in its *Change* for this.
   - Evidence: `src/browser/sim/saved-game.ts` `earningLoop` and `loopWait`; the executor's report names the same gap.

2. `foundations/decisions.md`, D-241, *Verification* — "No invariant and no test checks an earning loop that waits in the game state." is no longer true.
   - What: `tests/sim/saved-game-waiting.test.mjs` checks it (a waiting loop survives a save and a load; a loop with neither run nor wait, and one with both, are refused) and one of its tests names D-241 in a `decision:` line.
   - Why: the entry tells a later reviewer that nothing holds this part. A correction for the return step.
### Slice 9: Declined to judge

- `readableWait` (`src/browser/sim/carried-closing.ts:85`) wants `sinceMs` of 0 or more while the strict load takes any safe integer: it is slice 8's code, outside this range; it matters only for a current-version document that is refused for another reason and holds a moment before 1970.
- The sentence above the team for a loop that waited, and the save when a loop sets off: slice 19 by the plan.

## Mismatches the mechanical checks passed on, and concerns for your judgment

- slice 4: src/browser/sim/tutorial.ts changed outside its Change.
- slice 5: camp-minutes.ts changed outside its Change.
- slice 15: styles.css, pick-samples.tsx, shared-controls.test.mjs, run-entry.ts changed outside its
  Change; the end window does not re-measure its height when the sentence under „Restart” appears.
- slice 17: tests/view/waiting-character.test.mjs changed outside its Change (slice 18 too).
- slice 18: on a phone „Zatrzymaj” stands below the waiting lines, not between the loop line and them.
- slice 19: the line of a loop stopped by death says nothing of its waiting; a loop that sets off in the
  last minute of an absence counts as one that waited the whole time; state-store.test.mjs and
  game-saver.ts changed outside its Change.
- slice 21: waiting-block.css and its link in index.html added outside its Change.
- Several Verification fields of the foundation still say no test checks what a test now checks
  (D-179, D-239, D-241, D-243, D-447, D-453, D-460, D-546, D-1010, D-1022): the return step corrects them.

## Common to every stage of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator; send
  questions back to it, never to the human, and never start the next stage.
- Worktree, work from its root and in no other checkout: the task's worktree
- Branch: task/czekaj-na-komplet; task base: b36ae9aa2; product git rules: commit explicit paths
  (never `git add -A`), English messages in the style of the existing commits
  (`type(scope): :gitmoji: text`), do not push. Never use `git stash`.
- Frozen task: .runs/task-cycles/czekaj-na-komplet/task.md ; plan: .runs/task-cycles/czekaj-na-komplet/plan.md
  (read only the sections and passages this handoff names, unless your method says to read whole).
- A trust boundary is touched by this task (the saved game read from outside); no operation that
  cannot be undone.
- Do not read cycle.md or other files of the record directory unless this handoff names them.
- Name of your directory for working copies: .runs/review-whole/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/review-whole-report.md - it is the input of the
  cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.

## This computer (three sessions work on it at once)

- Never run the full gate or `npm test`; only the focused checks named for you.
- Every test run uses at most 2 test processes (`--test-concurrency=2`; never `--free 10` with 6).
  Before any test run or build at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and any larger batch of tests run through the shared queue, in the
  background: `python the shared queue script of this computer -- <command>` (a build or a small
  focused run may go through it too). Wait for a result with a loop on the output, not a fixed sleep.
- A browser: one at a time, only with at least 6 GB free, headless (no window). Close it after.
- node_modules is installed in the worktree.

## Working copies (word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
