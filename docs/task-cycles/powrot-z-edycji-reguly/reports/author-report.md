# Author's report — powrot-z-edycji-reguly

**Status:** done with concerns

The concern: one quality test, `tests/quality/test_node_test_selection.py`, failed here in both runs, on its own limit of 60 s. See *Checks*. It is not a pass; CI has to give the result.

**Commits** on `task/powrot-z-edycji-reguly`, base `0614ae2fb`, not pushed:

- `193e1e15c` feat(browser): bring the list of rules back in place and mark what changed (code and tests)
- `5c795a486` docs(foundation): record the return from the editing and its marks (decisions and styleguide)

The version of the saved game stays 45. No code moved in a commit of its own: the size limits of D-425 give 0 functions and files over a threshold.

## Files (added / removed)

| File | + | - |
|---|---|---|
| foundations/decisions.md | 36 | 10 |
| guidelines/styleguide-browser-view.md | 5 | 3 |
| src/browser/program-panel.css | 52 | 2 |
| src/browser/view/change-marks.tsx (new) | 139 | 0 |
| src/browser/view/list-return.ts (new) | 225 | 0 |
| src/browser/view/list-place.ts (new) | 38 | 0 |
| src/browser/view/open-rule.ts | 35 | 62 |
| src/browser/view/function-editing.tsx | 27 | 12 |
| src/browser/view/function-list.tsx | 11 | 2 |
| src/browser/view/function-rows.tsx | 7 | 0 |
| src/browser/view/program-panel.tsx | 4 | 1 |
| src/browser/view/rule-list.tsx | 20 | 24 |
| src/browser/view/rule-row.tsx | 39 | 21 |
| tests/view/rule-return.test.mjs (new) | 550 | 0 |
| tests/view/function-panel.mjs | 7 | 1 |
| tests/view/gone-part-lines.test.mjs | 3 | 2 |
| tests/view/over-screen.test.mjs | 1 | 1 |
| tests/view/program-copy.test.mjs | 2 | 18 |
| tests/view/program-panel.test.mjs | 4 | 19 |
| tests/view/rule-editing-place.test.mjs | 5 | 12 |
| tests/view/tutorial-step.test.mjs | 1 | 1 |

## Foundation entries

- **D-1220**, new, `row 1`. English: once an editing closes, the list of rules stands where the player last saw it, and what would not be seen whole there goes to the middle of the window. Polski: po zamknięciu edycji lista reguł stoi tam, gdzie gracz ostatnio ją widział, a czego nie byłoby tam widać w całości, staje na środku okna.
- **D-1221**, new, `row 2`. English: an amber frame for about a second shows what the editing created or changed, an amber line shows where something was deleted, and an editing with no change shows nothing. Polski: bursztynowa ramka przez około sekundę pokazuje to, co edycja utworzyła lub zmieniła, bursztynowa linia miejsce po usuniętym, a edycja bez zmiany nie pokazuje nic.
- **D-350**, changed as *Decisions in play* commands. English: it now says only that the groups come back folded as they were; the place of the list is D-1220's. Polski: mówi teraz tylko, że grupy wracają zwinięte jak przedtem; miejsce listy podaje D-1220.
- **D-499**, changed as *Decisions in play* commands. English: `accent` gains one use, the short mark of what the player has just changed or deleted in a program. Polski: kolor `accent` dostaje jedno nowe użycie, krótki znak przy tym, co gracz właśnie zmienił albo usunął w programie.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck`, `npm run build` | 0 | final source |
| `node --test --test-concurrency=2` on the 146 files of `tests/view` that touch the panel, the lists, the functions, the run screen, the tutorial or the stylesheets | 0 | 2242 pass, 0 fail; final source |
| the same kind of batch, earlier | not kept | 1731 pass, 4 fail, all in `gone-part-lines.test.mjs`: its hand-made parts of a list lacked the new `changes`. I corrected the test's parts. The command's own exit code was masked by a later command |
| 8 files of the first run after the code | 1 | 154 pass, 5 fail: the tests that asserted `scrollIntoView`, the behaviour the task changes; rewritten |
| `node --test tests/view/rule-return.test.mjs`, first run | 1 | 2 faults of the test itself, corrected; now 25 pass |
| `node --test --test-concurrency=1 tests/browser/screen-acts.test.mjs tests/browser/screen-layout.test.mjs` | 0 | 37 pass |
| `python -B -m unittest discover -s tests/quality` | 1 | 128 tests, 1 error: `test_node_test_selection`, `TimeoutExpired` after 60 seconds; 698 s |
| the same test alone | 1 | the same timeout |
| `foundation_check.py` | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 error, 0 warn |
| `prettier --check` on `src/browser/view`, `program-panel.css`, `tests/view`, `guidelines` | 0 | clean |

**The failing quality test.** It starts one node process for a stand-in of each test file of the repository and gives them 60 s together. I ran its body with a limit of 500 s: 713 files without `rule-return.test.mjs` took 101 s, 714 files with it took 99 s, both exit 0 and no file omitted. So what the test asserts holds, and the time does not come from this change; that the load of the other two sessions causes it is a guess (the processor stood at 76 % when I looked). I did not change the limit.

The tests of `rule-return.test.mjs` were written after the code, not first. In place of a first failing run I broke the built code, one break at a time, and ran only that file:

| Break | Tests that failed |
|---|---|
| the place of the list never noted | 11 |
| the comparison with the state at opening dropped | 10 |
| the middle dropped | 3 |
| the bars at the top ignored | 1 |
| the line of a deletion dropped | 8 |
| the marks never cleared | 1 |
| the rules put by „Rozwiń na reguły” not marked | 2 |

Not run: the full gate and the rest of `tests/view`, `tests/sim` and `tests/browser` (the handoff leaves the full run to CI). No check ran longer than 15 minutes. No long measurement is left.

## Walk

Windows 11, Chromium through `playwright-cli`, headless, the local game at `https://127.0.0.1:<port>`; computer 1280×720, phone 360×740 with touch. A made-up account, a program of 21 rules in 3 groups with two uses of functions. Positions were read from the page before and after.

| Case | Verdict |
|---|---|
| A rule changed, Programy and map run, both layouts | list and row in the same place to the pixel; frame 2 px, opacity 1, then 0.5–0.6 at half a second, gone at about 1.3 s; height of the list unchanged |
| Editing with no change | same place, no mark |
| Row cut by the top edge, Enter and Escape | row goes to the middle, on the phone the middle of the room under the tabs |
| „Kopiuj regułę” | place from before the first editing, only the copy framed |
| „+ reguła” at the bottom edge | the new rule framed; list in place where the rule fits whole |
| Rule deleted in the middle; the only rule of a group | line between the rows; line above „Pusta grupa — przepuszcza dalej.” |
| Group renamed, copied, made a function, deleted as the last | frame in the header, or the line at the end |
| „Rozwiń na reguły” | both new rules framed |
| Folded group renamed; deleted at the start | frame in its header; line above the first group |
| Rule of a function changed and deleted, in the program and in the map run | as for a rule of the program |
| Function opened on its own | frame and line; the line after the last rule |
| Background and bar of the state under the frame | both stay in sight on the screenshots |
| Reduced motion | opacity stays 1 at 0, 0.5 and 0.8 s, gone at 1.2 s, for the frame and the line |
| **PR 313 (a)** phone: pick of a value; page of a function | the pick opens under its row at full width, nothing wider than the window; the page of the function shows its variables, uses and rules, nothing wider than the window |
| **PR 313 (b)** old save (version 44, made by the code of `e35c7bcb0`), map run going on and a function | loads with „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały. Trwające wyprawy i pętle zostały zakończone.”; the function, its rules and its use stand on Programy; the map run is ended, as that notice says. No error in the console |
| **PR 313 (c)** counters and streak after a reload | „Wykonano 12×, 4×, 7×, 1×” and „Passa 6/480” the same before and after |
| **PR 313 (d)** „opatrunek tu nie pasuje” in an unfolded rule during a map run | stands at the inner rule 1.20.1 under its action, which has the amber bar; read on the phone only. On the computer it was seen on the folded use, on Programy |
| Side observation | on the phone in a map run the header of a group goes from three lines to two when its count changes from „20 reguł” to „21 reguł”, so a row can move 23 px though the list stands still. The header's own text wraps; not changed |

Fell wrong and corrected: the line in an empty group began left of the text under it; the stylesheet now gives it the same inset. No test holds this, it is layout. Nothing larger was found.

Not looked at: a real phone; a browser other than Chromium; the frame under a step of the tutorial (its smooth scrolling is met in the code by an instant scroll).

Screenshots, by D-418, in `mariusznazar/screenshots`, branch `loop2/powrot-z-edycji-reguly`, commit `126b979c06d7ff2427109b4af907bfc6fdb3bebc`. Address: `https://github.com/mariusznazar/screenshots/blob/126b979c06d7ff2427109b4af907bfc6fdb3bebc/loop2/powrot-z-edycji-reguly/<name>?raw=true`, names: `komputer-przejscie-ramka.png`, `komputer-programy-linia.png`, `komputer-przejscie-linia-w-funkcji.png`, `telefon-przejscie-ramka.png`, `telefon-programy-pusta-grupa.png`, `telefon-przejscie-rozwiniete-reguly.png`, `telefon-przejscie-tu-nie-pasuje.png`, `telefon-wybor-wartosci.png`, `telefon-strona-funkcji.png`.

## Choices

- The middle is that of the room under the bars at the top, not of the whole window. Rejected: the whole window; the row would stand off the middle of what the player sees.
- The place is noted as a click or a key arrives, before it is answered, since „+ reguła” changes the list before the editing opens. Rejected: noting it at opening; it would hold the list already changed.
- The second is counted in TypeScript and handed to the stylesheet, which alone fades. Rejected: the end of the animation; with reduced motion there is none.
- A changed rule inside a folded function is marked at the row of its use. The decision's text does not say this; the task names only the folded group. Cost if wrong: one mark more.
- A copied group is brought to the middle by its header. Rejected: by the whole group, whose length can pass the window.
- *Rejected* of D-1220 is `unknown`: the task keeps no way that was offered and refused, and its column "what the cycle would otherwise guess" may not be written there as one.

## Other places that state what changed

Searched: `into sight`, `scrollIntoView`, `open-rule`, `useOpenRule`, `stuckBarBottom`, quotes of D-350 and D-499. Changed: the tests in the table above, the comment on `scroll-margin-top` in `program-panel.css`, the two rules of the styleguide. Repeats: `stuckBarBottom` and the count of the middle stood in `rule-list.tsx` and are now shared from `list-place.ts`. Named, not changed: the table of files in `guidelines/coding-browser-module.md` has no rows for the three new files; it is written by the audit of that guideline, and `open-rule.ts` still stands there as "do not copy".

**Reaches beyond the dispatch:** none in the repository; the push of screenshots, which `ui_check.md` allows.

**Unread material:** none.

**Searches not found or unclear:** none.

## Working copies

All stood in `.runs/author/`: scripts, logs, screenshots, the made-up saves, `old\` (the files of `e35c7bcb0`) and `screens\` (a clone of the screenshots repository). The tool's own files stood in `.playwright-cli/`. Both directories were removed.
