# Handoff — executor of slice 4 of plan-2.md (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-12/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; focused checks only, one Node test run at a time (memory is short, nine sessions work). Node and mutation tests in at most 3 processes side by side (--test-concurrency=3, Stryker --concurrency 3); a background command killed for lack of memory is no test failure, run it again later; before any run of a browser or the whole test set check free memory and below 6 GB wait. Run long commands in the background rather than letting them time out.
- Commit by path (`git add <file> ...`, never `-A` or `.`), message in English in the form of the repository's commits (type, gitmoji, text). Do not push.

## Notes

- The human chose mage 2 and wolf 3, both as seen; no correction of a drawing.
- A browser is part of this slice: only with at least 6 GB of memory free (check before each start, wait and check every minute below that), one at a time, closed right after use.
- A read-only review of the previous slice (edabba82) runs beside you in this worktree; it changes no file.


## Your section of the plan (word for word)

### Slice 4 — the chosen wolf in the game

- **Goal:** The game draws the third wolf. Its `idle.png`, `run.png`, `bite.png` and `death.png` take the places of `wolf-idle.png`, `wolf-run.png`, `wolf-bite.png` and `wolf-death.png` in `assets/sprites/`, with every pixel unchanged, no darkening and no outline; every variant of the wolf under `assets/sprite-variants/creatures/` is gone, so the drawings page shows no variant of either figure. The icon `wolf-head` stays. No picture of the pack LPC Wolf remains, so the description of the pictures in `README.md` speaks of three packs and of the game's own mage and wolf; its section on the mage made of parts names the one directory `assets/sprite-sources/mage/` and the four files `assets/sprites/mage-*.png` that `node scripts/mage-sprites.mjs` writes, which Slice 3 made so. The table of the picture test assigns the mage and the wolf to the game's own drawings, asks for a credit only from packs, reads the same from `README.md`, and expects the credits without the line of the wolf's pack. The view still prints that line until Slice 5, so `tests/view/icons.test.mjs` fails on it until Slice 5. The list of integration tests in `guidelines/testing.md` says that the mage's test compares the mage's sprite files, no longer variants, with what the script makes. The measuring test of the skill expects the wolf 62 px wide and 32 px high, the mage 22 px wide and 34 px high, and the ratio line those give. The numbers of frames, their sizes and the depth at which the wolf stands are today's, and nothing in the data changes. Afterwards the walk covers the wolf in every motion it had, running in, standing, biting, dying and running off, on the mage's right and, at the right edge, on its left, against the mage and against the craftsman, in both sizes of the scene, with neither figure cut off nor covered by the other, and the drawings page with `npm run drawings`. It leaves the credits of *To do* 8 to Slice 5. The browser runs only while no other slice or cycle uses one and at least 6 GB of memory are free; Node tests run at most three processes, one run at a time.
- **Change:** `assets/sprites/wolf-idle.png` · `assets/sprites/wolf-run.png` · `assets/sprites/wolf-bite.png` · `assets/sprites/wolf-death.png` · `assets/sprite-variants/creatures/wolf/*/*` · `README.md` · `tests/view/icons.test.mjs` · `tests/agent_workflow/test_scene_art_sheet_frames.py` · `guidelines/testing.md`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:52-60` To do 6 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:61-63` To do 7, the first case · `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-73` To do 8 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:74-76` To do 9 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:79-85` Acceptance criteria · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-109` 4. Where everything lies · `foundations/invariants.md:1337-1345` sprite-credits · `foundations/invariants.md:1237-1245` sprite-file-content · `foundations/decisions.md:456-471` D-550 · Foundation entries, row 3 · Foundation entries, row 6 · Foundation entries, row 7 · `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state · `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:740-756` End the check · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`, `assets/sprite-variants/**`
- **Checks:** `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/png-check.test.mjs` · `npm test -- tests/drawing-variants.test.mjs` · `npm test -- tests/view/icons.test.mjs` fails on the credit line of the wolf's pack alone · `git diff -M --stat 8bc47261 -- assets/sprites assets/sprite-variants` shows the four files of the third wolf moved with no change · `python -B .the-way/elements/common/foundation_check.py` · the walk in a real browser
- **Depends on:** Slices 2 and 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Dopóki Mariusz nie wybierze własnego rzemieślnika, ręcznie dorysowany strój obecnego jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. D-271: the game's own drawings are the source of its pictures, in the words the task carries, the craftsman's outfit the one exception, LPC Wolf not named — D-271
- Foundation entries, row 6 — 6. `lpc-wolf-licence` withdrawn, since nothing rests on it once the pack's last picture goes; the partner's row of the part map goes with it
- Foundation entries, row 7 — 7. `sprite-credits` rests no longer on that fact and speaks of the pack of each file only where the file has one; its check: `tests/view/icons.test.mjs`

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:52-60` — To do 6

6. Wybrany mag i wybrany wilk zastępują obecnych wszędzie, gdzie gra rysuje ich z plików sceny:
   - mag: scena, pasek obrazków na górze Siedziby, postać na ekranie Postać, małe obrazki postaci na karcie w Siedzibie, w nagłówku ekranu Postać i na kafelku karty „Wyślij na wyprawę”, a także obrazek na górze okna samouczka, które otwiera nową część gry;
   - wilk: scena.

   Wszystkie te miejsca pokazują tego samego maga, z tych samych plików. Nowy rysunek ma własne wymiary i liczbę klatek, więc dopasowuje się do niego to, co dziś liczy się od starego: gdzie postać staje przy każdym rekwizycie i przy ognisku, odstęp od zwierzęcia i od spotkanej postaci, linia stóp, wysokość plakietki nad głową, poświata Otuliny, punkt, do którego leci ikona, i wycinek na małych obrazkach postaci. Zapisane gry pokazują nowego maga od razu, bo zapis nie trzyma rysunku.

   Gdy zadanie 6 weszło wcześniej i jego broń ma wielkość, która nie pasuje do wybranego maga, poprawia ją to zadanie, nie zadanie 9 (Q10). Jeśli tą samą bronią uderza rzemieślnik, po poprawce dalej pasuje i do niego. Broń, która nie pasuje do przyszłego własnego rzemieślnika, poprawia zadanie 5 (Q13).

   Rzemieślnik stoi i wygląda po tej zmianie tak jak dotąd: w tych samych miejscach, na tej samej linii stóp, z plakietką na tej samej wysokości i z tym samym wycinkiem na małych obrazkach. Gdy nowy mag potrzebuje innych liczb niż dzisiejszy, dostaje własne.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:61-63` — To do 7, the first case

7. Mariusz decyduje o magu i o wilku osobno, a zadanie wchodzi raz, gdy zapadła decyzja o obojgu (Q5):
   - wybrał wariant: wchodzi do gry, czyli przechodzi z miejsca na warianty do `assets/sprites/`, a jego niewybrane warianty znikają z repozytorium w tej samej zmianie, razem z materiałami, z których powstały. Kaftan wybranego maga zostaje w repozytorium jako materiał dla zadania 9, poza plikami gry (`assets/sprites/`) i poza miejscem na warianty, a ze strony przeglądu znika;
   - prosi o kolejne: dochodzą obok dotychczasowych, z nowymi podpisami, a cykl czeka dalej. Poprawka w jednym wariancie też jest prośbą o nową wersję: poprawiony staje obok starego. Ile nowych powstaje, mówi odpowiedź na Q15. Przy drugiej prośbie o nowe wersje tej samej postaci agent pyta Mariusza, czy wprowadzić drugą osobno. Jeśli tak, wybrana wchodzi od razu, a reszta idzie do nowego zadania, co wymaga zmiany planu;

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-73` — To do 8

8. Gdy wchodzi własny mag, znikają pliki `mage-*.png` z paczki. Gdy wchodzi własny wilk, znikają pliki `wolf-*.png`, a jeśli nie zostaje żaden inny obrazek paczki LPC Wolf, znika też jej wiersz z listy autorów w grze i wszystko, co w fundamencie, czyli w spisie decyzji i faktów w `foundations/`, i w opisie obrazków mówi, że gra jej używa. Ikona wilka na listach (`wolf-head`) to inny obrazek innego autora i zostaje.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:74-76` — To do 9

9. Opisy i teksty dla agentów mówią o nowych rysunkach: opis obrazków w `README.md`, tabela przypisań obrazków w `tests/view/icons.test.mjs`, skill `loop2-scene-art` w `.claude/skills/` i w kopii w `.agents/skills/`, którego przykłady i testy biorą dziś `mage-idle.png` i `wolf-idle.png`, oraz komentarze w `src/browser/sim/data/scene.ts`. Przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) opisuje styl wybranego maga i styl wybranego wilka: proporcje, kontur, paletę i liczbę odcieni, tak żeby zadanie 5 narysowało rzemieślnika w stylu maga, a niedźwiedzia i lisa w stylu wilka. Opisuje tylko rysunek, który wszedł do gry.

   Test kolorów stroju rzemieślnika („each colour of the outfit layers is held by a picture of the packs” w `tests/craftsman-sprites.test.mjs`) dalej sprawdza kolory paczek. Dziś zbiera je z każdego obrazka gry poza `craftsman-*`, więc policzyłby też kolory własnego maga i wilka; to zadanie wyłącza z niego własne rysunki. Zdania D-271, które ten plik cytuje w liniach `decision:`, idą za jej nowym brzmieniem.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:79-85` — Acceptance criteria

### Acceptance criteria

- W prośbie o scalenie stoją słowa Mariusza o magu i o wilku, z datą: który wariant wybrał albo że zostaje obecny. Bez nich zadanie się nie scala. Źródło: „wybór rysunków postaci i zwierząt należy do Mariusza, nie rozstrzygaj go” (zlecenie prowadzenia, 2026-12-23); że wybiera zawsze on, potwierdził sam Mariusz tego samego dnia: „3. a”.
- Agent, który wariantów nie rysował, porównał każdy z dzisiejszym magiem albo wilkiem i napisał, że nie jest z niego przerysowany. Źródło: definicja, D-271: „traced from no picture of a pack”.
- Po scaleniu gra jest grywalna: mag i wilk mają obraz w każdej czynności i chwili, które go miały przed zmianą, w obu wielkościach sceny, a na żadnym ekranie nie są ucięci ani przesunięci. Rzemieślnik stoi i wygląda tak jak przed zmianą. Źródło: dziennik planu, 2026-12-23: „każde zadanie zostawia po scaleniu grę grywalną”; o rzemieślniku: dopisek agenta, przyjęty przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzony przez Mariusza.
- Gdy zadanie 3 jest już scalone, wybrany mag i wilk i ich ruchy są czytelne na mapie z nocą, w szerokości telefonu, a agent pokazuje to w prośbie o scalenie. Jeśli nie są, w prośbie stoi słowo Mariusza, że mimo to wchodzą. Źródło: Q14 i odpowiedź na pytanie 1 dokumentu zadania 3 (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza).

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-109` — 4. Where everything lies

### 4. Where everything lies

| What | Before the choice | After the choice |
|---|---|---|
| Materials of a mage | `assets/sprite-sources/mage-<label>/` | the chosen one's in `assets/sprite-sources/mage/`, the kaftan with them; the others removed |
| Finished frames of a mage | `assets/sprite-variants/characters/elementalMage/<label>/` and `<label>-kaftan/` | `assets/sprites/mage-*.png`; the kaftan's frames removed |
| Finished frames of a wolf | `assets/sprite-variants/creatures/wolf/<label>/` | `assets/sprites/wolf-*.png` |

- A wolf has no separate materials: its finished frames are the drawing, edited through `grid.mjs`.
- The labels are `1`, `2` and `3`, and `1-kaftan`, `2-kaftan` and `3-kaftan`; the wolf of a style carries the mage's number. The number names the style, for good: a new style takes the next unused number, and no number passes to another style while the choice is open.
- A corrected version keeps its style's number and takes the next letter: the correction of mage `1` is `1b` with `1b-kaftan`, the next one `1c`, and wolf `1` stays the wolf of all of them. A wolf corrected alone becomes `1b` in the same way; the letters of the mage and of the wolf are counted apart and pair nothing. A letter is never used twice for the same figure of a style. On the page `1b` stands after `1-kaftan` and before `2`.
- A new label is due only once the variants have been shown to the human, by the draft request or in any other way. Until then a correction, whether after the look on the page, the night check or the review, changes the drawing under the label it has.
- The chosen files take today's names (`mage-idle.png` and the rest). *Why:* the data and the tests that name the files stay as they are. *Rejected: new names,* which change those places and give the player nothing.
- The script and its test live only as long as a mage of parts does: if the human keeps today's mage, they go with the variants.

## The other things your Read names (read them in the worktree)

- `foundations/invariants.md:1337-1345` sprite-credits
- `foundations/invariants.md:1237-1245` sprite-file-content
- `foundations/decisions.md:456-471` D-550
- Foundation entries, row 3
- Foundation entries, row 6
- Foundation entries, row 7
- `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI
- `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state
- `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene
- `.claude/skills/loop2-play/SKILL.md:740-756` End the check
- `.the-way/task-cycle/change/walkthrough.md`
- `.the-way/task-cycle/change/ui_check.md`
- `guidelines/coding.md`
