# Report — correction 1, task mapy-maga (the human's remarks on request 192)

**Status:** done

Range: `3f71cb2e..bc40ed56` on `task/mapy-maga`. Nothing of loop2 was pushed.

## Commits

| Commit | What |
|---|---|
| `d9d44330` | fix: a chosen greyed cell of a pick draws its dashed frame in `selected` (remark 4) |
| `6d1c1d05` | test: the case of N-1 works on its own copy of the simulation's skill data (Minor 1) |
| `8195fe6c` | test: the comment above the case of the buttons of the end-of-run window (Outside the scope 5) |
| `fa57fe7d` | docs: both copies of the balance skill, the order of measuring and 29 programs (Minor 3, Outside the scope 3) |
| `bc40ed56` | test: the `decision:` line of the new case quotes D-289 from the start of a sentence |

## Files (added / removed lines)

| File | + | - |
|---|---|---|
| `src/browser/styles.css` | 9 | 3 |
| `tests/view/shared-controls.test.mjs` | 52 | 0 |
| `guidelines/styleguide-browser-view.md` | 3 | 1 |
| `tests/sim/suppression-reasons.test.mjs` | 40 | 9 |
| `tests/view/end-window.test.mjs` | 4 | 3 |
| `.claude/skills/loop2-balance/SKILL.md` | 7 | 5 |
| `.agents/skills/loop2-balance/SKILL.md` | 7 | 5 |

## Each remark and what was done

**4 (fix) — a chosen greyed cell shows no chosen frame. Fixed.** Cause: `.button.pick-cell.greyed` sets `border-color: var(--text-disabled)` with a higher specificity than `.button.selected`. One rule added after it, `.button.pick-cell.greyed.selected { border-color: var(--selected); }`, and the comment of the pick cell says so. The cell keeps the greyed look (dashed frame, name in `text-disabled`, reason) and its frame is in `selected` (D-289 "as picked and greyed", D-40). Test, written first: "the stylesheets draw a chosen greyed pick cell with its dashed frame in selected and its name in text-disabled, and a greyed one not chosen with its frame in text-disabled" in `tests/view/shared-controls.test.mjs`; it also holds the chosen greyed one under the pointer. One sentence added to the rule *States of shared controls* of the styleguide, since its sentence that a greyed cell has a frame in `text-disabled` would no longer hold for a chosen one. The kitchen-sink page already shows this state ("Komórka wyboru wybrana", disabled) and needed no change.

**5 (check first) — the card's link 17 px tall on a phone. D-396's exemption covers it; nothing changed.** Evidence:

- D-396: "A link inside a running sentence keeps the size of its text; a link that stands by itself as a control holds the minimum."
- D-287, which gives this link, calls the whole text one sentence: "Wherever the sentence under the buttons of a character stands, „Wróć do niego i je zakończ, żeby wysłać postać.” in it is a link to the screen of that manual map run"; its Verification: "the rest of the sentence standing before it as text".
- Code (`RunWaitingNote`, `src/browser/view/maps-screen.tsx`): one `<p>` holding the text „Przejście na mapie {mapa} jest niezakończone. ” and then the `<a>`, `display: inline`, 13 px as the paragraph, underlined.
- The comment of the phone block of `src/browser/maps-screen.css` already classes it: "The link in the sentence about a map run that waits (`maps-who-run-link`) is a link inside a running sentence and keeps its size."
- Measured on Martwa strefa: at 1280 x 720 the paragraph is one line (text 320 px, link 283 x 17 px right after it); at 360 x 740 with touch the paragraph is 318 x 36 px, the text on line 1 (317 x 17) and the link on line 2 (283 x 17). No scrolling to the side.
- What speaks the other way, for the human to weigh: grammatically the link is a sentence of its own, and at 360 px it wraps to the second line, so it fills that line alone. It stays a line of the same paragraph, with no gap, box or button look, and a target 48 px high there would break the paragraph, which is the reason D-396 gives for the exemption.

Text for the request's description (in the language of the request, for the orchestrator to place): „Odnośnik „Wróć do niego i je zakończ, żeby wysłać postać.” na karcie mapy (283 × 17 px na telefonie) zostaje: D-396 zwalnia odnośnik wewnątrz toczącego się zdania z minimum 48 px, a D-287 nazywa ten tekst jednym zdaniem, w którym te słowa są odnośnikiem; stoi on w jednym akapicie z tekstem przed nim. Przy 360 px przechodzi do drugiej linii akapitu i zajmuje ją sam.”

**Minor 1 (N-1). Done.** The case "an action that a skill the map does not suppress grows too is not suppressed there" no longer pushes into the shared `SKILLS`. `ownSimulation()` in the same file loads the built `data/skills.js` and `understanding.js` again under the address mark `?own-copy`, which a `registerHooks` resolve hook (removed after the loading) passes to every import below them; the case adds the grower to that copy, after a precondition that its `SKILLS` is not the shared one.

**Minor 3 (M-1). Done**, both copies: the command first measures the maps it names, each after its chain, then for the comparison the widened maps in the order of the maps' data, each after its chain, none twice; a run naming only `forestRavine` measures Las — jar and its chain, then Las — głębiej II, Pustkowie, Zbocze and Las — matecznik, and prints the rows of Las — jar only. Matches `balance/progression.mjs` (`const wanted = mapIds.map(measure)` before `comparisonOf`) and the probe below.

**Outside the scope 3. Done**, both copies: "29 programs". The list holds 29 and the map check printed rows `P1`–`P29`. The "about 55 seconds" beside it, and the same figure under *Timing*, are unchanged; see *Observations*.

**Outside the scope 5. Done**: the comment now names what the case checks — a button in the scrolling part or a scrolling part the keyboard cannot reach, a wrong kind or order, „Otwarte: …” after a death, a missing one for a map the completed one opens (after Las, after Las — głębiej), and one after Las — matecznik, which opens none. D-188 left the list of the comment: the case lays no cut trip plan.

**6, the other items and findings:** nothing changed for them.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/shared-controls.test.mjs`, new case, before the style | 1 | 71 of 72; "chosen and greyed": frame `var(--text-disabled)` where `var(--selected)` expected |
| the same, after the style | 0 | 72 of 72 |
| the same, after the change of the `decision:` line | 0 | 72 of 72 |
| `npm test -- tests/view/character-gear-pick.test.mjs` (computed styles of pick cells) | 0 | 12 of 12 |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | 10 of 10 |
| the same with `growers.every` turned into `growers.some` in `src/browser/sim/understanding.ts` for a moment | 1 | 9 of 10; the case with its own copy fails |
| the same, source restored (`git status` showed the test file alone) | 0 | 10 of 10 |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run <copy of stryker.config.json with testFiles suppression-reasons and suppression> --mutate "src/browser/sim/understanding.ts:102-112"` | 0 | the tap runner's first run passes with the hook; 9 of 9 mutants killed |
| `npm test -- tests/view/end-window.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests |
| `cmp` of the two copies of the balance skill | 0 | alike |
| `npm run --silent balance -- check-map --overlay balance/overlays/example.json --out <file>` | 0 | 29 rows, `P1`–`P29`; 274 s with the build |
| `node .runs/correction-1/order-probe.mjs` | 0 | order below |
| `python -B .the-way/elements/common/foundation_check.py`, first | 1 | 2 errors: the quotations of my two `decision:` lines did not begin a sentence |
| the same, after `bc40ed56` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npx eslint` on the three changed test files | 0 | |
| `npx prettier --check` on the changed `.mjs` and `.css` files | 0 | |
| `npx prettier --check guidelines/styleguide-browser-view.md` | 1 | the file as it stands at `3f71cb2e` fails the same way; the gate's patterns do not name it |

Not run: the full gate (`npm test` without a file), by the session's rule in the handoff; CI runs it.

## Own-work check

The requirement most at risk was Minor 3, "in which order the widened maps are measured, as the code does it": a sentence no test holds. Check: `reports/correction-1-order-probe.mjs` loads `balance/progression.mjs` with one line of output added to `measureMap` and `comparisonOf` (no file changed) and runs `measureProgression` for `forestRavine`, seed 1, programs `forestNaive` and `ravineClub`, thing program `ravineClub`. Output (`reports/correction-1-order-probe-output.txt`): measure `forestEdge`, `forest`, `forestDeep`, `forestPack`, `forestRavine`; comparison of `forestRavine`; measure `forestDeep2`, `wasteland`, `slope`, `forestLair`; rows of `forestRavine` only. It matches the new sentence.

## Walk in the running game

The method asks no walk of a correction; the handoff asks one for a changed screen, so it was made. Chromium by Playwright CLI (session `mmc1`, closed), local start `https://127.0.0.1:60597` (ended with `npm run local:stop`), made-up account at `example.test`, state composed by `reports/correction-1-compose.mjs` (a manual map run on Martwa strefa whose program holds „Zawierucha”, „Zapal — ognisko”, „Eksploruj”).

| Case | Where | Verdict |
|---|---|---|
| Held „Zapal — ognisko” in the pick on Martwa strefa | run screen, 1280 x 720 | pass: `selected greyed`, `aria-pressed` true, frame dashed rgb(212,212,216), other greyed cells dashed rgb(82,82,92) |
| The same | 360 x 740 with touch, by tap | pass: the same colours |
| Held „Zawierucha” with no map run („wybierzesz w przejściu postaci, która ją kupiła”) | screen Programy after „Zakończ”, 360 x 740 | pass: chosen frame dashed in `selected` |
| Measurement of the play skill, phone | pick on the run screen; pick on Programy | Programy: all lists empty. Run screen: no sideways scroll, no control under 48 px; `world-area`, `scene`, `scene-sheet` wider than their box and one scene `img` outside the window, none part of the rule window (slice 7 reported the same) |
| The card's link (remark 5) | card of Martwa strefa with the run unfinished, both layouts | measured above |
| Console | after the phone session | the 401 of the account before sign-in and the 404 of the favicon alone |

Not checked: the hover of the chosen greyed cell by a real mouse (the test holds the rule), the focus outline on it (unchanged rule), Firefox, Edge, a real phone.

Screenshots, looked at before the push (game screens only, no address), repository `mariusznazar/screenshots`, branch `loop2/mapy-maga`, commit `cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c` (D-418, D-419):

- ![Wybrana i wyszarzona „Zapal — ognisko” na Martwej strefie, komputer](https://github.com/mariusznazar/screenshots/blob/cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c/loop2/mapy-maga/wybrana-wyszarzona-martwa-strefa-1280.png?raw=true)
- ![To samo na telefonie](https://github.com/mariusznazar/screenshots/blob/cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c/loop2/mapy-maga/wybrana-wyszarzona-martwa-strefa-360.png?raw=true)
- ![Wybrana i wyszarzona „Zawierucha” na ekranie Programy, telefon](https://github.com/mariusznazar/screenshots/blob/cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c/loop2/mapy-maga/wybrana-wyszarzona-programy-360.png?raw=true)
- ![Odnośnik do przejścia na karcie mapy, telefon](https://github.com/mariusznazar/screenshots/blob/cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c/loop2/mapy-maga/karta-odnosnik-do-przejscia-360.png?raw=true)
- ![Odnośnik do przejścia na karcie mapy, komputer](https://github.com/mariusznazar/screenshots/blob/cf421b72e5ddf5c8eeaedc7dd6c6404c28a67d1c/loop2/mapy-maga/karta-odnosnik-do-przejscia-1280.png?raw=true)

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| Chosen greyed cell: only the frame goes to `selected`, dashed; the name stays `text-disabled` | a solid frame (loses the mark of a greyed cell); the name in `text-strong` (reads as pickable) | one style rule and its test |
| One sentence of the styleguide with the change | leaving the rule saying every greyed cell has a frame in `text-disabled` | one sentence |
| N-1: the own copy is a second loading of the built modules by `node:module` `registerHooks` | replacing the entry `SKILLS.kicking` for the case (still changes the shared table); copying `dist/` to a directory (files in a unit test); product code that takes the data as a parameter (a change of the product for one test) | the case leans on `registerHooks` of Node 24, which `engines` pins (`^24.15.0`) |
| Remark 5 judged covered | enlarging the target | one style rule in the phone block of `maps-screen.css` and a test, if the human reads D-396 the other way |
| "About 55 seconds" left | writing my 274 s | a stale duration stays in the skill; it was measured with other work on the computer, so it is no figure to record |

No invariant test changed.

## Observations

- The map check of one overlay took 274 s of wall-clock time here, build included, against "about 55 seconds" in the balance skill (two places). The load of the computer during the run was not controlled (the local game started during it), so I verified no cause and changed no figure. Outside the remarks.

## Reaches beyond the dispatch

- D-287 whole, the sentences of D-40 that name `selected`, and D-425 whole: for remark 5, the frame's role and the size rule.
- Code and tests around the changes: `react-pick-cell.tsx`, `react-pick-cell`'s helpers and cases in `shared-controls.test.mjs`, `character-gear-pick.test.mjs` (its style helper), `kitchen-sink/control-samples.tsx` (the pick samples), `maps-screen.tsx`, `maps-screen.css`, `team-lines.ts`, `understanding.ts`, `data/skills.ts` (a passage), `balance/progression.mjs`, `balance/engine.mjs` (`prerequisitesOf`), `stryker.config.json`, `tests/quality/eslint-size-rules.mjs`, `compose-state.mjs` of the play skill.
- Record files the handoff does not name, against its rule: I listed `reports/` and read `reports/executor-7-compose.mjs` and `reports/executor-17-compose-dead-zone.mjs` as models for composing the state of the walk. `cycle.md` was not read. In `return-review-report.md`, which the handoff names, I also read the lines on the "24 programs" figure.
- Private rule files of the author on this computer, as the session's instructions ask before a script, a commit and a change of a skill.

## Working copies

All in `.runs/correction-1/` of the worktree: the logs of the checks, `compose.mjs` and `state.json`, `order-probe.mjs`, the copy of the Stryker config, the output of the map check and the clone of the screenshots repository; and `.playwright-cli/` of the worktree (snapshots, scripts and screenshots of the walk). Both directories removed by their full paths and seen gone. Kept beside this report: `correction-1-compose.mjs`, `correction-1-order-probe.mjs`, `correction-1-order-probe-output.txt` (the two scripts import by paths relative to `.runs/correction-1/`, so run them from a directory at that depth). No worktree or clone of loop2 was made. No background process is left.

## Unread material

none

## Searches not found or unclear

- `make-change` says a correction reports no walk, while the handoff asks that a changed screen be walked; I followed the handoff.
- The handoff says "push nothing" of the branch of the request and also asks for screenshots where `ui_check.md` puts them; I read the first as the branch of loop2 and pushed the screenshots to the screenshots repository alone.
