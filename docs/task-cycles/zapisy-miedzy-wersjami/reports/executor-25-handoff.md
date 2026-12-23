# Handoff — executor of slice 25

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-25-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-25/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 25 — the game can be saved and held still

- **Goal:** The game view can save the present game and hold it still, for a swap of games: one call sends the
  present state, after a request already on its way, and waits for the answer, as the save before a
  logout does, and from the moment its last request leaves until the page lets the game go on, the
  clock makes no reading, the store takes no result, the hints included, and the saver sends nothing —
  no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is
  the state saved, and the answer carries its revision. On any outcome but `saved` the game goes on by
  itself, with a sentence of the failure that does not ask to log out again; a conflict, an outdated
  page and an ended session go their usual ways. When the page lets it go on, the first reading passes
  the time that went by. The save before a logout behaves as before and shares the code. Besides, the
  act the page gives the game for a reset takes the scope of `src/browser/sim/reset-scope.ts` (Slice
  23), through the game view, the entry of Programy and its memory of the reset; the control passes the
  whole until Slice 29, so nothing the user sees changes and no walk is due. The first case: after the
  saving call a minute of the clock, an act and a hidden page send nothing, and after letting go on the
  minute passes. The cases stand in the new test. It carries a `decision:` line of Foundation entries,
  row 12.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/game-saver.ts` · `src/browser/view/game-view.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/programs-reset.ts` · `tests/view/standing-still.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:250-263` The steps · Standing still · `foundations/decisions.md:4079-4165` D-207 · Foundation entries, row 12
- **Model:** same — clock, store and saver have to stop and start together, and each has timers of its own
- **Risk:** none
- **Checks:** `npm test -- tests/view/standing-still.test.mjs` · `npm test -- tests/view/game-saver.test.mjs` · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/clock.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 2 and 23 · Foundation entries, row 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-207 — the save at once after a carrying, a restore and a partial reset; no moment of saving while the game stands still — D-207

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4053-4138` D-207

## Passages the slice's Read names

### From `spec.md`, lines 250-263

**The steps**, the same for each, after the confirmation:

1. The control is disabled and the game takes no command. The saver sends the present game and waits for the answer, as before a logout, a request already on its way first. From the moment that last request is sent the game *stands still* (below). Anything but `saved` ends here: nothing changed, the game goes on, one sentence says so, and a conflict, an outdated page or an ended session goes its usual way (D-209, D-210, D-211).
2. The next game is made:
   - *Partial reset:* the reset by scope, on the state just saved.
   - *„Wszystko”:* `POST /api/saved-game-reset`, then a new game at revision 0, as D-402 does today.
   - *Restore:* `GET /api/previous-saved-game`, then the opening of a save. No previous save, a failed fetch, or a document of a version older than 24, above the current one or not readable: nothing changes and one sentence says which; for the version, that this version of the game cannot read it.
3. Partial reset and restore: the page builds the game on the revision step 1 answered, with the mark waiting, and saves at once. The server moves the stored game to the previous save and writes the new one in one transaction.

**Standing still.** From the last request of step 1 until the act ends, the clock makes no reading, the store takes no result, and the saver sends nothing: no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is the state saved, and the revision of step 1 is the one step 3 needs; no save of the old game can make a false conflict. On a success the old game leaves the page with its clock and saver. On any failure they start again, and the first reading passes the time that went by, as after a slow reading today. „Wyloguj” is not pressable meanwhile, as in D-402. The wait is bounded by the time limit of the account client's requests. An error that no code handled during it is D-323's: the page then builds no game.

**When the code fails on a restore.** If the reader or the strict load throws on the previous save, the present game stays on the screen and goes on, nothing is sent, one sentence says that the previous save could not be loaded, and the page writes the console line of a load failure, as for any load. The opening of a save therefore gives its caller the error as an outcome; it does not take the game off the page itself. The load at the start keeps today's sentence and screen.

Why this is a swap: step 1 makes the stored game the present one, so step 3 puts exactly it in the slot. The slot changes only in a transaction that also changes the current save, so a change made by another device between the fetch and step 3 makes step 3 a conflict and nothing is lost. If the page closes before step 3 is answered, the server still holds both games as they were. If step 3 fails, the saver retries with the mark, as after a refused load, and the player sees the sentence of D-208.

## Working copies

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
