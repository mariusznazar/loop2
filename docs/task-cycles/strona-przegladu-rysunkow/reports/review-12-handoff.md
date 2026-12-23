# Handoff — reviewer of slice 12 (`review-change`)

Method: `.the-way/task-cycle/review/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 12 — the page is served on this computer alone

- **Goal:** `npm run drawings` without `--build-only` builds the page, serves `dist/drawings/` under the subdirectory `/rysunki/` on 127.0.0.1 alone, at a free port the system picks, prints the address and opens it in the browser as `scripts/kitchen-sink.mjs` does; anything outside that subdirectory and that directory is refused. The part of `scripts/drawings.mjs` that serves is an exported function that takes the directory to serve and neither a host nor a port, so the test starts the same server without opening a browser. `scripts/drawings.mjs` joins the trust boundaries of `build-tools` in the part map, which also gets the test. From this slice on every invariant of the change has its test, so the check of the foundation runs without the switch.
- **Change:** `scripts/drawings.mjs` · `tests/drawings-server.test.mjs` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:106-108` 8. Own script, own output, own server, the server · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:57-57` To do, item 11 · `scripts/kitchen-sink.mjs` · `tests/http.test.mjs:1-120` head and helpers · `foundations/part_map.md:76-116` build-tools · `.the-way/elements/part-map/skill/SKILL.md` · `foundations/decisions.md:5476-5489` D-45 · `foundations/decisions.md:1072-1085` D-76 · `foundations/invariants.md:587-595` preview-server-access · `foundations/invariants.md:1197-1205` local-start-access · Foundation entries, rows 1 and 8
- **Model:** cheaper
- **Risk:** trust boundary — `scripts/drawings.mjs`, the local server of the page
- **Checks:** first a failing `npm test -- tests/drawings-server.test.mjs` with the line `invariant: drawings-server-access`: a page file served under `/rysunki/`; the root, a path beside it, and raw and encoded ways out of the directory refused without showing the file; the address of the server 127.0.0.1, and a connection by another address of this computer refused · `npm test -- tests/invariants/test_application_build_drawings.py` · `python -B .the-way/elements/common/foundation_check.py` · `npx eslint scripts/drawings.mjs tests/drawings-server.test.mjs`
- **Depends on:** Slice 9 · Slice 10 · Slice 11 · Foundation entries, rows 1 and 8

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-45: `foundations/decisions.md:5476-5490`
- D-76: `foundations/decisions.md:1072-1086`
- preview-server-access: `foundations/invariants.md:597-606`
- local-start-access: `foundations/invariants.md:1217-1226`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`
- Foundation entries, row 8, drawings-server-access: `foundations/invariants.md:607-616`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md`

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600
- Foundation entries, row 8 — drawings-server-access — drawings-server-access

## The review

Range: `aa46bc12..084de9ab` (slice 12). Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-12-report.md`. The slice touches a trust boundary (the local server of the page, `scripts/drawings.mjs`): check crafted requests at it. The executor wrote the part map without reading the part-map skill (`.the-way/elements/part-map/skill/SKILL.md`): judge that change by it.

Your working directory: `.runs/review-12/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/review-12-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 106-108

- The server listens on 127.0.0.1 alone, at a free port, and serves `dist/drawings/` under a subdirectory, `/rysunki/`; the script opens that address. So every opening on the computer also shows that the page works under a subdirectory. Anything outside it is refused.

Rejected: the server of `scripts/kitchen-sink.mjs`. That file works at import, against the rules of node scripts, and serves another page; sharing means changing it, its invariant and D-76 for about fifteen lines saved. Cost if wrong: those lines stand twice until someone joins them.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 57-57

11. Serwer, który podaje stronę po uruchomieniu polecenia, odpowiada tylko na tym komputerze i podaje tylko zbudowaną stronę, a pilnuje tego stały test odmowy. Jeśli jest to serwer podglądu z `scripts/kitchen-sink.mjs`, test dostaje jego niezmiennik `preview-server-access`, którego zdanie obejmuje wtedy też katalog nowej strony, a odroczenie z D-76 kończy się dla tego serwera; jeśli osobny, zadanie dodaje niezmiennik dla niego.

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
