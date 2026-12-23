# Report of the one author: testy-w-przegladarce

- **Status:** done with concerns
- **Commit:** 7405ddd25b38e31e5ee962c6368fc9e9b7dd59c8 (22 files, +1757 -153), not pushed

The concerns: the time and the Linux run on GitHub are unmeasured until your 10 repeats, and the choice not to touch `tests.yml` rests on them too.

## Browser step on GitHub

Preparation: the steps of `.github/workflows/tests.yml` up to and including `npm ci` (checkout, Python, Node). The quality environment and `origin/HEAD` are not needed. `openssl` must be on PATH. Then:

```
npm run build && python -B -c "import sys; sys.path.insert(0,'scripts'); import test; sys.exit(test.browser_tests())"
```

It downloads the browser itself where it is missing.

- Local time, Windows, browser already present: the step 1 min 41 s (the tests themselves 98 s), with the build 2 min 7 s; 32 tests, all green.
- The first download took 33 s here (126 MiB, 293 MB on disk). Step plus download is therefore about 2 min 15 s here; the limit is 3 min on GitHub.
- The task's trial estimated 24 s for the whole; this is about four times that, since it covers more screens, tabs, forms and scenarios.
- `tests.yml` is unchanged. I assumed that ubuntu-24.04 has the system libraries Chromium needs because the image ships Chrome; I did not verify it. If the launch fails for a missing library, the preparation needs `node node_modules/playwright-core/cli.js install-deps chromium`, and `SET_UP_COMMANDS` in `tests/quality/test_ci_workflow.py` must allow it.

## Files

```
32 22  .agents/skills/loop2-play/SKILL.md            161 26  .agents/skills/loop2-play/phone-measure.js
32 22  .claude/skills/loop2-play/SKILL.md            161 26  .claude/skills/loop2-play/phone-measure.js
1 1    README.md                                      70 36   foundations/decisions.md
6 0    foundations/environment_facts.md               3 1     foundations/part_map.md
8 9    guidelines/styleguide-browser-view.md          24 4    guidelines/testing.md
14 0   package-lock.json                              1 0     package.json
35 0   scripts/test.py                                136 0   tests/browser/known-game.mjs
279 0  tests/browser/local-game.mjs                   220 0   tests/browser/lost-answer.test.mjs
286 0  tests/browser/screen-acts.test.mjs             167 0   tests/browser/screen-layout.test.mjs
28 0   tests/browser/screens.mjs                      12 0    tests/quality/gate_fixture.py
1 1    tests/quality/test_node_test_selection.py      80 5    tests/quality/test_test_gate.py
```

## Checks run, on the content of the commit

| Command | Exit | Time |
|---|---|---|
| the browser step above | 0 (32 of 32) | 101 s |
| `npm test -- tests/quality/test_test_gate.py` | 0 | 163 s |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | 43 s |
| `npm test -- tests/quality/test_ci_workflow.py` | 0 | 5 s |
| `npm test -- tests/quality/test_source_tool_scope.py` | 0 | 48 s |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 253 s |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 44 s |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 | 7 s |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | 15 s |
| `npm test -- tests/invariants/test_application_package_layout.py` | 0 | 5 s |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 56 s |
| `npm test -- tests/invariants/test_python_script_rules.py` | 0 | 50 s |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | 92 s |
| `npm test -- tests/invariants/test_account_server_runtime.py` | 0 | 5 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 3 warnings | |

Not run: the full `npm test` and the other Node and Python tests (your rule; CI is the gate); the mutation tests (no simulation code changed); the browser step on Linux. No check ran longer than 15 minutes.

A failure that passed when run again: while I wrote `lost-answer.test.mjs` it failed at times. Cause, found and verified by the mend: clearing the cookies in the page raced with the cookies `route.fetch` writes back. The session now ends on the server instead; after that the file passed 3 times in a row and again in the final step. An earlier failure, copying a program right after sign-in, came from the sign-in opening Siedziba; the test now opens the programs first.

## Every measure and scenario seen failing

Each break was applied to the source, built, run and taken back; none is committed (`src/` has no change). The breaks and the test each ran against stand in `author-breaks.py` beside this report: `python <that file> '<name of a break>'` from the root of the worktree. It edits the source and restores it.

| Break | Failure |
|---|---|
| Wiedza view 1400 px wide | computer: `knowledge, the tab „Czynności 26”, computer layout: the page scrolls sideways: content 1416 > window 1280`; phone: `… phone layout: the page scrolls sideways: content 1412 > window 360` |
| accounts screen scrolls sideways in its frame | `accounts, phone layout: framesThatScrollToTheSide: div.accounts-screen-host "…" content 400 > frame 344` |
| the pick of an action does not wrap | `program, the pick of an action, phone layout: textOverItsFrame: "…": text spans 55..407, its frame button.button "…" 44..326` |
| the collapser loses its own touch area | `program, phone layout: touchAreasSmallerThan48: button.button "Zwiń grupę" takes touch over 40 x 40, at least 48 x 48` |
| a new kind in `SCREEN_KINDS` | "every kind of screen the game knows has a screen measured here": `'extra'` missing |
| the tab bar of Wiedza without its layer | `knowledge, phone layout, scrolled by 280 px: „button thing-tile” lies over the tab „Czynności 26”`, and the same for the other three tabs |
| the focus not moved | both layouts: `headquarters in the … layout`, `onOpenScreen: false` for `true` |
| a ring round the screen | both layouts: `rings: ['screen headquarters-screen']` for `[]` |
| the page scrolls to the screen it opens | computer: `programs …`, `scrolledBy: 56` for 0; phone: `headquarters …`, `scrolledBy: 115` for 0 |
| a second line in a drag | both layouts: `one line, in one place, in every frame`, a second line 40 px higher |
| the line jumps under a standing pointer | both layouts: the same sentence; phone 404.7 for 394.7 |
| the rule lands at the end of the group | phone: the rule stands last in the group, not where the line stood |
| the kept game goes to any account | `[ 'Gra pierwsza', 'Gra pierwsza (2)', 'Gra pierwsza (2) (2)' ]` for `[ 'Gra druga' ]` |
| a kept game not loaded whole takes the server's save for its own | both cases: the sentence „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” did not appear in 15 s |
| the game does not know its own save after a restore | `the page says „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.”`, 1 for 0 |
| an error nothing handles | `errors the page did not handle`: `uncaught kind=Error code=none place=view/last-resort.installLastResort` |

- The landing break was seen failing only in the phone layout: its first form did not compile, and I repeated it there. Both layouts run the same test body.
- My first break of the tab bar's layer removed another rule and rightly passed; the row above is the right one.
- The breaks showed three weak messages, mended before the commit: the walk over tabs timed out on a page wider than the phone, the scroll test repeated each fault at every height, and the restored-game test said only `1 !== 0`. The three breaks were run again after the mend. The other breaks ran before it; their assertions did not change.

## Own-work check and walk

- Each item 1 to 19 of *To do* was read against the diff. Items 4 to 6, 9 to 12 and 14 are shown by the table above; 1 to 3 by the browser step and `test_test_gate.py`; 13 by reading.
- No server, browser or database of a run stayed after the runs: no process of this worktree was left, and `.runs/local-start` was empty.
- No walk: the change alters no behaviour a user sees, since no file of `src/` changed. No fault of the game's layout was found.

## Foundation entries

- **D-75** — `the cycle's`
  - EN: Carries row 4 whole. Permanent browser tests hold a chosen set; every other journey is still checked by hand, a changed screen is still looked at, and a new scenario comes with the fix of a defect only a browser shows.
  - PL: Niesie cały wiersz 4. Stałe testy w przeglądarce pilnują wybranego zestawu; resztę ścieżek sprawdza się ręcznie, zmieniony ekran dalej się ogląda, a nowy scenariusz dochodzi z naprawą usterki widocznej tylko w przeglądarce.
  - Pair as it stands after my change:
  > - complies: a changed player journey outside the set checked by hand in a browser; a changed screen looked at in a browser though every test of the set passed; the fix of a defect that only a browser shows coming with a scenario that fails without it
  > - violates: a change of a screen merged unseen because the tests in the browser passed; a scenario in the browser added with no such defect behind it, or for what a lower level of tests shows; a change of a player journey outside the set merged with no manual check of that journey
- **D-81** — `the cycle's`
  - EN: Carries row 5 whole. A fourth level, browser test: the built game with its server driven in a real browser, only for what no lower level shows.
  - PL: Niesie cały wiersz 5. Czwarty poziom, browser test: zbudowana gra z serwerem w prawdziwej przeglądarce, tylko dla tego, czego niższy poziom nie pokaże.
  - Pair as it stands after my change:
  > - complies: a test in `tests/view/` that starts child processes counted as an integration test; a test that starts the built application in a container and checks only that it answers, counted as a smoke test; a test that opens a screen in Chromium to measure whether its page scrolls sideways, counted as a browser test
  > - violates: a test that reads files of test data, uses the network or starts a process counted as a unit test because it stands in `tests/sim/` or `tests/view/`; a smoke test presented as proof of a complete game journey; a browser test of a rule that a test on jsdom or of the simulation shows; a fifth level of tests added to `guidelines/testing.md`
- **D-405** — `the cycle's`
  - EN: Carries row 1 whole. The browser tests are a stage of the full gate after the Node tests and before the Python tests, beside neither, and their failure stops the gate.
  - PL: Niesie cały wiersz 1. Testy w przeglądarce są osobnym krokiem pełnych testów po testach Node, przed testami Pythona, a ich porażka zatrzymuje całość.
  - Pair as it stands after my change:
  > - complies: the Node tests and then the browser tests run as stages of their own before the directories of Python tests, and the foundation check after those, and the check of the instruction files after the foundation check; a run that finds a stage failing runs no stage after it
  > - violates: the Node tests or the browser tests started beside the directories of Python tests; a failing browser test that lets the gate go on; the foundation check run before the directories of Python tests; the check of the instruction files run before the foundation check; a stage run after a stage that failed
- **D-690** — `the cycle's`
  - EN: New. Carries row 2 whole. playwright-core at one exact version drives its own Chromium under node --test; the run that needs the browser downloads it, and a failed download fails the run with one sentence.
  - PL: Nowa. Niesie cały wiersz 2. playwright-core w jednej dokładnej wersji prowadzi własne Chromium w node --test; brakującą przeglądarkę pobiera przebieg, który jej potrzebuje, a nieudane pobranie oblewa go jednym zdaniem.
  - Pair as it stands after my change:
  > - complies: a new version of the library named exactly in `package.json`, its Chromium downloaded by the next run of the browser tests; a step of CI that downloads the browser before the one command
  > - violates: `playwright-core` declared with a range of versions; the browser tests started in the Chrome or the Edge installed on the machine; a second runner of tests, such as Playwright's own; a script of the package's installation that downloads a browser
- **D-691** — `the cycle's`
  - EN: New. Carries row 3 whole. The screens are measured on a state where the character knows everything in the game's data, and the tests name no content of the game.
  - PL: Nowa. Niesie cały wiersz 3. Pomiar stoi na stanie, w którym postać zna wszystko z danych gry, a testy nie wymieniają treści gry z nazwy.
  - Pair as it stands after my change:
  > - complies: a new item of the data that joins the backpack of the measured state by itself; a measure that fails on a name of a new skill wider than its frame, mended in the screen
  > - violates: a saved game kept in a file for the browser tests; a browser test that opens the page of a named map other than the first, or waits for a named item; an item left out of the measured state because its name does not fit
- **D-88** — `the cycle's`
  - EN: The four things the permanent tests hold leave the manual check; other events, focus and SVG stay manual, and the wait for the craftsman's project is gone.
  - PL: Cztery rzeczy, których pilnują stałe testy, wychodzą z ręcznego sprawdzania; reszta zdarzeń, fokusu i SVG zostaje ręczna, a czekanie na koniec projektu rzemieślnika znika.
  - Pair as it stands after my change:
  > - complies: a change of a click, a key or the focus of a screen checked by hand in a browser, its test on jsdom proving only the logic it runs; a test of a trust boundary kept whatever this exclusion leaves to a person
  > - violates: a test on a hand-made document model or on jsdom presented as proof of a real event, of focus or of the drawing of SVG; an automated test of real browser events, focus or SVG added with no defect behind it that only a browser shows; a refusal test of a trust boundary left out on the ground of this exclusion
- **D-83** — `the cycle's`
  - EN: The browser tests may have a directory of their own; names and selection by npm test stay.
  - PL: Testy w przeglądarce mają własny katalog; nazwy i uruchamianie przez npm test zostają.
- **D-417** — `the cycle's`
  - EN: An agent's inspection stays; a script of it left in the repository is a violation only outside the set of D-75.
  - PL: Oglądanie gry przez agenta zostaje; skrypt oglądania w repozytorium narusza decyzję tylko poza zestawem z D-75.
  - Pair as it stands after my change:
  > - complies: a changed screen operated once through Playwright CLI, the evidence in the request,
  > - violates: a script of such an inspection left in the repository outside the set of browser tests that D-75 bounds; a request that drops the person's check
- **D-85** — `the cycle's`
  - EN: Names the exemplar of the browser test level: only the test of the open pick of an action in the phone layout.
  - PL: Nazywa wzorzec poziomu browser test: tylko test otwartego wyboru czynności w układzie telefonu.
- **D-264** — `the cycle's`
  - EN: Its Rejected no longer says D-75 and D-88 defer browser tests, but that D-81 keeps them for what no lower level shows.
  - PL: W odrzuconych nie mówi już, że D-75 i D-88 odkładają testy w przeglądarce, tylko że D-81 trzyma je dla tego, czego niższy poziom nie pokaże.
- **D-89** — `the cycle's`
  - EN: Only an example was matched to the new D-75.
  - PL: Uzgodniony tylko przykład z nową D-75.
- **D-396** — `the cycle's`
  - EN: Only its Verification changed: it names what the browser tests hold.
  - PL: Zmieniło się tylko pole Verification: nazywa to, czego pilnują testy w przeglądarce.
- **playwright-browser-version-match** (new environment fact, *Based on* of D-690) — `the cycle's`
  - EN: Each version of Playwright needs specific versions of browser binaries, which its command line installs.
  - PL: Każda wersja Playwrighta potrzebuje określonych wersji przeglądarek, które instaluje jego polecenie.
- **part map** — `the cycle's`
  - EN: `tests/browser/**` belongs to build-tools, and Playwright's browser downloads join the external context as untrusted.
  - PL: `tests/browser/**` należy do build-tools, a pobieranie przeglądarek Playwrighta dochodzi do kontekstu zewnętrznego jako niezaufane.
- **Rows 6 and 7** — written in `guidelines/testing.md`, recipe `browser test`, Time and randomness; no entry is written for them.

The pairs of D-690 and D-691 are wholly mine; those of the changed decisions stood before and I changed parts of them (the diff shows which). The rows give no pair. D-83, D-85, D-89, D-264 and D-396 have no new pair; their wording is in the diff.

## Choices

- **The measure is a new shape, not an addition.** `phone-measure.js` now gives `scrollsToTheSide`, `framesThatScrollToTheSide`, `textOverItsFrame`, `touchAreasSmallerThan48` and `linksInsideSentences`, and reads what element takes a touch at a point. Rejected: keeping the old lists beside it, which report allowed things. Cost if wrong: an agent used to the old names reads the skill again.
- **Two exceptions, each named with its decision:** the bar of tabs (D-276) and the strip of a region, on Mapy only (D-331).
- **The session ends on the server,** from a second client with the same session, not by clearing cookies. Rejected for the race above.
- **`--only-shell` and `--no-remove`** at the install: no browser with a window, and other programs' browsers stay. Cost: old versions stay on the disk until someone removes them.
- **The files are in `build-tools`,** the part that may import both the game and the measure (item 19).
- **The styleguide and the README are changed too,** since both stated what this change made false.

## Reach beyond the dispatch

- `README.md`, `guidelines/styleguide-browser-view.md` and `foundations/environment_facts.md`: see the next section.
- Read outside the list: the product code the tests drive, the foundation templates, and `.runs/testing/browser-test-tool.md`, which the task names. Playwright's docs at tag v1.66.0 were read for the new fact.

## Other places that state what changed

Searched all tracked files outside `.the-way` for: the three levels, deferred or manual-only browser tests, the wait for the craftsman's project, the order of the stages, "Nothing of it stays", and the old names of the measure's lists.

- Changed: `README.md` ("Local work and checking": the stages and the download); `guidelines/styleguide-browser-view.md` (three places that named old lists); D-89, D-264, D-396.
- Named only: none. `.github/workflows/tests.yml`, the glossary and the invariants stay true.
- Repeats of code taken over: none; the measure exists once, in two byte-equal copies of the skill.

## Unread material

- `guidelines/testing.md`: long recipe lines of other levels were read in part (cut by the output). The sections I changed were read whole.
- `guidelines/styleguide-browser-view.md`: only the sections I changed; no file of `browser-view` changed.

**Searches not found or unclear:** none.

## Working copies

All stood in `.runs/author/` (scripts, logs, screenshots) and were removed. No worktree or clone was made. Left on the computer: Playwright's headless Chromium in `Playwright's browser directory in the user's profile`, which the tests use, and the ignored `.runs/quality-venv` that the quality test makes.
