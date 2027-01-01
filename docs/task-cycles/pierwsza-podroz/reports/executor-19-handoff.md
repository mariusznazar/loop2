# Handoff — slice 19 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 19.
- Worktree (work from its root and commit there, on its branch): .runs/slice-19
- Base of the slice: 6e0a56cf25f323e234a8e13d33f474f829ee6e8f
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-19-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-19/.runs/executor-19/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 19 — The other screens tell of the journey

- **Goal:** The card of a character in Siedziba and the screen Postać say „Podróż: {kraina} · minuta {m}”, with „ · postać zginęła” or „ · postać wróciła” after the end; „Podejrzyj podróż” on the card leads to the screen of the journey, and the frame, the dot and the missing „Wybierz mapę →” are those of a map run. The tile of that character on a card of sending is dimmed with „Podróż: {kraina}” and the same two endings. The tabs of Postać say „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” and „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”. The simulation's refusal of a change of gear says the same of a journey. A character on a journey is never told of the map run of another character. These screens read the stored state, whose journey stands beside its map run; `mapRun` of `outing.ts` gives the map run. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/character-status.ts` ·
  `src/browser/view/team-lines.ts` ·
  `src/browser/view/send-lines.ts` ·
  `src/browser/view/team-cards.tsx` ·
  `src/browser/view/character-gear.tsx` ·
  `src/browser/view/character-trees.tsx` ·
  `src/browser/sim/gear.ts` ·
  `tests/view/journey-elsewhere.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/sim/gear.ts:30-70` the refusals of a change of gear ·
  `docs/task-cycles/pierwsza-podroz/task.md:55-62` To do 7 ·
  `docs/task-cycles/pierwsza-podroz/task.md:72-75` To do 11 ·
  `docs/task-cycles/pierwsza-podroz/task.md:176-176` Context, PR 332 ·
  Foundation entries, rows 4 and 10
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-elsewhere.test.mjs` ·
  `npm test -- tests/view/team-lines.test.mjs` ·
  `npm test -- tests/view/send-lines.test.mjs` ·
  `npm test -- tests/view/character-gear.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/headquarters-screen.test.mjs` ·
  `npm test -- tests/sim/gear-acts.test.mjs`
- **Depends on:** Slices 4, 9 · rows 4, 10 (Slice 1)
- **Can run beside:** Slices 5, 7, 8, 10–18, 21–23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Do podróży prowadzi z każdego ekranu własny odnośnik w górnym pasku, obok odnośnika do przejścia mapy, a linia postaci mówi krainę i minutę podróży. — D-1472, D-505, with D-280 and D-447 (entry)
- Settlements to record, row 10 — Napisy podróży mówią „w tej krainie”, „w odkrytym świecie” i „podróż” tam, gdzie na mapie stoi „na tej mapie”, „wyprawa” i „przejście”. — D-310, D-172, D-287 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-1472, D-505, with D-280 and D-447 — D-1472 — D-1472, D-505, with D-280 and D-447 (entry)
- Foundation entries, row 10 — D-310, D-172, D-287 — D-310 — D-310, D-172, D-287 (entry)

## Passages of the task that your section names

task.md lines 55-62:

7. **Słowa w podróży.** Napisy, które na mapie mówią o mapie, wyprawie albo przejściu, w podróży mówią o krainie albo podróży, między innymi:
   - powód przy regule „wygaszone w tej krainie”;
   - uwaga przy wyborze rzeczy „leży w odkrytym świecie” albo „nie ma go w odkrytym świecie”;
   - „Zapisany program {nazwa} ma zmiany, których nie ma w tej podróży.” i dalsza część bez zmian;
   - na ekranie Programy „Zmiany tutaj nie dotykają podróży.”, osobno od zdania o przejściu mapy, gdy trwają obie rzeczy;
   - w zakładkach ekranu Postać „Podróż jest niezakończona. Wyposażenie zmienisz po jej zakończeniu.” i „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”.

   Bez zmiany zostają nazwa „Plan wyprawy”, bo to część programu wspólna z mapami, i słowa o rozwiązaniu mapy w zdaniu o wskrzeszeniu.
task.md lines 72-75:

11. **Podróż na innych ekranach.**
    - Karta postaci w Siedzibie i ekran Postać mówią „Podróż: {kraina} · minuta {m}”, a po końcu dodają „ · postać zginęła” albo „ · postać wróciła”. „Podejrzyj podróż” na karcie prowadzi na jej ekran. Ramka, kropka i brak „Wybierz mapę →” są takie jak przy przejściu mapy.
    - W górnym pasku poza ekranem podróży stoi „Wróć do podróży · {kraina} · minuta {m}”, osobno od „Wróć do przejścia · …”, które stoi pierwsze. Na ekranie jednego z nich zostaje odnośnik do drugiego. Na telefonie każdy ma własny wiersz.
    - Po zalogowaniu i wczytaniu gry otwiera się przejście mapy, jeśli jest, a gdy jest sama podróż, jej ekran: trwająca w pauzie, skończona z oknem końca.
task.md lines 176-176:

- Z PR 332 (zapis podróży): Siedziba pokazuje dziś postać będącą w podróży tak, jakby stała na przejściu mapy innej postaci („Przejście: Las — głębiej · minuta 212” i „Podejrzyj wyprawę”). Pierwszy ekran podróży ustala, co tam stoi.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-172: foundations/decisions.md:10617-10635
- D-280: foundations/decisions.md:4864-4960
- D-287: foundations/decisions.md:13759-13824
- D-310: foundations/decisions.md:12924-12969
- D-447: foundations/decisions.md:5276-5298
- D-505: foundations/decisions.md:13489-13502
- D-1472: foundations/decisions.md:17691-17707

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
