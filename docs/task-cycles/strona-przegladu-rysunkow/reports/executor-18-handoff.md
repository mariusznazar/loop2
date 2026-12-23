# Handoff — executor of slice 18 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 18 — the skill and the README tell how to use the page

- **Goal:** The skill `loop2-scene-art` says, as item 13 of the task lists: how to add variants — the place, the names, `variant.json`, the label that never changes and how the history of git shows past ones; how to open the page with `npm run drawings`; that a missing motion stands as a named gap; that after the choice the change that brings the chosen drawing removes the others, and that all go when Mariusz says he wants none; that a copy reaches the lab only when Mariusz asks for it or consents; and the known limit that embers of another colour than strong red do not glow. `variant.json` is an object with at most two keys: `frames`, an object that gives for a file's name without `.png` its number of frames, and `sink`. The copy in `.agents/skills/` stays the same byte for byte. `README.md` gives the command and `--build-only`; its sentence that `npm run kitchen-sink` copies nothing from `assets/sprites/` stays.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `README.md`
- **Read:** `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:61-69` 4. A thing says that it is a flame or dust, with the known limit · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:100-124` 8. Own script, own output, own server and 9. The place and shape of variants · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:42-50` To do, item 8 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:59-62` To do, item 13 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:75-86` Q1 and Q2 · `tests/agent_workflow/test_loop2_scene_art_skill.py` · `foundations/decisions.md:6062-6077` D-539 · Foundation entries, rows 1 and 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `npm test -- tests/view/icons.test.mjs`, which reads `README.md` · `python -B .the-way/instruction-files/check_instructions.py` · `python -B .the-way/elements/common/foundation_check.py` · the commands the skill gives, run as written, with a trial variant that does not stay
- **Depends on:** Slice 7 · Slice 12 · Slice 14 · Foundation entries, rows 1 and 2

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-539: `foundations/decisions.md:6066-6082`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6083-6101`
- Foundation entries, row 2, D-601: `foundations/decisions.md:6102-6118`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 3 — Warianty stoją poza `assets/sprites/`, dopóki Mariusz nie wybierze; niewybrane znikają z repozytorium w tej samej zmianie, która wprowadza wybrany, a gdy żaden go nie przekona, zostaje dzisiejszy rysunek i warianty znikają, gdy powie, że żadnego nie chce. — D-601
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600
- Foundation entries, row 2 — D-601 — where variants of a drawing wait and when they go — D-601

## Since the plan was written

`origin/main` was merged into the branch (`6f3f5dca`). The layout of a variant is what `scripts/drawing-variants.mjs` reads (`variant.json` is required for characters and animals, with `frames` for each motion); where `assets/sprite-variants/README.md` says otherwise, the reader is right — name such places in your report.

Your working directory: `.runs/executor-18/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-18-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 61-69

### 4. A thing says that it is a flame or dust

`SceneThing` gets an optional mark: full flame, small flame or dust. The timeline sets it on the campfire, in the extinguished one too, and on the dust and the cloud of a scuffle; other things have none. The stage takes the light on the snow, the embers and the missing shadow from the mark and no longer from the file's address. Grey keeps its present meaning: no light, no embers, a shadow.

The reason of the present shape is recorded for the sibling case, the place of the glow, in `executor-29-report.md` of commit `6c6b35e6`: rejected was "a mark in the timeline of which thing is the character, which is outside the *Change*". It was a limit of that slice, not of the design. The glow's own recognition of the character by address stays, since the page draws no glow.

Rejected: giving the stage lists of addresses that shine, which leaves the meaning of a thing in two places. Cost if wrong: one optional field.

A known limit stays and the skill says it: the shader knows an ember by its strong red, so embers of a variant in another colour do not glow, on the page as in the game.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 100-124

### 8. Own script, own output, own server

`npm run drawings` runs `scripts/drawings.mjs`; with `--build-only` it builds and ends. It follows the rules of node scripts: nothing runs at import, and an unknown argument ends with usage and code 2. It writes `dist/drawings/` alone, with its own TypeScript configuration, which `tsconfig.browser.json` leaves out.

- Every address in the output is relative to the page. The page maps the scene's `/sprites/…` addresses, which stay the keys of the pictures, to relative ones; `scene-sprite.ts` does not change.
- The output holds the page, its code, its styles, the pictures of `assets/sprites/`, the variants, their list and the licence of three.js. Styles come from `tokens.css`, `styles.css` and the page's own file. The copy of `tokens.css` goes without its `@font-face` rules, since they ask for files from the root of the domain; the build stops if one is left. The page's text is therefore in the next font of the token's list. Rejected: the game's fonts, which would add the refusal test of D-76 for a page about pictures. The part of `copyStaticFiles` the page shares, the licence, becomes callable by itself; the game's and the kitchen-sink's output stay as they are.
- The server listens on 127.0.0.1 alone, at a free port, and serves `dist/drawings/` under a subdirectory, `/rysunki/`; the script opens that address. So every opening on the computer also shows that the page works under a subdirectory. Anything outside it is refused.

Rejected: the server of `scripts/kitchen-sink.mjs`. That file works at import, against the rules of node scripts, and serves another page; sharing means changing it, its invariant and D-76 for about fifteen lines saved. Cost if wrong: those lines stand twice until someone joins them.

Commit `688e133a` says that sprites are copied "never into the kitchen-sink page"; that stays true.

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
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 59-62

13. Teksty dla agentów i mapa części mówią o stronie:
    - przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) dostaje regułę obok „The kitchen-sink page”: co strona pokazuje, czego na niej nie ma i że zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę;
    - skill `loop2-scene-art` mówi, jak dodać warianty, jak otworzyć stronę, co strona pokazuje, gdy wariantowi brakuje ruchu, co zrobić z wariantami po wyborze (odpowiedź na Q2) i że kopia trafia na lab dopiero wtedy, gdy Mariusz o nią poprosi albo się na nią zgodzi;
    - `README.md` podaje polecenie, a `foundations/part_map.md` stronę, jej pliki i miejsce na warianty.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 75-86

- Q1. Gdzie stoi strona przeglądu rysunków i kto ją otwiera?
  - Answer: Na komputerze, na którym powstaje gra, a do wyboru także jako kopia na labie Mariusza (`lab.mariusznazar.com`), otwierana linkiem na telefonie. To samo polecenie buduje stronę tak, że da się ją tam wrzucić bez przeróbek. Kopię wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi; nie robi tego żaden cykl zadania. Kto zna link, ten zobaczy szkice.
  - Not chosen:
    - tylko na komputerze — na telefonie widać rysunek dopiero w grze, po wyborze; najmniej pracy, a wersję na telefon można dodać później
    - w samej grze, pod adresem widocznym tylko dla konta Mariusza — warianty trafiałyby na serwer gry, zanim Mariusz wybierze, więc każdą partię szkiców trzeba by najpierw scalić; dochodzi pilnowanie dostępu; odwraca zasadę, że strony pomocnicze nie wchodzą do gry (D-45)
    - na komputerze, z telefonem w tej samej sieci domowej — działa tylko w domu i tylko gdy polecenie jest uruchomione, zapora Windows może wymagać zgody, a strona przestaje być dostępna wyłącznie z komputera, na którym powstaje gra
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 b. Kopię na lab wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, nie samo z siebie.”; ta sama odpowiedź stoi w planie (sha256 cf23fa7d10e6), *Open questions*, pozycja czwarta
- Q2. Co dzieje się z niewybranymi wariantami, gdy Mariusz wybierze jeden?
  - Answer: Znikają z repozytorium w tej samej zmianie, która wprowadza wybrany rysunek do gry. Strona pokazuje więc tylko to, co jest w grze, i wybory jeszcze otwarte. Dopóki Mariusz nie wybierze, wszystkie warianty zostają, także gdy poprosi o kolejne. Gdy żaden go nie przekona, w grze zostaje dzisiejszy rysunek, a pokazane warianty znikają dopiero wtedy, gdy powie, że żadnego nie chce. Do odrzuconej wersji wraca się przez historię gita.
  - Not chosen:
    - zostają na stronie na stałe, oznaczone jako odrzucone — przy każdej zmianie sceny trzeba pilnować, żeby stare szkice dalej się rysowały, a strona rośnie z każdym wyborem
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D6 a”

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
- Another cycle (`krajobrazy-map`) works from commit `62c32fa5` of this branch: never rebase, amend or reset commits up to it. A change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts` is named in your report with its commit.
- Other cycles stand on commits of this branch: never rebase, amend or reset any commit already made; a fix is a new commit.
- Memory rule of the day's advisor (binding from now): run Node tests with at most 3 processes (`--test-concurrency=3`) and Stryker with `--concurrency 3` — the same tests, fewer side by side; before a full set of tests, mutations or a browser check free memory and, under 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no failed test, run it again later.
- Stop a process only by its number (`taskkill //F //PID <pid>`); never a kill by a filter, a window title or a name — other sessions run on this computer.
