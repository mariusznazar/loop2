# Handoff — the reviewer of slice 6 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report.

## What you review
- Slice **6** of the plan, by `review-change` (`.the-way/task-cycle/review/SKILL.md`, read it whole; read `.the-way/task-cycle/review/fix.md` only if this is the review of a fix, which the dispatch message says). You did not make the change. You are read-only: you change no tracked file and make no commit.
- The range: base `c0ecb393`, head `f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893`: compute the diff yourself, `git diff c0ecb393..f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893` and `git log c0ecb393..f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893`; confirm that `git rev-parse HEAD` is `f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893` (on a mismatch, ask the orchestrator which range to review). The worktree: `the task's worktree` (branch `task/czary-maga`); pinned the-way: its `.the-way` (`45802dc2`).
- The executor's report, a set of claims to verify, not evidence: `.runs/task-cycles/czary-maga/reports/executor-6-report.md`.
- Trust boundary: **yes** for this change (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`): where your slice touches one of those files, check crafted input at that boundary. No irreversible operation.
- Your report: `.runs/task-cycles/czary-maga/reports/review-6-report.md`; its **first line is `PASS <head sha>` or `FAIL <head sha>`** (or `questions`). Findings graded as the method gives, each with the file and line, the evidence, and (for a blocking finding) the mark `Contradiction: yes|no` of a contradiction with the settlements of the task. The report is the input of the cycle's scripts: name begins with the role; if the harness refuses the write, return the report whole as your answer. Return to the orchestrator its first line, its path and a one-line result of the checks you ran.
- Your directory for working copies: `.runs/review-6/`.
- `cycle.md` and other files of the record directory are not yours to read, except those this handoff names.
- Never run the product's full gate (`npm test`, or `python -B scripts/test.py` with no file); run the focused checks you need: `npm run build` then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`. The worktree's `node_modules` is a junction to the main checkout's; never remove it recursively.

## Working copies (word for word from the process)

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


The selection your executor got follows; you judge the slice against it and against the foundation entries the change itself writes. Read the guideline files whole.

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 6 — the reader of previous programs reads documents of version 15

- **Goal:** (Added by the orchestrator, after the review of slice 5: this slice also repairs `tests/sim/team.test.mjs` and `tests/sim/tree-entry.test.mjs`, which fail since slice 1's data — the first chill and the first exploration now reveal the spells with their trees — by the same minimal edits slice 1 gave `actions.test.mjs` and `repertoire.test.mjs`; their cause lies in rows 15 and 1 of the task; they stand in this slice's *Change* and *Checks*.) `src/browser/sim/previous-programs.ts` reads documents of every version from 1 up to the game's current one, now 15 (D-401 unchanged), and its tests hold version 15 as the current one and version 14 among the earlier ones, so `tests/sim/previous-programs.test.mjs`, which slice 5 left failing, passes again; nothing else of the reader changes.
- **Change:** `tests/sim/previous-programs.test.mjs` · `src/browser/sim/previous-programs.ts` · `tests/sim/team.test.mjs` · `tests/sim/tree-entry.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:39-39` To do · `foundations/decisions.md:4320-4338` D-401 · `foundations/decisions.md:3918-3970` D-206 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · `foundations/part_map.md:34-65` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/previous-programs.ts`
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/view/previous-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `node scripts/test-node-file.mjs tests/sim/team.test.mjs` (failing on this slice's base, passing after) · `node scripts/test-node-file.mjs tests/sim/tree-entry.test.mjs` (failing on this slice's base, passing after)
- **Depends on:** Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Mag ma poza Płomykiem pięć drzew czarów: „Rzucanie czaru Otulina” (progi 5 · 15 · 35; „Dłuższa otulina” +20 minut Otuliny na stopień, ceny 1 · 1; „Tańsza otulina” −5 energii natury na stopień, ceny 1 · 1; „Druga skóra”, cena 3), „Rzucanie czaru Iskra” (10 · 30 · 70; „Mocniejsza iskra” +2 obrażenia Iskry na stopień, ceny 1 · 1 · 1; „Rozbłysk”, cena 3), „Rzucanie czaru Podmuch” (5 · 15 · 30; „Zawierucha”, cena 3), „Rzucanie czaru Wyczucie” (10 · 30 · 70; „Dalsze wyczucie” +1 krok promienia, ceny 1 · 2; „Szersze wyczucie” +1 kafelek naraz, ceny 1 · 2) i „Rzucanie czaru Odnowa” (5 · 15 · 35; „Głębsza odnowa” +2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). — D-379
- row 15 — „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi razem ze swoim drzewem. — D-121 and D-143


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:39-39` To do

```text
12. Wersja kształtu zapisanego stanu gry rośnie o jeden, gdy zmiana dokłada do stanu gry coś, co trzeba zapisać, na przykład Otulinę z jej minutami albo ciosami „Drugiej skóry”, ucieczkę Podmuchem, po której karencja jest połowiczna, stracone tury i nowy wynik w zapisie ostatniego starcia, albo gdy zapis z odkrytą już czynnością nie dostałby nowego drzewa (D-195, D-206; `guidelines/coding-saved-game.md`), tak jak w zadaniu 6.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-401 — `foundations/decisions.md:4320-4338`
- D-206 — `foundations/decisions.md:3918-3970`

Invariants (`foundations/invariants.md`):

- `save-version` — `foundations/invariants.md:1048-1057`
- `previous-save-programs-reader` — `foundations/invariants.md:1378-1387`

Other ranges:

- `foundations/part_map.md:34-65` simulation

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names



## Every file you change — read it whole before you change it

- `tests/sim/previous-programs.test.mjs`
- `src/browser/sim/previous-programs.ts`
- `tests/sim/team.test.mjs`
- `tests/sim/tree-entry.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- The review of slice 5 found the three new test files missing from the mutation tool's list; the fix is in `c0ecb393` (`stryker.config.json`): your slice adds no test file to the gate except as the plan says; a test file you create goes into that list too (`tap.testFiles`, alphabetical place) if it is under `tests/sim/`.
- `tests/sim/team.test.mjs` and `tests/sim/tree-entry.test.mjs` fail since slice 1's data (the first chill and the first exploration now reveal the spells with their trees); the orchestrator gave them to this slice (the plan's *Goal* of slice 6 says so); the cause lies in rows 15 and 1 of the task: minimal edits, as slice 1 gave `actions.test.mjs` and `repertoire.test.mjs`.


## What you return
The report as the method gives it (checks you ran with command and exit code, reaches, working copies and their removal, **Unread material:** and **Searches not found or unclear:**, each or `none`).

