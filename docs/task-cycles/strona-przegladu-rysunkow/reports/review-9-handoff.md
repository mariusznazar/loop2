# Handoff — reviewer of slice 9 (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 9 — one command builds the page

- **Goal:** `npm run drawings -- --build-only` builds the page into `dist/drawings/` and writes nothing else; without the switch it does the same until Slice 12 adds the server. `scripts/drawings.mjs` follows the rules of node scripts: nothing runs at import, an unknown argument ends with a line `usage:` and code 2, and packages such as esbuild are imported only inside the functions that need them, since a copy without `node_modules` must import the file. In order it checks `assets/sprites/` with the function of `scripts/static-files.mjs` that Slice 1 added, compiles `tsconfig.drawings.json` into `dist/drawings/staging`, takes the game's data and the list of drawings from the compiled modules there, reads the variants with `scripts/drawing-variants.mjs` (Slice 7), stops with the name of a picture the list takes from the data that has no file in `assets/sprites/`, bundles, copies and removes the staging. The output holds the page, its code, `tokens.css` without its `@font-face` rules, with a stop where one is left, `styles.css`, the page's own stylesheet, the pictures of `assets/sprites/`, the variants, their list `variants.json` and the licence of three.js, every address relative to the page. A stopped command leaves no `dist/drawings/`. The part of `copyStaticFiles` that writes the licence becomes callable by itself; the output of the game and of the kitchen-sink page stays as it is, and the comment that sprites have one recipient is brought up to date. The page itself is only an entry: `index.html`, `drawings.tsx` with the page's marker `loop2-drawings-page` and a heading, and an empty-looking `drawings.css`; Slice 13 fills it and takes the walk of what it shows. Tests of the command stand in `tests/invariants/test_application_build_drawings.py`, whose invariant comes in Slice 11, so here they carry `decision:` lines of D-600.
- **Change:** `scripts/drawings.mjs` · `scripts/static-files.mjs` · `package.json` · `src/browser/drawings/index.html` · `src/browser/drawings/drawings.tsx` · `src/browser/drawings/drawings.css` · `tests/invariants/test_application_build_drawings.py` · `guidelines/coding-node-script.md` · `foundations/part_map.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:100-110` 8. Own script, own output, own server · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:126-132` 10. The check of a PNG · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:27-33` To do, items 1 and 2 · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:48-48` To do, item 8, a file that cannot be read · `scripts/kitchen-sink.mjs` · `scripts/build.mjs` · `src/browser/kitchen-sink/index.html` · `tests/invariants/test_application_build_kitchen_sink.py` · `tests/invariants/loop2_invariant_support.py:252-332` TreeCopy and its commands · `foundations/part_map.md:76-116` build-tools · `foundations/decisions.md:5476-5489` D-45 · `foundations/decisions.md:383-401` D-263 · `foundations/decisions.md:403-437` D-266 · `foundations/decisions.md:993-1006` D-537 · `foundations/invariants.md:1527-1535` node-script-rules · `foundations/invariants.md:577-585` font-file-provenance · Foundation entries, rows 1, 3 and 6
- **Model:** same — it joins the compiler, the bundler, the data, the variants and the static files
- **Risk:** trust boundary — `assets/sprites/**` · `assets/sprite-variants/**`
- **Checks:** first a failing `npm test -- tests/invariants/test_application_build_drawings.py`: the command exits 0 and writes only below `dist/drawings/`; no address from the root of the domain and no font in the output; the licence and the pictures there; a trial variant copied and in the list; a picture named in the data with no file, and a bad description of a variant, each stopping the command with its name and leaving no `dist/drawings/` · `node scripts/drawings.mjs --no-such-switch` ends with code 2 · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npx eslint scripts src/browser` and `npx prettier --check` over the changed code files
- **Depends on:** Slice 1 · Slice 5 · Slice 7 · Foundation entries, rows 1, 3 and 6

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-45: `foundations/decisions.md:5476-5490`
- D-263: `foundations/decisions.md:383-402`
- D-266: `foundations/decisions.md:403-438`
- D-537: `foundations/decisions.md:993-1007`
- node-script-rules: `foundations/invariants.md:1547-1556`
- font-file-provenance: `foundations/invariants.md:587-596`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`
- Foundation entries, row 3, D-273: `foundations/decisions.md:5766-5780`
- Foundation entries, row 6, sprite-file-content: `foundations/invariants.md:1237-1246`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600
- Foundation entries, row 3 — D-273 — D-273
- Foundation entries, row 6 — sprite-file-content — sprite-file-content

## The review

Range: `706b2019..042656b2` (slice 9). Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-9-report.md`. The slice touches trust boundaries (`assets/sprites/**`, `assets/sprite-variants/**`, files from outside, copied into the output of the page): check crafted input at them. The server of the page comes in slice 12 and is not part of this range.

Your working directory: `.runs/review-9/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/review-9-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 100-110

### 8. Own script, own output, own server

`npm run drawings` runs `scripts/drawings.mjs`; with `--build-only` it builds and ends. It follows the rules of node scripts: nothing runs at import, and an unknown argument ends with usage and code 2. It writes `dist/drawings/` alone, with its own TypeScript configuration, which `tsconfig.browser.json` leaves out.

- Every address in the output is relative to the page. The page maps the scene's `/sprites/…` addresses, which stay the keys of the pictures, to relative ones; `scene-sprite.ts` does not change.
- The output holds the page, its code, its styles, the pictures of `assets/sprites/`, the variants, their list and the licence of three.js. Styles come from `tokens.css`, `styles.css` and the page's own file. The copy of `tokens.css` goes without its `@font-face` rules, since they ask for files from the root of the domain; the build stops if one is left. The page's text is therefore in the next font of the token's list. Rejected: the game's fonts, which would add the refusal test of D-76 for a page about pictures. The part of `copyStaticFiles` the page shares, the licence, becomes callable by itself; the game's and the kitchen-sink's output stay as they are.
- The server listens on 127.0.0.1 alone, at a free port, and serves `dist/drawings/` under a subdirectory, `/rysunki/`; the script opens that address. So every opening on the computer also shows that the page works under a subdirectory. Anything outside it is refused.

Rejected: the server of `scripts/kitchen-sink.mjs`. That file works at import, against the rules of node scripts, and serves another page; sharing means changing it, its invariant and D-76 for about fifteen lines saved. Cost if wrong: those lines stand twice until someone joins them.

Commit `688e133a` says that sprites are copied "never into the kitchen-sink page"; that stays true.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 126-132

### 10. The check of a PNG

A module in `scripts/` tells whether bytes are a PNG with pixels alone: signature; only the chunks IHDR, PLTE, tRNS, IDAT and IEND, whole, in valid order and with right checksums; a kind of colour PNG knows; pixel data that inflates to exactly what the header asks and is followed by nothing, neither in its stream nor after IEND. An interlaced file is accepted; what its header asks is then the sum of its seven passes.

- `npm run build` and `npm run drawings` check every file of `assets/sprites/` whose name ends in `.png`, in any case of letters, before they write anything, and stop with its name. The whole directory is checked, so the picture `main.ts` imports is covered too. Other files are still not copied.
- `npm run drawings` puts the variants through the same check.
- `npm run drawings` also stops, naming the file, when a picture that the list of drawings takes from the game's data, the trees and the snow included, has no file in `assets/sprites/`. The game's build does not get this check; the task asks it of the page's command.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 27-33

1. Powstaje strona przeglądu rysunków. Jedno polecenie repozytorium buduje ją i otwiera w przeglądarce na komputerze, na którym powstaje gra; uruchamia je Mariusz albo agent dla niego. To osobne polecenie, nie `npm run kitchen-sink`, bo tamto otwiera inną stronę (D-45).
2. To, co zbuduje polecenie, da się bez przeróbek wrzucić na lab Mariusza (`lab.mariusznazar.com`) i otworzyć tam linkiem na telefonie:
   - strona działa także pod adresem z podkatalogiem;
   - przy obszarze strony szerokim na 360 px wszystko na niej da się obejrzeć bez przewijania całej strony w bok;
   - strona podaje autorów obrazków z paczek, których licencje tego wymagają (dziś wilk, niedźwiedź, lis i obłok kurzu), i niesie treść licencji biblioteki three.js.

   Samo polecenie niczego nigdzie nie wysyła.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 48-48

   - Plik wariantu albo gry, którego nie da się odczytać, zatrzymuje polecenie, a komunikat podaje jego nazwę.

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
