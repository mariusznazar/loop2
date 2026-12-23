# Handoff — executor of slice 5 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 5 — the list of drawings is one pure function

- **Goal:** `src/browser/drawings/drawings-list.ts` holds a pure function that takes the scene's data and the variants found and returns groups (characters, creatures, things, backgrounds), rows and cells, with labels, gaps and the crop of each group, as decisions 2 and 5 of the spec and its rule of a landscape variant in decision 9 give. It names no character, creature or thing, so an invented one in the data appears by itself; names come from the data, the page's own Polish words serve the present motions, the states of the flame and the dust, and the identifier stands for the rest. The variants come in the shape of the plan's choice: `variants.json` holds a list with one entry for each variant: `kind` (`characters`, `creatures`, `things` or `landscapes`), `identifier`, `label`, `sink` for a creature alone, and `files`, a list with one entry for each PNG of the variant: `part` (the file's name without `.png`), `address` (`sprite-variants/<kind>/<identifier>/<label>/<part>.png`, relative to the page), `width` and `height` of one frame, and `frames`. The landscapes come from `SCENE_LANDSCAPES`, the catalogue Slice 2 added to `src/browser/sim/data/scene-landscape.ts`. `scene-pictures.ts` lets its list of pictures be read. The directory of the page is left out of `tsconfig.browser.json` and compiled by `tsconfig.drawings.json`, whose output is `dist/drawings/staging`. Tests reach the page's modules in the way of the plan's choice: `tests/view/drawings-modules.mjs` compiles `tsconfig.drawings.json` into a new directory of its own under `.runs/`, gives the test file the address of that directory and removes it when the test process ends. The test of the application's build learns that the page's sources are left out, and the part map gets the directory and the configuration. The slice changes no user interface, so the styleguide is not in its reading.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/view/scene-pictures.ts` · `tsconfig.drawings.json` · `tsconfig.browser.json` · `tests/view/drawings-modules.mjs` · `tests/view/drawings-list.test.mjs` · `tests/invariants/test_application_build_output.py` · `foundations/part_map.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:41-51` 2. The crop is taken from the finished picture · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:71-79` 5. The list of drawings is one pure function · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:112-124` 9. The place and shape of variants · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:34-39` To do, items 3 to 5 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:42-50` To do, item 8 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:66-67` Acceptance criteria, the first two · `src/browser/sim/data/scene.ts` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/view/scene-sprite.ts` · `src/browser/sim/data/campfire.ts` · `tsconfig.kitchen-sink.json` · `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:76-116` build-tools · `.the-way/elements/part-map/skill/SKILL.md` · `foundations/decisions.md:299-323` D-18 · `foundations/decisions.md:403-437` D-266 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:65-73` application-build-output · Foundation entries, row 1
- **Model:** same — it settles the shape every later part of the page reads
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/drawings-list.test.mjs`: an invented character and an invented thing in the data found on the list; two variants of a character in one row with the present drawing first; a missing motion, a missing flame, the extinguished fire without its full flame and a landscape with a tree missing as gaps that name what is missing; a creature with no `sink`; a crop that grows for a wide drawing; an unknown motion under its identifier; every picture the scene loads on the list · `npm test -- tests/view/scene-pictures.test.mjs` · `npm test -- tests/invariants/test_application_build_output.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npx eslint src/browser tests/view/drawings-modules.mjs tests/view/drawings-list.test.mjs` and `npx prettier --check` over the changed files
- **Depends on:** Slice 2 · Foundation entries, row 1

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-18: `foundations/decisions.md:299-324`
- D-266: `foundations/decisions.md:403-438`
- content-identifiers: `foundations/invariants.md:236-246`
- application-build-output: `foundations/invariants.md:65-74`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md`

Your *Read* leaves `guidelines/styleguide-browser-view.md` out on purpose, though the root `AGENTS.md` names it for any file of `browser-view`: the slice changes no look, and the two large guidelines do not fit one slice. The orchestrator accepted this.

Your working directory: `.runs/executor-5/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-5-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 41-51

### 2. The crop is taken from the finished picture

The camera, the finish and the size of the stage stay as they are, and the crop is decision 1's copy. Rejected: a crop in the camera, since the blur and the shadows would then have to be told where the crop lies, and the game would carry that code.

- The crop is 160 × 104 scene pixels, down to the lower edge of the frame. At two times it is 320 px wide and fits a page 360 px wide.
- Where a drawing of a group, with 8 scene pixels around it, does not fit, the crop of the whole group grows, up to the frame. A group is one character, creature or thing with its variants, so its drawings stand at equal height in equal crops.
- A figure stands in the clearing, the middle of its frame on the middle of the waiting mage's frame, column 176 of the scene. The lower edge of a character's frame is on the ground line, that of a creature's as many scene pixels below it as its `sink` says.
- The dust has its middle on the same column and its lower edge `SCENE_FIGHT.cloudUp`, 3 scene pixels, above the ground line, the height it has in a scuffle. Its variants have the same middle and the same lower edge.
- A prop and the campfire stand at their place in the data, a variant with the same middle and line. The crop's middle is the drawing's, moved only as far as the frame's edge asks.
- A figure faces as its sheet does. The death of a character is grey; the fallen creature is not, as in the scene.
- A picture is set at whole scene pixels, so the characters keep equal pixels.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 71-79

### 5. The list of drawings is one pure function

It takes the scene's data and the variants found, and returns groups, rows and cells: characters, creatures, things, backgrounds. It names no character or thing, so a test can give it data with an invented character and an invented thing (acceptance).

- A row is one motion of one figure, one state of one thing, or one background. Its first cell is the present drawing and the variants follow in the order of their labels.
- States: the campfire has full flame, small flame and extinguished; a prop and the dust have one.
- Names of characters, creatures, resources and landscapes and of the two campfires come from data. The page has its own Polish words for the present motions, for the states of the flame and for the dust. For anything else the identifier stands.
- A creature with no `sink` in the data counts as one with 0: its frame's lower edge is on the ground line.
- A test holds that every picture the scene loads is on the list. A new kind of drawing the page forgot fails there. For that, `scene-pictures.ts` lets its list be read.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 112-124

### 9. The place and shape of variants

`assets/sprite-variants/<kind>/<identifier>/<label>/`

- `<kind>`: `characters`, `creatures`, `things` or `landscapes`. `<identifier>`: the key in the data, for the campfire `campfire` and for the dust `dust`. A prop's key equal to one of those two stops the command.
- `<label>`: letters without diacritics, digits and hyphens. It is the label on the page, word for word. It never changes, and a removed label is not given again while the choice is open; the skill says how to see past ones in the history of git. No check holds that rule, as only the history knows it.
- One PNG per part, named by its key: a motion (`idle.png`), the campfire's `full.png` and `low.png`, the `picture.png` of a prop and of the dust, a tree's key. Extinguished is drawn from `full.png` in grey, as in the game, so it is a gap exactly when `full.png` is missing.
- `variant.json` gives the number of frames of each file with more than one, and the `sink` of a creature where it is not 0. `sink` is counted as in the data, in whole scene pixels from the ground line down to the lower edge of the frame; left out it is 0, never the present creature's. Only a creature may have one; in any other description it stops the command. The frame's width is the picture's width divided by the frames, its height the picture's. A character or creature must give the frames of every motion it has.
- A landscape variant is its trees at the places, the mirroring and the snow of the present landscape; each tree stands on the same foot, at its own dimensions. It shows its landscape's own light, whatever map is chosen. With one tree missing the whole variant is a gap that names what is missing.
- A missing file is a gap. The command stops and names the file at: a picture that decision 10 refuses, a description that cannot be read or gives a number that is not whole and fitting, a width the frames do not divide, a name the data does not know, any other file. A stray name is refused and not skipped, since a misspelt motion would otherwise look like a gap.
- `assets/sprite-variants/README.md` is the one file that always stands there; it points to the skill `loop2-scene-art`, which describes the place. The command passes over it.

The build reads and checks the variants, copies them and writes their list, which the page loads. Rejected: a list written by hand in code, which the task forbids; sizes in the name of a file, which hides them; a full description of every size, which could contradict the picture. Cost if wrong: one reader and a move of files.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 34-39

3. Strona pokazuje obok siebie, podpisane i pogrupowane, wszystkie rysunki, które dane gry wskazują scenie w chwili tego zadania:
   - każdą postać i każde zwierzę w każdym jej ruchu;
   - każdą rzecz sceny, a tę, która ma kilka stanów, w każdym z nich, jak ognisko z pełnym płomieniem, z małym płomieniem i zgaszone;
   - każde tło, czyli las, a gdy zadanie 3 jest już scalone, krajobraz każdej mapy w jej układzie, świetle i pogodzie.
4. To, co w scenie się rusza, rusza się też na stronie i powtarza się bez końca, także ruch, który w grze gra raz, jak upadek po śmierci; to, co w scenie jest nieruchome, stoi. Postać i zwierzę ruszają się w miejscu: bieg nie przenosi ich przez krajobraz. Gdy system ma włączone ograniczenie ruchu, rysunki stoją, tak jak w scenie (D-317).
5. Strona bierze listę rysunków z danych gry i nie ma własnej: postać, zwierzę, rzecz, ruch, tło albo mapa dopisane do danych w istniejącym kształcie pojawiają się na niej bez zmiany kodu strony. Nazwę do podpisu strona bierze z danych gry, a gdzie dane jej nie mają, jak dziś przy ruchach, i strona nie zna własnego słowa, podpisem jest identyfikator z danych.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 42-50

8. Repozytorium ma jedno opisane miejsce na warianty rysunku. Wariantem jest inna wersja rzeczy, którą scena już rysuje; wariantem postaci albo zwierzęcia jest cały komplet jej ruchów, a wariantem lasu komplet jego drzew, ustawionych tak jak drzewa z paczki (dokument zadania 3, *To do*, pozycja 18).
   - Wariant ma własne wymiary i liczbę klatek, inne niż obecny rysunek, gdy tego potrzebuje. Dołożenie go w opisanym miejscu wystarcza, żeby był na stronie, bez zmiany jej kodu.
   - Strona pokazuje warianty w jednym rzędzie z rysunkiem, który gra ma dziś; ten sam ruch zaczyna się we wszystkich w tej samej chwili, także przy każdym powtórzeniu. Rząd, który nie mieści się na szerokość, przewija się w bok sam w sobie; rysunki się nie zmniejszają.
   - Wariant lasu stoi obok obecnego lasu, w świetle i pogodzie mapy „Las”, także gdy na górze strony wybrana jest inna mapa.
   - Każdy wariant i rysunek obecny mają widoczny podpis, którym Mariusz może wskazać swój wybór. Podpis wariantu się nie zmienia, gdy dochodzą kolejne, a podpisu wariantu usuniętego nie dostaje inny, dopóki wybór jest otwarty.
   - Gdy wariantowi brakuje ruchu albo stanu, który ma rysunek obecny, bo na przykład inne zadanie dołożyło ruch w trakcie wyboru, w jego miejscu stoi podpisana luka, nigdy obecny rysunek. Reszta strony działa.
   - Plik wariantu albo gry, którego nie da się odczytać, zatrzymuje polecenie, a komunikat podaje jego nazwę.
   - Rzecz bez wariantów pokazuje sam rysunek obecny.
   - Jeśli zadanie 3 jest już scalone i zrobiło to miejsce dla trzech wariantów lasu, to zadanie bierze je zamiast zakładać drugie i pokazuje te warianty na stronie.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 66-67

- Test dopisuje do danych zmyśloną postać i zmyśloną rzecz i znajduje obie na liście tego, co strona pokazuje, bez zmiany kodu strony.
- Na stronie, w której miejsce wariantów włożono na próbę dwa warianty maga, stoją w jednym rzędzie obecny mag i oba warianty; próbne warianty nie zostają w repozytorium.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

**The first argument of every Read, Edit and Write and every `cd` begins with ``. A session of yours may open in the main checkout `the main checkout`, where the same files exist: executors of this cycle have twice edited them there by mistake.**

Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`. Target branch: `main`. The pinned the-way is `.the-way` of the worktree.

The files of `.runs/task-cycles/strona-przegladu-rysunkow/` that this handoff does not name, `cycle.md` among them, are not yours to read.

Working copies, word for word from the cycle's method:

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

Rules of this computer and of the product:

- Memory is short on this computer today. Before every opening of a browser, check that at least 6 GB of memory is free (`powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)"`); open one browser at a time and close it right after the check.
- Node tests may run in the background without asking, one run at a time. Do not run the full gate (`npm test`); CI on the pull request runs it. Run long commands with `run_in_background`.
- The strongest model allowed in this session is opus.
- Numbers of new decisions start at D-600: another cycle, running at the same time, numbers from D-560.
- Commit by explicit paths (`git add <file>`), never `git add -A` or `.`; commit messages in English in the style of the history. After your first commit check `git log -1 --format=%ae` ends with `users.noreply.github.com` or is the address the history of the branch uses.
- Code is in English; what the game or the page shows the user is in Polish.
- Every command, Read and Edit works on paths under the worktree. A path of the main checkout (`<file>` without `.runs/worktrees/strona-przegladu-rysunkow`) is never edited; before your first edit check that your shell stands in the worktree.
