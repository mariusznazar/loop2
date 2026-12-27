**State: ready** — nothing below waits for your answer; merging accepts the choices listed.

## What you will see

The game does not change. The instructions change on when the balance of the maps is measured.

- No change to how the game plays waits before merging for a measurement of every map.
- A task that adds or changes a map runs one short check of those maps. Only "cannot be solved" holds the merge; if the check takes over 30 minutes, the request says how long.
- Every map is measured once, at the end of a project that changed how the game plays, in one task that also corrects numbers. Only what that project, or a change outside any project since the previous full measurement, added or changed may be corrected; removing a map is your decision.
- A rebuild of the simulation code that should not change play now proves it by replaying each example program on its own map before and after. This proof does not cover a program on another map, or code that runs only with practice already earned.
- The nightly full measurement is gone.

After merging, two things outside this repository still need doing: the day's advisor instructions must drop the nightly measurement, and the plan of project 3 needs its closing measurement task.

### Underneath

Instruction texts, one code guideline and four decision texts; no code, numbers or example programs.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The old rule that a change first follows whatever its own task document said about a failing map is gone. The single rule for corrections at the end of a project replaces it, so a project that wants another rule has to change the instructions. Keeping both would have left two rules that can disagree.
2. A rebuild that touches enchanted things makes two full measurements instead of the replay proof, not on top of it, because the replay does not play enchanted things. The full measurements cover every program.
3. A difference between the quick and the full measurement still becomes a new task, but a map that fails no longer does: the closing task of the project fixes it itself.

## Cost

About 21 minutes of agent work, then about 4 minutes for one extra command run. 19.1 million tokens, 18.2 million of them read from cache: 16.2 million on Claude Sonnet 5.6 and 2.9 million on Claude Opus 5.6. One review round with a fix. Table of stages: in the record linked below.

## How to merge

Merge with a merge commit, so the link to the record of the cycle keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie czeka na Twoją odpowiedź; scalenie przyjmuje wypisane wybory.

## Co zobaczysz

Gra się nie zmienia. Zmieniają się instrukcje o tym, kiedy mierzy się balans map.

- Żadna zmiana rozgrywki nie czeka przed scaleniem na pomiar wszystkich map.
- Zadanie, które dodaje albo zmienia mapę, robi jedno krótkie sprawdzenie tych map. Scalenie wstrzymuje tylko „nie da się przejść”; gdy sprawdzenie trwa ponad 30 minut, opis prośby podaje czas.
- Wszystkie mapy mierzy się raz, na końcu projektu, który zmienił rozgrywkę, w jednym zadaniu, które też poprawia liczby. Poprawiać wolno tylko to, co wniósł albo zmienił ten projekt albo zmiana spoza projektu od poprzedniego pełnego pomiaru; o usunięciu mapy decydujesz Ty.
- Przebudowa kodu symulacji, która nie ma zmieniać gry, dowodzi tego, grając każdym programem wzorcowym jego mapę przed i po. Ten dowód nie obejmuje programu na cudzej mapie ani kodu, który działa dopiero przy zdobytej wprawie.
- Nocny pełny pomiar znika.

Po scaleniu zostają dwie rzeczy poza repozytorium: doradca dnia ma usunąć ze swoich instrukcji nocny pomiar, a plan projektu 3 potrzebuje zadania z pomiarem na koniec.

### Pod spodem

Teksty instrukcji, jedna wytyczna kodowania i cztery opisy decyzji; bez kodu, liczb i programów wzorcowych.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

none

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

1. Znika stara zasada, że zmiana najpierw idzie za tym, co o oblanej mapie mówi jej własny dokument zadania. Zastępuje ją jedna zasada poprawek na końcu projektu, więc projekt, który chce inaczej, musi zmienić instrukcję. Zostawienie obu dałoby dwie zasady, które mogą się rozjechać.
2. Przebudowa dotykająca zaklętych rzeczy robi dwa pełne pomiary zamiast dowodu z odtwarzaniem programów, a nie obok niego, bo odtwarzanie nie gra zaklętych rzeczy. Pełne pomiary obejmują każdy program.
3. Różnica między szybkim a pełnym pomiarem nadal zakłada nowe zadanie, ale oblana mapa już nie: naprawia ją samo zadanie zamykające projekt.

## Koszt

Około 21 minut pracy agentów i około 4 minut na jedno dodatkowe uruchomienie polecenia. 19,1 mln tokenów, z tego 18,2 mln z pamięci podręcznej: 16,2 mln na Claude Sonnet 5.6 i 2,9 mln na Claude Opus 5.6. Jedna runda przeglądu z poprawką. Tabela etapów: w zapisie cyklu, pod linkiem niżej.

## Jak scalić

Scal commitem scalającym, żeby link do zapisu cyklu dalej działał.

</details>

## Technical changes

- Instructions on measuring the balance: `AGENTS.md` and both byte-identical copies of the skill `loop2-balance` (new sections "The short check of a new or changed map", "The measurement at the end of a project", "A rebuild of the simulation"; the old section on measuring before the merge and the night measurement are removed). Commit eff7702e.
- Proof that a rebuild changes no play: `guidelines/coding-simulation-module.md`, eff7702e.
- Decisions: D-438, D-448, D-449, D-980 in `foundations/decisions.md`, eff7702e.
- Fix of the review's findings: the two commands of the skill now set the shared path themselves, and the sentences on changes without a map no longer contradict the proof of a rebuild; ae8da2a8, e18f5e01.
- Return step: D-449 now says that nothing checks it; 580e5e33.

## Checks

- Final gate: the CI run on the last head of this request. Its result is filled in here once it ends.
- The full local gate was not run; CI is the gate.
- No measurement of every map was run, as the task asks. Each command the instructions newly give was run on an early map or, for the replay proof, on a few seeds or on one map's program: the short check, its run on all 500 seeds, the second run of a close pair, the replay with and without the overlay, and the full measurement narrowed to `forest` (`progression --full --maps forest --jobs 2`, exit 0, 257 s). The command of step 3 over every map was checked for the path it builds, not run.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings. `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill`: exit 0.
- Own-work check: a search of the tracked files found no place left that asks for every map to be measured before merging a change of play, or that refers to the night measurement.
- The script that lists and removes directories of finished tasks was not run, on the requester's instruction while a measurement is computing in one of them.
- Form check, private paths check and the checks of the record: filled in after the record is committed.

## Foundation entries

- D-449: at the end of a project only what it, or a change outside a project since the previous full measurement, added or changed is corrected; other maps keep their numbers, and removing a map is the human's. Rows 4, 6 and 7. Its *Verification* now says no invariant and no test checks it.
- D-438: a new or changed map is measured before its merge, every map at the end of a project that changed play (*Verification* only).
- D-448: the violating example now speaks of a project closed with a map not harder than its opener (*Verification* only).
- D-980: what waits for the measurement is a map change's merge and a project's closing (*Rationale* only).

## Minor findings

- D-449 now rests its second paragraph on D-488 too, while its *Relations* name only D-448 and D-438. Reviewer's words: "The text itself links D-488, so no reader is misled." Place: `foundations/decisions.md`, D-449.
- The skill's lines are wrapped unevenly at two edited places ("whose name gives its" and the line on `BRANCHES`). Look of the source only. Place: `.claude/skills/loop2-balance/SKILL.md` and its copy.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** measure the balance of the maps once, at the end of a project; an independent task, document accepted 2026-12-26 by the day's advisor on the author's behalf, with several of its answers not yet confirmed by the author. Base: `main` at 03cca193.
- **Process pin:** bc3ad67e.
- **Spec:** none, the task settles every choice of design.
- **Route:** one author without a plan, since one rule is stated across a few texts.
- **Plan:** none.
- **Choices:** the choices listed above; no question was put to anyone.
- **Blocking findings left:** none.
- **Record:** added after the record is committed.
