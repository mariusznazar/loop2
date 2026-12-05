# Report: executor of slice 7, task samouczek

## Status

done with concerns

The two test files stand and are committed. They fail, as the slice's *Goal* announces, until Slice 8. The concerns are under "Concerns": the store's wiring is held by no case, and the tests fix a contract the plan did not spell out.

## Files and commits

- `tests/view/hint-moments.test.mjs` (new, +449 lines)
- `tests/view/hint-tracker.test.mjs` (new, +654 lines)
- Commit `a04ff6e0e9e5fbde14ddfae2859e54ba76dc8c76` on `task/samouczek`, base `c7f379ed323de08e74c2990990f2962969eea21c`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hint-moments.test.mjs` | 1 | `ERR_MODULE_NOT_FOUND` for `dist/browser/view/hint-moments.js`; expected until Slice 8 |
| `npm test -- tests/view/hint-tracker.test.mjs` | 1 | `ERR_MODULE_NOT_FOUND` for `dist/browser/view/hint-tracker.js`; expected until Slice 8 |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 1 | 3 errors, none in my files; the same 3 on the base |
| the same on a worktree of the base `c7f379ed`, `.the-way` at `a1037baf` | 1 | the same 3 errors |
| `node node_modules/prettier/bin/prettier.cjs --check` on the two files | 0 | |
| `node node_modules/eslint/bin/eslint.js` on the two files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | nothing over a threshold |

The three errors of the foundation check, on the base too, so not this slice's:

- `tests/view/body-row.test.mjs:553: the quotation stands in no binding sentence of D-337`
- `tests/view/hint-frame.test.mjs:156: the quotation does not begin a sentence of D-288` (a file Slice 5 added)
- `tests/view/shared-controls.test.mjs:899: the quotation stands in no binding sentence of D-337`

Not run: `npm test` with no file and the whole gate, as the handoff says.

## Failing runs of the tests written first

A static import of a missing module is no failure of an assertion, and the modules are outside my *Change*. So I ran both files in a copy of the built game (`.runs/executor-7/probe-root/`, removed) with stand-in modules that were never committed:

1. Empty stand-ins (`momentHolds` always false, a tracker that does nothing): `node --test` exit 1, 35 tests, 31 fail, 4 pass. The failures are assertions (some at a case's `precondition: <id> stands`, which is the behaviour itself). The 4 that pass expect that nothing holds or happens: "hint 1 and the second place of hint 7 hold no state of their own", "no hint holds from an earning loop alone", "a hint the game counts as shown stands no more…", "hint 3 does not begin in a minute of an attack…".
2. A throwaway implementation of both modules: exit 0, 35 of 35 pass, so the cases can be met by general code. A variant that lists hint 1 only while `mapCard` is true also exits 0.

## Own-work check

- Requirement: To do 3, „Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie”, with the ends of C21 and C19. The likeliest miss of a test slice is a case that lets a wrong tracker pass.
- Check: 22 single faults put into the throwaway implementation, each run against both files (marks without having stood; mark computed from the state read before the act; memory kept in the module; halt ignored; `ended` marking with no window; a begun moment kept after the run; 3 and 5 read from the state; 3 not ended at the first rule; moments begun by `observe` only; hint 1 ended by a run in the state; hint 1 not ended by `sent`; stood memory kept after a mark; window without restore; window ignored by `observe`; shown hints listed; `closed` waiting; chill at 35; hint 8 with the program gone; a moment in an ended run; 3 without the wait; rules of the first group only).
- First run: 21 failed the tests, "hint 1 not ended by `sent`" survived (exit 0). I added an assertion to the case "a „Wejdź” counts no hint 1 that never stood…". Second run: all 22 fail the tests; the unchanged throwaway implementation exits 0, 35 of 35.
- One case failed against the throwaway implementation before that and was my error: "a hint that stood and whose place was left…" compared the whole list after `standing({ mapCard: true })`, which also begins hint 1. It now asserts only that hints 2 and 3 stand.

## Walk

This slice alters no behaviour a user sees: it adds two test files only.

## Choices (way rejected; cost if wrong)

1. `act` of the tracker is the store's `act(body)`, `body` getting `take(result)` with `result` a `GameResult`. Source: Slice 8, "with its own `get`, `act` and `halted`", and `state-store.ts`. Rejected: `act(result)`. Cost: the stand-in `pageOf` and the module's signature change together.
2. `standing()` returns an array of `{ id, place }`, `place` being the place object of `HINTS` (`place`, or `secondPlace` for the window, so `place.kind === "ruleWindow"`); extra fields and any order pass. The plan gives no shape. Rejected: a place as a string. Cost: one helper of the test and the screens of later slices.
3. `momentHolds("whoGoes", state)` is false in every state, and `momentHolds("campfire", …)` is the band alone: my reading of "1 and the second place of 7 hold no state of their own".
4. A tracker asked `standing` with no `observe` yet gives the moments that hold, 5 and 3 included (a loaded paused game takes no result). Rejected: moments begun by `observe` alone. Cost: Slice 8 reads the state in `standing` for nothing.
5. The stand-in of the store does not refuse a result after a halt, so the halted case tests the tracker's own use of `halted`. Rejected: a stand-in that refuses, under which the case would test the stand-in. The case is not marked `invariant: uncaught-failure-game-state`: the refusal in the real store is what holds that invariant, and its tests already stand.
6. The reload case carries a `decision:` line of D-04 beside the lines of D-482 (the section names row 1's; the method asks a line for each decision a test holds).
7. No fixtures module: each file holds its own small helpers, since *Change* names the two test files. Cost: a few helpers stand twice.

## Concerns

1. No case of this slice holds the store's wiring that Slice 8 builds: `hints` among the store's members, `observe()` after each result, `sent()` from `send`, and a mark being a moment of saving (the new sentence of D-207, "The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown"). The *Goal* of my slice limits the files to `momentHolds` and `createHintTracker`, and the checks Slice 8 names (`state-store.test.mjs`, `game-saver.test.mjs`) hold nothing of the hints, as I read the plan's list. Unless a later slice holds it, it lands untested.
2. For Slice 8, a guess from reading `state-store.ts` and `clock.ts`, not verified by a run: `observe()` after a result of a clock reading runs inside `clock.flush` → `apply`, and a mark through `store.act` flushes the clock again from inside it.
3. Cases left out because neither the section nor the copied passages settle them; no test holds any of these:
   - „Restart” of a run that has not ended: whether it ends the moments of 2, 3, 5, 6 and 8.
   - Hint 1 in a game not brought back, in which a character has entered a map and the hint never stood: whether the next card begins it (C21 says a card begins it; the table of question 1 says „gdy żadna postać nie weszła jeszcze na mapę”). Recommended: follow C21, since only a hint that stood counts as shown.
   - Whether `standing({ mapCard: false })` lists hint 1 while its moment lasts.
   - Hint 7 standing at the band and begun in a window at once: how many entries `standing` gives, and what `ended` does then.
   - A map run ending while a window in which hint 7 began stays open.
   - Hint 5 brought back after its moment began and the copy has since dropped below two rules.
   - Hint 8 that stood and whose copy's program is then deleted: `momentHolds` is held false; whether the tracker counts it shown is not held (C21 reads as yes).

## Reaches beyond the dispatch

- `.runs/task-cycles/samouczek/plan.md`: a search for `createHintTracker|momentHolds|hint-tracker|hint-moments` and for `standing(`, `stood` (matching fragments of lines 100, 110, 130, 161, 295), and lines 108-125 read (Slice 8 whole, with C20 as it quotes it, and the first lines of Slice 9). Why: the signature of `act` and the consumers of `standing`.
- `.runs/task-cycles/samouczek/task.md`: a search for `Restart|Zakończ|zatrzymanie przejścia` (fragments of lines 28, 69, 128). Why: whether „Restart” ends a moment.
- `.the-way/elements/decisions/template.md`: the lines on `decision:` (search with context). Why: the form of the quotation.
- `.the-way/task-cycle/change/slice.md`: read, as the method's row asks.
- Product code, to build real states: `src/browser/sim/data/hints.ts`, `sim/hints.ts` whole; parts of `sim/game.ts`, `sim/programs.ts`, `sim/types.ts`, `sim/understanding.ts`; `sim/body.ts` whole; `view/now-lines.ts`, `view/state-store.ts`, `view/clock.ts`, `view/discovery-band.tsx`, `view/discovery-band-text.ts` whole.
- Tests and configuration: `tests/sim/hints.test.mjs`, `tests/view/hint-frame.test.mjs` whole; parts of `tests/sim/reference-programs.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/program-fixture.mjs`, `tests/view/now-lines.test.mjs`, `tests/view/state-store.test.mjs` beyond line 70, `tests/view/uncaught-failure.test.mjs`, `tests/view/run-screen.test.mjs`; `tests/quality/eslint-size-rules.mjs`, `prettier.config.mjs`, the head of `eslint.config.mjs`, the scripts of `package.json`.

## Working copies

All under `.runs/executor-7/`: probe scripts of real map runs, the copy `probe-root/` with the stand-in modules, a mutation script, logs of the runs, and the worktree `base/` of `c7f379ed` with its `.the-way`. The worktree was removed with `git worktree remove --force` and `git worktree prune`, and the whole directory then removed. No remainder.

## Other places that state what changed

Searched `git grep -E "hint-moments|hint-tracker|momentHolds|createHintTracker"` outside the two new files: no match (exit 1). The part map covers the files by `tests/view/**`. One place outside my *Change*, named only: the *Verification* of D-482 (`foundations/decisions.md`, from line 13997) is an agent's comparison with no clause `tests:`, while tests of Slices 4, 5 and 7 now hold sentences of D-482 by `decision:` lines; the *Verification* of D-04 likewise names no test of its memory of the page for the hints. The foundation check reports neither.

## Unread material

none

## Searches not found or unclear

- The section gives no signature for `act` and no shape for the result of `standing` (choices 1 and 2).
- The method asks for an empty module before a test's first failing run, while the slice's *Change* names only the test files; I used stand-ins in a copy.
- The edges listed in concern 3 were not settled by what I was given.
