# Handoff — executor of slice 3 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-3/`.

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

- The split of a figure into parts is fixed by commit 79135d51abb87277137b945ea0e932a89f65509d of another cycle (branch task/ruch-osobno-od-rysunku): read it with `git show 79135d51:src/browser/sim/data/figure-parts.ts` (whole file, 154 lines) before you start. It names the parts, their points and the drawings of each part: torso upright/leaning/stooped, head level/bowed/raised, arm straight/slanted/bent/folded, leg straight/ahead/behind/bent. Every hand is a closed fist; turning the torso moves the points it carries and turns no part on them; a held thing lies just behind its arm; a torso is placed by its base. That session leaves the form of the files (parts.json and the rest) to this task, so spec decision 3 stands as agreed and its "to be agreed" notice is settled.
- The standing drawings you make are torso `upright`, head `level`, arms `straight`, legs `straight`; you may name them so.
- You commit nothing: your product is `.runs/mage-drafts/`, which you do not remove. Another agent is writing a script and committing in this worktree at the same time: touch nothing outside `.runs/`, and `git status --short` may show its work, which is not yours.
- Run no Node test: the other agent runs them.
- The human chooses a mage from these three: look at your previews with the Read tool and improve until each reads as a mage of the elements and the three differ at first sight.


## Your section of the plan (word for word)

### Slice 3 — the look of the three mages, as drafts

- **Goal:** The look of all three mages is settled in ignored working files that slices 5, 6 and 7 finish: `.runs/mage-drafts/mage-1/`, `mage-2/` and `mage-3/`, and `looks.md` beside them. For each mage they hold the standing figure drawn as six separate parts (head, torso, near arm, far arm, near leg, far leg), each part drawn whole on its own, in three layers: the body without starting clothes, the starting clothes, and the fibre kaftan; and pictures of the joined standing figure plain and in the kaftan. `looks.md` lists for each mage its palette, outline and shading rule, the points of the parts it was joined by, and which file holds what. Mage and wolf of one number share the outline and shading rule; the wolves are in `assets/sprite-variants/creatures/wolf/`, made by slices 1 and 2. The three differ at first sight in proportions, outline and detail, each reads as a mage of the elements, and each silhouette differs from the craftsman's. Only the standing pose is drawn: which further drawings each part gets, and their names, come from a commit of another cycle that this slice does not wait for, so the files name no set of drawings. No pixel is taken from a picture of a pack. The slice commits nothing. `.runs/mage-drafts/` is the slice's product, not a working copy: its agent does not remove it on return.
- **Change:** `.runs/mage-drafts/looks.md` · `.runs/mage-drafts/mage-1/*` · `.runs/mage-drafts/mage-2/*` · `.runs/mage-drafts/mage-3/*`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/task.md:26-36` To do 1 to 3 · `docs/task-cycles/wlasny-mag-i-wilk/task.md:199-209` Context, place of the variants, the page and today's drawings · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:28-36` Constraints · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` 2. What a mage's materials hold · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` 6. Every variant keeps today's frame, line of feet and frame counts · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:152-167` 7. The three styles · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5536-5672` D-271 · `foundations/decisions.md:13529-13569` D-315 · `foundations/decisions.md:12755-12833` D-349 · `foundations/decisions.md:11905-11978` D-389 · `foundations/decisions.md:5132-5154` D-445 · `foundations/decisions.md:14139-14152` D-540
- **Model:** strongest — the slice designs the three figures the human chooses from.
- **Risk:** none
- **Checks:** `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` over the six joined pictures and `assets/sprites/craftsman-idle.png#64`, compared by hand with the standing bounds of spec decision 6 · a preview of the three mages, plain and in the kaftan, beside today's mage and the craftsman, and their silhouettes with the colours removed, looked at · `git status --short` prints nothing
- **Depends on:** Slice 1 · Slice 2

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
- `foundations/decisions.md:13529-13569` D-315
- `foundations/decisions.md:12755-12833` D-349
- `foundations/decisions.md:11905-11978` D-389
- `foundations/decisions.md:5132-5154` D-445
- `foundations/decisions.md:14139-14152` D-540
