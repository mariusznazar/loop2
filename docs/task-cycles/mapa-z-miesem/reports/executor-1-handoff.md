# Handoff — executor of Slice 1

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 2b14793523a37272d1a3ed483aecd505087b17ef.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-1-report.md`
- Your directory for working copies: `.runs/executor-1/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 1 — one word for all those fed, and the tests quote the changed decisions

- **Goal:** Three things. (1) Before any other line changes, a new test `tests/sim/fed-program-kept.test.mjs` plays „Las — rozstaje” from a few written seeds with a program that holds the action `walkToWanderers` and the condition `fedSatietyBelow` (`forestCrossroadsSoups` is one) and holds the outcome, the minutes and the satiety of both fed as expected values, taken from the code as it stands on the base; it stays green through the whole change and proves the last of the *Acceptance criteria*. (2) Every line `decision:` of the tests that quotes a sentence which the writing of the *Foundation entries* changed quotes it as it stands now: the agent finds them with the foundation check, writes a replacement script in its own working directory that changes these comment lines alone, runs it once and edits none by hand. (3) The action `walkToWanderers` reads „Idź — podopieczni”, its status „Idzie do podopiecznych”, its description „Idzie do podopiecznych na mapie.”; the condition `fedSatietyBelow` reads „Sytość podopiecznych”, its description „Porównuje najniższą sytość podopiecznych z liczbą.”; „Nakarm” reads „Podaje porcję jedzenia temu z podopiecznych, kto ma najniższą sytość.”; the two reasons read „nie ma tu podopiecznych” and „już przy podopiecznych” and are the same on every map. No identifier changes, so saved programs stay as they are. The words and the icon of those on one map come from a table by group, `FED_GROUPS` in `fed-people.ts`, with a row `wanderers` (today's words) and a row `lynxes`: name „rysie”, icon `lynx`, counted 1 ryś, 2 rysie, 5 rysiów, the word of being fed „najedzone” (wanderers „najedzeni”) and the genitive „najedzonych rysiów” (wanderers „najedzonych wędrowców”). `FED_GROUP` stays as another name of the row `wanderers` until Slice 8 takes it away, since the view reads it; `icons.test.mjs` asks for the icon of every group. No person is a lynx yet: Slice 3 adds them. Tests that hold the old words of the action, the condition and the two reasons get the new ones; those of the words of „Las — rozstaje” itself stay. This slice leaves failing the case of `tests/view/icons.test.mjs` that looks for the file `lynx.svg`, until Slice 2. The words of the rule panel are looked at in the walk of Slice 17: To do, 5.
- **Change:** `tests/sim/*.test.mjs` · `tests/view/*.test.mjs` · `tests/browser/*.test.mjs` · `tests/balance/*.test.mjs` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/fed-people.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/types.ts`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/fed-condition.test.mjs` · `tests/sim/fed-goal.test.mjs` · `tests/sim/reference-programs.mjs:2445-2520` forestCrossroadsSoups · `tests/view/icons.test.mjs:215-270` the pictures the data name · `.runs/task-cycles/mapa-z-miesem/task.md:41-42` To do, 5 · `.runs/task-cycles/mapa-z-miesem/task.md:56-61` Acceptance criteria · `.runs/task-cycles/mapa-z-miesem/task.md:172-205` Decisions in play · `.runs/task-cycles/mapa-z-miesem/task.md:207-224` Settlements to record · `foundations/decisions.md:7007-7022` D-1090 · `foundations/decisions.md:9896-9907` D-1093 · `foundations/decisions.md:10385-10396` D-1095 · `foundations/decisions.md:10291-10308` D-443 · `foundations/decisions.md:12630-12666` D-290 · `foundations/decisions.md:10231-10260` D-376 · `foundations/decisions.md:12997-13017` D-988 · `foundations/decisions.md:15217-15256` D-318 · `foundations/decisions.md:15729-15758` D-720 · `foundations/decisions.md:4687-4704` D-549 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/invariants.md:296-305` walk-target · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/glossary.md:454-459` those fed · `foundations/glossary.md:223-228` well fed · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 1-27
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first: `tests/sim/fed-program-kept.test.mjs`, green on the code before this slice and after it; then the changed cases of `fed-condition.test.mjs` and `feed.test.mjs`, failing before the words change; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/fed-program-kept.test.mjs`; `npm test -- tests/sim/fed-condition.test.mjs`; `npm test -- tests/sim/feed.test.mjs`; `npm test -- tests/sim/function-fed.test.mjs`; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/view/action-suggestion.test.mjs`; `npm test -- tests/view/rule-picks.test.mjs`; `npm test -- tests/view/rule-pick-view.test.mjs`; `npm test -- tests/view/program-editor.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, with no finding on a quote
- **Depends on:** Foundation entries, rows 1-27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Druga mapa kucharza karmi rysicę z młodym, według tych samych zasad co wędrowców; wilki ich nie atakują. — D-1090
- Settlements to record, row 2 — Dane karmionych mówią, co jedzą: rysie tylko surowe i suszone mięso, po 50 sytości; gulaszu nie. — D-1091
- Settlements to record, row 3 — „Las — wykrot” otwiera „Las — wataha”, a nie pierwsza mapa kucharza. — D-1330
- Settlements to record, row 4 — Cel „Las — wykrot” nie podaje liczby wilków, bo bez nich nie ma mięsa. — D-1330
- Settlements to record, row 5 — Czynność i warunek mają jedno słowo na wszystkich karmionych, „podopieczni”, a napisy jednej mapy nazywają tych, którzy na niej są. — D-1093, D-1095
- Settlements to record, row 6 — Gulasz przez 180 minut gry dodaje 4 obrażenia do „Uderz”, każdą bronią, a nie do rzutu, kopnięcia, kontry ani czarów. — D-1023, D-144
- Settlements to record, row 7 — Pierwsza potrawa mięsna nazywa się „gulasz” i jest z 2 mięs i 1 grzyba. — D-1023
- Settlements to record, row 8 — Karta ostrzega postać, która nie umie oprawiać, przed mapą, na której karmi się tylko tym, co z tuszy; wysłać można. — D-1331
- Settlements to record, row 9 — Przepis na gulasz daje pierwsze ręczne rozwiązanie „Las — wykrot”. — D-1006
- Settlements to record, row 10 — Gulasz w obozie daje samą sytość. — D-1028

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-1090 — D-1090
- Foundation entries, row 2 — 2. D-1091 — D-1091
- Foundation entries, row 3 — 3. New, D-1330: „Las — wykrot” is opened by „Las — wataha” and its goal names no number of wolves — D-1330
- Foundation entries, row 4 — 4. D-1093 — D-1093
- Foundation entries, row 5 — 5. D-1095 — D-1095
- Foundation entries, row 6 — 6. D-1023 — D-1023
- Foundation entries, row 7 — 7. D-144 — D-144
- Foundation entries, row 8 — 8. D-327 — D-327
- Foundation entries, row 9 — 9. D-1006 — D-1006
- Foundation entries, row 10 — 10. D-1028 — D-1028
- Foundation entries, row 11 — 11. D-136 — D-136
- Foundation entries, row 12 — 12. D-466 — D-466
- Foundation entries, row 13 — 13. D-380 — D-380
- Foundation entries, row 14 — 14. D-1094 — D-1094
- Foundation entries, row 15 — 15. D-133 — D-133
- Foundation entries, row 16 — 16. D-302 — D-302
- Foundation entries, row 17 — 17. D-19 — D-19
- Foundation entries, row 18 — 18. D-1027 — D-1027
- Foundation entries, row 19 — 19. D-290 — D-290
- Foundation entries, row 20 — 20. D-376 — D-376
- Foundation entries, row 21 — 21. D-988 — D-988
- Foundation entries, row 22 — 22. D-318 — D-318
- Foundation entries, row 23 — 23. D-720 — D-720
- Foundation entries, row 24 — 24. D-443 — D-443
- Foundation entries, row 25 — 25. D-368 — D-368
- Foundation entries, row 26 — 26. D-450 — D-450
- Foundation entries, row 27 — 27. those fed — the glossary entry "those fed"

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:7013-7031 D-1090
- foundations/decisions.md:9927-9943 D-1093
- foundations/decisions.md:10422-10436 D-1095
- foundations/decisions.md:10328-10346 D-443
- foundations/decisions.md:12669-12706 D-290
- foundations/decisions.md:10266-10296 D-376
- foundations/decisions.md:13038-13059 D-988
- foundations/decisions.md:15279-15319 D-318
- foundations/decisions.md:15791-15821 D-720
- foundations/decisions.md:4687-4705 D-549

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
