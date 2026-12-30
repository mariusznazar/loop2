# Handoff — executor of slice 2

Stage: make one slice of the planned route. Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Boundary: this slice only, committed; no other slice and no foundation entry.

## Delegation and limits (all agents of this cycle)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never present an answer as that person's approval. Send questions back to the orchestrator; never ask the human.

- Worktree (work only here; run every command from its root; never `cd` to the main checkout): `the task's worktree`
- Process root: `.the-way`. You have no skill tool: read every method as a file. Never substitute a global skill.
- Another session works in parallel in another worktree of this repository; do not touch other worktrees. Never use bare `git stash`.
- Write all texts of the product (comments, identifiers, commit messages) in English; strings the game shows and the foundation's entries follow the repository's own convention. Commit by explicit paths, never `git add -A`.
- New decisions are numbered from D-1160 up to D-1179. Do not raise the version of the saved game state.
- Do not run the whole `tests/sim` or `tests/view` directories locally, only named files; never run the full gate (`npm test`) locally. All tests run later on GitHub.
- Before any test or build, check that at least 5 GB of memory is free; run tests in at most 2 processes; wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A probe that breaks code on purpose runs only with the test meant to catch it.
- The files of the cycle's record directory (`cycle.md`, other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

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

The report file named below is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the whole report as your answer.

Your directory for working copies: `.runs/executor-2/`.

## Your section of the plan, word for word

### Slice 2 — the journey world's state, its way and its size

- **Goal:** Read also, whole, `src/browser/sim/journey-tiles.ts` and `src/browser/sim/data/lands.ts`, which slice 1 creates and so *Read* cannot name. On the tiles of slice 1 (a module that gives for a journey's seed and a hex its tile, with land, temperature and resources with stock and minutes of renewal, the camp at the origin without resources; the lands' data holding 5 minutes to enter a tile) there stands a world of a journey: the camp revealed from the start, revealing a tile, taking pieces from a revealed tile, and renewal as *To do* 8 says (one piece in each minute of the journey that is a whole multiple of the resource's time on that tile, up to the stock it came into being with; every resource renews). Its saved form, a value of JSON, holds the seed, the list of revealed tiles and the state of those tiles alone that miss a piece not yet renewed, compact enough for *To do* 12; reading it back gives the same world, which renews on alike. A search in a second new module gives the way as *To do* 9 and 10 say: to the camp or to the nearest revealed tile holding at least one piece of a resource, over unrevealed tiles too, with the tile, the minutes and the first step; 0 minutes with the character's own tile as the step where it stands on the goal; no result where there is no goal; a tie, the first step included, to the smaller r coordinate and then the smaller column, whatever the order of discovery. It takes the minutes of a step from the data and no character skill. A test measures the saved form as *To do* 12 says (the largest size after any stop over 1800 journey minutes on several fixed seeds in both worst cases, at most 16 384 bytes of JSON text) and reports both sizes and the size of the typical case; the slice's report gives the three numbers. The saved game state, its version and its document are not touched. Each new source file gets its line in the file table of the guideline of its kind, status `copy`. No file a map run loads changes. Code outside `data/`, comments aside, names no land, map or resource by its identifier.
- **Change:** `src/browser/sim/journey-world.ts` · `src/browser/sim/journey-paths.ts` · `tests/sim/journey-world.test.mjs` · `tests/sim/journey-paths.test.mjs` · `tests/sim/journey-size.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/swiat-podrozy/task.md:45-57` To do 4 to 12 and acceptance criteria · `.runs/task-cycles/swiat-podrozy/task.md:104-117` Context · Foundation entries, row 4 · Foundation entries, row 6 · Foundation entries, row 8 · Foundation entries, rows 10-11 · Foundation entries, row 14 · `foundations/decisions.md:2934-2956` D-104 · `foundations/decisions.md:4122-4171` D-206 · `foundations/decisions.md:6266-6314` D-22 · `foundations/decisions.md:7555-7577` D-67 · `foundations/decisions.md:9833-9903` D-25, D-26 · `foundations/invariants.md:165-186` map-run-repeatability, simulation-randomness · `foundations/invariants.md:214-246` simulation-isolation, simulation-inputs, content-identifiers · `foundations/part_map.md:37-55` simulation · `foundations/glossary.md:12-24` game minute, map run · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/hex.ts` · `src/browser/sim/world.ts:79-114` renewal of a map run
- **Model:** same — the compact saved form under the 16 KB bound and the tie rule of the way, first step included, leave design to the executor
- **Risk:** none
- **Checks:** write the three tests first and see them fail · `npm test -- tests/sim/journey-world.test.mjs` · `npm test -- tests/sim/journey-paths.test.mjs` · `npm test -- tests/sim/journey-size.test.mjs` · `npm test -- tests/sim/journey-tiles.test.mjs` · `npm test -- tests/sim/simulation-randomness.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm run typecheck` · `npx eslint` and `npx prettier --check` on the changed code files · `node tests/quality/eslint-size-rules.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `git diff --stat b86c3c01cacb63d809c97eec47d8762b6be97f5a -- src/browser/sim` lists new files alone
- **Depends on:** Slice 1 · Foundation entries, row 4 · Foundation entries, row 6 · Foundation entries, row 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Mapa krainy ma się mieścić w granicach tylko tym, co podaje; brak odnawiania na mapie jest dozwolony, a w podróży zasoby zawsze się odnawiają. — D-1164
- Settlements to record, row 6 — Odległość to najmniejsza liczba kroków, a droga w podróży prowadzi też przez kafelki nieodkryte. — D-1166
- Settlements to record, row 8 — Zapis świata podróży trzyma ziarno, odkryte kafelki i stan tylko tych, z których coś ubyło; reszta odtwarza się z ziarna. — D-1168
- Settlements to record, row 10 — Kraina to wzór w danych gry, z którego powstają kafelki podróży, a nie region map na ekranie Mapy, choć zakładka nazywa się tam „Krainy”. — land

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — A map of a land keeps within the bounds only in what it gives; in a journey resources always renew — D-1164
- Foundation entries, row 6 — Distance is the fewest steps and a journey's way also leads over unrevealed tiles — D-1166
- Foundation entries, row 8 — The saved journey world holds the seed, the revealed tiles and the state of those alone that miss something — D-1168
- Foundation entries, row 10 — The term for a land of a journey, apart from a region of maps — land
- Foundation entries, row 11 — What world does a journey go through? — the first sentence, as a description of the world — D-1160
- Foundation entries, row 14 — `journey` — journey

## Current ranges of the foundation entries of your Read (these hold)

- `foundations/decisions.md:16634-16648` D-1160
- `foundations/decisions.md:16696-16710` D-1164
- `foundations/decisions.md:16726-16740` D-1166
- `foundations/decisions.md:16756-16770` D-1168
- `foundations/invariants.md:1628-1637` journey-tiles
- `foundations/invariants.md:176-187` simulation-randomness
- `foundations/glossary.md:443-448` journey
- `foundations/glossary.md:449-454` land
- `foundations/decisions.md:2934-2956` D-104
- `foundations/decisions.md:4122-4171` D-206
- `foundations/decisions.md:6266-6314` D-22
- `foundations/decisions.md:7555-7577` D-67
- `foundations/decisions.md:9833-9872` D-25
- `foundations/decisions.md:9873-9903` D-26
- `foundations/invariants.md:165-175` map-run-repeatability
- `foundations/invariants.md:215-226` simulation-isolation
- `foundations/invariants.md:237-247` content-identifiers

`Foundation entries, rows …` in your section are rows of the plan's table; the identifiers above are the entries written for them (commit 565999711). Rows 2 and 3 have no entry: the lands' data carry them.

## The pairs of examples of the new decisions

A test of this change that holds the sentence of one of D-1160 to D-1168 carries a line `decision:` as `guidelines/testing.md` gives; the pairs below are then removed by a later step, not by you. Name in your report which of these sentences your tests hold, with the test and the pair.

## Pairs of examples (word for word, D-1160 to D-1168)

Each entry reads that no invariant and no test checks it (D-1168: that none checks what the saved form holds) and carries a pair until a test of this change holds the sentence. The slices' tests carry the `decision:` lines; the return step removes what they hold. A pair that stays makes its entry `the cycle's` and is quoted under it in the request.

- D-1160 complies: "a tile of a journey's world made when it is first asked for, at any distance from the camp"; violates: "a journey's world with a width and a height, or one laid out whole before the first game minute"
- D-1161 complies: "a resource's stock raised on a map of Las together with the bounds of Las in the lands' data"; violates: "a map of Las given a temperature outside the bounds of Las; a journey with numbers of Martwa strefa of its own beside the land's"
- D-1162 complies: "a tile far from the camp drawing a lower temperature and a smaller stock of its land than one near it"; violates: "a land that suppresses one more skill far from the camp than near it"
- D-1163 complies: "the land of a patch drawn from the lands that none of the patches it touches has"; violates: "the land of each patch drawn from all the lands, so that two patches of Pustkowie touch"
- D-1164 complies: "a map of Las whose sticks do not renew, its other numbers within the bounds of Las"; violates: "a tile of a journey whose sticks never renew"
- D-1165 complies: "a tile 20 tiles from the camp drawing each number from the middle half of the bounds of its land"; violates: "a tile 60 tiles from the camp with a temperature below the bounds of its land"
- D-1166 complies: "the way to the camp taking the fewest steps, straight over tiles never revealed"; violates: "a way to the camp that goes round over revealed tiles alone"
- D-1167 complies: "the camp tile with no resource, on a seed on which the tiles beside it hold sticks"; violates: "the camp tile drawing its resources as any tile of Las"
- D-1168 complies: "a revealed tile from which nothing is missing saved by its place alone"; violates: "every revealed tile saved with its temperature and resources"

## Output

Commits on the task branch and your report at `.runs/task-cycles/swiat-podrozy/reports/executor-2-report.md`.
