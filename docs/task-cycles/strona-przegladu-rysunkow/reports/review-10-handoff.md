# Handoff — reviewer of slice 10 (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 10 — one invariant holds the refusal of both builds

- **Goal:** `tests/invariants/test_sprite_file_content.py`, which Slice 1 made for the game's build, becomes the permanent refusal test of the invariant sprite-file-content and carries its line `invariant:`: `npm run build` and `npm run drawings -- --build-only` each stop, naming the file, at a file of `assets/sprites/` named `.png`, in any case of letters, that is no PNG or carries anything but pixels, and the second also at such a picture under `assets/sprite-variants/`. Each refusal is seen to fail once with the check taken out. Where a case shows that a build lets such a file through, the slice mends it in the scripts of *Change*.
- **Change:** `tests/invariants/test_sprite_file_content.py` · `scripts/drawings.mjs` · `scripts/static-files.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:126-134` 10. The check of a PNG · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:147-149` 12. The invariant that covers a variant's picture · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:52-56` To do, item 10 · `tests/invariants/loop2_invariant_support.py:252-332` TreeCopy and its commands · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/decisions.md:5536-5672` D-271 · Foundation entries, rows 3 and 6
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` · `assets/sprite-variants/**`
- **Checks:** `npm test -- tests/invariants/test_sprite_file_content.py`, seen red once for each build with its check taken out · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `.runs/quality-venv/Scripts/ruff.exe check --config ruff.toml tests/invariants/test_sprite_file_content.py`
- **Depends on:** Slice 1 · Slice 7 · Slice 9 · Foundation entries, rows 3 and 6

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- sprite-file-content: `foundations/invariants.md:1237-1246`
- D-271: `foundations/decisions.md:5536-5673`
- Foundation entries, row 3, D-273: `foundations/decisions.md:5766-5780`
- Foundation entries, row 6, sprite-file-content: `foundations/invariants.md:1237-1246`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-273 — D-273
- Foundation entries, row 6 — sprite-file-content — sprite-file-content

## The review

Range: `042656b2..c61989b7` (slice 10). Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-10-report.md`. The slice touches trust boundaries (`assets/sprites/**`, `assets/sprite-variants/**`): check crafted input at them. The executor did not read D-271, which its test names: read it. It points out that the command of the page removes `dist/drawings/` before the check of the sprites runs, so a refused build deletes an earlier page: judge it against item 10 of the task and the slice's *Goal*.

Your working directory: `.runs/review-10/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/review-10-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 126-134

### 10. The check of a PNG

A module in `scripts/` tells whether bytes are a PNG with pixels alone: signature; only the chunks IHDR, PLTE, tRNS, IDAT and IEND, whole, in valid order and with right checksums; a kind of colour PNG knows; pixel data that inflates to exactly what the header asks and is followed by nothing, neither in its stream nor after IEND. An interlaced file is accepted; what its header asks is then the sum of its seven passes.

- `npm run build` and `npm run drawings` check every file of `assets/sprites/` whose name ends in `.png`, in any case of letters, before they write anything, and stop with its name. The whole directory is checked, so the picture `main.ts` imports is covered too. Other files are still not copied.
- `npm run drawings` puts the variants through the same check.
- `npm run drawings` also stops, naming the file, when a picture that the list of drawings takes from the game's data, the trees and the snow included, has no file in `assets/sprites/`. The game's build does not get this check; the task asks it of the page's command.

Rejected: the reader of the skill `loop2-scene-art`, which is not in the server image and passes over additional chunks; a library, for one closed format. D-539 rejects a second reader for the script of the craftsman; this is a check, returns no pixels and serves another purpose. Cost if wrong: one module.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 147-149

### 12. The invariant that covers a variant's picture

The finding left after the revision of the spec, settled by the orchestrator of the cycle: the files under `assets/sprite-variants/` are a trust boundary, and their refusal stands in the sentence of `sprite-file-content`, so the permanent test of that boundary is marked with it (`guidelines/testing.md`; position 10 of the task, second bullet). Rejected: a second invariant for the variants alone, which would state the same rule twice. Cost if wrong: one sentence and one mark of a test.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 52-56

10. Strona jest nowym odbiorcą plików z `assets/sprites/`, które dotąd szły tylko do gry, więc zgodnie z D-273 to zadanie daje im stały test odmowy.
    - Budowanie gry i budowanie strony odmawiają pliku z `assets/sprites/`, który ma nazwę `.png`, a nie jest obrazem PNG albo niesie coś poza pikselami, jak tekst czy profil kolorów, i podają jego nazwę. Dziś kopiowanie patrzy tylko na końcówkę nazwy (`scripts/static-files.mjs`, `name.endsWith(".png")`). Wszystkie 40 dzisiejszych plików (main 80866e7c) spełnia ten warunek.
    - Pliki wariantów przechodzą to samo sprawdzenie, choć stoją gdzie indziej, bo z kopią strony mogą trafić na lab.
    - Niezmiennik `sprite-file-content` ma metodę `test`, a jego zdanie obejmuje oba budowania.
    - Odroczenie się kończy: znika z D-273 razem ze słowami „and only into what `npm run build` writes”, z listy odstępstw w D-73 i z `guidelines/testing.md`. W tym pliku mówią o nim: akapit o jedenastu odstępstwach w „When to read”, wiersz `assets/sprites/` w tabeli i akapit „Dla fontów i serwera podglądu (D-76)” w „Trust boundaries” oraz ostatnie zdanie „Not tested on purpose”.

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
