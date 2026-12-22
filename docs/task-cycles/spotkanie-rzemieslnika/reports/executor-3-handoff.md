# Handoff: executor of slice 3 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 1524fb6c2fb65cf5b98772bb5c43854bf56c180a
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-3/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 3 — the craftsman's outfit and finished sprites

- **Goal:** The craftsman has four outfit layers and four finished sheets for standing, running, working and dying (Foundation entries, row 10: frames 0–5), drawn in the accepted trial's manner: green long-sleeved tunic, belt, brown trousers, dark boots, brown cap, in colours of the packs' pictures the game has. **No `git add` of any body strip, in any commit, a local one on this branch included; the pack's strips are never committed.** They lie under the ignored `.runs/craftsman-body/` of the task's worktree, cut from the four `*_Side` sheets of the pack with the skill's `sheet-frames.mjs cut`; before each commit `git status --short` and `git diff --cached --name-only` show no `body-*.png`. The outfit is drawn in the body's own frame; then the shifts of the script's table put each frame where the mage's figure stands, the figure of standing within the 32 pixels across from 16 to 47 and the 34 pixels down from 30 to 63 of each frame. The slice runs `node scripts/craftsman-sprites.mjs .runs/craftsman-body` after every change of a layer or a shift and commits all of its output; the finished files are not edited by hand and no obsolete output path arises. The join's test gains the colours of the layers and the bounds of the standing figure. `README.md` names the four finished files in the list of pictures with their pack, says that they are joined from the pack's base character and an outfit drawn for this game, where the layers lie, how the strips are cut and how the script is run, without a path on a disk; the table `PACK_OF_SPRITE` gains the four files; Foundation entries, row 9 is written here, since a pattern of the map must match a tracked file. The report keeps, for the merge request, comparison pictures of the finished frames beside the mage's at 2× and 4×, with the cap as the known weak point: brown, it blends with the face; another cap colour only beside the original. The game does not use the files yet; slices 4, 23 and 24 bring them on the screen. The accepted trial may be read in the directory `.runs/spotkanie-rzemieslnika/` of the main checkout, not of this worktree; it is disposable and nothing tracked names it.
- **Change:** `assets/sprite-sources/craftsman/outfit-*.png` · `assets/sprites/craftsman-*.png` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `README.md` · `tests/view/icons.test.mjs` · `foundations/part_map.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · the kind file guidelines/coding-node-script.md, which slice 1 writes · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34` To do, point 8 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:35-35` To do, point 9 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:190-192` Context: the pack's frames, the trial, the cap · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:47-90` Constraints, 1. The inputs · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:92-107` 2. The list of sprite-credits · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:156-222` decisions 5 to 8 · Foundation entries, rows 6 and 7 · `foundations/decisions.md:5650-5681` D-273 · `foundations/invariants.md:1218-1226` sprite-file-content · `foundations/invariants.md:1228-1236` loop2-container-sprites · `foundations/invariants.md:1318-1326` sprite-credits · `foundations/invariants.md:1298-1306` tracked-file-private-paths · `foundations/invariants.md:1308-1316` tracked-file-private-names · `foundations/part_map.md:3-32` browser-view · `.claude/skills/the-way-update-part-map/SKILL.md` · `.the-way/elements/part-map/skill/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-scene-art/grid.mjs` · `.claude/skills/loop2-scene-art/sheet-frames.mjs` · `tests/view/icons.test.mjs:690-800` PACK_OF_SPRITE
- **Model:** strongest — about twenty-four frames of pixel work, judged by eye, whose look decides what the player sees
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/craftsman-sprites.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `git log --name-only 6dfcbd7e67902862cac02c3a19f4d1a6bc1d730d..HEAD` names no `body-*.png` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 6 and 7

Rows of the task's *Settlements to record* that the section above names:
- row 9 — Klatki pracy rzemieślnika to klatki 0–5 arkusza zbierania postaci bazowej, bez dwóch ostatnich z rękami nad głową.


## Foundation entries, current ranges

- D-273: foundations/decisions.md:5683-5715
- sprite-file-content: foundations/invariants.md:1217-1226
- loop2-container-sprites: foundations/invariants.md:1227-1236
- sprite-credits: foundations/invariants.md:1317-1326
- tracked-file-private-paths: foundations/invariants.md:1297-1306
- tracked-file-private-names: foundations/invariants.md:1307-1316
- browser-view: foundations/part_map.md:3-32
- Foundation entries, row 6: D-539, foundations/decisions.md:5979-5995
- Foundation entries, row 7: D-271, foundations/decisions.md:5446-5590

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34 To do, point 8

8. Rzemieślnik ma na scenie, w pasku obrazków Siedziby i na ekranie Postać własne klatki stania, biegu, pracy i śmierci (Q2: strój): postać bazowa Pixel Crawlera z ręcznie narysowaną warstwą stroju w kolorach palet paczek, nad każdą klatką, a skrypt skleja ciało ze strojem w pliki obrazków rzemieślnika, zanim gra je weźmie, tak że gra rysuje je jak pliki maga, a każda klatka stoi w ramce sceny tak, jak stoi klatka maga (projektowany D-271). Klatki: stanie z arkusza `Idle_Side` (4), bieg z `Run_Side` (6), praca to klatki 0–5 arkusza zbierania `Collect_Side`, które pochylają się i prostują, bez dwóch ostatnich z rękami uniesionymi nad głowę (Q6, punkt 5), śmierć z `Death_Side` (8), więc upadek rzemieślnika trwa 8 × 160 ms = 1280 ms, bo scena gra upadek w takcie klatek (`src/browser/run-screen.css`, reguły `.scene-mage-death` z `calc(var(--frames) * 160ms)`), a 960 ms, które Mariusz przepuścił dla maga, to sześć klatek maga — cykl poprawia dwa komentarze `run-screen.css` („six frames in which it falls and lies” i „the six frames of its death sheet at the beat of the frames, 160 ms, 960 ms”) i zdanie D-322 o sześciu klatkach i pokazuje upadek w prośbie o scalenie; postać bazowa stoi w klatce wyżej niż mag, a w klatkach śmierci leży pod linią stóp, więc cykl przesuwa każdą klatkę ręcznie (D-271, *Rationale*). Arkusz stania rysuje też nieruchomy obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać i na kafelku postaci w karcie „Wyślij na wyprawę” na stronie mapy (`CharacterPortrait` w `src/browser/view/character-portrait.tsx`; D-272, D-446), a pas Siedziby stoi też u góry okna samouczka o umiejętnościach (`TutorialPicture` w `src/browser/view/tutorial-picture.tsx`) — ten sam pas, z tymi samymi postaciami, a gdy w obozie nie ma nikogo, z samym ogniem i skrzynką (D-389), więc okno nie wybiera postaci samo; plik biorą z danych archetypu, ale wycinek i skala są jedne dla wszystkich (`src/browser/tokens.css`, `--portrait-…` i `--character-tile-…`): arkusz czterech klatek 64 × 64, z pierwszej klatki mniej więcej kolumny 11–53 i wiersze 21–63. Ten sam arkusz rysuje, już w ruchu, figurę w zakładce „Wyposażenie” ekranu Postać, w ciaśniejszym oknie 32 × 34 piksele, które obcina resztę: kolumny 16–47 i wiersze 30–63 każdej z czterech klatek (`CharacterFigure` w `src/browser/view/character-figure.tsx`, `CHARACTER_FIGURE` w `src/browser/sim/data/scene.ts`; D-445). Arkusz stania rzemieślnika ma więc ten sam rozmiar, a jego figura z czapką mieści się w każdej klatce w kolumnach 16–47 i wierszach 30–63, czyli w obu wycinkach naraz; ciało postaci bazowej ma w klatkach stania najwyżej 15 × 30 pikseli (`sheet-frames.mjs measure`), więc postawione na linii stóp maga zostawia nad głową cztery wiersze na czapkę. Cykl pokazuje te obrazki obok obrazków maga w opisie prośby o scalenie. Gotowe pliki PNG rzemieślnika powstają przed commitem, na komputerze, i leżą w `assets/sprites/`, skąd budowanie bierze je jak pliki maga; skrypt sklejający nie działa w budowaniu obrazu kontenera — na tym stoi wniosek o wdrożeniu w *Context*. Skrypt sklejający to plik `.mjs` leżący wprost w `scripts/`, tak żeby należał do rodzaju kodu `node-script` i jego niezmiennika (punkt 10). Cykl pokazuje gotowe klatki obok maga w opisie prośby o scalenie. To, co decyzje sceny mówią o magu, dotyczy postaci każdego archetypu (projektowany wpis „Which figure does the scene show?”); zadanie poprawia te decyzje tylko tam, gdzie zdania nie da się tak odczytać (*Decisions in play*).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:35-35 To do, point 9

9. Każdy nowy plik obrazka rzemieślnika stoi w liście plików obrazków w `README.md` z paczką, z której pochodzi (`sprite-credits`), a kontener loop2 podaje go pod `/sprites/<nazwa pliku>` (`loop2-container-sprites`).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:190-192 Context: the pack's frames, the trial, the cap

- Klatki postaci bazowej Pixel Crawlera leżą w pobranej paczce poza repozytorium loop2: `the other repository loop, outside this one: assets/pixel-crawler/Entities/Characters/Body_A/Animations/` — `Idle_Base/Idle_Side-Sheet.png` (4 klatki 64 × 64), `Run_Base/Run_Side-Sheet.png` (6), `Collect_Base/Collect_Side-Sheet.png` (8) i `Death_Base/Death_Side-Sheet.png` (8); maga rysują `assets/sprites/mage-idle.png` (4), `mage-run.png` (6), `mage-bend.png` (4) i `mage-death.png` (6). Figura postaci bazowej zajmuje wiersze 18–48 klatki 64 × 64, a figura maga 32–63 (`sheet-frames.mjs measure`).
- Próba stroju (2026-12-10), przyjęta w Q2: trzy klatki postaci bazowej — stania (klatka 0 `Idle_Side`), zbierania (klatka 3 `Collect_Side`) i śmierci (klatka 7 `Death_Side`) — przekolorowane po częściach ciała na zieloną tunikę z długimi rękawami, pasek, brązowe spodnie, ciemne buty i brązową czapkę, przy skórze głowy i dłoni, wyłącznie kolorami obrazków paczek, które gra już ma (`camp-clearing.png`, `chest.png`, `sticks.png`), skryptem nad biblioteką obrazków skilla `loop2-scene-art`. Obrazki: `_zadania/spotkanie_rzemieslnika_proba_stroju.png` (4×) i `_zadania/spotkanie_rzemieslnika_proba_stroju_skala_ekranu.png` (2×); klatki i skrypt próby leżą w `.runs/spotkanie-rzemieslnika/` repozytorium loop2 i są do wyrzucenia.
- Znany słaby punkt próby do sprawdzenia w cyklu (uwaga prowadzącego projekt przy przekazaniu próbki, nie uwaga Mariusza): brązowa czapka zlewa się z twarzą, więc postać czyta się jak łysa. Mariusz przyjął próbkę taką, jaka jest (Q2: „próbka przyjęta”), więc cykl zostawia jej kolory, a czapkę pokazuje w opisie prośby o scalenie jako znany słaby punkt; inny kolor czapki, z palet paczek (D-271), może pokazać tylko obok oryginału, do oceny przy scaleniu.

### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:47-90 Constraints, 1. The inputs

- No tracked file names a path on the author's disk or a file of the predecessor game's repository
  (`tracked-file-private-paths`, `tracked-file-private-names`).
- The repository is public.
- The body in the pack's sheets has only wholly opaque or wholly transparent pixels, and is not
  placed as the mage is: its lowest row is 47 in the frames of standing (the mage's is 63), between
  45 and 47 in the frames of running, 47 in the six frames of gathering, and between 47 and 54 in the
  frames of dying. The shift is therefore given for each frame, not for each sheet.

## Decisions

### 1. The inputs lie in `assets/sprite-sources/craftsman/`

A new directory beside `assets/sprites/`, eight PNG files, two for each finished sheet:

| Finished file in `assets/sprites/` | Body | Outfit | Frames of 64 × 64, side by side |
|---|---|---|---|
| `craftsman-idle.png` | `body-idle.png` | `outfit-idle.png` | 4, from `Idle_Side` |
| `craftsman-run.png` | `body-run.png` | `outfit-run.png` | 6, from `Run_Side` |
| `craftsman-bend.png` | `body-bend.png` | `outfit-bend.png` | 6, frames 0–5 of `Collect_Side` |
| `craftsman-death.png` | `body-death.png` | `outfit-death.png` | 8, from `Death_Side` |

- A body file is a strip cut from the pack's sheet by the `cut` command of the skill's
  `sheet-frames.mjs`, every pixel unmoved and unchanged. Only the frames the game uses are kept: no
  whole sheet with unused frames, no other direction, no `.aseprite` file.
- An outfit file has the size of its body file and is transparent wherever the body shows through.
  It is drawn in the body's own frame, before any shift, so that the two lie on each other exactly.
- The names of the finished files follow the mage's (`mage-idle.png`, `-run`, `-bend`, `-death`).

Rejected:

- *A subdirectory of `assets/sprites/`.* The build passes over it today, but only because the copy
  does not go into subdirectories; it would go into the image's build stage, and it would fall under
  `sprite-credits`, which speaks of the pictures "under `assets/sprites/`".
- *Beside the script, under `scripts/`.* `Dockerfile` copies `scripts/` whole, so the inputs would
  enter the build stage.
- *The body outside the repository, its place given to the script as an argument.* It keeps the
  pack's strips out of a public repository, but the files could be made again only on a computer that
  has the pack, and no test could compare them with their inputs.
- *Inputs as letter grids, as `grid.mjs` writes them.* A change would read well in a diff, but the
  script would need a second format. The outfit can still be edited as a grid with the skill's
  commands and turned back into PNG.

Cost if wrong: low. Moving the directory changes one path in the script, one line of the part map,
one sentence of `README.md` and one decision.

### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:92-107 2. The list of sprite-credits

### 2. The list of `sprite-credits` does not name the inputs

The list in `README.md` and the table `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` get the four
finished files, all from Pixel Crawler. They do not get the inputs, which are not pictures of the
game: no player receives them. The invariant's wording stays. The pack asks for no credit from this
game, so the credits section stays as it is.

`README.md` still says where the inputs come from, in the sentence about Pixel Crawler: that
the craftsman's files are joined from the pack's base character and an outfit drawn by hand for this
game, where both lie, and the command that joins them. The inputs are written there by their
directory, not as files of `assets/sprites/`, so the test that reads the list does not take them for
sprites.

Rejected: *naming the inputs in the list* — the list would say of files the build never copies that
they are the game's pictures, and its test would have to read a second directory. Cost if wrong: one
sentence and eight rows of a test's table.

### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:156-222 decisions 5 to 8

### 5. The script is `scripts/craftsman-sprites.mjs`, in three units

- **The table of sheets** — data: for each of the four sheets, its name, its number of frames and,
  for each frame, the shift in whole pixels across and down that puts the figure where the mage's
  figure stands. It depends on nothing. The shifts are set by hand and are part of the drawing work.
- **The join of one sheet** — a function that takes a body picture, an outfit picture and the
  shifts, and returns the finished picture. It touches no file. In each frame an opaque outfit pixel
  replaces the body's, a transparent one leaves it, and then body and outfit move together by the
  frame's shift. It refuses, naming the sheet and, where there is one, the frame:
  - a body and an outfit of different sizes, or of a size other than the table's frames give;
  - an outfit pixel that is partly transparent;
  - a shift that would push a visible pixel out of its frame.
- **The command** — `node scripts/craftsman-sprites.mjs`, with no arguments. It finds the
  repository from its own place, not from the working directory, joins all four sheets, and only then
  writes them to `assets/sprites/`, so a refusal leaves every file as it was. It ends with code 0
  and names the files written, or with code 1 and the reason on standard error. Any argument is
  refused with a message, a line starting with `usage:` and code 2, and nothing is written. The work
  starts only when the file is run directly.

The table, the join and the reading of arguments are exported for the test.

Rejected: *an option that only compares* — the test does it, in the gate. *Shifts kept in the outfit
files, by drawing the outfit already moved* — body and outfit would no longer lie on each other while
the outfit is drawn.

### 6. A test holds the finished files to their inputs

`tests/craftsman-sprites.test.mjs`, a Node test, as `tests/password-measurement.test.mjs` is for the
exemplar, belonging to `build-tools`. It checks that:

- each finished file has, pixel by pixel, what the join makes of its inputs. Pixels are compared,
  not bytes, because another version of Node.js may compress the same pixels differently;
- each colour of the outfit files is held by a visible pixel of a picture in `assets/sprites/` other
  than the craftsman's own;
- the figure in each frame of `craftsman-idle.png` lies within columns 16–47 and rows 30–63
  (*To do* 8);
- the join replaces, keeps and shifts pixels as decision 5 says, and gives each of its refusals, on
  small pictures made in the test.

The two rules of the kind `node-script` are held by the kind's own test and review, not here. That
test runs the scripts in a copy that must also hold `.claude/skills/loop2-scene-art/`, because this
script imports from it.

Rejected: *trust in the author to run the script* — an outfit changed without a new run would pass
unseen. Cost if wrong: one test file.

### 7. The new directory is no trust boundary

`assets/sprite-sources/` belongs to `browser-view`, as the other pictures do, and does not enter
that part's *Trust boundary*. Its files reach no player and are read only by the script, on a
developer's computer; what comes from the pack passes through the skill's reader when it is cut,
which writes pixels alone. The finished files enter the boundary `assets/sprites/`, whose review
stays as D-273 gives it: four more PNG files do not change it.

Rejected: *listing the directory as a boundary* — it would ask for a refusal rule and a permanent
test of files no player gets.

### 8. Override after the review: the body strips are not committed (until the human answers otherwise)

Set by the human's day advisor on behalf of the human, after the spec's review. It replaces decision 1 for the body strips, and every part of decisions 3 and 6, of *Foundation entries* and of *Goals* that rests on the strips being in the repository.

- The script takes the directory of the body strips (`body-idle.png`, `body-run.png`, `body-bend.png`, `body-death.png`) as its one argument. Without it, with more arguments or with a directory that does not hold them, it refuses as decision 5 says (code 2 with a `usage:` line for a bad call).
- The strips are never added to any commit, a local one on the task branch included, because the branch's history is pushed to a public repository. While the cycle works they lie under the ignored `.runs/craftsman-body/` of the task's worktree, cut from the pack with the `cut` command of the skill.
- The outfit layers, drawn by hand for this game, are committed in `assets/sprite-sources/craftsman/` (`outfit-*.png`), with the finished files in `assets/sprites/`.
- The test does not compare the finished files with their inputs. It keeps the checks of the join on small pictures made in the test, the colours of the outfit files and the bounds of the idle figure.
- `README.md` says how the strips are cut from the pack and how the script is run.
- The made change stays such that a later answer "a" adds one small piece alone: the four strips in `assets/sprite-sources/craftsman/`, that directory as the default of the argument, and the test that compares the finished files with their inputs.


## Note of the orchestrator

- The pack's sheets, outside the repository, read only: `the other repository loop, outside this one: assets/pixel-crawler/Entities/Characters/Body_A/Animations/` (`Idle_Base/Idle_Side-Sheet.png`, `Run_Base/Run_Side-Sheet.png`, `Collect_Base/Collect_Side-Sheet.png`, `Death_Base/Death_Side-Sheet.png`). Cut the four strips into `.runs/craftsman-body/` of your worktree, names `body-idle.png`, `body-run.png`, `body-bend.png`, `body-death.png`, and leave them there after you return: a later review and check need them. They are never added to a commit.
- The accepted trial: `.runs/spotkanie-rzemieslnika/` (read only).
- Slice 2's script and test are made. Its test does not yet check the colours of the layers nor the bounds of the standing figure; those are yours.
- Put the comparison pictures for the merge request in your directory `.runs/executor-3/pictures/` and leave that directory in place; name them in the report. No path of the author's disk goes into a tracked file.

## Working copies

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
