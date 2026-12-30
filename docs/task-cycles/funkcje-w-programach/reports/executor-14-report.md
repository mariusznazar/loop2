# Executor 14 — Slice 14, older saved games enter without a loss

**Status:** `done with concerns` — the slice is finished and every check of it passes; the concerns are one file changed outside *Change* and the wording of the player's notice, which I could not touch (both below).

**Commit:** `e9c4acade` on `task/funkcje-w-programach`, base `d412e4412`.

## Files changed (added / removed)

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 16 | 8 |
| `src/browser/sim/carried-outings.ts` | 34 | 10 |
| `src/browser/sim/carried-programs.ts` | 195 | 28 |
| `src/browser/sim/carried-save.ts` | 49 | 14 |
| `tests/sim/carried-fields-43.test.mjs` (new) | 8 | 0 |
| `tests/sim/carried-fields-fixture.mjs` | 9 | 0 |
| `tests/sim/carried-functions.test.mjs` (new) | 436 | 0 |
| `tests/sim/carried-versions.test.mjs` | 43 | 3 |
| `tests/sim/saved-game-documents.mjs` (outside *Change*) | 5 | 0 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 18 | 3 |

## Foundation entries

- **D-206**, Foundation entries row 23, `the cycle's`. EN: the player's functions are carried with the programs, a rule inside one read as a rule of a program, and an older saved game without functions gives none. PL: razem z programami przenoszone są funkcje gracza, a starszy zapis bez funkcji nie daje żadnej.
- **D-546**, Foundation entries row 23, `the cycle's`. EN: a kept program brings, as new functions, those the map run changed and those it uses that the list lacks; old functions and programs stay. PL: program „(z wyprawy)” bierze zmienione i brakujące funkcje jako nowe, a stare zostają.
- **D-547**, Foundation entries row 22, `row 18` for the gone element in place of a use; `the cycle's` for the rest of the paragraph (what stands for an unreadable or over-long name, gone elements inside a function). EN: a function that cannot be read goes from the list and leaves „nie działa w tej wersji: {nazwa}” in each rule that used it. PL: funkcja, której nie da się odczytać, zostawia w regule „nie działa w tej wersji: {nazwa}”.
- **D-386**, the sentence the handoff asks for, `the cycle's`. EN: the load admits a number of a rule of a function that the copy no longer holds, and two functions of one name in a copy. PL: wczytanie dopuszcza numer reguły usuniętej funkcji i dwie funkcje o jednej nazwie w kopii.
- D-1145 stands and is unchanged. In *Rejected*, what no source gives is written as "what was weighed is unknown". No question for the human.

## Checks

`heavy` = `python .runs/heavy/heavy.py --`

| Command | Exit | Result |
|---|---|---|
| `node --test tests/sim/carried-functions.test.mjs`, before the code | 1 | 0 pass, 13 fail, all by assertion |
| `heavy node --test tests/sim/carried-fields-43.test.mjs`, before the code | 1 | 1 fail: fields of `game.run.copy.base` not carried |
| `heavy npm run build` (check 1) | 0 | |
| `carried-functions` after the code, first run | 1 | 12 pass, 1 fail; fault of the test (a craft action in a camp function), corrected |
| check 2's `carried-fields` and `carried-fields-43`, first run | 1 | 2 fail; see "Fields" below; corrected |
| check 2 whole | 0 | 206 pass |
| check 3 whole | 0 | 109 pass |
| check 4, `test_function_and_file_size.py` | 0 | |
| check 5, `foundation_check.py`, first run | 1 | 3 errors: my D-206 wording broke a sentence other tests quote; moved to a paragraph of its own |
| check 5, last run | 0 | 0 errors |
| `heavy node --test` of `carried-functions`, `saved-game`, `saved-game-fed`, `saved-game-functions`, `saved-game-pieces`, `saved-game-spells` | 0 | 192 pass; three of these files are not in the handoff's Checks, run because they read the changed `saved-game-documents.mjs` |
| `npx eslint`, `npx prettier --check` on the changed files | 0 | |

After check 2 one row was added to one test of `carried-functions`; that file was run again (last-but-one row). Check 3 ran before the `decision:` lines and that row were added; neither is read by the files of check 3. Check 6 is the walk below. Not run: the full gate and whole test directories, by the handoff's limits. No check ran longer than 15 minutes.

**Fields.** With functions in the full document, the copy equalled its base for the reader, so nothing of the base was observed. The full document now has a rule of the copy that uses the function made in the map run. Three fields are listed as skipped, with reasons: the kind of a function in the copy and in the base (a map run takes map functions alone) and the name of a function in the base.

## Own-work check

Requirement: a break of the reader is caught by the tests of this slice. I broke the built code in 16 places, one at a time, against `carried-functions.test.mjs`. First run: 14 caught, 2 survived.

- The cut of a long name between two halves of one character survived; I added a case, and it is now caught.
- Numbering two functions of one name while the copy is read, instead of leaving the names as they stand, still survives. I judge it to have no effect the player sees, since `keepCopy` numbers the names again; I did not prove that.

The build was made anew after the first run of the breaks; the second run restored each file from its own text.

## Walk

Where: `scripts/local-start.mjs` at `https://127.0.0.1:55047` and one more start, headless Playwright CLI, 1280 × 720, accounts at `example.test`.

| Case | Verdict |
|---|---|
| A game made and saved by the code of main (`c5b4d6638`, version 42) with two programs and a map run whose copy was changed | holds: „Program” and „Las po jagody” stand with their rules, „Las po jagody (z wyprawy)” holds the three rules of the copy; no „Funkcje” on the list; the notice names no loss |
| Version 44, function „Zbieranie patyków” made unreadable in the list, the copy and its base | holds: rule 1.2 of the saved and of the kept program reads „nie działa w tej wersji: Zbieranie patyków”; the function is gone from the list; the other rules stay |
| The same game, function „Jedzenie” changed in the map run | holds: the kept program uses the new „Jedzenie (2)” with 2 rules; „Las po jagody” uses the old „Jedzenie” with 1 rule |
| Console | no line of the game |

- Main's version is 42, not 43: version 43 stands on this branch alone. The full document of version 43 is checked by the tests, not in the browser. The version 42 game was sent as a saved document, not reached by playing.
- Nothing fell wrong, nothing was corrected from the walk. The first pass did not show the two old programs of version 42 on their own pages, since the server rightly refuses an older save over a newer one (409), so I repeated it on a new account.
- Not walked: the phone layout (no view changed).
- Evidence: `.runs/checks/slice14-42.png`, `.runs/checks/slice14-44.png`, `.runs/checks/slice14-console.txt`. The screenshots were not pushed anywhere. Both starts and the browser are ended.

## Reaches beyond the dispatch

- **Changed outside *Change*:** `tests/sim/saved-game-documents.mjs`, 5 lines, for the reason under "Fields". The way rejected: about 65 rows of skipped fields, which would have hidden the copy's base and its functions from the test.
- Read only: `function-acts.ts`, `program-functions.ts`, `program-check.ts`, `saved-game.ts`, `kept-copy.ts`, `carried-notice.ts`, `carried-reading.mjs`, `foundation_step.md`, the template and skill of decisions, rows of `task.md` and `plan.md` on this slice, and neighbouring decisions.

## Working copies

- `.runs/executor-14/`, with a git worktree of main at `.runs/executor-14/main` inside it: both removed.
- Of `.playwright-cli/` I deleted only my own files; nine files from 04:44–04:50, before my walk, were there and stay.

## Other places that state what changed

- Searched „24 to 4N”, „version 42/43/44”, `carried-document-4N`, „nie działa w tej wersji”, „(z wyprawy)” in `src`, `tests`, `foundations`, `guidelines`. Changed: the comments of `carried-versions.test.mjs` and `saved-game-spells.test.mjs`. No other place is out of date.
- Repeat, named and not merged: `FUNCTION_NAME = "Funkcja"` stands in `src/browser/sim/carried-programs.ts` and `src/browser/sim/function-acts.ts:55` (outside *Change*); the values are equal.

## Choices

- **An unreadable function is named in the notice as the part „Funkcje”.** The notice then says „Przepadło: część Funkcje, której nie dało się odczytać.” even where one function of several is lost, which can read as the loss of all; the programs with the gone element are named beside it. Rejected: a loss of its own that names the function, which needs `src/browser/view/carried-notice.ts`, outside *Change*. Cost if wrong: one sentence of the view and one kind of loss. The orchestrator may want to decide this.
- „Funkcja” stands for a name nobody can read, and a name over 100 characters is cut. Rejected: losing the program, as the check of a gone name would do.
- A use the check does not admit (a function of the other kind, a number too large to compose) becomes a gone element. Rejected: losing the program.
- A program counts as one with a gone element also where the element stands in a function it uses.
- A function whose number cannot stay gets a new one, and its uses follow.
- A function the base does not hold counts as changed, so it is kept as a new one. Cost if wrong: one function too many on the list.

**Changed invariant test:** none.

**Unread material:** `guidelines/coding.md` and `guidelines/testing.md` I read earlier in the session and did not re-read; of `task.md` and `plan.md` only the rows on this slice.

**Searches not found or unclear:** none.

**Problems as observed:** none beyond the notice above.
