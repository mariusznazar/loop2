# Correction 1 of the request of task samouczek

## Status

done

## Files and commits

Range: `2ee99d716d374f4b7cdb8511dc546dabc798fe31..a3993cc866b85d882cc756bf69b1fa1bb2115a87`; nothing pushed.

- `f854ec0f0cca9dac04b57cad726c17101921fcaf` fix: a „✕” of a hint that a window covers only in part stays in reach (D-482)
- `2c4e4c7ef728af2e1683f039dedfae5b52f78983` fix: more space under the heading „Kto idzie”
- `a3993cc866b85d882cc756bf69b1fa1bb2115a87` test: the headers of three test files

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 20 | 16 |
| `guidelines/styleguide-browser-view.md` | 6 | 5 |
| `src/browser/maps-screen.css` | 7 | 1 |
| `src/browser/view/controls/react-hint.tsx` | 19 | 18 |
| `tests/view/add-rule-reason.test.mjs` | 2 | 3 |
| `tests/view/hint-frame.test.mjs` | 66 | 11 |
| `tests/view/hints-maps-screen.test.mjs` | 2 | 2 |
| `tests/view/hints-program-panel.test.mjs` | 47 | 3 |
| `tests/view/shared-controls.test.mjs` | 2 | 2 |

Tests that hold a sentence of a decision by a line `decision:` and are added or altered, for the request to name (WAY-03):

- `tests/view/hint-frame.test.mjs`: new case „a window over a part of a frame takes the frame's close button out of reach only while it covers the whole of the button”; the case „with a window covering the frame, …” has a new title, `Breaks:` comment and `decision:` quotation, its assertions unchanged.
- `tests/view/hints-program-panel.test.mjs`: new case „a window of a rule group lies over the stack: …”.

## Remarks, as made

### 1. „Części rzeczy nie sprawdzono w prawdziwej przeglądarce (telefon, Firefox, Edge i reszta listy) — przepuść, bez zadania (trzymają je testy).”

Not changed.

### 2a. „popraw w tej prośbie: bez pętli zarobkowej pierwsza podpowiedź zachodzi kilka pikseli na dolną krawędź nagłówka nad listą „Kto idzie” (`src/browser/maps-screen.css`, `.maps-who-program > .hint-place`)”

Made. `.maps-who-heading` in `src/browser/maps-screen.css` takes `--space-m` below it in place of `--space-xs`, with the reason in a comment. The frame and its place are unchanged. Measured in Chromium (top..bottom in px):

| Page area | Before (`2ee99d71`) | After |
|---|---|---|
| 360 x 740, touch, no loop | heading ..874.4, frame 868.1..952.6: 6.3 over | heading ..874.4, frame 876.1..960.6: 1.7 clear |
| 1280 x 720, no loop | heading ..379.1, frame 374.7..427.5: 4.4 over | heading ..379.1, frame 382.7..435.5: 3.6 clear |
| 600 and 1100 x 800, touch, no loop | not measured | heading ..805.6, frame 813.8..891.8: clear |
| 360 x 740, with an earning loop | not measured (the fix report of the return step has the frame under the name) | heading ..1017.2, frame 1093..1177.6; name 1029.2..1077.2 above it and in reach, „Zatrzymaj” 1125.6..1173.6 under it and out of reach |
| 1280 x 720, with an earning loop | not measured | heading ..379.1, frame 409.5..462.3; name 391.1..409.3 above it and in reach, „Zatrzymaj” 435.5..458.3 under it and out of reach |

Name and „Wejdź” as before: with no loop the name is under the frame and out of reach, „Wejdź” below it; no scroll to the side. No test: jsdom lays nothing out, and a case of the stylesheet value would only fail on a deliberate change.

### 2b. „popraw w tej prośbie: okno reguły zakrywające tylko część podpowiedzi wyłącza jej „✕”, choć go częściowo widać (`react-hint.tsx`) — widoczny przycisk, który nie działa; najmniejsza zmiana, która usuwa sprzeczność (albo „✕” działa, gdy go widać, albo nie jest go widać)”

Made, the first of the two ways: a „✕” works while any part of it is seen. `lay` in `src/browser/view/controls/react-hint.tsx` makes a „✕” `inert` only where the window covers the box of that „✕” whole (`coveredBy`), in place of where it overlaps the frame at all. Counting a hint as shown is unchanged. Brought along: D-482, the styleguide rule „Hints of the tutorial”, the comments of the module, the header and one case of `hint-frame.test.mjs`.

### 2c. „popraw w tej prośbie: nagłówki testów mówiące, że ich przypadki nie przechodzą (Minor findings 1: `tests/view/hints-program-panel.test.mjs:6-7`, `tests/view/hints-maps-screen.test.mjs:5-6`, `tests/view/add-rule-reason.test.mjs:7`, komentarz `tests/view/shared-controls.test.mjs:2275-2276`) — niech mówią prawdę”

Made at all four places. The three headers lose the sentence on failing until a slice. The comment of `shared-controls.test.mjs` now says that each case of the frame loads the module through `hintFrame`, so a fault in loading it fails those cases alone; the code is unchanged.

### 2d. „popraw w tej prośbie: Minor findings 2 — *Verification* D-482 nazywa w `tests:` tylko okno reguły programu, a zdanie także okno grupy reguł; doprowadź do zgody”

Made by holding the group window with a test and naming it, not by narrowing the sentence: a new case of `hints-program-panel.test.mjs` opens the window of a rule group over the stack of the column of the program (its „✕” covered whole out of reach, nothing in the window out of reach, the „✕” back once the window closes), and the clause `tests:` names „a window of a program rule or of a rule group”.

### 2e. „przepuść: podpowiedź w ukrytej karcie (niesprawdzone; gdyby się zdarzyło, „Pokaż podpowiedzi od nowa” ją przywraca)”

Not changed.

### 2f. „scena na telefonie szersza o 12 px i napis obrażeń o 1 px na pasku zdrowia: porównaj z bazą 3c011282; jeśli to wnosi ta zmiana — popraw, jeśli było przed nią — przepuść i zapisz w opisie, że było.”

Both stand on the base `3c011282` with the same numbers, so neither is changed. Both builds run locally, Chromium, 360 x 740 with touch, states composed with each build's own simulation.

| Measure | Base `3c011282` | Head `2ee99d71` |
|---|---|---|
| world area of a map run (`.world-area`) | box 318, content 330; page does not scroll to the side | the same, with and without hints |
| scene | `.scene-place` 9..351, `.scene` 12..348 (336 wide), world 21..339 | the same boxes |
| health cell at a wolf's blow | 630.36..678.36 (a `div`) | 630.36..678.36 (a `button`) |
| box of the health bar | 653.55..657.55 | 653.55..657.55 |
| box of the blow text | top 657.17: 0.38 px into the box of the bar | top 657.17: 0.38 px |

The corrected build gave the same world area (318 and 330); the correction touches no rule of the screen of a map run. The earlier „1 px” (713 against 714) is this overlap in rounded numbers. The blow was composed on Las — głębiej, minute 213, „−91 · wilk”, a killing blow.

For the description: „Scena na telefonie (360 px) szersza o 12 px od obszaru świata (pole 318 px, zawartość 330 px; strona nie przewija się w bok) i napis obrażeń wchodzący niecały piksel w pole paska zdrowia (0,38 px) były przed tą zmianą: te same liczby na bazie 3c011282 i na gałęzi. Nie zmieniane.”

### Accepted

„Przyjmujesz scaleniem 3–10: przyjęte (w tym nowa treść podpowiedzi o passie …)” and „Przegląd fundamentu loop2 (80 scaleń): linia w backlogu stoi z datą ustawioną przez Mariusza — bez zmian.” Nothing of these is changed. D-482 is changed by remark 2b, so the request puts that entry before the human again.

## Return step

Where each settlement went:

- A „✕” in sight stays in reach: the decision log, D-482 (binding sentence, *Verification*, one sentence of *Rationale*, one way in *Rejected*, which is the second way remark 2b names), and the styleguide rule „Hints of the tutorial”.
- The space under „Kto idzie”: a single value in the product's stylesheet, with a comment at it; no entry.
- No environment fact, no glossary term; the part map is unchanged, since no tracked file is added.

D-482, mark: the cycle's (changed for the human's remark; no row or projected entry carries it). No pair added.

- English: A hint's „✕” stays in reach; a window of a program rule or of a rule group takes it out of reach only where it covers that „✕” whole, and everything in the window stays in reach.
- Polish: „✕” podpowiedzi zostaje w zasięgu; okno reguły albo grupy reguł wyłącza go tylko wtedy, gdy zakrywa go całego, a wszystko w oknie zostaje w zasięgu.

D-482 compared with `lay`, `useStandingWindow` of `program-panel.tsx` and the cases named by its clause: it agrees. The search of the foundation was a search of the decision log for sentences naming „✕” with a hint or a window, and of the other foundation files for „✕”; D-04, D-40, D-288, D-395 and D-407 need no change.

## Checks

Each `npm test -- <file>`, one file at a time, on the code that was then committed unchanged; all exit 0:

| File | Result |
|---|---|
| `tests/view/hint-frame.test.mjs` | 14 pass |
| `tests/view/hints-program-panel.test.mjs` | 32 pass |
| `tests/view/hints-maps-screen.test.mjs` | 8 pass |
| `tests/view/hints-run-screen.test.mjs` | 8 pass |
| `tests/view/maps-screen.test.mjs` | 53 pass |
| `tests/view/rule-window.test.mjs` | 11 pass |
| `tests/view/shared-controls.test.mjs` | 78 pass |
| `tests/view/add-rule-reason.test.mjs` | 4 pass |
| `tests/view/program-panel.test.mjs` | 60 pass |
| `tests/view/account-screen.test.mjs` | 134 pass |
| `tests/invariants/test_browser_view_token_values.py` | 4, OK |
| `tests/invariants/test_browser_view_focus_outline.py` | 3, OK |
| `tests/invariants/test_application_build_kitchen_sink.py` | 3, OK |
| `tests/quality/test_quality_invariants.py` | 8, OK |
| `tests/quality/test_function_and_file_size.py` | 2, OK |

- `python -B .the-way/elements/common/foundation_check.py`, after the commits: exit 0, 0 errors.

Failing runs, each followed by a passing one:

| Command | Exit | What failed |
|---|---|---|
| `npm test -- tests/view/hint-frame.test.mjs`, new case written, code untouched | 1 | 13 pass, 1 fail: „the window over the frame below the button: expected false, got true” |
| `npm test -- tests/view/hints-program-panel.test.mjs`, with `useStandingWindow` broken for a moment to pass over the window of a group, then restored | 1 | 31 pass, 1 fail: the new case, „the frame's „✕” under the window is out of reach: expected true, got false” |
| `foundation_check.py --skip-test-citations`, after the edit of D-482 | non-zero (the call was piped, the code not captured) | 1 error: the quotation at `tests/view/hint-frame.test.mjs:204` stood in no binding sentence; the line was updated |

Not run: the whole gate and `npm test` with no file (the handoff); `check_instructions.py` (no instruction file changed); StrykerJS (the testing guidelines give it for `simulation` alone). CI runs the one command on the request.

## Check of the screens in the running game

Chromium through `playwright-cli` 0.1.22 against `npm run local`; computer 1280 x 720 without touch, phone 360 x 740 with touch. Accounts made up at `example.test`, made by the card's request `POST /api/accounts` and not through the card's fields; states composed and sent by the ordinary save request.

| Case | Observed | Verdict |
|---|---|---|
| hint 1, new character, both layouts | heading „Kto idzie” whole above the frame (screenshots) | ok |
| window under the second new rule, before the correction | a „✕” wholly above the window `inert` (computer 240.5..263.3, window from 271.9; phone 134.9..182.9, window from 211.7); the point under it answered the frame, not the button | the fault of 2b, reproduced |
| the same after the correction, both layouts | in reach, the points at its top, middle and bottom answer the button; click and tap remove that hint, the window stays, the focus on a „✕” | ok |
| window cutting a „✕” (phone, window moved up with „↑”) | in reach; a tap removes the hint | ok |
| window under a stack of four hints (phone, „Dodaj regułę z tym”) | the „✕” covered whole (292.4..340.4, window 211.7..527.7) `inert`; one cut near its top (207.8..255.8, 3.9 px seen) in reach; nothing in the window `inert` | ok |
| Enter on a „✕” whose next frame's „✕” is covered whole | the hint goes, the focus on a „✕” of the same stack, the window stays | ok |
| console of the phone session, read twice | 0 errors | ok |

Not checked in the browser: the window of a rule group over the stack (held by the new case); the group window and the partial cover in the computer layout; Firefox, Edge, a real phone.

Screenshots: looked at before and after, none shown. The place the foundation settles for a shown screenshot is a repository reached by a push, and the handoff says to push nothing. The description's screenshots of hint 1 on the card (`slice19-hint1-card-1280` and `-360`) show the screen before this correction.

## Own-work check

Requirement most likely unmet: „„✕” works when it is seen”, since jsdom does no hit testing and a case there reads only the attribute. Check: in the browser, for each „✕” near a window, `elementFromPoint` at its top, middle and bottom, and a real click or tap. It showed the cases in the table above; no „✕” with a visible part was found out of reach.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| A „✕” works while a part of it is seen | not drawing a „✕” while it is out of reach: one line of CSS, but a „✕” wholly in sight below or above the window's edge would vanish, since the old reach was read from the frame | one condition, one sentence of D-482 and of the styleguide. Accepted: a „✕” with only a few px in sight works, its glyph hidden |
| The heights alone tell whether the window covers a „✕”, as the control already reads the window | comparing the sides too; the window measured at least as wide as the stack in both layouts (computer 739..1263 over 755..1247, phone 9..351 over 21..339) | one condition |
| More space under the heading „Kto idzie”, with a hint or without | less padding in the frame of hint 1: a screen's stylesheet changing the look of the shared control, and with a loop at 1280 px the resurrection line would peek over the frame | one value; the section stands 8 px lower |
| `--space-m` | `--space-s`, 4 px more than before, less than the 4.4 and 6.3 px of overlap | one token |
| A case of the group window | narrowing the clause to the window of a program rule, which leaves the sentence's other window unnamed | one case to delete |
| One sentence of *Rationale* and one way in *Rejected* of D-482 | the binding sentence alone, which would lose the reason of the remark | two sentences to delete |

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/ui_check.md`, `task-cycle/skill/return_step.md`, `foundation_step.md`, `elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `decisions/template.md`, `decisions/examples.md`, `elements/common/rules.md`, `way_of_working.md`, WAY-02 and WAY-03 of the-way's log: for the return step. The index script of the decisions was not run; the entries named by the handoff and a search stood for the selection.
- `.runs/task-cycles/samouczek/reports/review-return-report.md`, `review-return-fix-report.md`, `fix-return-report.md`, parts of `fix-whole-report.md` and `executor-19-report.md`, and `fix-return-probe-compose.mjs`: the findings the remarks name and how they were measured.
- `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`, `.playwright/cli.phone.config.json`; parts of `src/browser/sim/data/hints.ts`, `data/maps.ts`, `sim/game.ts`, `view/body-blow.ts`, `view/body-row-cells.tsx`, the difference of `run-screen.css` from the base: to compose states and measure.
- Parts of `view/maps-screen.tsx`, `view/program-panel.tsx`, `styles.css`, `tokens.css`, `tests/view/rule-window.test.mjs`, `program-panel.test.mjs`: where the frame lies and how a group window opens.
- `.the-way/task-cycle/remarks_check.py` (start): the form this report's last section takes.
- The user's rule files on scripts and on git, which a hook of the session delivered.

## Working copies

- `.runs/correction-1/` (scripts, composed states, logs, and `base/`, a worktree of `3c011282` with its `.the-way` at the pinned commit and its dependencies from `npm ci`; its first `npm run local`, before `npm ci`, stopped on a missing module): the worktree removed with `git worktree remove --force` and `git worktree prune`, then the directory by its full path.
- `.playwright-cli/` in the worktree root (screenshots, snapshots, console logs): removed. The browser sessions are closed and the local starts ended with `npm run local:stop`; the start's database under `.runs/local-start/` stays, as the play skill gives.
- Kept in `reports/`: `correction-1-probe-compose.mjs` (`node <file> team|loop|run|blow|band [nohints]` in the root of a built checkout), `correction-1-probe-mksend.sh` (`bash <file> state.json send.js`), and run with `playwright-cli --raw run-code --filename <file>` on the open game: `-register.js`, `-hint1.js`, `-window.js` then `-window-second-rule.js`, `-window-under-band.js`, `-scene.js`, `-blow.js`.

**Other places that state what changed:** searched with `git grep` over `src`, `tests`, `guidelines`, `foundations`, `.claude`, `scripts` and `balance` for the old sentence on the „✕” under a window in English and Polish, for „✕” in the other foundation files, the kitchen sink and the stylesheets, and for test comments on cases that fail until a slice or on a module still missing.

- Changed: D-482 in `foundations/decisions.md`; the rule „Hints of the tutorial” of `guidelines/styleguide-browser-view.md`; the module comment and the comments of `lay` in `react-hint.tsx`; the header and the covering case of `tests/view/hint-frame.test.mjs`; the comment at `.maps-who-heading`.
- Read and left, as they hold: the module comment of `program-panel.tsx`; the comment of `.hint-place` in `styles.css`; in D-482 the *Rationale*'s „its „✕” may be out of reach until the window closes” and the clause on counting a hint as shown under a window that covers it whole.
- Named only: the two places below.

## Defects left uncorrected

- `tests/view/hint-frame.test.mjs:116-117`, comment of `mountHints`: „a case that needs it fails on its missing module alone” speaks of the module as missing; it is not among the places of remark 2c.
- `guidelines/styleguide-browser-view.md:427`, rule „States of shared controls”, the frame of a hint: „stojącą podpowiedź zawsze da się zamknąć” does not hold while a window covers its „✕” whole (D-482).
- `src/browser/maps-screen.css`, `.maps-who-heading`: at 360 px the heading „Kto idzie” has 1.7 px between it and the block of hint 1, less than the 3 px focus outline, so the lower part of its ring lies under the block while it holds a shown focus (from the boxes and the computed outline; a keyboard ring was not looked at). Before this correction the block lay over the heading's text too.

## Unread material

- `src/browser/maps-screen.css`, `tests/view/hints-program-panel.test.mjs`, `tests/view/hints-maps-screen.test.mjs`, `tests/view/add-rule-reason.test.mjs`, `tests/view/shared-controls.test.mjs`: files of the remarks that I changed, read in the ranges around what I changed and the helpers used, not whole.

## Searches not found or unclear

- The handoff says to push nothing, while the check of a changed screen shows a screenshot by a push to the repository of screenshots; I read the handoff as covering that push too.
- The remarks accept „3–10” of a list that neither the remarks file nor the handoff holds; nothing of the accepted items was changed.
