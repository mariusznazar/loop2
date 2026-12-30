FAIL e9c4acade8ef3d0cda70a9bdba12f27e7c387fb1

Review of Slice 14, range `d412e4412..e9c4acade`. HEAD of the worktree is the head given.

## Findings

### Critical

None.

### Important

**1. The notice does not name a lost function, and says the whole part „Funkcje” was lost** (blocking, within the task)

- **Place:** `src/browser/sim/carried-programs.ts`, `carriedFunctions`: `lost` holds the name of each unreadable function, and only the boolean `unread` goes out. `src/browser/sim/carried-save.ts`, `carriedGame`: `if (functions.unread) unread.add("functions")`.
- **What is wrong:** where one function of several cannot be read, the notice says „Przepadło: część Funkcje, której nie dało się odczytać.” The other functions stand on the list, so the sentence is untrue. Its name is read but not told. Where a program used the function, the name still stands in the rule. Where none did, no text of the game says which function went.
- **Why it matters:** D-206 has the reader name to the player what was lost. D-96 has „Przepadło” name every lost thing, with the reason that each is named "so nobody has to search for what is missing". The notice is shown once and cannot be read again. The closest case, a program that cannot be read, is lost by its name (`programs.lost`), and an unreadable part is named only where the list itself cannot be read (`listRead`). `carriedFunctions` joins the two cases into one. The title of the slice is "a lost function says its name".
- **Evidence:** case 1 of `review-slice-14-probe.mjs`: functions „Jedzenie”, „Ognisko nocą” (unreadable, unused) and „Zwiad”; the list keeps two, and the notice holds „Przepadło: część Funkcje, której nie dało się odczytać.” and nowhere „Ognisko nocą”. The executor's own `.runs/checks/slice14-44.png` shows that sentence above a list „Funkcje” with two functions in it. `tests/sim/carried-functions.test.mjs` fixes the present answer by its constant `UNREAD`.
- **What a fix reaches:** give the names out of `carriedFunctions`, as `carriedPrograms` does; a kind of loss of its own; one case in `lostName` of `src/browser/view/carried-notice.ts` („funkcja {nazwa}”); „Funkcje” as a part only where the list itself is unreadable. The executor saw this and left it, since the view file is outside *Change*. That limit is a reason to widen the slice, and it does not lower the grade. The wording is the orchestrator's to settle.

### Minor

**2. A renumbered function of the copy can turn the kept program to another function**

- **Place:** `src/browser/sim/carried-outings.ts`, `functionsOf` in `copyOf`: the functions of the copy are numbered alone, with no counter and no sight of the player's list. `savedAsNew` in `function-copy.ts` then looks the number up on that list.
- **What is wrong:** a function whose number cannot stay (above 2^52) takes the first free number of the copy, such as 1. Where the list has another function numbered 1, the kept program uses that one, with no word in the notice. The report's choice "a function whose number cannot stay gets a new one, and its uses follow" holds for the list and not for the kept program.
- **Evidence:** case 2 of the probe: the rule of „Las (z wyprawy)” used „Jedzenie” (eat) and after the carrying uses „Wędrówka” (wander).
- **Why Minor:** the game hands numbers out from 1 up and never writes such a one, so only a crafted document gets here. It costs its own player one kept program, while „Las” keeps the right function.

**3. `FUNCTION_NAME = "Funkcja"` stands in two files**, `carried-programs.ts` and `function-acts.ts:55`, with equal values and no test that holds them equal. The executor named it.

### Beyond the task

None.

## What was checked and holds

- **Older versions:** versions 24 to 43 have neither `functions` nor `nextFunctionId`, so the reader takes the path of before. The document of version 43 comes back with every program's content equal to the document's, with no function field and no loss.
- **Hostile input:** 18 125 damaged documents, made from one with functions in the list, the copy and the base. 34 values and a removal were put at each of 175 places, then 12 000 documents had two to four places damaged at once. None threw, the load took every game made, and no document was changed.
- **Kept program (D-546, D-1145):** changed functions and those the list lacks become new ones, and old functions and programs stay.
- **Gone elements (D-547):** the use, a long name, a name nobody can read, an element inside a function and the naming of the programs that use it hold.
- **Foundation:** the new sentences of D-206, D-546 and D-547 have tests with a `decision:` line, which I opened. The parts of the D-386 sentence are held by tests of `saved-game-functions.test.mjs` („the action under way…”, „an action goes on after the rule…”, „a copy holds two functions of one name…”), though with no `decision:` line for it. The *Verification* of D-1145 still says no test checks it: this belongs to Slice 15.
- **Changed tests:** the numbers 43 to 44 follow the raise of the version. The change of the full document in `saved-game-documents.mjs` lets the base of the copy be observed and weakens no assertion. The three new rows of skipped fields give true reasons. No changed invariant test.
- **No code made for a test, and no reserved choice** found.
- **Own-work check of the author:** it fits the weakest place, the reader. The mutation it left alive (names numbered while the copy is read) I agree has no effect the player sees, since `savedAsNew` numbers the name again, with one exception by reading alone: a gone element made from such a name.
- **Walk:** its cases follow from the task and each gap has a reason. Its case 2 judges the notice of finding 1 as holding; I do not.

## Declined to judge

- `tests/browser/screen-layout.test.mjs` and the *Verification* texts: left to Slice 15 by the handoff.
- A function unreadable on the list and whole in an unchanged copy is not restored from the copy (probe, case 3): no entry asks for it.

## Checks

| Check | Exit | Result |
|---|---|---|
| `heavy.py -- node --test --test-concurrency=2` of 18 files: `carried-functions`, `carried-fields-43`, `carried-fields-versions`, `carried-fields`, `carried-versions`, `carried-programs`, `carried-outings`, `carried-save`, `carried-sweep-1` to `-4`, `saved-game`, `saved-game-functions`, `saved-game-pieces`, `saved-game-spells`, `kept-copy`, `closed-outings` | 0 | 394 pass, 5 min |
| `node .runs/task-cycles/funkcje-w-programach/reports/review-slice-14-probe.mjs .` from the root of the worktree | 0 | findings 1 and 2; 0 faults in 18 125 documents |
| 7 breaks of the built reader, one at a time, in a copy, against `carried-functions.test.mjs` | – | all 7 caught; the unbroken copy passes |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (its last line: 0 errors) | |
| `npx prettier --check` of the changed `carried-*.ts` and the two new tests | – | clean by its output |
| The built files of the three changed modules compared with a compilation of their sources | – | same, so the tests ran on the head |

Not run by me: `gone-parts`, `former-names` and `tests/view/page-carried-save.test.mjs`, which the executor reports as passing; ESLint; the walk in the browser, of which I looked at the screenshot `slice14-44.png` alone. The full gate is the cycle's own run.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-96 in `foundations/decisions.md`: what the notice has to name (finding 1).
- `src/browser/view/carried-notice.ts`: the sentence the player reads.
- `program-functions.ts`, `program-check.ts` (its first 29 500 bytes), `carried-numbers.ts`, `function-acts.ts`, `gone-parts.ts`, passages of `programs.ts` and `saved-game.ts`: the functions the reader calls.
- Lines 178 to 204 of `plan.md`, by a search for "Slice 15": where the *Verification* texts are left.
- `tests/sim/saved-game-functions.test.mjs`, the names of its tests: the sentence of D-386.

## Working copies

`.runs/review-slice-14/` held the probe, a log and a copy of the built simulation with its tests. It is removed. The probe stands beside this report as `review-slice-14-probe.mjs`.

## Unread material

- D-96: its binding text and *Verification* read, the end of its *Rejected* cut off by the output.
- `carried-closing.ts:183-272`, `carried-fields-42.test.mjs`, the-way's `guidelines/prose.md` and the skill of decisions, named in the executor's *Read*: not opened.
- `task.md`: items 16 and 19 alone, with the rows the handoff carries.

## Searches not found or unclear

None.
