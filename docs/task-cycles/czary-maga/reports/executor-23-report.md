# Report of the executor of slice 23 — the game checked in a real browser

## Status

`done`. The slice changes no tracked file and made no commit (base and head `407cbdb14dc248d433965173be949778578e4974`, worktree clean). **No fault found** on the club's road, on the spell screens or on the layouts; the observations that are not faults are at the end for the orchestrator to weigh.

## Files changed, commits

None. Scripts and read-outs of the walk are kept beside this report in `.runs/task-cycles/czary-maga/reports/`: `executor-23-compose-road.mjs`, `executor-23-compose-fight.mjs`, `executor-23-compose-otulina.mjs`, `executor-23-expect-run.mjs`, `executor-23-send.sh`, `executor-23-stage.sh`, `executor-23-p.sh`, `executor-23-read.js`, `executor-23-body.js`, `executor-23-phone-measure.js`.

## Checks (command and exit code)

| Check | Command / way | Result |
|---|---|---|
| Build | `npm run build` | exit 0 |
| The game | `node scripts/local-start.mjs` (what `npm run local` runs after its build), `https://127.0.0.1:63418` | started, stopped with `node scripts/local-start.mjs --stop` ("Local starts stopped: 1") |
| Computer layout, 1280 × 720 px, no touch (`innerWidth` 1280, `maxTouchPoints` 0, `phone` false) | Playwright CLI 0.1.22, ordinary config | all cases below |
| Phone layout, 360 × 740 px, touch (`touch` 1, `phone` true), taps by `tap()` | Playwright CLI with `--config=.playwright/cli.phone.config.json`, measure of the skill's section "Check the phone layout" (the script is `executor-23-phone-measure.js`) | lists below |
| Console | `playwright-cli console error` after the computer walk and after the phone walk | 0 errors, 0 warnings both times |
| Base comparison | the base worktree of `ca409430^` = `b00bdf42` (before slice 1), built and run on its own port, measured on its run screen at 360 px | see "Phone measure" |
| Full gate, `npm test` | not run (forbidden by the handoff) | did not run |

## The club's road, on the built game (computer layout)

Method. States were composed with the functions of the built simulation (`executor-23-compose-road.mjs`; every document goes through `loadSavedGame` before it is sent) and sent by the page's own save request. The program of the character is one group with the rules 1.1 Napraw — Tłuk, 1.2 Odnów — Tłuk, 1.3 Wytwórz — Tłuk, 1.4 Załóż — Tłuk, 1.5 Uderz — Tłuk, 1.6 Kopnij, 1.7 Eksploruj, all „Zawsze”; the character holds the toolmaking branch „Naprawa”. At each step the screen of the map run was read in the DOM (the line „Wyposażenie”, the line „Plecak”, every rule row with its reason, `executor-23-read.js`) and compared with what the built simulation gives for the same document and minute (`executor-23-expect-run.mjs`, `judgeProgram` and the piece of the hand). After „Zakończ” the screen Postać was read (line under the tiles, header of the pick, name of the tile).

| Step | State | Screen of the map run (read in the page) | Simulation for the same minute | Postać after „Zakończ” |
|---|---|---|---|---|
| 1 Making | minute 0, a stone, a stick, 3 ropes in the backpack, empty hand; the page itself ran at 16× | rows: 1.1 „w ręku: nic”, 1.2 „nic do naprawy”, 1.4 „brakuje 1 × tłuk”; after the run: the club made by rule 1.3 and put on by 1.4, „Wyposażenie: tłuk w ręku (Tłuk — 24 z 24 ciosów, 13 obrażeń)”, „Plecak 2/15: sznur 2”, row 1.1 „za małe zużycie: 0 z 10 ciosów” | piece `damage 13, blows 24, wear 0` | „Tłuk — 24 z 24 ciosów, 13 obrażeń” (line, name of the tile) |
| 2 Strike | minute 181, the wolf has just attacked (state played by the simulation from the same program), club fresh; the page ran at 1× | before the fight rows 1.1/1.2/1.3 „trwa walka”, 1.5 and 1.6 go; after: „Tłuk — 22 z 24 ciosów, 13 obrażeń” at minute 189, row 1.1 „za małe zużycie: 2 z 10 ciosów”, rule 1.5 „Wykonano 2×”; the record: „Wilk gryzie: −7 · Mag uderza: wilk 11/24 · Wilk gryzie: −7 · Mag uderza: wilk 0/24 · Wilk pokonany.” | wear 2, two strikes of 13 (24 → 11 → 0), health 86,1 | „Tłuk — 22 z 24 ciosów, 13 obrażeń” in the line and in the name of the tile „Ręka główna: …” |
| 3 Wear, composed | club in hand with wear 12 (as after several fights) at minute 60, 2 ropes | rows 1.1 and 1.2 go; the line reads „12 z 24”; after 13 minutes at 1×: „22 z 24”, „Plecak 1/15: sznur 1”, row 1.1 „za małe zużycie: 2 z 10 ciosów”, rule 1.2 running „zostało 8 z 10 min” | wear 2, rope 1 | — |
| 3b | the same, 25 minutes at 1× | „Tłuk — 24 z 24 ciosów, 13 obrażeń” at minute 85, rope 1, row 1.2 „nic do naprawy” | wear 0 (Odnów gives back the 2 that are left, never below 0) | „Tłuk — 24 z 24 ciosów, 13 obrażeń” |
| 4 Odnów alone | wear 6, 2 ropes | 1.1 „za małe zużycie: 6 z 10 ciosów”, 1.2 goes; at minute 73 „22 z 24”, rope not used, rule 1.2 „Wykonano 2×” | wear 2, rope 2 | (before „Zakończ”: „18 z 24”, read on the screen of Postać) |
| 5 The piece the hand holds, not the backpack's | hand fresh (wear 0), a second club in the backpack with wear 15 (`Plecak 3/15: sznur 2, tłuk 1`) | 1.1 „za małe zużycie: 0 z 10 ciosów”, 1.2 „nic do naprawy”, after 3 minutes still waiting | hand piece wear 0, backpack piece wear 15 untouched | — |
| 5b | hand worn 12, a fresh second club in the backpack | 1.1 and 1.2 go; at minute 73 hand „22 z 24”, backpack still „tłuk 1”, rope 1 | hand wear 2, backpack piece `20 blows, wear 0` unchanged | „Tłuk — 22 z 24 ciosów, 13 obrażeń” |
| 6 Spell alone | hand worn 3, no rope | 1.1 „za małe zużycie: 3 z 10 ciosów”, 1.2 goes; after 13 minutes „24 z 24” | wear 0, rope 0 | — |
| 7 Next map run | after step 3b, „Mapy” → Skraj lasu → „Wejdź” | the new run opens with „Wyposażenie: tłuk w ręku (Tłuk — 24 z 24 ciosów, 13 obrażeń)”, rows 1.1 „za małe zużycie: 0 z 10 ciosów”, 1.2 „nic do naprawy” | same piece | — |

Verdict: the screens give the rules the piece the gear holds (D-451) at each step; the numbers on the map-run screen, on Postać, in the rule rows' reasons and in the simulation agree at each step. The piece's numbers (13 damage, 24 blows) came from the maker's draw and are the same in the sim and in the browser. What was composed, not played: the minute 181 attack (the attack random is fixed by the script), the wear of 12 and 6 (five fights would take about 450 game minutes of a cold, hungry mage), the second club in the backpack. Each was loaded through `loadSavedGame`.

## The spell screens (computer layout)

- Pick of the rule panel: groups Ruch, Zbieranie, Ogień, Żywność i walka (… Odskocz, **Iskra (10 energii natury), Podmuch (20 energii natury), Zawierucha (30 energii natury)**, Ucisk, Załóż), Wytwarzanie (Wytwórz, Napraw), **Czary: Otul (25 energii natury), Wyczuj (10 energii natury), Odnów (15 energii natury)**; Zawierucha greyed „gałąź niewykupiona”. Choosing „Wyczuj” asks for a thing (Patyk, Jagoda, Mech, Włókno, Kamień „nie ma go na tej mapie”) and throws nothing (console 0 errors). The target pick of „Odnów” reads „Tłuk (15 energii natury)”, so the price stands in the action's cell and again at the target (as „Napraw — Tłuk (1 sznur)” and „Tłuk (1 sznur)” do already). This answers the case executor 11 left unchecked.
- Body row under Otulina: timed (`otulina 60 min`), lasting (`otulina, 3 ciosów`), chilled at 30 °C (`marznie`) and none, each read from the page: the temperature button has the class `frame-warming` and the border `rgb(255, 210, 48)` = `#ffd230` (`--warming-frame`) in the first three, `frame-cooling` and `rgb(0, 166, 244)` (`#00a6f4`, `--chill-zone`) with no Otulina. The amber stands also at 37,0 °C and while chilled.
- Record of an encounter, the two cases slice 15 left: the creature-first lost turn, Zawierucha without Rozbłysk (`gale-first`): „Wilk gryzie: −7 · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca zawieruchę … · Wilk zbiera się z ziemi · Mag kopie: wilk 21/24 · Wilk zbiera się z ziemi …”, four lost turns, the creature's action before the mage's in every turn, as the simulation's turns give (`strike, lost, lost, lost, lost`). The end-of-run window (`gale-death` and `spark-death`, deaths settled before the save): „Mag zginął w walce”, and the paragraph „Napada wilk (24/24). … Wilk gryzie: −7 · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · … · Mag rzuca iskrę: wilk 18/24 · Wilk zbiera się z ziemi · Wilk gryzie: −7 · Mag zginął w walce.”, the same words as the chronicle.
- Wiedza and Postać with the five trees (Otulina, Iskra, Podmuch, Wyczucie, Odnowa): every branch with its steps (for instance „Głębsza odnowa · 3 stopnie · 1 · 1 · 1 pkt … 4 ciosów / 6 ciosów / 8 ciosów / 10 ciosów”) and on Postać the „teraz → po kupnie” lines (for instance „teraz 4 ciosów → po kupnie 6 ciosów”); the numbers on both agree. The unit „ciosów” after „4” is the task's known wording.
- Scene with Otulina's layer (look only, the human judges): the glow stands round the mage while the map run goes, with the pseudo-element 103,98 × 112 px at the scene 672 × 304 and 51,98 × 56 px at 336 × 152 (computed style); `content: none` and no `.scene-otulina` without Otulina. In the player's pause the scene is grey and the glow nearly invisible (known from slice 17). Pictures below.

## Phone measure (360 × 740 px, touch), lists of the skill's measure

`scrollsToTheSide` false and `controlsSmallerThan48` empty on every screen. `contentWiderThanItsBox` and `outsideTheWindow`:

| Screen / state | contentWiderThanItsBox | outsideTheWindow |
|---|---|---|
| Wiedza with the five spell trees open | empty | empty |
| End-of-run window with the lost-turn paragraph | empty | empty |
| Postać with the club and the five trees open | `div.character-figure content 192 > box 128`, `div.scene-sheet content 1024 > box 256` | `img spans -716..308` / `52..1076` |
| Map run, with Otulina timed, lasting, chilled, none; with the club road states; with the record of the creature-first lost turn; rule window open, pick of the action open, target pick of Wyczuj and of Odnów | `div.world-area content 330 > box 318`, `div.scene-sheet content 256 > box 64` (always); `div.scene content 339 > box 336` in the state at minute 0 only | `img spans 156..412` (and `287..543` at minute 0) where the mage's sheet is placed; none with Otulina |

Every non-empty line is a picture of the scene or the character cut by its frame, never a text or a control: `scene-sheet` is the sprite sheet of the mage inside its cell of 64 px, and its `img` is the whole sheet; `div.scene` 339 > 336 at minute 0 is the mage's cell (287..351) standing at the right side of the scene (12..348) and cut by it (found with `getBoundingClientRect` of the descendants of `.scene`); `div.world-area` 330 > 318 is the scene's frame, 342 px wide, standing 9 px outside the 318 px content of the world area (the scene 12..348 against the content 21..339). The base: the same two entries `div.world-area content 330 > box 318` and `div.scene-sheet content 256 > box 64` appear on the run screen of the base `b00bdf42` (before slice 1) at 360 px, and not one of them appears or changes with Otulina (`ot-none` gives the same list as `ot-timed`). **None of the lines is the change's.** The sprite-sheet entries `img spans …` of the head were not reproduced on the base in the same state (the base's mage stands elsewhere); they are the same mechanism as the `scene-sheet` entry that the base has.

The text of every changed screen was read in screenshots: the cells of the pick break between words (two lines) and keep their height, the gear line „Wyposażenie: tłuk w ręku (Tłuk — 18 z 24 ciosów, 13 obrażeń)” stands in two lines inside the world's frame, the record and the end window wrap in their frames, the body row stands as two rows of two cells with the temperature cell in amber. Nothing crosses its frame.

## Screenshots shown to the human

Pushed to `github.com/mariusznazar/screenshots`, branch `loop2/czary-maga`, directory `loop2/czary-maga`, commit `2d6de05af8c962d21c01ab7a0506ba7634a1150f`. The made-up account of the start (`example.test`) does not appear in any of them (looked at each before the push). Links for the request:

- ![Computer layout: the map run with a worn club, Odnów winning, Napraw refusing with „za małe zużycie: 6 z 10 ciosów”](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-club-run-worn6.png?raw=true)
- ![Computer layout: the pick of the rule panel with the spells and Czary](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-rule-pick-spells.png?raw=true)
- ![Computer layout: the record with the creature first and its lost turns](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-record-creature-first-lost-turn.png?raw=true)
- ![Computer layout: the end-of-run window with the lost turns](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-end-window-lost-turns.png?raw=true)
- ![Computer layout: the map run under Otulina, the amber frame of the temperature cell, in the pause](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-otulina-run-paused.png?raw=true)
- ![Computer layout: the scene with Otulina's glow, 672 × 304, the map run going](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-otulina-scene-672.png?raw=true)
- ![Computer layout: Postać with the club, the line of its numbers and the header of the pick](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-postac-club.png?raw=true)
- ![Computer layout: Wiedza with the five spell trees open](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-desktop-wiedza-spell-trees.png?raw=true)
- ![Phone layout: the map run under Otulina](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-otulina-run.png?raw=true)
- ![Phone layout: the pick of the rule panel, Żywność i walka, Wytwarzanie and Czary](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-rule-pick-spells.png?raw=true)
- ![Phone layout: the record with the creature first](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-record-creature-first.png?raw=true)
- ![Phone layout: the end-of-run window](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-end-window.png?raw=true)
- ![Phone layout: the scene with Otulina's glow, 336 × 152](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-otulina-scene-336.png?raw=true)
- ![Phone layout: Postać with the club and the five spell trees open](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-postac-spell-trees.png?raw=true)
- ![Phone layout: Wiedza with the five spell trees open](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-wiedza-spell-trees.png?raw=true)
- ![Phone layout: the gear line with the club, in two lines](https://github.com/mariusznazar/screenshots/blob/2d6de05af8c962d21c01ab7a0506ba7634a1150f/loop2/czary-maga/s23-phone-club-gear-line.png?raw=true)

Motion is described in words: nothing in Otulina's glow moves; the amber frame does not pulse.

## Own-work check

The requirement of the slice I judged weakest: that the screens give the rules **the same piece** the gear holds (task row 17, D-451) at every step — the one a unit test, which builds its own state, cannot show. The check: a second club in the backpack that differs from the club in the hand in wear (steps 5 and 5b), read at the rule rows' reasons, at the line of the gear and, after the rules acted, at the backpack line and the repaired numbers. It showed the rules use the hand's piece: with a fresh hand and a club of wear 15 in the backpack „Napraw — Tłuk” refused with the hand's „0 z 10”; with a worn hand and a fresh club in the backpack only the hand's piece changed („22 z 24”) and the backpack's stayed `20 blows, wear 0`.

## Walk (`walkthrough.md`)

Where: Windows 11, Chromium by Playwright CLI 0.1.22, `https://127.0.0.1:63418` (head) and `https://127.0.0.1:64641` (base, for the layout comparison only). A made-up account at `example.test`. No one approved the plan before the walk.

| Case | By what | Verdict |
|---|---|---|
| Club made by the program shows a piece with numbers of its own on the map-run screen | screen, DOM read, against the simulation | right (13 damage, 24 blows) |
| The strike in combat wears the piece in the hand by one blow per strike, record and numbers agree | screen at minute 181 → 189, against the simulation | right (wear 2, „22 z 24”) |
| „Napraw — Tłuk” refuses below 10 lost blows with the hand's number, repairs 10, uses a rope | rule rows and plecak line | right |
| „Odnów — Tłuk” refuses with „nic do naprawy” for a fresh piece, gives back 4 (never below 0), uses no rope | rule rows | right |
| The piece the hand holds is the one the rules use, not a club of the backpack | the two decoy states | right |
| Postać gives the same numbers as the run after „Zakończ”, in the line, header of the pick and name of the tile | screen Postać | right at steps 1, 2, 3b, 5b |
| The club goes into the next map run unchanged | „Wejdź” on Skraj lasu | right |
| Pick of the rule panel with Czary, spell prices, Wyczuj asking for a thing without throwing, Odnów's target | screen and console | right |
| Body row under Otulina (timed, lasting, chilled, none) | computed style and text of the cell | right |
| Record of the creature-first lost turn and the end-of-run window with it | screen | right |
| Five spell trees on Postać and Wiedza | screen | right |
| Scene's glow at 672 × 304 and 336 × 152 | screenshot, computed style | looked at; for the human |
| Phone layout of each changed screen | measure at 360 px with touch | no fault of the change |
| Side observation | — | see below |

**What I did not check:** the wear reached by real fights (the wear of 12 and 6 was composed; a loaded 10-blow road by play would take about 450 game minutes of a cold, hungry mage); two clubs in the chest and the pick of a chest piece on Postać; the club taken off by „Zdejmij” into the chest and put on again; the end window of a completion (a won map) and a real discovery with the glow; the glow after a death (a settled composed death carried the lost-turn window, but with no Otulina in it); the page area 1100 px; Firefox and Edge; the loop (`Puść w pętlę`) with a club; a stone, a stick and a rope reaching the backpack by play. Not run: the foundation check and the full gate (not in the slice's *Checks*).

## Observations that are not faults (for the orchestrator to weigh)

1. After „Zakończ” in a map run that did not complete, the chest of Siedziba stayed empty (`Skrzynka 0/60`) although the backpack held a club (wear 0) and a rope: they are not given back. I did not read the decision that says what happens at „Zakończ”; it may be by design (D-136, the backpack comes back at the completion).
2. In combat the row „Załóż — Tłuk” reads „już założone: tłuk” while the other rows that are no combat action read „trwa walka”. It is the simulation's own order of reasons (the screen and `judgeProgram` agree), so not a screen fault.
3. The glow in the player's pause is nearly invisible (grey on grey), and at the sticks its colour and contrast are the human's to judge (D-415), as slice 17 said.
4. In the rule window the price of „Odnów (15 energii natury)” stands in the action's cell and again in the target „Tłuk (15 energii natury)”; so does „(1 sznur)” of „Napraw”. Existing convention.

## Reaches beyond the handoff

- Read `src/browser/sim/pieces.ts`, `src/browser/sim/program.ts` (the refusals, `judgeProgram`), `src/browser/sim/data/items.ts` and `skills.ts`, `src/browser/view/gear-lines.ts`, `tests/sim/piece-wear.test.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/program-fixture.mjs`: to compose the states and to know the right numbers.
- Read `reports/executor-11-report.md`, `executor-15-report.md`, `executor-17-report.md`, `diagnose-1-report.md` (the first lines) and the scripts `executor-15-walk-compose-fight.mjs`, `executor-17-compose-otulina.mjs`, `diagnose-1-compose-gale-spark-settled.mjs`: named by the orchestrator's text as the carried cases.
- Read `foundations/decisions.md` at D-145, D-451, D-467, D-290 (named). `.claude/skills/loop2-scene-art/SKILL.md` (named by the orchestrator).
- A base worktree of `b00bdf42` (the commit before slice 1) for the layout comparison, as `slice.md` allows for a measure on the base.

## Working copies

- `.runs/executor-23/` of the worktree (scripts, documents of states, the clone of the screenshots repository `.runs/executor-23/screenshots`, the base worktree `.runs/executor-23/base`, logs) stood at `.runs/executor-23/`. The base worktree's `node_modules` junction was taken off first with `cmd /c rmdir` on that junction alone (the main checkout's `node_modules` stayed whole, `typescript` present), then `git worktree remove --force`, `git worktree prune`, and the directory removed with `rm -rf` by its full path. Kept beside this report: the scripts listed above.
- `.playwright-cli/` at `.playwright-cli/` removed by its full path; the browser session closed with `playwright-cli close`; both local games stopped (`Local starts stopped: 1` each). The databases under `.runs/local-start/` stay, as the skill says. The screenshots live only in the public repository, commit `2d6de05af8c962d21c01ab7a0506ba7634a1150f`.
- Nothing remains.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–560, 573–752, 1127–1342, 1727–1905 and 2026–2165 (roles and rules of colour and states, the two layouts, the touch target, the check in both layouts, Wiedza, Postać, the body row, the chronicle, the end window); not read 561–572, 753–1126 (the main button, the menu bar, the screen Mapy), 1343–1726 (the program editor, the window of a rule, the scene) and 1906–2025 and 2166–2241 (Siedziba, the list of accounts, mockups). The window of a rule and the scene I judged by the phone measure and the slice-17 report, not by their rules.
- `foundations/decisions.md`: D-145, D-451, D-467, D-290 read; D-337 (named) not read: the body row's words and frame were judged against the styleguide's rule of the body row (which cites D-337), not against the entry.
- The plan, the spec and `task.md` were not opened; only the passages the handoff carries.

## Searches not found or unclear

- Whether the chest should receive the backpack's items at „Zakończ” of an unfinished map run: not looked for in the foundation (see observation 1).
- The wording of the plan's slice 23 *Goal* says the club „strikes with it in combat, the club wears”; no single decision says how many fights wear it to 10 blows; I composed the wear.

## Choices, with the way rejected and its cost if wrong

1. **Composed the wear of 12, 6 and the second club; played the making, one fight, the repairs and the spell in the browser.** Rejected: playing five fights (about 450 game minutes of cold and hunger, the mage would die first) and a program built to survive them. Cost if wrong: a fault in the piece's carrying through several fights stays unseen; the unit tests of `piece-wear` hold it.
2. **One program of seven rules for all stages**, the repair above the spell, so both reasons are visible in the same list. Rejected: one program per stage, which would hide the order of the reasons. Cost: Odnów acts right after a fight (wear 2 → 0), so the wear after the fight was read at minute 189, in the middle of the spell's 10 minutes.
3. **The base layout comparison on the run screen only**, not on every changed screen, since the other lines are clipped pictures; the lines that are on screens only the change touches (Wiedza, the end window) are empty. Cost if wrong: a fault on a changed screen that the base shows in the same way would be called "not the change's" — the lists of those screens are empty, so none is at risk.
