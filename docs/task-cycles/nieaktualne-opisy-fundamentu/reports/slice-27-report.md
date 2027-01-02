# Slice 27 — report

## Status

done with concerns (parts of the skill `loop2-play` were not compared with the game; listed under "What I did not check")

## Files and commits

| File | added | removed |
|---|---|---|
| `src/browser/sim/data/hints.ts` | 1 | 1 |
| `tests/sim/hints.test.mjs` | 1 | 1 |
| `.claude/skills/loop2-play/SKILL.md` | 27 | 13 |
| `.agents/skills/loop2-play/SKILL.md` | 27 | 13 |

- `d763b08fd` fix: the hint at the band of a discovery (test and data)
- `fb90eec46` docs: the skill to play the game

Base `85ad70b4a`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/hints.test.mjs` with the test changed and the data not | 1 (`discovery text`, old sentence against new; 22 pass, 1 fail) |
| `npm test -- tests/sim/hints.test.mjs` | 0 (23 of 23) |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 (8 tests) |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn, 130 info) |
| `npm test -- tests/quality/test_quality_invariants.py` (shared queue, `LOOP2_INVARIANT_PROCESSES=2`) | 0 (8 tests, 72 s) |

Both copies of the skill are byte for byte the same (`cmp`). The foundation check was not run: no test line and no decision changed, and it is not among the slice's *Checks*.

## Own-work check

Requirement most likely missed: "the skill says that the permanent browser tests see no scrollbar" rests on a claim about their browser. Check: a script that launches Chromium as `tests/browser/local-game.mjs` does (`chromium.launch()` of `playwright-core`, 1280 × 720) and measures a page 3000 px high and a frame with `overflow: scroll`. Result `{ page: 0, frame: 0 }` px: no scrollbar takes width, so the sentence holds for a page and for a frame.

## Walk

Where: Windows 11, headless Chromium of Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:52015` (stopped at the end, "Local starts stopped: 1"; browser closed).

The change the player sees: one sentence of the hint „Odkrycie”.

| Case | By what | Verdict |
|---|---|---|
| The first discovery of a first map run shows „Przy każdym odkryciu gra staje. Często można wtedy dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”.” | new account, tutorial path to „▶ Wznów”, text of the hint and a screenshot at 1280 × 720 | passed; the text is that sentence, fits its frame, „Rozumiem” under it |
| The game stands at that moment, as the hint says | header and band of the same screen | passed: „Minuta 21 (pauza)”, band „Odkryto: …” with „Wznów” |
| The tab the hint names is there | same screen, and the phone layout | passed: tab „Teren” in both |
| The hint in the phone layout | — | unchecked: the account had passed the hint before the phone session |
| side observation | — | see below |

Screenshot (pushed as the skill gives, branch `loop2/nieaktualne-opisy-fundamentu` of the screenshots repository):

`![Podpowiedź „Odkrycie” po pierwszym odkryciu](https://github.com/mariusznazar/screenshots/blob/078e68a5d485f13ae818a85b1149d0e23e28a539/loop2/nieaktualne-opisy-fundamentu/discovery-hint.png?raw=true)`

## The skill against the game: what was corrected

1. The permanent browser tests run with hidden scrollbars and see none (added).
2. Steps of the tutorial at the first visit of Siedziba, Mapy and Postać, and the window „<name> nabiera wprawy”, block every click; the skill did not mention them (added, and in step 5 of "Compose a game state").
3. „Nie udało się wysłać wiadomości…” stands in the menu „Konto” after registration, not on the login card.
4. The journey program that goes out and returns: a new account knows neither „Idź” nor the condition, so the first rule is passed over and no journey returned (0 returns in 100 seeds). On a state from `newKnowingGame()` of `tests/sim/understanding-fixture.mjs` it returned at the twelfth tile in 5 of 6 seeds (the sixth died in a fight). The skill now says so.
5. A composed journey that ended in a death loads only after `settleJourneyDeath`; without it the load refuses the document (`reason: shape`) and the game says „Zapis był uszkodzony…”.
6. „Zakończ” stands under „⋯” in the phone layout.
7. „Walka” holds more cells than „Uderz”, „Kopnij”, „Odskocz” (also „Rzuć”, „Iskra”, „Podmuch”, „Zawierucha”, „Załóż”).

## The skill against the game: what matched

Start lines and the port; the login card; the way into a map run, its pause, reload and „Restart”; the console and chronicle commands; `compose-state.mjs` and `send-state.js`; the rule editing; the earning loop and „Bez ciebie …”; journeys (strip, page, „Wyrusz”, bar item, „(pauza)”, the three sign rows, „Wróć do podróży →”, records, the window „Koniec podróży” after a return and a death, „Cofnij” inactive with its sentence, a fight with a fox, „Okolica”, „Powiększ”); the phone file, `resize`, the tap of a tile, the swipe, „Pokaż postać”, `phone-measure.js`; the frames script (a paused scene gives one frame); the GPU browser, the held clock (equal files), the loss of the drawing context, the blocked pictures; the owner role command; the screenshot push.

## What I did not check (passages of the skill left as they were, not as verified)

- Every Playwright MCP passage (certificate, touch, console, chronicle, frames, `browser_close`): the MCP server of this session did not start in the worktree, which the skill requires (D-420).
- The passage of the landscape at the border of two lands, frame by frame.
- On a journey: holds by the question „Zapisać, odrzucić, wrócić?” and by the play of „Jak <name> wybiera”; the step „Jak <name> wybiera regułę” for two rules; „Zakończ” and „Restart” clearing the signs; the sign row staying at the top when scrolled; the arrow to the camp; „Kup” with points; the practice lines after actions count; a death that takes all practice; the quiet before an attack in minutes (read in the data only); the stop at the first unknown creature; a tap of a tile of the journey's world.
- The `uncaught` console line and the 404 of `/favicon.ico`.
- The two `tap` commands by `aria-ref` and by role as written (taps were made with other locators).
- Two starts side by side; removal of old databases; the non-ASCII password; the one-hour end of a session; the limit of about 200 console messages; the embed of a screenshot in a request; "What this start cannot check".

Side observations (nothing changed):

- The last step of the first map run, „Ruszamy” (`src/browser/sim/data/hints.ts:521`, its test `tests/sim/hints.test.mjs:110`), still says „Gra sama zatrzyma się przy odkryciu, żeby można było dopisać regułę z tym, co postać znalazła.” — the same promise that item 7 of the task takes out of the hint „Odkrycie”. The task names only the hint, and the criterion says the player sees no other change, so I left it.
- A map run pauses when the player leaves its screen; the skill says nothing either way.

Errors outside the task's scope: none seen.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: named by the method for a slice; read at the end, after the work. No test failed on my change, so nothing in it changed the work.
- `src/browser/AGENTS.md`: the repository's rule for `src/browser/`.
- `compose-state.mjs`, `tests/browser/local-game.mjs`, and passages of `src/browser/sim/` (`journey.ts`, `saved-game.ts`, `program.ts`, `camp-walk.ts`, `journey-pan.ts`, `data/lands.ts`, `data/conditions.ts`, `types.ts`): to compose the states the walk needed and to find why a composed journey did not return or load.

## Working copies

- `.runs/slice-27/` (walk scripts, screenshots, logs, a clone of the screenshots repository, a backup of one built file): removed.
- `.playwright-cli/` (the tool's files and my composed-state scripts): removed.
- `dist/browser/sim/saved-game.js` was patched for a moment to find a refusal and restored (`cmp` equal).
- Left where the skill settles it: `.runs/checks/slice-27-console.txt`, `slice-27-console-files.txt`, `slice-27-chronicle.txt`; the database of the local start under `.runs/local-start/`.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for „żeby można było dopisać”, „Przy każdym odkryciu”, scrollbar with test, and „expected here”. Found only the files of my *Change*, and the „Ruszamy” step and its test named above (in files of my *Change*, not changed because the task does not ask).

## Unread material

none (`guidelines/coding.md`, `testing.md`, `coding-content-data.md`, `walkthrough.md`, `ui_check.md`, the skill's test and D-482 read).

## Searches not found or unclear

- The skill's program of a journey does not say what the game must know for it to work (item 4).

## Choices

- The Postać, Siedziba and Mapy steps are described once before "The way into a map run", not at each step; rejected: a note in each step. Cost if wrong: an agent reads past it.
- „Walka” is described as holding the three cells „among them” rather than listing all; rejected: the full list, which goes stale with each new action.
