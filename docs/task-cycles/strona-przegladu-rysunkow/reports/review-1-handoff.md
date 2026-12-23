# Handoff — reviewer of slice 1 (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 1 — the game's build refuses a PNG that is not pixels alone

- **Goal:** `scripts/png-check.mjs` is a module that takes the bytes of a file and its name and either returns nothing or throws a refusal that names the file. It accepts exactly what decision 10 of the spec gives: the signature, the chunks IHDR, PLTE, tRNS, IDAT and IEND alone, whole, in valid order and with right checksums, a kind of colour PNG knows, and pixel data that inflates to exactly what the header asks, an interlaced file counted as its seven passes, with nothing after it. `scripts/static-files.mjs` gets a function that checks every file directly in `assets/sprites/` whose name ends in `.png` in any case of letters, and `scripts/build.mjs` calls it before it removes or writes anything, so `npm run build` stops with the name of the first bad file; `--check` stays as it is. What is copied does not change. All files in `assets/sprites/` today pass. The refusal of the drawings page's command comes in Slices 9 and 10, which also bring the mark of the invariant; the test file of this slice, `tests/invariants/test_sprite_file_content.py`, holds the half of the game's build and carries a `decision:` line of D-271. The new module joins the list `MODULES` of the test of the scripts and the table of files in the guideline of node scripts, and the new tests join the part `build-tools` of the part map.
- **Change:** `scripts/png-check.mjs` · `scripts/static-files.mjs` · `scripts/build.mjs` · `tests/png-check.test.mjs` · `tests/invariants/test_sprite_file_content.py` · `tests/invariants/test_node_script_rules.py` · `guidelines/coding-node-script.md` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:126-134` 10. The check of a PNG · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:52-56` To do, item 10 · `tests/view/png-pixels.mjs` · `tests/invariants/test_icon_file_content.py` · `tests/invariants/loop2_invariant_support.py:252-332` TreeCopy and its commands · `tests/invariants/script_rules_support.py` · `foundations/part_map.md:76-116` build-tools · `.the-way/elements/part-map/skill/SKILL.md` · `foundations/decisions.md:5536-5672` D-271 · `foundations/decisions.md:993-1006` D-537 · `foundations/decisions.md:6062-6077` D-539 · `foundations/invariants.md:1527-1535` node-script-rules · Foundation entries, rows 3 and 6
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** first a failing `npm test -- tests/png-check.test.mjs` with a case for each refusal (text chunk, colour profile, bad checksum, wrong order, truncated file, data too short and too long, bytes after IEND, no PNG at all) and for accepted files, an interlaced one among them · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm run build` on the unchanged tree · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npx eslint` and `npx prettier --check` over the changed `.mjs` files
- **Depends on:** Foundation entries, rows 3 and 6

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-271: `foundations/decisions.md:5536-5673`
- D-537: `foundations/decisions.md:993-1007`
- D-539: `foundations/decisions.md:6044-6060`
- node-script-rules: `foundations/invariants.md:1547-1556`
- Foundation entries, row 3, D-273: `foundations/decisions.md:5766-5780`
- Foundation entries, row 6, sprite-file-content: `foundations/invariants.md:1237-1246`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md`

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-273 — D-273
- Foundation entries, row 6 — sprite-file-content — sprite-file-content

## The review

Range: `419f5f7a..c42ebbf1` (slice 1; the foundation entries of the plan are part of the range too: commit `419f5f7a`, `80866e7c..419f5f7a`, review it with the slice). Reports: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-1-report.md` and, for the entries, `reports/foundation-report.md`. The slice touches a trust boundary (`assets/sprites/**`, files from outside): check crafted input at that boundary. The executor read D-271 only in part.

Its report asks about words of D-273 that the task quotes: commit `419f5f7a` removed them, as position 10 of the task asks.

Your working directory: `.runs/review-1/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/review-1-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 126-134

### 10. The check of a PNG

A module in `scripts/` tells whether bytes are a PNG with pixels alone: signature; only the chunks IHDR, PLTE, tRNS, IDAT and IEND, whole, in valid order and with right checksums; a kind of colour PNG knows; pixel data that inflates to exactly what the header asks and is followed by nothing, neither in its stream nor after IEND. An interlaced file is accepted; what its header asks is then the sum of its seven passes.

- `npm run build` and `npm run drawings` check every file of `assets/sprites/` whose name ends in `.png`, in any case of letters, before they write anything, and stop with its name. The whole directory is checked, so the picture `main.ts` imports is covered too. Other files are still not copied.
- `npm run drawings` puts the variants through the same check.
- `npm run drawings` also stops, naming the file, when a picture that the list of drawings takes from the game's data, the trees and the snow included, has no file in `assets/sprites/`. The game's build does not get this check; the task asks it of the page's command.

Rejected: the reader of the skill `loop2-scene-art`, which is not in the server image and passes over additional chunks; a library, for one closed format. D-539 rejects a second reader for the script of the craftsman; this is a check, returns no pixels and serves another purpose. Cost if wrong: one module.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 52-56

10. Strona jest nowym odbiorcą plików z `assets/sprites/`, które dotąd szły tylko do gry, więc zgodnie z D-273 to zadanie daje im stały test odmowy.
    - Budowanie gry i budowanie strony odmawiają pliku z `assets/sprites/`, który ma nazwę `.png`, a nie jest obrazem PNG albo niesie coś poza pikselami, jak tekst czy profil kolorów, i podają jego nazwę. Dziś kopiowanie patrzy tylko na końcówkę nazwy (`scripts/static-files.mjs`, `name.endsWith(".png")`). Wszystkie 40 dzisiejszych plików (main 80866e7c) spełnia ten warunek.
    - Pliki wariantów przechodzą to samo sprawdzenie, choć stoją gdzie indziej, bo z kopią strony mogą trafić na lab.
    - Niezmiennik `sprite-file-content` ma metodę `test`, a jego zdanie obejmuje oba budowania.
    - Odroczenie się kończy: znika z D-273 razem ze słowami „and only into what `npm run build` writes”, z listy odstępstw w D-73 i z `guidelines/testing.md`. W tym pliku mówią o nim: akapit o jedenastu odstępstwach w „When to read”, wiersz `assets/sprites/` w tabeli i akapit „Dla fontów i serwera podglądu (D-76)” w „Trust boundaries” oraz ostatnie zdanie „Not tested on purpose”.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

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
