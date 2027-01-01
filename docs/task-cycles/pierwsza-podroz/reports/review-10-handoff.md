# Handoff — slice 10 (reviewer)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval. Read-only: commit nothing, push nothing.

- You make: the review of one slice — Slice 10, whose *Risk* names a trust boundary.
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`). Read it whole.
- Range: base 6e0a56cf2, head d5bb31e63. Read it with `git diff 6e0a56cf2..d5bb31e63`. The task worktree (the task's worktree) has moved on by later merges, so the head you were given is in its history and is not its HEAD; this is expected, ask nothing about it. To run a check on the reviewed state, make a detached worktree at the head in .runs/review-10/ with a `node_modules` junction to the task worktree's `node_modules`, and remove the junction with `cmd /c rmdir` before the worktree; never delete recursively through it.
- Executor's report (claims to verify): docs/task-cycles/pierwsza-podroz/reports/executor-10-report.md
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. Plan: docs/task-cycles/pierwsza-podroz/plan.md.
- Also: none
- Report: docs/task-cycles/pierwsza-podroz/reports/review-10-report.md; its first line is PASS or FAIL.
- Limits of this computer: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view`; 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); larger packs only through `python .runs/heavy/heavy.py -- <command>`. No browser.

The selection below is the one the executor got; lines about its own worktree and commits do not apply to you.

## Your section of the plan

### Slice 10 — The menu bar leads back to the journey

- **Goal:** The bar holds „Wróć do podróży · {kraina} · minuta {m}” on every screen but that of the journey, after „Wróć do przejścia · …”, which stays first; on the screen of one of the two the link to the other stays. In the phone layout each has a row of its own. The place a screen reports gets a second field for it, left out where no journey stands, so that the field of today keeps its shape. `returnToRunEntry` takes the map run by `mapRun`. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/screen-address.ts` ·
  `src/browser/view/screen-registry.ts` ·
  `src/browser/view/page-places.ts` ·
  `src/browser/view/menu-bar.tsx` ·
  `src/browser/styles.css` ·
  `tests/view/journey-links.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/styles.css:76-130` the menu bar ·
  `src/browser/styles.css:305-346` the shell in the phone layout ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  Foundation entries, row 4
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** trust boundary — `screen-address.ts`, which reads the page address
- **Checks:** `npm test -- tests/view/journey-links.test.mjs` ·
  `npm test -- tests/view/menu-bar.test.mjs` ·
  `npm test -- tests/view/menu-bar-look.test.mjs` ·
  `npm test -- tests/view/screen-registry.test.mjs`
- **Depends on:** Slice 9 · row 4 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 11–23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Do podróży prowadzi z każdego ekranu własny odnośnik w górnym pasku, obok odnośnika do przejścia mapy, a linia postaci mówi krainę i minutę podróży. — D-1472, D-505, with D-280 and D-447 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-1472, D-505, with D-280 and D-447 — D-1472 — D-1472, D-505, with D-280 and D-447 (entry)

## Passages of the task that your section names

task.md lines 72-75:

11. **Podróż na innych ekranach.**
    - Karta postaci w Siedzibie i ekran Postać mówią „Podróż: {kraina} · minuta {m}”, a po końcu dodają „ · postać zginęła” albo „ · postać wróciła”. „Podejrzyj podróż” na karcie prowadzi na jej ekran. Ramka, kropka i brak „Wybierz mapę →” są takie jak przy przejściu mapy.
    - W górnym pasku poza ekranem podróży stoi „Wróć do podróży · {kraina} · minuta {m}”, osobno od „Wróć do przejścia · …”, które stoi pierwsze. Na ekranie jednego z nich zostaje odnośnik do drugiego. Na telefonie każdy ma własny wiersz.
    - Po zalogowaniu i wczytaniu gry otwiera się przejście mapy, jeśli jest, a gdy jest sama podróż, jej ekran: trwająca w pauzie, skończona z oknem końca.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-280: foundations/decisions.md:4864-4960
- D-447: foundations/decisions.md:5276-5298
- D-505: foundations/decisions.md:13489-13502
- D-1472: foundations/decisions.md:17691-17707
