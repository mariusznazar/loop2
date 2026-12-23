# Handoff — reviewer of slice 7 (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 7 — variants have a place, and a reader checks them

- **Goal:** `assets/sprite-variants/<kind>/<identifier>/<label>/` is the place of variants, with `assets/sprite-variants/README.md` the one file that always stands there, pointing to the skill `loop2-scene-art`. `scripts/drawing-variants.mjs` is a module that takes that directory and the keys the data know and returns the described variants, or throws a refusal that names the file, by every rule of decision 9 of the spec; each PNG goes through `scripts/png-check.mjs`, the module of Slice 1 that refuses a file which is not a PNG of pixels alone. The description follows the plan's choice: `variant.json` is an object with at most two keys: `frames`, an object that gives for a file's name without `.png` its number of frames, and `sink`. What it returns has the shape of the plan's choice: `variants.json` holds a list with one entry for each variant: `kind` (`characters`, `creatures`, `things` or `landscapes`), `identifier`, `label`, `sink` for a creature alone, and `files`, a list with one entry for each PNG of the variant: `part` (the file's name without `.png`), `address` (`sprite-variants/<kind>/<identifier>/<label>/<part>.png`, relative to the page), `width` and `height` of one frame, and `frames`. A missing file is no refusal; the page shows it as a gap. The module joins the list `MODULES` and the table of the guideline of node scripts; the part map gives the place to `browser-view`, also as a trust boundary, and the test to `build-tools`.
- **Change:** `scripts/drawing-variants.mjs` · `assets/sprite-variants/README.md` · `tests/drawing-variants.test.mjs` · `tests/invariants/test_node_script_rules.py` · `guidelines/coding-node-script.md` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:112-134` 9. The place and shape of variants and 10. The check of a PNG · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:147-149` 12. The invariant that covers a variant's picture · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:42-50` To do, item 8 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:54-54` To do, item 10, the files of variants · `src/browser/sim/data/scene.ts:60-165` characters, creatures and their sink · `foundations/part_map.md:3-32` browser-view · `foundations/part_map.md:76-116` build-tools · `.the-way/elements/part-map/skill/SKILL.md` · `foundations/decisions.md:993-1006` D-537 · `foundations/decisions.md:6062-6077` D-539 · `foundations/invariants.md:1527-1535` node-script-rules · Foundation entries, rows 2 and 6
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** first a failing `npm test -- tests/drawing-variants.test.mjs`, on directories the test makes: a full variant of each kind; a missing motion let through; and a refusal with the name of the file for each case of decision 9 — a picture that is not pixels alone, a description that cannot be read, a number that is not whole and fitting, a width the frames do not divide, a `sink` of anything but a creature, frames left out for a motion that is there, an unknown kind, identifier, part or label form, a stray file, and a prop's key equal to `campfire` or `dust` · `npm test -- tests/invariants/test_node_script_rules.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npx eslint` and `npx prettier --check` over the changed `.mjs` files
- **Depends on:** Slice 1 · Foundation entries, rows 2 and 6

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-537: `foundations/decisions.md:993-1007`
- D-539: `foundations/decisions.md:6044-6060`
- node-script-rules: `foundations/invariants.md:1547-1556`
- Foundation entries, row 2, D-601: `foundations/decisions.md:6080-6096`
- Foundation entries, row 6, sprite-file-content: `foundations/invariants.md:1237-1246`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Warianty stoją poza `assets/sprites/`, dopóki Mariusz nie wybierze; niewybrane znikają z repozytorium w tej samej zmianie, która wprowadza wybrany, a gdy żaden go nie przekona, zostaje dzisiejszy rysunek i warianty znikają, gdy powie, że żadnego nie chce. — D-601

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-601 — where variants of a drawing wait and when they go — D-601
- Foundation entries, row 6 — sprite-file-content — sprite-file-content

## The review

Range: `26aa455e..2a75db40` (slice 7). Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-7-report.md`. The slice touches a trust boundary (`assets/sprite-variants/**`, files from outside): check crafted input at that boundary. The executor edited `foundations/part_map.md` by hand and read the part-map skill (`.the-way/elements/part-map/skill/SKILL.md`) and its linked files only in part: judge the part-map change by them. Ruff is at `.runs/quality-venv/Scripts/ruff.exe`.

Your working directory: `.runs/review-7/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/review-7-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 112-134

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

### 10. The check of a PNG

A module in `scripts/` tells whether bytes are a PNG with pixels alone: signature; only the chunks IHDR, PLTE, tRNS, IDAT and IEND, whole, in valid order and with right checksums; a kind of colour PNG knows; pixel data that inflates to exactly what the header asks and is followed by nothing, neither in its stream nor after IEND. An interlaced file is accepted; what its header asks is then the sum of its seven passes.

- `npm run build` and `npm run drawings` check every file of `assets/sprites/` whose name ends in `.png`, in any case of letters, before they write anything, and stop with its name. The whole directory is checked, so the picture `main.ts` imports is covered too. Other files are still not copied.
- `npm run drawings` puts the variants through the same check.
- `npm run drawings` also stops, naming the file, when a picture that the list of drawings takes from the game's data, the trees and the snow included, has no file in `assets/sprites/`. The game's build does not get this check; the task asks it of the page's command.

Rejected: the reader of the skill `loop2-scene-art`, which is not in the server image and passes over additional chunks; a library, for one closed format. D-539 rejects a second reader for the script of the craftsman; this is a check, returns no pixels and serves another purpose. Cost if wrong: one module.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 147-149

### 12. The invariant that covers a variant's picture

The finding left after the revision of the spec, settled by the orchestrator of the cycle: the files under `assets/sprite-variants/` are a trust boundary, and their refusal stands in the sentence of `sprite-file-content`, so the permanent test of that boundary is marked with it (`guidelines/testing.md`; position 10 of the task, second bullet). Rejected: a second invariant for the variants alone, which would state the same rule twice. Cost if wrong: one sentence and one mark of a test.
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
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 54-54

    - Pliki wariantów przechodzą to samo sprawdzenie, choć stoją gdzie indziej, bo z kopią strony mogą trafić na lab.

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
