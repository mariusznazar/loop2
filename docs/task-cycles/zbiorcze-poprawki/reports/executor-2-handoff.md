# Handoff — executor of slices 5, 6 and 7 (screens and chronicle)

You are the executor of slices 5, 6 and 7 (screens and chronicle) of the plan of this cycle. Method: `.the-way/task-cycle/change/SKILL.md`, the
variant "a slice, or the retry of a slice" — read it whole and follow it for each of your slices.
The person who requested the cycle delegated intermediate choices to the orchestrator.

**Several slices, one executor** (decision of the advisor of the day, acting for the human): make your slices
one after another in the order given. Each slice gets its own commit or commits and, right after them, a
short section in your report (commits, checks with commands and exit codes, walk verdicts, concerns) —
write it to the report file before you start the next slice, so that a failed slice can be retried alone.

- Frozen task: `.runs/task-cycles/zbiorcze-poprawki/task.md` (the passages you need are below); plan `.runs/task-cycles/zbiorcze-poprawki/plan.md`. No spec.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/executor-2-report.md`.
- Your directory for working copies: `.runs/executor-2/`.
- Trust boundary: `assets/sprites/**`, `assets/sprite-variants/**`. No irreversible operation.
- The foundation entries are written (commit 86b80c0d), and slices 1 to 4 are made (head 81451777). The foundation check reports 3 errors on the
  quotations of D-481 in `tests/sim/clothing.test.mjs` and `tests/sim/shield.test.mjs`: expected until
  slice 7 updates them.
- The line ranges of `src/browser/run-screen.css` and of code files in your sections were measured before slices 1 to 4: find a range again where a file changed (`git diff --stat b4980988..81451777`).
- Screenshots: where the plan says `reports/screenshots/`, instead follow `.the-way/task-cycle/change/ui_check.md`
  and D-418 and D-419 (`foundations/decisions.md`): push them to `mariusznazar/screenshots`, directory
  `loop2/zbiorcze-poprawki/`, branch `loop2/zbiorcze-poprawki` (never `main`), and give in your report the
  link by commit for each. That push is the one exception to "never push". No screenshot shows an e-mail
  address or other private data. Never put a screenshot into this repository or the record.
- A walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your plan sections, word for word
From `.runs/task-cycles/zbiorcze-poprawki/plan.md`.

### Slice 5 — Item details, the rule explanation, the minus sign (To do 9, 10, 13)
- **Goal:** Three fixes, each with a failing test first where behaviour changes. Item 9 was not reproduced in a browser: reproduce it before changing it.
  9. Details of a thing in the chest, phone layout (width under 1280 px): each value stands under its name across the full width, so a long name such as „Bazowo, bez wprawy i umiejętności” takes no room from it and values do not break after nearly every word at 360 px. Desktop unchanged.
  10. The explanation of a rule the character cannot reach writes the condition as the row of the rule does: „A lub B” alone with no brackets, brackets only where a second condition joined by „i” stands beside it (D-288).
  13. A negative temperature is written with the minus sign „−” (U+2212), not a hyphen, in the table „Teren” (`terrainRows`) and in „Otoczenie … °C” (`body-row.ts`).

  Walk each change through the running game in a headless browser, one browser at a time, at 360 px wide and, for what the desktop must keep, 1280×720, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `src/browser/item-details.css` · `src/browser/view/rule-fault-words.ts` · `src/browser/view/map-lines.ts` · `src/browser/view/body-row.ts` · `tests/view/item-details.test.mjs` · `tests/view/rule-fault-words.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/body-row.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:51-55` To do 9, 10, 13 · `.runs/task-cycles/zbiorcze-poprawki/task.md:109-112` Q8 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:105-195` No value in place of a design token · `guidelines/styleguide-browser-view.md:970-1076` Two layouts and one threshold · `guidelines/styleguide-browser-view.md:1135-1167` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1595-1627` Program editor and the editing of a rule · `guidelines/styleguide-browser-view.md:1798-1842` The screen Mapy · `foundations/decisions.md:11411-11473` D-288 · `foundations/invariants.md:477-515` browser-view-token-values, design-token-sources · `foundations/part_map.md:3-36` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/item-details.test.mjs tests/view/knowledge-card.test.mjs tests/view/rule-fault-words.test.mjs tests/view/rule-fault-both.test.mjs tests/view/map-lines.test.mjs tests/view/body-row.test.mjs tests/view/body-row-explanation.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view tests/view` · `npx prettier --check src/browser tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 6 — Tutorial under the tab bar, the end window on a phone (To do 11, 12)
- **Goal:** Two fixes, each with a failing test first where behaviour changes. Item 11 was not reproduced in a browser: reproduce it before changing it. The decision change of the window is already written (Foundation entries, row 4).
  11. An element the tutorial lights up during a map run on a phone does not lie under the sticky tab bar. `stuckBarBottom` in `rule-list.tsx` already measures that bar. D-536 lets a screen give a step further zones to keep clear; the bar may become stuck only by the step's own scroll.
  12. On a phone the end-of-run window may take all the room under the menu bar, and under the row of warnings when it stands, with 16 px left at the bottom of the screen. The stylesheet does not know the height of the menu bar, so changing the number 220 px alone does not serve both cases. The buttons and the warning beside „Restart” stay in the window and on screen. Desktop unchanged. Measure the height of the report at 360×640 with the warning beside „Restart” before and after (the task's note: 159 px today with no „Otwarte” buttons), check the buttons stay on screen also with the row of warnings under the menu bar, and give the heights in your return.

  Walk each change through the running game in a headless browser, one browser at a time, at 360×640 and, for what the desktop must keep, 1280×720, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `src/browser/view/controls/react-tutorial-step.tsx` · `src/browser/view/rule-list.tsx` · `src/browser/run-screen.css` · `src/browser/view/run-screen.tsx` · `src/browser/view/end-window.tsx` · `tests/view/tutorial-step-reach.test.mjs` · `tests/view/end-window.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:53-54` To do 11 and 12 · `.runs/task-cycles/zbiorcze-poprawki/task.md:66-72` Acceptance criteria · `.runs/task-cycles/zbiorcze-poprawki/task.md:90-93` Q4 · `.runs/task-cycles/zbiorcze-poprawki/task.md:113-116` Q9 · `.runs/task-cycles/zbiorcze-poprawki/task.md:129-130` causes of 11 and 12 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:970-1167` Two layouts, no sideways scroll, touch, checked in both layouts · `guidelines/styleguide-browser-view.md:1406-1415` The menu bar stays in sight · `guidelines/styleguide-browser-view.md:1628-1645` Hints of the tutorial · `guidelines/styleguide-browser-view.md:1882-1952` The screen of a map run · `src/browser/run-screen.css:520-760` the end window and the now frame · `src/browser/run-screen.css:1255-1284` the place of the scene · `foundations/decisions.md:13497-13524` D-370 · `foundations/decisions.md:15986-16005` D-482 · `foundations/decisions.md:16162-16177` D-529 · `foundations/decisions.md:16194-16208` D-536 · `foundations/part_map.md:3-36` browser-view
- **Model:** same — the height of the window and the zones of a tutorial step are settled by measuring in a real browser
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/tutorial-step.test.mjs tests/view/tutorial-step-reach.test.mjs tests/view/tutorial-step-place.test.mjs tests/view/tutorial-layer.test.mjs tests/view/end-window.test.mjs tests/view/end-window-game.test.mjs tests/view/run-screen.test.mjs tests/view/run-screen-phone.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view tests/view` · `npx prettier --check src/browser tests/view` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Na telefonie okno końca sięga do całego miejsca pod paskiem menu — D-370

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-370 (changed) — D-370

### Slice 7 — The chronicle entry of broken clothing (To do 14)
- **Goal:** One change, with a failing test first. The decision changes are already written (Foundation entries, rows 1 and 2); `tests/sim/clothing.test.mjs` and `tests/sim/shield.test.mjs` quote the old sentence of D-481 and follow it here.
  14. When a piece of clothing breaks, the chronicle gets one entry with no name of the character, „{Przedmiot} pękł” in the gender of the name, at the minute of the break. The simulation gives the event it has for the hatchet and the fire steel (`pieceBroke`). Each piece has its own entry, in the order of the gear slots. The entry stands after what finished in that minute, before the start of the next action and before a death (clothing wears in the death minute too). A shield gets none. The run state and saved games stay as today: the state assertions of the sim tests keep passing, which is also how the same results of the map measurement are shown.

  Walk each change through the running game in a headless browser, one browser at a time, at 360 px wide and 1280×720, with screenshots before (taken from the base state, before you change anything) and after; keep them in `.runs/task-cycles/zbiorcze-poprawki/reports/screenshots/` and name them in your return. Before every test run, build or browser at least 5 GB of RAM is free (6 GB for a browser); a batch of tests runs in the background as `python .runs/heavy/heavy.py -- <command>`; never `npm test`.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/worn.ts` · `src/browser/view/chronicle-entries.ts` · `tests/view/chronicle-entries.test.mjs` · `tests/sim/clothing.test.mjs` · `tests/sim/shield.test.mjs`
- **Read:** `.runs/task-cycles/zbiorcze-poprawki/task.md:56-56` To do 14 · `.runs/task-cycles/zbiorcze-poprawki/task.md:98-102` Q6 · `.runs/task-cycles/zbiorcze-poprawki/task.md:131-131` cause of 14 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `.claude/skills/loop2-play/SKILL.md:1-256` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-782` End the check · `guidelines/testing.md:1-155` When to read, Levels, Rules up to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:455-468` Recipes, unit test · `guidelines/styleguide-browser-view.md:1882-1952` The screen of a map run · `foundations/decisions.md:15629-15686` D-481 · `foundations/decisions.md:13813-13901` D-340 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:557-565` minute-span-split · `foundations/invariants.md:1077-1085` save-version · `foundations/invariants.md:1177-1185` catch-up-state · `foundations/invariants.md:1427-1435` saved-game-reader · `foundations/part_map.md:3-53` browser-view, simulation · `src/browser/sim/body.ts:195-220` wornMinute · `src/browser/sim/game.ts:720-775` minuteBeforePick · `src/browser/view/combat-line.ts:69-86` brokenItemWords
- **Model:** same — the event has to land at one place in the order of a minute, across the two phases of the minute
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/chronicle-entries.test.mjs tests/view/chronicle-game.test.mjs tests/view/chronicle.test.mjs tests/sim/clothing.test.mjs tests/sim/shield.test.mjs tests/sim/piece-wear.test.mjs tests/sim/gear-wear.test.mjs tests/sim/catch-up.test.mjs tests/sim/simulation-inputs.test.mjs tests/sim/warm-clothing.test.mjs tests/sim/mending.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view src/browser/sim tests/view tests/sim` · `npx prettier --check src/browser tests/view tests/sim` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Rozpadnięcie ubrania daje zdarzenie i jeden wpis kroniki; tarcza nie — D-481, D-340

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-481 (changed) — D-481
- Foundation entries, row 2 — D-340 (changed) — D-340

## Current ranges of the foundation entries (they hold over the plan)

- D-288: `foundations/decisions.md:11385-11448` (plan: 11411-11473)
- D-340: `foundations/decisions.md:13787-13864` (plan: 13813-13901)
- D-370: `foundations/decisions.md:13471-13499` (plan: 13497-13524)
- D-481: `foundations/decisions.md:15601-15652` (plan: 15629-15686)
- D-482: `foundations/decisions.md:15951-15971` (plan: 15986-16005)
- D-529: `foundations/decisions.md:16127-16143` (plan: 16162-16177)
- D-536: `foundations/decisions.md:16159-16173` (plan: 16194-16208)
- browser-view-token-values: `foundations/invariants.md:477-486` (plan: 477-515)
- catch-up-state: `foundations/invariants.md:1177-1186` (plan: 1177-1185)
- design-token-sources: `foundations/invariants.md:507-516` (plan: 477-515)
- map-run-repeatability: `foundations/invariants.md:165-175` (plan: 165-174)
- minute-span-split: `foundations/invariants.md:557-566` (plan: 557-565)
- save-version: `foundations/invariants.md:1077-1086` (plan: 1077-1085)
- saved-game-reader: `foundations/invariants.md:1427-1436` (plan: 1427-1435)
- simulation-isolation: `foundations/invariants.md:214-225` (plan: 214-224)

## Passages of the task, word for word, from `.runs/task-cycles/zbiorcze-poprawki/task.md`

### task.md:51-55

9. W szczegółach rzeczy w skrzyni na telefonie 360 px wartości nie łamią się prawie po słowie; długa nazwa, jak „Bazowo, bez wprawy i umiejętności”, nie zabiera im miejsca. W układzie telefonu wartość stoi pod swoją nazwą, na całą szerokość (Q8); na komputerze nic się nie zmienia (`.item-details-facts` w `src/browser/item-details.css`).
10. Objaśnienie, że reguły nie da się osiągnąć, zapisuje warunek tak jak wiersz reguły: samo „A lub B” bez nawiasów, a z nawiasami tylko wtedy, gdy obok stoi drugi warunek połączony przez „i” (`joinedSentence` w `src/browser/view/rule-fault-words.ts`).
11. Element, który samouczek podświetla w trakcie wyprawy na telefonie, nie leży pod przyklejonym paskiem zakładek. Wysokość paska mierzy już `stuckBarBottom` w `src/browser/view/rule-list.tsx`.
12. Na telefonie okno końca wyprawy może zająć całe miejsce pod paskiem menu i pod wierszem ostrzeżeń, gdy ten stoi, z odstępem 16 px od dołu ekranu (Q9). Arkusz stylów nie zna wysokości paska menu, więc sama zmiana liczby 220 px nie wystarczy na oba przypadki. Przyciski i ostrzeżenie obok „Restart” zostają w oknie na widoku. Układ komputera się nie zmienia.
13. Ujemna temperatura ma znak minus (−), nie łącznik: w tabeli „Teren” (`terrainRows` w `src/browser/view/map-lines.ts`) i w zdaniu „Otoczenie … °C” (`src/browser/view/body-row.ts`).

### task.md:53-54

11. Element, który samouczek podświetla w trakcie wyprawy na telefonie, nie leży pod przyklejonym paskiem zakładek. Wysokość paska mierzy już `stuckBarBottom` w `src/browser/view/rule-list.tsx`.
12. Na telefonie okno końca wyprawy może zająć całe miejsce pod paskiem menu i pod wierszem ostrzeżeń, gdy ten stoi, z odstępem 16 px od dołu ekranu (Q9). Arkusz stylów nie zna wysokości paska menu, więc sama zmiana liczby 220 px nie wystarczy na oba przypadki. Przyciski i ostrzeżenie obok „Restart” zostają w oknie na widoku. Układ komputera się nie zmienia.

### task.md:56-56

14. Gdy rozpada się ubranie, kronika dostaje jeden wpis bez nazwy postaci, na wzór pękniętej broni: „{Przedmiot} pękł” w rodzaju nazwy, w minucie rozpadnięcia. Symulacja daje na to zdarzenie, które już ma dla toporka i krzesiwa (`pieceBroke` w `src/browser/sim/run.ts`). Każda sztuka ma własny wpis, w kolejności miejsc wyposażenia. Wpis stoi po tym, co się w tej minucie skończyło, a przed początkiem następnej czynności i przed śmiercią. Tarcza zostaje bez wpisu.

### task.md:66-72

### Acceptance criteria

- W uruchomionej grze, na komputerze 1280 × 720 i telefonie 360 × 740, punkty 3–8 widać poprawione na klatkach, a opis prośby pokazuje zrzuty przed i po.
- Opis prośby mówi wprost, że samego ucięcia plakietki „Eksploruj” nie odtworzono.
- Na 360 × 640, z ostrzeżeniem obok „Restart”, opis prośby podaje wysokość raportu przed i po. Dziś jest to 159 px bez przycisków „Otwarte”, a pod oknem zostaje 80 px pustego miejsca. Przyciski są całe na ekranie, także z wierszem ostrzeżeń pod menu.
- Zapisy gry sprzed zmiany się wczytują, a wyniki pomiaru map są takie same jak przed zmianą.
- Wyprawa, w której rozpada się ubranie, daje w kronice dokładnie jeden wpis; rozpadnięta tarcza żadnego.

### task.md:90-93

- Q4. Skąd raport końca wyprawy bierze miejsce na małym telefonie?
  - Answer: Okno może zająć całą wysokość pod paskiem menu. Pytanie podawało 80 % wysokości ekranu; na telefonie obowiązuje wysokość ekranu mniej 220 px, a pod oknem zostaje 80 px do wzięcia (zob. Q9).
  - Not chosen: ostrzeżenie w przewijanej części — gracz może nacisnąć „Restart”, nie widząc go; zostawić — wąski pasek raportu
  - Source: „5 b”

### task.md:98-102

- Q6. Czy kronika mówi o rozpadnięciu ubrania?
  - Answer: Tak, zawsze, jednym zdaniem jak o pękniętej broni. Tarcza bez zmian. Słaby punkt: w długiej wyprawie wpisów przybędzie, a tarcza dalej znika po cichu.
  - Not chosen: tylko gdy spada licznik zamówienia — dwa zachowania do zapamiętania; zostawić — D-481 nie podaje powodu milczenia
  - Source: „7 a”


### task.md:109-112

- Q8. Gdzie na telefonie stoi wartość w szczegółach rzeczy?
  - Answer: Pod nazwą, na całą szerokość. Słaby punkt: arkusz jest dłuższy.
  - Not chosen: obok nazwy zawijanej do połowy szerokości — wartości dalej łamią się w wąskiej kolumnie
  - Source: „Q8 a”

### task.md:113-116

- Q9. Czy okno końca wyprawy sięga do samego dołu ekranu telefonu?
  - Answer: Nie, zostaje 16 px. Zysk na raport to ok. 64 px. Słaby punkt: 16 px raportu mniej.
  - Not chosen: do samego brzegu — przyciski stykają się z krawędzią ekranu
  - Source: „Q9 a”

### task.md:129-130

  - 11: `react-tutorial-step.tsx` omija nagłówek i strefy oznaczone `data-tutorial-clear`; paska zakładek wśród nich nie ma.
  - 12: `max-height: calc(100svh - 220px)` w `src/browser/run-screen.css` rezerwuje ok. 48 px na wiersz ostrzeżeń, także gdy go nie ma.

### task.md:131-131

  - 14: ubranie zużywa `wornMinute` w `src/browser/sim/worn.ts`, wołane z `minuteBeforePick`, także w minucie śmierci.

## Working copies (word for word from the cycle skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Limits of this computer (from the human who started the cycle)

- Before every test run and every build check that at least 5 GB of RAM is free
  (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory` is in KB).
- At most 2 test processes at once (`node --test --test-concurrency=2`, no pytest parallelism above 2).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared
  queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the full gate (`npm test`) locally; CI on the pull request runs it.
- One browser at a time, headless, and only with at least 6 GB of RAM free.
- A full balance measurement (`--full`) is not needed for this task.

## Common to every agent of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator. Send questions
  to the orchestrator, never to the human.
- Work only in the worktree `.runs/worktrees/zbiorcze-poprawki`
  (branch `task/zbiorcze-poprawki`, base b4980988). Never change the main checkout.
- Do not read `cycle.md` or other files of `.runs/task-cycles/zbiorcze-poprawki/reports/` unless this
  handoff names them.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write
  it as a file even if a note says subagents should return findings as text.
- Commit by explicit paths only (`git add <file> ...`), messages in English in the repository's style; never push.
