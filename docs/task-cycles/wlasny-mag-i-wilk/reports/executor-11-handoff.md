# Handoff — executor of slice 3 of plan-2.md (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-11/`.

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
- Another cycle (craftsman, bear, fox) imports `readFigure`, `joinFigure` and `PARTS` from the scripts you change, in a module of its own: keep those exports, with `readFigure(directory)` and `joinFigure(figure, worn)` returning `{ sheets, hands }` in the same shapes, and keep the form of the materials (`parts.json`, `frames.json`, the layers body, start, kaftan). Where one of these has to change, say so first in your report.
- A browser is part of this slice: only with at least 6 GB of memory free (check before each start, wait and check every minute below that), one at a time, closed right after use.
- Once your commit is made, the other cycle waits for its number: name it first in your report.


## Your section of the plan (word for word)

### Slice 3 — the chosen mage in the game

- **Goal:** The game draws the second mage wherever it draws its mage from files. The materials of `assets/sprite-sources/mage-2/` stand in `assets/sprite-sources/mage/`, the kaftan with them as material for a later task; the directories `mage-1` and `mage-3` and every variant of the mage under `assets/sprite-variants/characters/` are gone, the kaftan variants included, and `assets/sprite-variants/README.md` stays. After the move run `node scripts/mage-sprites.mjs`: it takes no argument, reads that one directory and writes `mage-idle.png`, `mage-run.png`, `mage-bend.png` and `mage-death.png` in `assets/sprites/`, which are committed as it writes them and never edited by hand. Its frames equal the chosen variant's pixel for pixel; no correction is made to the drawing. Labels, variants, `variant.json` and the output of the kaftan leave the script; the join of a figure with a worn item stays a function, and the header of each script names the new places. The number of frames, their sizes and the file names are today's. The permanent tests hold: the four committed files equal what the script makes; the committed kaftan still joins in every frame, in memory; and, on small made-up figures, a worn item hides the starting clothes of its own gear place and of no other (Foundation entries, row 1), a case written first and seen to fail against a join that hides the wrong place. The colour test of the craftsman's outfit still takes its colours from the packs alone, so it leaves out `mage-*` and `wolf-*`. This slice also writes the expected glow of Otulina: for the mage the box begins 8 columns in, facing either way, ends 12 under the line and is 48 by 58; lying dead it begins 2 columns in facing right and 4 columns before the frame facing left, ends 12 under the line and is 66 by 46; the craftsman gets a case of its own with today's values, standing 7 columns in facing right and 6 facing left, 12 under, 51 by 56, and lying 9 columns in facing right, 13 before the frame facing left, 12 under, 68 by 40. `tests/view/scene-timeline-moments.test.mjs` then fails until Slice 5 gives the view these boxes. `tests/agent_workflow/test_scene_art_sheet_frames.py`, which measures today's mage, fails until Slice 4. The walk of this slice covers the mage in every place and motion it had: standing, walking, bending at each prop, at the fire, in a fight, meeting the craftsman, at the right edge and dying, in both sizes of the scene; the picture band and the card in Siedziba, the figure and the header of Postać, the tile of „Wyślij na wyprawę” and the tutorial window; nothing is cut off, shifted or covered, and the craftsman stands and looks as before. It leaves the glow of Otulina of *To do* 6 to Slice 5. The comments of the scene's data still speak of the pack's mage until Slice 5; the comment of `src/browser/styles.css` that gives the last column of the mage at the right edge, 319, as the reason of the page's padding says 317 now, and no rule of the style sheet changes. The browser runs only while no other slice or cycle uses one and at least 6 GB of memory are free; Node tests run at most three processes, one run at a time.
- **Change:** `scripts/mage-sprites.mjs` · `scripts/mage-materials.mjs` · `tests/mage-sprites.test.mjs` · `tests/craftsman-sprites.test.mjs` · `tests/view/scene-timeline-moments.test.mjs` · `assets/sprites/mage-*.png` · `assets/sprite-sources/mage-*/*` · `assets/sprite-sources/mage/*` · `assets/sprite-variants/characters/elementalMage/*/*` · `src/browser/styles.css`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:52-60` To do 6 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:61-63` To do 7, the first case · `docs/task-cycles/wlasny-mag-i-wilk/task.md:73-73` To do 8 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:79-85` Acceptance criteria · `src/browser/styles.css:300-316` the shell of the page in the phone layout · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:40-76` 1. A script makes the frames beforehand; 2. What a mage's materials hold · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-126` 4. Where everything lies; 5. The script and its units · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:195-198` 9. What phase 2 inherits · `foundations/decisions.md:456-471` D-550 · `foundations/decisions.md:6032-6047` D-539 · `foundations/invariants.md:1237-1245` sprite-file-content · `foundations/invariants.md:527-535` application-build-drawings · `foundations/invariants.md:1547-1555` node-script-rules · Foundation entries, row 1 · Foundation entries, row 5 · `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state · `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:740-756` End the check · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md`
- **Model:** same — it rebuilds a script and its tests around another output, and its walk judges a figure in every place of the game.
- **Risk:** trust boundary — `assets/sprites/**`, `assets/sprite-variants/**`
- **Checks:** `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/character-parts.test.mjs` · `npm test -- tests/png-check.test.mjs` · `npm test -- tests/drawing-variants.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs` fails on the boxes of the mage's glow alone, the craftsman's case passing · for `idle`, `run`, `bend` and `death`: `git show 8bc47261:assets/sprite-variants/characters/elementalMage/2/<motion>.png` written to the slice's directory for working copies and compared with `assets/sprites/mage-<motion>.png` by `node .claude/skills/loop2-scene-art/sheet-frames.mjs compare` with `--at 0,0 --frame 64x64 --count <frames>`: `differing pixels: 0` · `python -B .the-way/elements/common/foundation_check.py` · the walk in a real browser
- **Depends on:** Slice 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Własny mag jest złożony z części, które ruch przesuwa, a ubranie rysuje się na nie raz, w kilku ułożeniach; własny wilk ma gotowe klatki, a pozę, której w nich brakuje, dorysowuje się.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. Own mage of parts that movement shifts, clothing drawn on them once in a few arrangements, a worn item in place of the starting clothes of its gear place and of no other; own wolf of ready frames, a missing pose drawn in
- Foundation entries, row 5 — 5. D-539: the directory of materials holds the mage's parts and kaftan too, and a second script joins them into the finished files — D-539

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

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:79-85` — Acceptance criteria

### Acceptance criteria

- W prośbie o scalenie stoją słowa Mariusza o magu i o wilku, z datą: który wariant wybrał albo że zostaje obecny. Bez nich zadanie się nie scala. Źródło: „wybór rysunków postaci i zwierząt należy do Mariusza, nie rozstrzygaj go” (zlecenie prowadzenia, 2026-12-23); że wybiera zawsze on, potwierdził sam Mariusz tego samego dnia: „3. a”.
- Agent, który wariantów nie rysował, porównał każdy z dzisiejszym magiem albo wilkiem i napisał, że nie jest z niego przerysowany. Źródło: definicja, D-271: „traced from no picture of a pack”.
- Po scaleniu gra jest grywalna: mag i wilk mają obraz w każdej czynności i chwili, które go miały przed zmianą, w obu wielkościach sceny, a na żadnym ekranie nie są ucięci ani przesunięci. Rzemieślnik stoi i wygląda tak jak przed zmianą. Źródło: dziennik planu, 2026-12-23: „każde zadanie zostawia po scaleniu grę grywalną”; o rzemieślniku: dopisek agenta, przyjęty przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzony przez Mariusza.
- Gdy zadanie 3 jest już scalone, wybrany mag i wilk i ich ruchy są czytelne na mapie z nocą, w szerokości telefonu, a agent pokazuje to w prośbie o scalenie. Jeśli nie są, w prośbie stoi słowo Mariusza, że mimo to wchodzą. Źródło: Q14 i odpowiedź na pytanie 1 dokumentu zadania 3 (doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza).

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:40-76` — 1. A script makes the frames beforehand; 2. What a mage's materials hold

### 1. A script makes the frames beforehand; the game draws finished sheets

The mage's parts are joined into finished sheets of standing, running, bending and dying before the commit, by a script run by hand. The drawings page shows those sheets, and after the choice Siedziba, Postać, the small pictures and the scene take the same ones.

- *Why:* it satisfies D-550 with no change in four places of the game. The scene also recognises a character by the address of its sheet (`CHARACTER_HREFS`), which keeps working. It is the way the craftsman's sheets are already made (D-539).
- *Rejected: the game composes the mage.* Composing would be needed in the scene, in the CSS band of Siedziba, on Postać and in three small pictures, and the page needs finished frames all the same.
- *Rejected: frames drawn one by one, parts cut out afterwards.* What lies under an arm would never have been drawn, so a described movement or a kaftan would show holes.
- *Left open on purpose:* how a movement described in the data is drawn in the scene, by composing there or by joining first. The other cycle settles that; the parts serve both answers.
- *If wrong:* the script and its frame recipe go, and the parts stay.

### 2. What a mage's materials hold

These requirements are firm; the form of the files is decision 3.

- **Six parts:** head (face, hair, beard), torso, near arm, far arm, near leg, far leg. "Near" is the side turned to the viewer when the mage faces right. Each is drawn whole, including what another part normally hides, and no part holds pixels of another.
- **Drawings of a part.** A part has a few drawings, one for each distinct direction or bend it needs: at most four for an arm or a leg and three for the torso or the head. A joint is changed by taking another drawing, never by turning pixels through a free angle.
- **Points.** All are whole pixels, and every drawing of a part records its own:

  | Part | The point it is placed by | Other points it records |
  |---|---|---|
  | torso | its base, the pixel in the middle between the hips | neck, near and far shoulder, near and far hip |
  | head | the pixel that sits on the neck | none |
  | arm | its pivot, at the shoulder | the hand point, where a held thing is gripped |
  | leg | its pivot, at the hip | none |

- **Placing.** For each frame the recipe gives the torso's base a place in the 64 × 64 frame. The torso's points then place everything else: the head's point falls on the neck, each arm's pivot on its shoulder and each leg's pivot on its hip. When the torso takes a quarter turn, its points turn with it. A frame may shift a head, an arm or a leg from its point by at most 2 pixels across and 2 down or up; the first standing frame shifts nothing. A wrong point therefore shows in the sheets instead of passing unseen to the other cycle.
- **A point is misplaced** when it lies outside its drawing's cell or on a pixel that is transparent in that drawing's *body* layer.
- **Three layers, each registered to the same drawings:**
  - *body* — the figure without its starting clothes, hat included;
  - *start* — the clothes the mage begins in, divided by the gear places `head`, `torso` and `legs`; sleeves belong to `torso`;
  - *kaftan* — the fibre kaftan, which belongs to `torso` and so covers the torso and both arms.
- **What wearing means.** A worn item hides the *start* pieces of its gear place and is drawn over the body there. A cap therefore replaces a wide hat, which a cap laid over the hat could not cover.
- **Room for the other clothes.** The space kept around each drawing lets a later layer reach at least 4 pixels beyond the bare head on every side and at least 8 pixels behind the torso, for a carrier. In the standing frame at least 5 rows of each leg stay visible below the starting clothes and below the kaftan, so that leggings can be seen.
- *Rejected: clothes painted over the finished frames,* as the craftsman's outfit is. That is a drawing for each of 20 frames and for every later movement, which Q1 rules out.
- *Rejected: body and starting clothes in one layer.* It is less drawing, but a cap or a short kaftan would leave the starting hat or robe sticking out.
- *Rejected: the recipe gives every part its own place, and the script compares it with the torso's points.* The same place would be written twice, and the points would serve only the comparison.
- *If wrong:* a missing point is added as a number; a missing layer means drawing that layer for three mages.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-126` — 4. Where everything lies; 5. The script and its units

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

### 5. The script and its units

A new command, `scripts/mage-sprites.mjs`, with three units:

| Unit | What it does | Depends on |
|---|---|---|
| reading | turns one materials directory into a figure in memory: parts, drawings, points, layers and recipe; refuses a bad one | the skill's `image.mjs`, the file form of decision 3 |
| joining | from a figure and a choice of what is worn, gives the four sheets as pictures and, for each frame, where the two hand points fall; touches no file | the figure in memory only |
| command | makes every `mage-<label>` directory's plain and kaftan variant with their `variant.json`, and writes only after all of them have joined | the two units above |

- It takes no argument; any argument is refused with a `usage:` line and code 2, and importing it does nothing (`node-script-rules`). The build never runs it.
- Joining places the parts as decision 2 gives and moves drawings by whole pixels and quarter turns only.
- It refuses, naming the directory and the place: a missing file or part; layers of different sizes; a missing point, or a misplaced one as decision 2 defines it; a shift over its limit; an unknown name; a partly transparent pixel; a visible pixel that would leave the frame.
- In phase 2 the chosen mage's directory `mage` is written to `assets/sprites/`. Phase 1 does not build that.
- `scripts/craftsman-sprites.mjs` stays as it is: it joins frame-wide layers, this joins parts, and the craftsman is task 5's.
- *Rejected: widening the craftsman's script.* The two share only the laying of one opaque pixel over another.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:195-198` — 9. What phase 2 inherits

### 9. What phase 2 inherits

Phase 2 gets a plan of its own after the human's answer. Bound now are the places and names of decision 4, the bounds of decision 6 and the rule that finished frames of the mage come only from the script. A movement added to the game in the meantime is made for the chosen mage from its parts, by the description the other cycle provides if it is merged, and drawn into the wolf's frames only where they lack the pose. The numbers *To do* 6 lists are compared with the chosen drawing then and changed only where it differs.

## The other things your Read names (read them in the worktree)

- `src/browser/styles.css:300-316` the shell of the page in the phone layout
- `foundations/decisions.md:456-471` D-550
- `foundations/decisions.md:6032-6047` D-539
- `foundations/invariants.md:1237-1245` sprite-file-content
- `foundations/invariants.md:527-535` application-build-drawings
- `foundations/invariants.md:1547-1555` node-script-rules
- Foundation entries, row 1
- Foundation entries, row 5
- `.claude/skills/loop2-play/SKILL.md:23-107` Start the game; Operate the game with Playwright CLI
- `.claude/skills/loop2-play/SKILL.md:380-454` Compose a game state
- `.claude/skills/loop2-play/SKILL.md:470-629` Check the look of the scene
- `.claude/skills/loop2-play/SKILL.md:740-756` End the check
- `.the-way/task-cycle/change/walkthrough.md`
- `.the-way/task-cycle/change/ui_check.md`
- `guidelines/coding.md`
- `guidelines/coding-node-script.md`
- `guidelines/testing.md`
