# Handoff — executor of slice 7 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-7/`.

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

- The split of a figure into parts is fixed by commit 79135d51abb87277137b945ea0e932a89f65509d of another cycle (branch task/ruch-osobno-od-rysunku): read it with `git show 79135d51:src/browser/sim/data/figure-parts.ts` (154 lines). Use its names of parts, points and drawings (torso upright/leaning/stooped, head level/bowed/raised, arm straight/slanted/bent/folded, leg straight/ahead/behind/bent); hands are closed fists; turning the torso turns no part on it; a held thing lies behind its arm. The form of the files stays this task's.
- The form of the materials files your drawings go into is described at the top of `scripts/mage-materials.mjs` (made by slice 4, commits 51f51913, 5d1e5fa2, 45970759); the script is `scripts/mage-sprites.mjs`. The draft of `parts.json` in your drafts was not compared with it: fit it. The script does not enforce the frame counts 4, 6, 4, 6: keep them yourself.
- The drafts of your mage: `.runs/mage-drafts/mage-3/` with `.runs/mage-drafts/looks.md`; the drawing code and previews of the drafts are in `.runs/drawing-code/mages/`. Keep your own drawing code, where worth keeping, under `.runs/drawing-code/mage-3/`, not under reports/.
- The mage will be judged by eye by the human: look at your previews of every sheet with the Read tool, at full frames and as motion strips, and improve until standing, running, bending and falling read well.
- Give every check of your report its full command and exit code, each run on its own, not through a pipe.
- The change is visible only on the drawings page, which does not work on this branch yet: no walk.
- Mages 1 and 2 are made (commits 2244c2fe, 8853bbae, 2f6c9cd8); their drawing code in `.runs/drawing-code/mage-1/` and `mage-2/` shows a way that passed the checks; your mage differs in proportions, outline and detail, so take the method, not the pixels. Close the eyes in the last frame of the fall.
- At least 5 rows of each leg stay visible below the starting clothes and below the kaftan in every frame of `idle` (the review of mage 1 failed on this). Count all four frames, not the first alone.


## Your section of the plan (word for word)

### Slice 7 — mage 3 in parts, plain and in the kaftan

- **Goal:** Mage `3` stands in the repository as materials and as two finished variants, `3` and `3-kaftan`. Its look is the draft slice 3 left in `.runs/mage-drafts/mage-3/`, described in `.runs/mage-drafts/looks.md`: between the two and broadened by clothing and fur, no outline, the edge being the darkest shade of its own material, four or more shades, folds and trim. The slice draws the further drawings each part needs for standing, running, bending and dying, in all three layers, and takes their names from the split commit named in the handoff, the commit of another cycle that fixes the common names of each part's drawings; a drawing that commit has no name for is reported, not named here. Points, limits and layers follow spec decision 2, and the files the form the script reads. After every change of a material the agent runs `node scripts/mage-sprites.mjs`, the script slice 4 made, which writes the finished sheets and `variant.json`; it handles any obsolete output it finds in the variants' directories and commits all of the output. The output is never edited by hand. Every frame keeps the bounds of spec decision 6, in the kaftan too, and what single frames must do there. The mages before it, made by the same script, stay unchanged. The report gives the measured numbers for the request, and a picture under `reports/` with both hand points marked in every frame, for the agent that reviews.
- **Change:** `assets/sprite-sources/mage-3/body.png` · `assets/sprite-sources/mage-3/start.png` · `assets/sprite-sources/mage-3/kaftan.png` · `assets/sprite-sources/mage-3/parts.json` · `assets/sprite-sources/mage-3/frames.json` · `assets/sprite-variants/characters/elementalMage/3/*` · `assets/sprite-variants/characters/elementalMage/3-kaftan/*`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:26-36` To do 1 to 3 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:199-209` Context, place of the variants, the page and today's drawings · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:28-36` Constraints · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` 2. What a mage's materials hold · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:78-94` 3. The form of the materials' files — provisional · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-109` 4. Where everything lies · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:111-126` 5. The script and its units · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` 6. Every variant keeps today's frame, line of feet and frame counts · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` 7. The three styles · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5536-5672` D-271 · `foundations/decisions.md:5766-5779` D-273 · `foundations/decisions.md:13706-13795` D-317 · `foundations/decisions.md:13848-13882` D-319 · `foundations/decisions.md:13947-14021` D-322 · `foundations/decisions.md:12755-12833` D-349 · `foundations/decisions.md:14023-14036` D-364 · `foundations/decisions.md:6044-6059` D-539 · `foundations/decisions.md:6080-6095` D-601 · `foundations/invariants.md:1237-1245` sprite-file-content
- **Model:** strongest — the slice designs the drawings of six parts and twenty frames that must move well.
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** `node scripts/mage-sprites.mjs`, then `git status --short` lists only the files of *Change* · `npm test -- tests/mage-sprites.test.mjs` passes whole · `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) console.log(v.label, v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` prints `3` and `3-kaftan` with frames 64 × 64 and the counts idle 4, run 6, bend 4, death 6 · `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/characters/elementalMage/3/idle.png#64 assets/sprite-variants/characters/elementalMage/3/run.png#64 assets/sprite-variants/characters/elementalMage/3/bend.png#64 assets/sprite-variants/characters/elementalMage/3/death.png#64` and the same with `3-kaftan`, compared by hand with spec decision 6 · a preview of every sheet, plain and in the kaftan, looked at
- **Depends on:** Slice 3 · Slice 4 · Slice 6 · the split commit

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:26-36` — To do 1 to 3

1. Powstają własne warianty maga i własne warianty wilka. Ile ich jest i jak mag i wilk dzielą style, mówi odpowiedź na Q2.
   - Warianty różnią się stylem widocznym na pierwszy rzut oka: proporcjami, konturem, ilością szczegółów. Sama zmiana kolorów nie jest osobnym wariantem.
   - Każdy wariant to komplet ruchów, które rysunek w grze ma w chwili tego zadania. Mag dziś stoi, biegnie, schyla się i pada po śmierci, a wilk stoi, biegnie, gryzie i pada.
   - Ruch, który inne zadanie dołożyło do gry wcześniej, na przykład cios albo unik, należy do kompletu. Mag przejmuje go z opisu ruchu. Wilk przejmuje tyle, ile da się zrobić z klatek, które ma, a pozę, której w nich brakuje, dorysowuje się każdemu wariantowi.
2. Każdy wariant jest rysunkiem gry: w duchu obrazków paczki Pixel Crawler, ale nieprzerysowanym z żadnej paczki i niezrobionym z pociętych albo przekolorowanych klatek dzisiejszego maga i wilka. Żadna nowa paczka nie wchodzi. Pliki to PNG z samymi pikselami. Światło daje scena, więc w rysunku nie ma cienia rzucanego na ziemię, poświaty ani pory dnia. Mag różni się od rzemieślnika, a wilk od niedźwiedzia i lisa, którzy są wtedy w grze, sylwetką, a nie samym kolorem (Q12). Wielkość wobec dzisiejszych podaje odpowiedź na Q4.
3. Mag jest złożony z osobnych części, głowy, tułowia, rąk i nóg, które ruch przesuwa, a wilk ma swoje ruchy w gotowych klatkach (Q1).
   - Na każdy wariant maga da się nałożyć czapkę, kaftan, nogawice, tarczę, nosidło i broń w ręce, w każdym jego ruchu. Ubranie rysuje się raz, w kilku ułożeniach, a nie osobno do każdej klatki.
   - Ubranie, w którym mag zaczyna, jest częścią rysunku, a założona rzecz je zakrywa.
   - Każdy wariant maga pokazuje na stronie przeglądu jedną założoną rzecz, obok tego samego maga bez niej. We wszystkich wariantach jest to ta sama rzecz; którą, mówi odpowiedź na Q3.
   - Innych ubrań to zadanie nie rysuje. Agent, który wariantów nie rysował, sprawdza, że budowa każdego maga ma miejsce na czapkę, nogawice, tarczę, nosidło i broń.
   - Wilk niczego nie nosi.

### From `docs/task-cycles/wlasny-mag-i-wilk/task.md:199-209` — Context, place of the variants, the page and today's drawings

- **Miejsce i kształt wariantów** (`assets/sprite-variants/README.md` i `scripts/drawing-variants.mjs`, zapis 2a75db40):
  - Mag leży w `assets/sprite-variants/characters/elementalMage/<podpis>/`, a wilk w `assets/sprite-variants/creatures/wolf/<podpis>/`. Podpis ma tylko litery bez polskich znaków, cyfry i łączniki, nie zmienia się, a podpisu usuniętego wariantu nie dostaje inny, dopóki wybór jest otwarty. Podpisy `1`, `1-kaftan`, `2` strona ustawi w tej kolejności.
  - Każdy ruch to jeden plik PNG z klatkami obok siebie: `idle.png`, `run.png`, `bend.png` i `death.png` maga, `idle.png`, `run.png`, `bite.png` i `death.png` wilka. `variant.json` podaje w `frames` liczbę klatek każdego ruchu, także gdy jest jedna, a u wilka w `sink`, o ile pikseli dolna krawędź klatki leży pod linią ziemi, gdy to nie 0.
  - Brakujący ruch strona pokaże jako podpisaną lukę. Każdy inny plik zatrzyma polecenie: materiał, z którego powstał wariant, nie może więc leżeć w tym katalogu, a ruchu, którego dane gry jeszcze nie znają, nie da się pokazać, dopóki nie wejdzie do nich z innym zadaniem.
  - PNG z dodatkowymi danymi poza pikselami też zatrzymuje polecenie (`scripts/png-check.mjs`).
- **Jak strona pokaże warianty** (`src/browser/drawings/drawings-list.ts` i `motion.ts`, zapis 2a75db40):
  - Środek klatki staje w jednym miejscu, a jej dolna krawędź na linii ziemi (u wilka niżej o `sink`). Postacie patrzą w prawo, zwierzęta w lewo, a śmierć postaci jest szara.
  - Klatka trwa 160 ms, a cały bieg i cały upadek zwierzęcia 300 ms, tak jak w grze. W jednym rzędzie wariant o mniejszej liczbie klatek czeka na ostatniej, aż skończy najdłuższy. Bieg maga trwa w grze 640 ms, więc z jego sześciu klatek widać cztery pierwsze.
  - Rząd, który nie mieści się na szerokość, przewija się w bok (dokument zadania 2, *To do* 8). Rząd maga ma siedem pozycji: obecnego, trzy warianty i trzy z kaftanem.
- Warianty ogląda się z gałęzi zadania, przed scaleniem (dokument zadania 2, *Context*). Każde scalenie do `main` od razu aktualizuje grę na serwerze (dziennik planu, 2026-12-23).
- Dzisiejsze rysunki (`src/browser/sim/data/scene.ts`, `SCENE_MAGES` i `SCENE_CREATURES`): mag ma klatki 64 × 64 px, 4 stania, 6 biegu, 4 schylania i 6 upadku, razem 20; wilk 64 × 32 px, 1 stania, 5 biegu, 5 gryzienia i 4 upadku, razem 15. Stojący mag ma 25 × 32 px, stojący wilk 63 × 31 px, stojący rzemieślnik 15 × 30 px (pomiar `sheet-frames.mjs measure`, 2026-12-23).

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:28-36` — Constraints

## Constraints

- **Drawings page and its reader** (`scripts/drawing-variants.mjs` at fe5dce56). A label's directory holds only `<motion>.png` and `variant.json`; anything else stops `npm run drawings`. `variant.json` gives the frames of every motion present. The reader may still change; the committed variants follow it at the time of each merge of task 2's branch. `assets/sprite-variants/README.md` is wrong in two points and task 2 corrects it, so this task leaves that file alone.
- **One picture everywhere** (D-550). Siedziba, the screen Postać and the scene show a figure from the same files, and "a figure of the scene put together in code while Siedziba shows it from a file" is a violation. The band of Siedziba and the figure of Postać move by CSS over a finished idle sheet (D-389, D-445).
- **Where materials may lie.** The build copies every picture of `assets/sprites/`; every extra file in `assets/sprite-variants/` stops the page; `assets/sprite-sources/` is read by no build (D-539).
- **The game's pixels stay equal** (D-349), and a PNG holds pixels alone (D-271, D-273).
- **Today's numbers.** Mage: frames 64 × 64, feet on the bottom row, 4 frames standing, 6 running, 4 bending, 6 falling. Wolf: frames 64 × 32, feet on the bottom row, 1, 5, 5 and 4 frames. The band of Siedziba gives a character 32 columns (`CAMP.cell`), the figure of Postać shows columns 16–47 and rows 30–63 (`CHARACTER_FIGURE`), the small pictures cut about columns 11–52 and rows 22–63 for a sheet of four 64 px frames, and the badge stands 0.56 of the frame, almost 36 rows, above the feet.
- **The parts are shared.** The cycle of "ruch osobno od rysunku" will move this mage. The requirement passed on by the orchestrator, from the day advisor answering for the human: the parts are the head, the torso, two arms and two legs; each arm has a recorded hand point; each arm and leg has a recorded pivot; no arm is painted onto the torso.
- The drawings are made by an agent writing pixels by code: no drawing program, no new pack.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` — 2. What a mage's materials hold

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

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:78-94` — 3. The form of the materials' files — provisional

### 3. The form of the materials' files — provisional

> **To be agreed before it is written.** The cycle of "ruch osobno od rysunku" records the split into parts in its first commit and gives that commit's number. No file of the mage's parts is committed until the orchestrator has that number and the form below has been compared with it. If the two differ in form, this task takes the other cycle's; if they differ in what decision 2 requires, the orchestrator settles it. The wolves, and drafts of the mages' look under `.runs/`, do not wait.

Proposed form, one directory for each mage:

- one PNG for each layer (`body.png`, `start.png`, `kaftan.png`), all of one size, with each drawing of each part in the same cell in every layer;
- `parts.json`, which names for each cell its part, its drawing and its points, the usual order of the parts from back to front, and the gear place each layer or piece belongs to;
- `frames.json`, which gives for each frame of the four sheets the place of the torso's base, the drawing taken for each part, an optional quarter turn, an optional shift within the limit of decision 2, and an order of its own where the usual one does not serve. It is only the recipe for these four sheets. It is no description of movements for the game, and nothing in `src/` reads it.

A later piece of clothing is then one more PNG of the same size.

**Kept easy to change:** one unit of the script alone knows the files (decision 5), `parts.json`, the part shared with the other cycle, stands apart from the recipe, and the drawings lie in regular cells that can be recut mechanically without drawing anything again.

- *The source of a drawing* is the PNG layer. The agent writes and edits it as a text grid under `.runs/` with the skill's `grid.mjs`, the route the skill already gives, and commits only the PNG.
- *Rejected: text grids committed as the source.* D-539 rejected them for needing a second format.
- *Rejected: drawing code committed as the source.* The pixels would be readable only by running it.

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

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:111-126` — 5. The script and its units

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

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` — 6. Every variant keeps today's frame, line of feet and frame counts

### 6. Every variant keeps today's frame, line of feet and frame counts

| | Mage | Wolf |
|---|---|---|
| Frame | 64 × 64 | 64 × 32 |
| Frames | `idle` 4, `run` 6, `bend` 4, `death` 6 | `idle` 1, `run` 5, `bite` 5, `death` 4 |
| Direction | right | left |
| Lowest visible pixel | the bottom row, in every frame | the bottom row, in every frame; `sink` left out |
| Standing size | 29–34 rows high, 21–29 columns wide | 27–32 rows high, 57–64 columns wide |
| Place in the frame | standing: inside columns 16–47 and rows 30–63, its middle within one column of column 32, in the kaftan too; running and bending: no higher than row 29 | the nose within three columns of the left edge in `idle` and `bite` |

What single frames must do:

- `run`, mage: the first four frames read as a whole step by themselves, since the game shows only those in 640 ms; the six close into a loop for the page.
- `bend`: full bend, half bend, standing, half bend. The first frame is the full bend, on which the mage stands under reduced motion.
- `death`: the figure falls to the right and lies inside the frame; the last frame lies.
- `bite`: the first frame is the wolf's `idle` frame.

**The crop:** the chosen mage needs no other crop on the small pictures. Standing inside columns 16–47 and rows 30–63 of a sheet of four 64 px frames puts it whole inside every crop, in the band and on Postać, and the craftsman's numbers stay untouched.

- *Rejected: own sizes and counts for each variant.* The task allows them, but they change shared numbers of the scene, and on the page a shorter loop would stand still while the longest one finishes.
- *Accepted with it:* the six-frame run shows only four frames in the game, as today.
- *If wrong:* a mage outside these bounds needs numbers of its own in the scene data, which *To do* 6 provides for.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` — 7. The three styles

### 7. The three styles

Proportions, outline and amount of detail all differ between any two styles. Mage and wolf of one number share the outline and shading rule and lean the same way in proportions.

| | 1 | 2 | 3 |
|---|---|---|---|
| Proportions | stocky: large head, short limbs; the wolf low, with a large head and thick neck | slender: small head, long limbs; the wolf long-legged, with a narrow muzzle | between the two, broadened by clothing and fur; the wolf shaggy, with a mane and a full tail |
| Outline | full, one pixel, near black | one pixel, in a dark shade of the colour it encloses | none; the edge is the darkest shade of its own material |
| Shades of a material | two | three | four or more |
| Detail | large plain areas | a few accents: belt, clasp, a line of fur | folds, trim, texture of cloth and fur |

- The mage reads as a mage of the elements at first sight. Its silhouette, with the colours removed, differs from the craftsman's, a narrow figure 15 pixels wide with a small cap. The wolf's differs from the bear's and the fox's.
- The kaftan is the same garment in all three: undyed plant fibre, straw-coloured, to the hip, with long sleeves and a cord at the waist, drawn in each style's own manner. It differs in colour from each mage's starting clothes.
- No drawing holds a shadow on the ground, a glow or a time of day.
- **Not traced.** No pixel is taken, moved or recoloured from a picture of a pack, today's mage and wolf included. Today's files are used only to measure and to compare.
- *Rejected: three colourings of one figure,* which the task excludes. *Rejected: one shared set of proportions,* which would make the materials cheaper but show less difference than Q2 asks for.

## The other things your Read names (read them in the worktree)

- `.claude/skills/loop2-scene-art/SKILL.md`
- `guidelines/styleguide-browser-view.md`
- `foundations/part_map.md:3-35` browser-view
- `foundations/decisions.md:5536-5672` D-271
- `foundations/decisions.md:5766-5779` D-273
- `foundations/decisions.md:13706-13795` D-317
- `foundations/decisions.md:13848-13882` D-319
- `foundations/decisions.md:13947-14021` D-322
- `foundations/decisions.md:12755-12833` D-349
- `foundations/decisions.md:14023-14036` D-364
- `foundations/decisions.md:6044-6059` D-539
- `foundations/decisions.md:6080-6095` D-601
- `foundations/invariants.md:1237-1245` sprite-file-content
