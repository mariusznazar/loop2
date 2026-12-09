# Author report — the whole change

**Status:** done

## Files and commits

Commit `78f2e831` on `task/program-w-przejsciu-bez-kopii`, base `f50dd9e3`. Not pushed, no request.

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 55 | 42 |
| `guidelines/styleguide-browser-view.md` | 1 | 1 |
| `src/browser/sim/data/hints.ts` | 1 | 1 |
| `src/browser/view/chronicle-entries.ts` | 11 | 7 |
| `src/browser/view/end-question.tsx` | 2 | 2 |
| `src/browser/view/program-panel.tsx` | 36 | 21 |
| `tests/sim/copy-actions.test.mjs` | 16 | 16 |
| `tests/sim/hints.test.mjs` | 1 | 1 |
| `tests/sim/trip.test.mjs` | 2 | 2 |
| `tests/view/account-screen.test.mjs` | 18 | 13 |
| `tests/view/chronicle.test.mjs` | 3 | 3 |
| `tests/view/end-question.test.mjs` | 5 | 5 |
| `tests/view/hints-program-panel.test.mjs` | 1 | 1 |
| `tests/view/program-panel.test.mjs` | 197 | 93 |
| `tests/view/rule-signs.test.mjs` | 8 | 2 |
| `tests/view/run-screen.test.mjs` | 3 | 3 |

## What the player gets

- The list „Program:” of the screen of a map run: the program the character plays at the top, under its name, „{nazwa} — niezapisane zmiany” while unsaved; the other programs below; no second position. A program deleted during the run stays at the top under its name with the mark.
- The heading is the program's name; the line reads „Niezapisane zmiany.”; the two lines of D-172, the three chronicle entries and the hint of the first change read as points 4–6 of the task give.
- **Consequence to tell the human** (settled by the orchestrator): on the screen of a map run „Zmień nazwę” and „Usuń” no longer reach the program the character plays; both stay on the screen Programy. No button was added.
- **One way beyond the list's options** by which the panel could show that program as a saved one: „Usuń” (or a deletion on Programy) of another program shown, where the first program of the player's list is the one played — D-384 opens the first program of the list. The panel now shows it as the top position, and the focus goes to the list, since „Usuń” goes with it. The other way, the moment inside „Przełącz postać na ten program” when the shown saved program becomes the played one, is covered by the same function. I found no further way: `showProgram` is called by Programy alone, „Nowy program” makes a program no copy belongs to, a send and „Restart” show the copy, and „Zapisz jako nowy program” stands only while the copy is shown.

## Foundation entries

| Entry | Mark | Meaning, English | Znaczenie, po polsku |
|---|---|---|---|
| D-166 | row 1 | The list of a map run holds the program played once, at the top, marked while unsaved; that screen never shows its saved version, which Programy shows. | Lista ekranu przejścia ma program postaci raz, na górze, z dopiskiem przy niezapisanych zmianach; zapisaną wersję pokazuje tylko ekran Programy. |
| D-174 | row 1 | After a switch the panel shows the top position of the list, now the program switched to. | Po przełączeniu panel pokazuje pierwszą pozycję listy, już z nowym programem. |
| D-171 | the cycle's (carries row 2; points 2–3; a pair of examples is mine) | The heading is the name, the line „Niezapisane zmiany.”, and no text of the game calls the program played „kopia”; „Kopiuj” is untouched. | Nagłówek to nazwa programu, linia „Niezapisane zmiany.”, a żaden napis gry nie nazywa kopią programu, którym gra postać; „Kopiuj” zostaje. |
| D-168 | the cycle's | A deleted program stays at the top of the list under its name with the mark; the line reads „Niezapisane zmiany.”. | Usunięty program stoi na górze listy pod swoją nazwą z dopiskiem; linia czyta „Niezapisane zmiany.”. |
| D-172 | the cycle's | The two lines speak of the saved program and of this map run. | Obie linie mówią o zapisanym programie i o tym przejściu. |
| D-342 | the cycle's | The three chronicle entries read without „kopia”. | Trzy wpisy kroniki bez słowa „kopia”. |
| D-384 | the cycle's | On the screen of a map run, where the first program of the list is the one played, the panel shows it as the copy. | Gdy pierwszy program listy to program postaci, panel ekranu przejścia pokazuje go jako pierwszą pozycję (z niezapisanymi zmianami). |
| D-96, D-173, D-212 | the cycle's | *Rejected* quotes the line in its new wording; nothing else. | Cytat linii w *Rejected* w nowym brzmieniu; nic poza tym. |

The pair added to D-171, word for word:

- complies: „Niezapisane zmiany.” drawn in the colour of the role `warning`; a new entry of the chronicle about the program played that reads „Cofnięto niezapisane zmiany”; „Kopiuj” on Programy
- violates: the line drawn in the colour of plain text or of another role; a new entry of the chronicle or a new sentence of a hint that reads „Cofnięto zmiany kopii”

D-384 is named by no row. It stands on D-166 (*Relations*), and the passages of the accepted task that give the outcome are: „program, którym gra postać, nie stoi na liście drugi raz” (*To do* 1) and „a jego zapisanej wersji na tej liście nie ma; zapisaną wersję gracz ogląda i zmienia na ekranie Programy” (*Questions to settle*, the answer of row 1). I wrote it as the same meaning carried into D-384, not as a new choice; the request should show it.

*Rejected* of D-166 gained the two ways the source of row 1 keeps, without the cost of the process in the first. The way the source of row 2 keeps („bez zdania w decyzji”) is a way of recording the answer and stays out of D-171. D-166's third sentence and its new sentence stand in a paragraph of their own, a paragraph holding at most three sentences. No invariant, glossary term or part of the map changed.

## Checks

| Command | Exit |
|---|---|
| `npm ci` | 0 |
| `npm run build` | 0 |
| Test first, before the code: `node --test --test-name-pattern="the list holds the program\|stays at the top of the list\|where the first of the list is the one\|no word of the panel" tests/view/program-panel.test.mjs` | 4 of 4 failing, each on its assertion (the old list, the old selection, the word „Kopia”) |
| `node --test "tests/view/*.test.mjs" "tests/sim/*.test.mjs"`, after the code, before the old tests were updated | 1 — 25 of 3899 failing, each on an old wording or on a pick of the played program as a saved one |
| the eight changed or affected test files, first run | 1 — the same 25: my script that edits the tests had stopped on a duplicate match and written nothing |
| the same files after the edits | 1 — 318 of 319; one pattern of `end-question.test.mjs` still read the old line, then corrected |
| `node --test "tests/view/*.test.mjs" "tests/sim/*.test.mjs"`, final | 0 — 3899 of 3899 |
| `npm test -- <file>` for `tests/invariants/test_copy_save.py`, `test_saved_program_edit.py`, `test_streak_program_change.py`, `test_content_identifiers.py`, `test_browser_view_token_values.py`, `test_design_token_contrast.py`, `test_browser_view_framework.py`, `test_cross_part_imports.py`, `test_simulation_isolation.py`, `test_simulation_type_check.py`, `tests/quality/test_function_and_file_size.py`, `test_quality_invariants.py` | 0 each |
| `npx eslint` and `npx prettier --check` on the changed code files | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, right after the entries | 1 — 38 errors, all quotations of the old sentences in tests |
| `python -B .the-way/elements/common/foundation_check.py`, final | 0 — 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 errors, 0 warnings |
| `node tests/quality/eslint-size-rules.mjs` | 0 — nothing over a threshold; `program-panel.tsx` now holds 783 lines of code of 800 (777 before) |

Not run: the full `npm test` (handoff: it starts only on the signal of the human's advisor; CI on the request is the gate); Stryker (the reviewer's; the one change in `simulation` is a sentence of the data). No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: no text of the game calls the program played „kopia” in any form. Checks: a search for „kopi” over `src` — what remains is „Kopie” of „Kopnij”; the new case that reads the whole text of the panel of a map run in five states; the reading of `document.body.innerText` in each state of the walk. Showed: no such word; the one hit, „Kopiuj”, was read while Programy still stood.

## Walk

Windows 11, Chromium by Playwright CLI 0.1.22, local start `https://127.0.0.1:53349`, page area 1280 × 720 px with a mouse and 360 × 740 px with touch.

Not checked: the end-of-run window and the screens after a death or a completion (no map run was brought to an end; the copy's buttons after a death are held by tests); „Otwarte: {mapa} →”; „Zapisz” and „Odrzuć” of the question (held by tests, their wording unchanged); Firefox, Edge and a real phone.

| Case | By what | Verdict |
|---|---|---|
| Entering a map run with two programs: the played one at the top by name, the other below, heading by name | screen, read of the list and the panel | pass |
| A change of the program: the top position marked, „Niezapisane zmiany.”, the new hint | screen | pass |
| Another program picked shows „Przełącz…”, „Zmień nazwę”, „Usuń”; the top position brings the played one back, with neither of the last two | screen | pass |
| Saved version changed on Programy: the short line, and with unsaved changes the long one | screen | pass |
| Discard, save, save as new: the three chronicle entries; after save as new the new program at the top | chronicle and list | pass |
| Switch: the top position is the new program, the old one below | screen | pass |
| „Zakończ” with unsaved changes: the question with the long line under it | screen, screenshot | pass |
| „Usuń” of a shown program where the first of the list is the played one: top position, unsaved changes kept, focus on the list | screen | pass |
| The played program deleted on Programy: top position under its name with the mark | screen | pass |
| A map run loaded after signing in on the phone: the list as before | screen at 360 px | pass |
| 360 px with a 30-letter name without spaces: list within the width (21–339 px, 48 px high), no sideways scroll, no control under 48 px | skill's measurement, screenshot | pass; the closed list ends the name and mark in an ellipsis |
| Side observation | | see below |

The measurement also lists the world area and the scene picture as wider than their boxes; they are the scene's clipped picture, which this change does not touch. Console: the expected 401 before signing in; server output: the expected mail failure.

Side observations, none corrected:

- The hint of the first change stands just when a player first presses „Zapisz jako nowy program”, and the name field opens under its frame, out of reach until „✕”. D-482 lets a frame cover what lies under it; the order of the stack and the name field is not changed here. Seen in the walk; not run on the base.
- With a long name the mark „— niezapisane zmiany” is cut off in the closed list, as the styleguide's rule for select lists gives; the line „Niezapisane zmiany.” below still says it.
- A player who names a program „X — niezapisane zmiany” could see two positions reading the same while „X” is played with unsaved changes. The task gives the format; I did not guard it.

Screenshots (branch `loop2/program-w-przejsciu-bez-kopii` of the screenshots repository, looked at before the push; they show no address):

![Ekran przejścia: „Program 2 — niezapisane zmiany” na liście, pytanie i linie o zapisanym programie](https://github.com/mariusznazar/screenshots/blob/af7a919bb0f8575e45e6534d6e6239f074a7d4af/loop2/program-w-przejsciu-bez-kopii/run-question-desktop.png?raw=true)

![Telefon, 360 px: długa nazwa na liście „Program:”](https://github.com/mariusznazar/screenshots/blob/af7a919bb0f8575e45e6534d6e6239f074a7d4af/loop2/program-w-przejsciu-bez-kopii/run-phone.png?raw=true)

## Choices

- **Where the rule sits:** `nextShown`, the one pure function that settles what the panel shows after each result, turns the played program shown as saved into the copy. Rejected: doing it at drawing — the panel's own state would stay „saved” and an edit would reach the saved program. Cost if wrong: one function.
- **After „Usuń” where the first of the list is played:** the copy. Rejected: the first program other than the played one — against D-384's „the first program of the list”, and there is none when only the played one is left. Cost if wrong: one function and one sentence of D-384.
- `canSwitchTo` keeps its test of the copy's program though the screen of a map run no longer reaches it; it states D-174's sentence. Rejected: removing it. Cost if wrong: one line of dead code, which no test can fail.
- `copyProgramName` of `chronicle-entries.ts` is exported and now names the list's top position and the heading too. Rejected: a second copy of the lookup in the panel (a file at 783 of 800), or a new query in `simulation`.
- Internal names (`COPY_VALUE`, `copyLacksSentence`, classes `copy-*`) stay: the task keeps „copy” for the mechanism.
- No move of code before the change: no function or file changed stood over a threshold.
- **Tests changed**, the cause in the requirement: old wordings; cases that changed or deleted the played program from the screen of a map run now do it as Programy does; cases that picked „another” program that was in fact the played one now hold a second program. The `pick` helper of `program-panel.test.mjs` now refuses a value the list does not offer: a probe on the built panel showed 15 such picks in three test files, and four of those cases passed all the same. No changed case carries a line `invariant:`.

## Reaches beyond the dispatch

- `program-naming.tsx`, `programs-entry.ts`, `run-entry.ts`, `sim/programs.ts`, `controls/react-select-list.tsx`, `hint-moments.ts` — to find every way the panel can come to show a program.
- D-165, D-167, D-169, D-170 (inside the range read) and the passages of other decisions a search of the log for the list, the panel and the saved program found (D-93, D-123, D-173, D-302, D-308, D-336 among them) — none states what changed beyond the entries above.
- D-425, for the thresholds of the size rule.
- The element's files: `elements/decisions/` skill, template, `read.md`, `decide_entry.md`, `elements/common/way_of_working.md`, `rules.md`.

## Working copies

`.runs/author/` (scripts, outputs, the clone of the screenshots repository) and `.playwright-cli/` (made by Playwright CLI at the root): both removed. The local start was stopped with `npm run local:stop`.

## Other places that state what changed

Searched the tracked files outside `.the-way`, across line breaks, for „Kopia w przejściu”, „Kopia:”, „Niezapisane zmiany”, „w tej kopii”, „Porzucono zmiany”, „Zapisano kopię”, „Zmieniasz kopię”, „ma zmiany, których”, and for „kopi” in `src`, `tests`, `balance`, `scripts` and `.claude`. Found and changed: D-96, D-166, D-168, D-171, D-172, D-173, D-174, D-212, D-342 in `foundations/decisions.md`; `guidelines/styleguide-browser-view.md`, rule „Hints of the tutorial”; the source files and tests above. Also changed: D-384, which states what the panel shows after „Usuń”. Left as they are: the quoted ways never taken in *Rejected* of D-342 („Zmieniono kopię programu”) and D-172 („Program {nazwa} zmienił się od startu przejścia…”); the texts about the backup of the database in `tests/deploy/`.

## Unread material

none

## Searches not found or unclear

- The skill `loop2-play` puts the clone of the screenshots repository in `.runs/screenshots`, while the handoff's paragraph on working copies requires the agent's own directory; I used the agent's directory.
