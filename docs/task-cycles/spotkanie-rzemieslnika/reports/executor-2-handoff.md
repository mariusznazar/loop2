# Handoff: executor of slice 2 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: f711cfbb29d8ca64b5433df8f2a6bc3da12a2f0d
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-2/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 2 — the script that joins body and outfit

- **Goal:** `node scripts/craftsman-sprites.mjs <directory>` joins a body strip and an outfit layer into each of the four finished sheets, as decisions 5 and 8 of the spec give it: the table of sheets with a shift for each frame, the join of one sheet, a pure function with its three refusals, and the command. Its one argument is the directory that holds `body-idle.png`, `body-run.png`, `body-bend.png` and `body-death.png`; no argument, more than one argument and a directory that is missing or lacks one of the four files are all a bad call: a message, a line starting with `usage:`, code 2, nothing written. Any other failure ends with code 1, and nothing is written unless all four joins succeed. The outfit layers are read from `assets/sprite-sources/craftsman/`. The four sheets have 4, 6, 6 and 8 frames of 64 × 64, the third being frames 0–5 of the gathering sheet (Foundation entries, row 10). PNG is read and written with `.claude/skills/loop2-scene-art/`. The shifts of this slice may be a first guess; slice 3 sets them while drawing. The part map lets `build-tools` use that code already (Foundation entries, row 8), and gains the join's test here (Foundation entries, row 39, this file). The kind's file gains the script with the status `copy`, and the testing guidelines list the test. Limits: no picture is made or committed here; no tracked file names the pack's place on a disk or the path of the strips under `.runs/`; no default directory and no test that compares finished files with their inputs.
- **Change:** `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34` To do, point 8 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:312-312` Settlements to record, item 9 · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:15-54` Goals and non-goals, Constraints · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:57-90` 1. The inputs lie in assets/sprite-sources/craftsman/ · `.runs/task-cycles/spotkanie-rzemieslnika/spec.md:109-243` decisions 3 to 8, Foundation entries · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:220-220` D-271, projected wording · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:202-205` Questions carried to cycle · Foundation entries, rows 6-8 · `foundations/decisions.md:5417-5556` D-271, changed by Foundation entries, row 7 · `foundations/decisions.md:474-487` D-29 · `foundations/environment_facts.md:936-940` pixel-crawler-terms · `foundations/invariants.md:1258-1266` cross-part-imports · `foundations/invariants.md:1298-1306` tracked-file-private-paths · `foundations/invariants.md:1308-1316` tracked-file-private-names · `foundations/part_map.md:71-107` build-tools · `foundations/part_map.md:120-138` agent-workflow · `.claude/skills/the-way-update-part-map/SKILL.md` · `.the-way/elements/part-map/skill/SKILL.md` · `scripts/measure-passwords.mjs` · `tests/password-measurement.test.mjs` · `.claude/skills/loop2-scene-art/image.mjs` · `.claude/skills/loop2-scene-art/png.mjs` · `.claude/skills/loop2-scene-art/cli.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/craftsman-sprites.test.mjs`, written first, failing: replace, keep, shift, each refusal, the reading of the argument · `npm test -- tests/invariants/test_cross_part_imports.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, row 1, Foundation entries, row 4 and Foundation entries, rows 6-8

Rows of the task's *Settlements to record* that the section above names:
- row 9 — Klatki pracy rzemieślnika to klatki 0–5 arkusza zbierania postaci bazowej, bez dwóch ostatnich z rękami nad głową.
- row 14 — Skrypty z `scripts/` mają dwa rodzaje kodu z plikiem-wzorcem — `node-script`, pliki `.mjs` leżące wprost w `scripts/`, ze wzorcem `scripts/measure-passwords.mjs`, i `python-script`, skrypty w Pythonie, ze wzorcem `scripts/test.py` — a odłożenie osobnych wzorców budowania, wdrożenia i punktów uruchomienia już ich nie obejmuje.
- row 18 — Każdy plik `.mjs` leżący wprost w `scripts/` zaimportowany kończy się kodem 0, bez słowa na wyjściu, w limicie czasu, bez zmiany kopii, a uruchomiony wprost z nieznanym argumentem kończy się — jako polecenie — kodem 2 i linią zaczynającą się od `usage:` na wyjściu błędów, a jako moduł kodem 0 bez słowa, i w obu przypadkach kopia zostaje bez zmian; niezmiennik stoi oznaczony jako naruszony, a jego test jako oczekiwana porażka, póki `build.mjs`, `kitchen-sink.mjs`, `test-node-file.mjs` i `local-start.mjs` łamią te reguły.


## Foundation entries, current ranges

- D-271: foundations/decisions.md:5446-5590
- D-29: foundations/decisions.md:474-488
- pixel-crawler-terms: foundations/environment_facts.md:936-941
- cross-part-imports: foundations/invariants.md:1257-1266
- tracked-file-private-paths: foundations/invariants.md:1297-1306
- tracked-file-private-names: foundations/invariants.md:1307-1316
- build-tools: foundations/part_map.md:71-110
- agent-workflow: foundations/part_map.md:123-141
- Foundation entries, row 1: D-537, foundations/decisions.md:971-985
- Foundation entries, row 4: node-script-rules
- Foundation entries, row 6: D-539, foundations/decisions.md:5979-5995
- Foundation entries, row 7: D-271, foundations/decisions.md:5446-5590
- Foundation entries, row 8: part map build-tools

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:34-34 To do, point 8

8. Rzemieślnik ma na scenie, w pasku obrazków Siedziby i na ekranie Postać własne klatki stania, biegu, pracy i śmierci (Q2: strój): postać bazowa Pixel Crawlera z ręcznie narysowaną warstwą stroju w kolorach palet paczek, nad każdą klatką, a skrypt skleja ciało ze strojem w pliki obrazków rzemieślnika, zanim gra je weźmie, tak że gra rysuje je jak pliki maga, a każda klatka stoi w ramce sceny tak, jak stoi klatka maga (projektowany D-271). Klatki: stanie z arkusza `Idle_Side` (4), bieg z `Run_Side` (6), praca to klatki 0–5 arkusza zbierania `Collect_Side`, które pochylają się i prostują, bez dwóch ostatnich z rękami uniesionymi nad głowę (Q6, punkt 5), śmierć z `Death_Side` (8), więc upadek rzemieślnika trwa 8 × 160 ms = 1280 ms, bo scena gra upadek w takcie klatek (`src/browser/run-screen.css`, reguły `.scene-mage-death` z `calc(var(--frames) * 160ms)`), a 960 ms, które Mariusz przepuścił dla maga, to sześć klatek maga — cykl poprawia dwa komentarze `run-screen.css` („six frames in which it falls and lies” i „the six frames of its death sheet at the beat of the frames, 160 ms, 960 ms”) i zdanie D-322 o sześciu klatkach i pokazuje upadek w prośbie o scalenie; postać bazowa stoi w klatce wyżej niż mag, a w klatkach śmierci leży pod linią stóp, więc cykl przesuwa każdą klatkę ręcznie (D-271, *Rationale*). Arkusz stania rysuje też nieruchomy obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać i na kafelku postaci w karcie „Wyślij na wyprawę” na stronie mapy (`CharacterPortrait` w `src/browser/view/character-portrait.tsx`; D-272, D-446), a pas Siedziby stoi też u góry okna samouczka o umiejętnościach (`TutorialPicture` w `src/browser/view/tutorial-picture.tsx`) — ten sam pas, z tymi samymi postaciami, a gdy w obozie nie ma nikogo, z samym ogniem i skrzynką (D-389), więc okno nie wybiera postaci samo; plik biorą z danych archetypu, ale wycinek i skala są jedne dla wszystkich (`src/browser/tokens.css`, `--portrait-…` i `--character-tile-…`): arkusz czterech klatek 64 × 64, z pierwszej klatki mniej więcej kolumny 11–53 i wiersze 21–63. Ten sam arkusz rysuje, już w ruchu, figurę w zakładce „Wyposażenie” ekranu Postać, w ciaśniejszym oknie 32 × 34 piksele, które obcina resztę: kolumny 16–47 i wiersze 30–63 każdej z czterech klatek (`CharacterFigure` w `src/browser/view/character-figure.tsx`, `CHARACTER_FIGURE` w `src/browser/sim/data/scene.ts`; D-445). Arkusz stania rzemieślnika ma więc ten sam rozmiar, a jego figura z czapką mieści się w każdej klatce w kolumnach 16–47 i wierszach 30–63, czyli w obu wycinkach naraz; ciało postaci bazowej ma w klatkach stania najwyżej 15 × 30 pikseli (`sheet-frames.mjs measure`), więc postawione na linii stóp maga zostawia nad głową cztery wiersze na czapkę. Cykl pokazuje te obrazki obok obrazków maga w opisie prośby o scalenie. Gotowe pliki PNG rzemieślnika powstają przed commitem, na komputerze, i leżą w `assets/sprites/`, skąd budowanie bierze je jak pliki maga; skrypt sklejający nie działa w budowaniu obrazu kontenera — na tym stoi wniosek o wdrożeniu w *Context*. Skrypt sklejający to plik `.mjs` leżący wprost w `scripts/`, tak żeby należał do rodzaju kodu `node-script` i jego niezmiennika (punkt 10). Cykl pokazuje gotowe klatki obok maga w opisie prośby o scalenie. To, co decyzje sceny mówią o magu, dotyczy postaci każdego archetypu (projektowany wpis „Which figure does the scene show?”); zadanie poprawia te decyzje tylko tam, gdzie zdania nie da się tak odczytać (*Decisions in play*).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:312-312 Settlements to record, item 9

| 9 | Klatki pracy rzemieślnika to klatki 0–5 arkusza zbierania postaci bazowej, bez dwóch ostatnich z rękami nad głową. | data or code: arkusz pracy rzemieślnika w `assets/sprites/` i skrypt sklejający | Q6, punkt 5 — wybór człowieka | wszystkie 8 klatek albo inny wycinek |

### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:15-54 Goals and non-goals, Constraints

## Goals and non-goals

Goals:

- the inputs are kept in the repository, and no build and no container takes them;
- one command makes the four finished files from them, and a test notices when the files and the
  inputs no longer agree;
- no new package, and no second copy of the PNG code.

Non-goals:

- a general tool for any archetype: the script makes the craftsman's four sheets and takes no
  options; a later archetype may widen it;
- a check mode of the script, a watch mode, or a run of the script in the build or in the container;
- any change of the skill `loop2-scene-art`, of the build, of `Dockerfile` or of `.dockerignore`;
- a new line in the game's credits.

## Constraints

- The script is an `.mjs` file directly in `scripts/`, of the kind `node-script`, on the exemplar
  `scripts/measure-passwords.mjs`, and keeps both rules of the kind (task, *To do* 10).
- The finished PNG files lie directly in `assets/sprites/`; the script does not run in the image's
  build (*To do* 8).
- The build copies each `.png` file lying directly in `assets/sprites/` (`copySpriteFiles` in
  `scripts/static-files.mjs`) and nothing from its subdirectories. `Dockerfile` copies the whole of
  `assets/sprites/` into its build stage, and `.dockerignore` keeps every other directory of
  pictures out of the build context.
- A picture keeps pixels alone (D-271, `sprite-file-content`); the outfit's colours come from the
  packs' palettes (projected D-271).
- By the part map, `build-tools` does not depend on `agent-workflow`, and the test of
  `cross-part-imports` fails on such an import until the map allows it. The map already holds a pair
  of parts that depend on each other: `account-server` and `build-tools`.
- No tracked file names a path on the author's disk or a file of the predecessor game's repository
  (`tracked-file-private-paths`, `tracked-file-private-names`).
- The repository is public.
- The body in the pack's sheets has only wholly opaque or wholly transparent pixels, and is not
  placed as the mage is: its lowest row is 47 in the frames of standing (the mage's is 63), between
  45 and 47 in the frames of running, 47 in the six frames of gathering, and between 47 and 54 in the
  frames of dying. The shift is therefore given for each frame, not for each sheet.


### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:57-90 1. The inputs lie in assets/sprite-sources/craftsman/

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

### .runs/task-cycles/spotkanie-rzemieslnika/spec.md:109-243 decisions 3 to 8, Foundation entries

### 3. The licence allows the use, and says nothing of a public repository

What the sources say:

- The fact `pixel-crawler-terms`: no credit is needed except with a saxophone solo; the arts may be
  altered; they may be used in commercial products "or any other project where they are functional";
  they may not be sold as a final product.
- `Terms.txt` in the downloaded pack agrees, and adds that altered assets may not be sold without
  the author's permission or marketed as a final product. It has no point about the saxophone.
- The repository already holds, in public, frames of the same pack moved unchanged: the chest, and
  the pictures composed of its sprites.

Conclusion: keeping the four strips is a use in a project, with no sale, and it is of the same kind
as what the repository already does. It is accepted, limited to the 24 frames the game uses.

What stays unknown: neither text says whether the pack's graphics may be passed on in source form,
such as in a repository anyone may read. The silence is not a permission, and the new decision
says so. The repository holds no word from the author on it.

Cost if wrong: the body strips are removed and the script takes their place as an argument (the
third rejected way of decision 1); the finished files stay, as the mage's do. Removing the
strips from git's history would be a separate, costly step.

### 4. PNG is read and written by the code of the skill `loop2-scene-art`

The script imports `readPicture` and `writePicture`, and what else it needs of the pixel helpers and
of the refusal type, from `.claude/skills/loop2-scene-art/`. The part map lets `build-tools` depend on
`agent-workflow`. The code needs only Node.js, writes pixels alone, refuses a damaged file by name,
has tests of its own, and does nothing when it is imported. The copy under `.agents/` is not
imported; a test already keeps the two copies the same.

Rejected:

- *Moving the picture code to `scripts/` and letting the skill import it.* The dependency would
  follow the direction the map already has, but both copies of the skill would lose files, every
  script of the skill and its tests would change, and the moved code would come under the linter,
  which D-29 leaves off it on purpose. That is too much for one script.
- *A PNG reader and writer of the script's own.* Over two hundred lines that exist already, to be
  kept right in two places.
- *Running the skill's commands as processes.* The part would depend on the skill all the same, and
  the import test would not see it.
- *A library from npm.* A choice of technology the task does not settle, and nothing needs it.

Accepted with it: the two parts depend on each other, and a change of the skill's picture code can
break the script. The test of decision 6 notices that. Cost if wrong: low; the imports are in one
file.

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

## Foundation entries

Only those this choice brings; the task names the rest.

- **Decision, new** — "Where do the layers of a joined sprite lie, and what joins them?": the body
  strips and the outfit of the craftsman lie in `assets/sprite-sources/`, which no build reads; a
  script run before the commit joins them into the files of `assets/sprites/` with the picture code
  of the skill `loop2-scene-art`; the finished files hold exactly what the join makes. It derives
  from D-271 and is based on `pixel-crawler-terms`; it holds the rejected ways and what the terms
  leave unsaid. Scope: browser-view, build-tools, agent-workflow.
- **D-271, changed** — as the task words it; this choice adds nothing to that wording.
- **Part map, `build-tools`, changed** — its description says that it joins the craftsman's sprite
  files and why it may depend on the skill's picture code; *Depends on* gains `agent-workflow`;
  *Files* gains `tests/craftsman-sprites.test.mjs`. The source of the dependency, this spec under the
  task's second carried question, goes into the commit message.
- **Part map, `browser-view`, changed** — *Files* gains `assets/sprite-sources/**`; *Trust boundary*
  stays.
- **No change** — the invariants `sprite-file-content`, `loop2-container-sprites` and
  `sprite-credits`, D-273, the fact `pixel-crawler-terms`, and the table "External context", which
  already has the pack.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:220-220 D-271, projected wording

- **D-271 — Where do the scene's pictures come from?** — nowe brzmienie: zdanie pierwszego akapitu „[…] and the figure of a character on the screen Postać, are sprites of the pack Pixel Crawler kept there in the same way, the figure being the character in the frames of the idle sheet of its archetype, […] and the mage of the scene is the mage of Pixel Crawler.”; nowy akapit „The craftsman of the scene is the base character of Pixel Crawler in its sheets of standing, running, gathering and dying, with an outfit drawn by hand as a layer of its own over each frame, in colours of the palettes of the packs; a script joins the body and the outfit into the craftsman's sprite files before the game takes them, so that the game draws them as it draws the mage's, and each frame stands in the frame of the scene as the mage's does.”; w trzecim akapicie „whatever has a drawing […] comes from a pack, the craftsman's outfit drawn over a figure of a pack excepted”. Werdykt „strój” w Q2 zostawia to brzmienie bez zmiany. Przy 6dfcbd7e D-271 ma między pierwszym akapitem a akapitem o CSS nowy akapit o obrazkach krain ekranu Mapy; zostaje on bez zmiany, a „trzeci akapit” wpisu to dziś akapit o CSS („whatever has a drawing — a character, a creature, a thing — comes from a pack”).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:202-205 Questions carried to cycle

## Questions carried to cycle

- Gdzie w repozytorium leżą wejścia skryptu sklejającego — arkusze ciała postaci bazowej i warstwy stroju — tak żeby budowanie nie kopiowało ich jako obrazków gry, i czy listę `sprite-credits` dostają także one.
- Czym skrypt sklejający czyta i zapisuje PNG: kod obrazków skilla `loop2-scene-art` (`image.mjs`, `png.mjs`, na samym `node:zlib`) leży w części agent-workflow, od której build-tools według mapy części nie zależy, więc jego użycie zmienia mapę części (przez `the-way-update-part-map`); nowa biblioteka byłaby wyborem technologii, którego to zadanie nie rozstrzyga, i zatrzymuje cykl.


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
