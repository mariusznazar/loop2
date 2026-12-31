# Handoff: executor-45 (Slice 45)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-45-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-45/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The foundation entries of the task are written (commits `852e6852b` and, for the reactions, `35f5c3f51`: D-1260 to D-1264 among them; report `.runs/task-cycles/walka-z-zapowiedzia/reports/foundation-2-report.md` gives each entry by its row of the plan's table). task.md holds two descriptions; its head says which binds.
- Where your section names the walk, walk it as `.the-way/task-cycle/change/walkthrough.md` gives; the limits on tests below do not hold back the walk.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 45 — the tests of the simulation that play or name the changed maps know their animals

- **Goal:** The tests of the simulation that play an attack on Las — głębiej or Las — jar, or name their attacker, say the fox and the wolf of Slice 39 and the numbers of Slice 9: where a case needs a wolf and any map does, it takes Las — wataha, and where it is about the map, it takes the new animal. `tests/sim/rule-faults.test.mjs` needs a map whose creature drops the item of the case, and the fox drops nothing. `tests/sim/attack-possible.test.mjs` holds „Odskocz” as the action of the character's turn, which it is no more, and takes „Uderz” or „Kopnij” there; `tests/sim/otulina.test.mjs` takes a fight the character lives through. No code of the product changes; a test that fails for another reason is reported to the orchestrator. Two cases of `tests/sim/fight-turns.test.mjs` fail since the fox attacks on Las — głębiej; they pass here (found by the merge of variables in functions).
- **Change:** `tests/sim/attack-possible.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `tests/sim/encounter-turns.test.mjs` · `tests/sim/otulina.test.mjs` · `tests/sim/rule-faults.test.mjs` · `tests/sim/spells-discovery.test.mjs` · `tests/sim/understanding-order.test.mjs` · `tests/sim/fight-turns.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/maps.ts:290-380` Las — głębiej and Las — wataha · `src/browser/sim/data/creatures.ts` · `tests/sim/attack-fixture.mjs` · `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83` To do, item 21 · Foundation entries, rows 7 and 34
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** seen failing first: the files of *Change*; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/attack-possible.test.mjs tests/sim/catalog-loot-weapons.test.mjs tests/sim/encounter-turns.test.mjs tests/sim/otulina.test.mjs tests/sim/rule-faults.test.mjs tests/sim/spells-discovery.test.mjs tests/sim/understanding-order.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Slice 39 · Foundation entries, rows 7 and 34

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. — see the line of the Foundation entries row that names this row
- Settlements to record, row 6 — Na Las — głębiej napada lis, a na Las — jar wilk. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-1240, a move is an ordinary or a strong blow and no guard; the numbers of the three creatures and the defence of each: the fox none, the wolf a dodge, the bear a counterattack; the fox is the easiest and the bear the hardest — D-1240
- Foundation entries, row 34 — D-388, a fox attacks on Las — głębiej and its rungs and a wolf on Las — jar and its rungs — D-388

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:79-83`

21. Lis jest pierwszym i najłatwiejszym napastnikiem, potem wilk i niedźwiedź:
    - na Las — głębiej I–IV napada lis zamiast wilka, z dzisiejszą częstością; cele i zdania tych map mówią o lisach, a ich liczba zostaje;
    - na Las — jar I–III napada wilk zamiast lisa i przychodzi częściej, żeby jar został trudniejszy od watahy, która go otwiera: 0,024 na minutę i 60 minut spokoju, potem 0,028 i 50, potem 0,032 i 45; cele i zdania tych map mówią o wilkach, a ich liczba zostaje;
    - częstość napaści, spokój i mróz na tych siedmiu mapach są punktem startu: strojenie poprawia je tak, żeby każda była trudniejsza od mapy, która ją otwiera (D-448); przed scaleniem przechodzą krótkie sprawdzenie zmienionych map z `AGENTS.md`;
    - pozostałe mapy zostają przy swoim zwierzęciu; łup zwierząt się nie zmienia, więc lis dalej nic nie zostawia.
