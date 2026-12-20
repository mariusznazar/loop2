PASS a6f5a050188ecb255337da3bbc898d7fa23cf8cb

# Review of Slice 18 — the game view hands the mark to the saver

Range: `4fef4e5765d35fcfb8a73b8a9f6e3dedbf839fe7..a6f5a050` (one commit, `a6f5a050`). `git rev-parse HEAD`
gives `a6f5a050188ecb255337da3bbc898d7fa23cf8cb`, which is the head I was given. I judged the slice
against the amended goal in `reports/executor-18-handoff.md`: the option `afterRefusedLoad` reaches
the saver through `createGameView` and the state store, and `keep()` carries `saver.marked()` along
with the kept state. I also judged it against row 5 of the task's *Settlements to record*, To do
point 1 (`task.md:29`) and D-206 as it stands at the head (`foundations/decisions.md:3946-4018`).

Counts: blocking 0 · Minor 2 · out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

**M-1. The doc comments of the kept field describe a consumer that does not exist yet at this head.**
Place: `src/browser/view/state-store.ts:26-30` ("so a game built from this kept state is marked until
one of its saves is answered saved") and `src/browser/view/game-view.ts:91-94` ("the mark stays
pending through a kept state (`keep`)").
What is wrong: at `a6f5a050`, `enter` in `src/browser/view/app.ts:286-297` builds the game from
`memory.kept` through `startFrom(memory.kept.document, memory.kept.revision, named)` and
`showGame(...)`, and passes no `afterRefusedLoad`. `showGame` (`app.ts:198-217`) gives
`createGameView` no `afterRefusedLoad` either. So the sentence "a game built from this kept state is
marked" is false until Slice 19 does what its amended goal asks.
Why it matters: there is no effect at runtime (the field is only read later), and the plan puts this
consumer in Slice 19 (amended goal, `plan.md:638`). If Slice 19 lands as planned, the comment
becomes true. Graded Minor, because a gap between slices that the plan sequences is no defect of this
slice. Still, the review of the whole change should check that Slice 19 reads
`memory.kept.afterRefusedLoad` in `enter`. Without that, this comment states a guarantee the code
does not give.
Evidence: `app.ts:286-297` and `app.ts:198-217` read at the head.

**M-2. The new case does not run the scenario the amendment was made for: a save answered
`signed-out` with nothing stored, then `keep()`.**
Place: `tests/view/state-store.test.mjs:351-386`.
What is wrong: the case holds three things: no mark when the game was built unmarked, a pending mark
from the start, and no mark after a `saved` answer. Its helper `onStore` answers every save `saved`
(`tests/view/state-store.test.mjs:127-130`). So the store-level case never shows `keep()` reporting
`true` after the saver halted as `signed-out`, which is the path `expire` (`app.ts:261-265`) takes
and the reason for finding I-1 of the review of Slice 17.
Why it matters, and why only Minor: `keep()` reads `saver.marked()` and nothing else. The saver's
own cases from Slice 17 hold that `marked()` stays true after a `signed-out` halt, and Slice 19's
page case is planned to hold "a first save that finds no session, followed by a sign-in, still
carries the mark". The composition is therefore covered once Slice 19 lands. A store case with a
client answering `signed-out` would only be broader coverage.
Evidence: the three mutations below are all caught by the existing case. None of them touches the
signed-out path, because nothing in the store branches on it.

## Declined to judge

- Whether the page builds the next game marked from `memory.kept.afterRefusedLoad`, and whether
  `showGame` passes `afterRefusedLoad` where `start.refused !== null`: the amended goal of Slice 19
  (`plan.md:636-664`) holds both, so they are outside this slice.
- The hand-over from `createGameView` to the store has no test of its own. Choice 12 of the plan
  (`plan.md:710`) settles that it needs none, and `guidelines/testing.md`, "Not tested on purpose",
  agrees. A broken pass-through would show only in Slice 19's page case.
- The foundation check reports `0 errors`, where both handoffs expected errors for D-399, D-386 and
  `over-limit-game-state`. Slices 7, 10, 14 and 15 come before Slice 18 in this branch, so the errors
  they were to clear are plausibly gone. Not a matter of this slice.

## What I checked, beyond the findings

- **Against the amended goal.** `GameViewOptions.afterRefusedLoad` (`game-view.ts:95`) is handed to
  `createStateStore` as `options.afterRefusedLoad ?? false` (`game-view.ts:201`), in the same form as
  `afterConflict`. `StateStoreOptions.afterRefusedLoad` (`state-store.ts:53`) is handed to
  `createGameSaver` (`state-store.ts:184`). `keep()` returns `afterRefusedLoad: saver.marked()`
  (`state-store.ts:237`). `afterRefusedSave` (the `openJudgingCache` option) is untouched, as the
  goal says. Nothing was added that the goal does not ask for.
- **Against D-206** (the paragraph of the browser marking the first save after every refused load,
  also of the unsaved game state kept in the page's memory). The kept state now carries the pending
  mark, so the page can mark a game built from it. The quote in the new test's `decision: D-206` line
  matches the binding sentence at `decisions.md:3961-3964` word for word, and the foundation check
  passes with it.
- **Trust boundary.** The new field is never read from a document. `KeptGame` lives only in
  `PageMemory.kept` (`page-places.ts:97`), an in-memory record that `startApp` makes. It is not
  serialized to storage, not sent to the server and not read back from outside. Its value is the
  saver's own boolean (`game-saver.ts:125`, `:237`, `:313`), whose initial value is set with a strict
  `=== true`. No value a document can hold reaches it, and `saver.marked()` cannot throw. The
  submission the saver builds is unchanged by this slice. Crafted input (inherited or foreign keys,
  `__proto__`, holes in lists, accessors, values of other prototypes, numbers out of range) has no way
  into the changed code.
- **Callers of `keep()`.** `app.ts:264` spreads the kept state into page memory, so the field
  travels with it. Every test caller reads `.document`, `.revision` or compares a kept value with
  another kept value (`end-question.test.mjs:970`, both sides carrying the field). None compares the
  kept state with an object written by hand, so the new required field breaks none; the runs below
  confirm it.
- **Guidelines.** Linter, formatter and size (D-425): eslint and prettier are clean on the three
  files, and the size script reports nothing over a threshold. On comments (D-28), the new doc
  comments say why the field exists, with the decision number beside the reason. Beyond M-1 there is
  no departure. The browser-module rules (React, hooks, effects, DOM) are not reached: no screen or
  component changed. The design-token rule of `src/browser/AGENTS.md` is not reached: no style value.
- **Tests.** The new case has a `true` and a `false` expectation on both sides of a `saved` answer.
  It carries a precondition that the save actually sent the mark, and its expected values come from
  D-206 (marked until a save is stored, then never), not from the code. I ran three mutations in a
  worktree of the head; each failed the case (see Checks).
- **The executor's own-work check** names the requirement where the change is weakest (the kept
  state carrying the pending mark), and its check catches that requirement unmet. My mutations
  confirm this.
- **The executor's walk:** it judges that nothing a player sees changes. That agrees with the change:
  no consumer reads the field yet, and the page passes no option until Slice 19.
- **Other places that state what changed.** I repeated the executor's search for tracked files
  stating the fields of the kept state (`KeptGame`, `keep()`, "document to keep in the page", "with
  the revision the saver", and "page's memory" with "revision" in `foundations/`). It found only the
  type, its users and tests, and no field list in any foundation entry or guideline. The executor's
  list stands.
- **Code made to pass a test** (WAY-409): none. There is no branch or value in `state-store.ts` or
  `game-view.ts` made for the test's input.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `npm test -- tests/view/state-store.test.mjs` | 0 | 13 of 13 pass |
| `npm test -- tests/view/game-saver.test.mjs` (the section's *Checks*) | 0 | 31 of 31 pass |
| `npm test -- tests/view/account-screen.test.mjs` (the section's *Checks*) | 0 | 135 of 135 pass |
| `npm test -- tests/view/end-question.test.mjs` (holds a `deepEqual` of two kept states) | 0 | 17 of 17 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| `npm run typecheck` | 0 | passes |
| `npx prettier --check` on the three changed files | 0 | all formatted |
| `npx eslint` on the three changed files | 0 | clean |
| `node tests/quality/eslint-size-rules.mjs` (the script the size invariant test runs) | 0 | `0 functions and files over a threshold in 616 files`, 11 s |
| Mutation 1, in a worktree of the head: `keep()` returns `afterRefusedLoad: false` | 1 | the new case fails: "the mark is pending from the start: expected true, got false" |
| Mutation 2: the store hands the saver `afterRefusedLoad: false` (option dropped) | 1 | the new case fails at the same assertion |
| Mutation 3: `keep()` returns the initial option in place of `saver.marked()` | 1 | the new case fails: "a save answered saved ends the mark: expected false, got true" |

Not run: the full gate `npm test`, which the handoff holds back. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/game-saver.ts:40-321`: to confirm `marked()` and how the saver sets it, which
  the slice reads.
- `src/browser/view/app.ts:180-299` and `src/browser/view/page-places.ts:80-109`: who builds and
  consumes `KeptGame` (for the trust boundary and for M-1).
- `tests/view/account-screen.test.mjs:2765-2786`, and `keep()` callers across `tests/` found by
  search: to check that the new required field breaks no comparison.
- `foundations/decisions.md:3946-4018` (D-206, whole): the decision the new test quotes.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md:590-664` and `:704-710`: the sections of
  Slices 17 to 19 and choices 6 and 12, to place what Slice 19 owns.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`: search hits for the mark (lines 29, 81,
  83, 89, 102, 103).
- `tests/quality/test_function_and_file_size.py`: to run the size script the way its test runs it.

## Working copies

- `.runs/review-slice-18/` held
  the logs of the checks and a detached `git worktree` of `a6f5a050` (`wt/`, with a junction to the
  reviewed worktree's `node_modules`) for the three mutations. I removed the junction alone (the
  target `node_modules` is intact), removed the worktree with `git worktree remove --force` and
  deleted the directory. It does not exist now. The reviewed worktree's `git status` is clean.

## Unread material

- `guidelines/styleguide-browser-view.md` (1762 lines): read only lines 1-12 and the headings of its
  rules. Every rule concerns appearance, focus, layout or screens, and the change has no style, no
  screen and no element.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: read whole. Its
  entry 7 (D-206) is "row 7" of the plan's *Foundation entries* as the handoff uses it. Its first
  entry also bears the mark `row 7` for D-213, which I did not open whole; the slice does not touch
  what the load refuses.
- The executor's reports and the reviews of Slice 17 (`executor-17*`, `review-slice-17*`): not read.
  The amended goal in the executor's handoff says what Slice 17 gave (`marked()`), and I read the
  code itself.
- `plan.md`: read only the passages named under Reaches.

## Searches not found or unclear

- None of the dispatch's material was missing.
- Unclear: both handoffs expect the foundation check to report quotes of D-399 and D-386 and the
  missing citation of `over-limit-game-state`, and it reports `0 errors`. I took that as the work of
  the earlier Slices 7, 10, 14 and 15 already in the branch, and did not confirm it slice by slice.
