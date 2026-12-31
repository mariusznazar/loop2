# Handoff: executor-16 (Slice 16)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`; the base of your slice is the branch head when you start
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`
- Your variant of that method: a slice, or the retry of a slice
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what your Read names; do not read either whole). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-16-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-16/`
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

### Slice 16 — the chronicle tells the round with both reactions

- **Goal:** The paragraph of a fight reads the new rounds. Before them it gives the creature's health, its whole sequence with the kind of each blow, and one sentence on its defence: that a wolf dodges a weapon and a kick, that a bear gives a blow back, that a fox does not defend, in words the data of the creature hold; it stands also in the pause at the first attack. In each round it gives the announcement in the words of the move, with that the creature is ready to defend where it is; the character's action; the creature's reaction, a dodge, a failed dodge or a counterattack with its damage; the creature's blow; and the character's defence: the blow missed, „Unik się nie udał”, or „Brak sił na unik”, never one for the other. A kick that took the creature's stamina and a creature that lies after „Podcięcie” are told. A lost turn reads „{zwierzę} traci turę”; „gaśnie” of the fire stays, and the sentences on the frost and on getting up go. The record of a round (`CombatExchange` in `src/browser/sim/types.ts`) holds: `announced`, the place of the announced blow in the creature's sequence, null in a round the creature loses; `defends`, whether the creature had the stamina for a defence at the announcement; the character's action with `missed` where the creature dodged it and `reaction`: null, a dodge with `avoided`, a counterattack with its damage and the character's health after it, or `drained` where the action only took the creature's stamina; the creature's part as a blow with `defence`, or as a lost turn; `defence` is null, or the rule that defended with `avoided`, the damage of „Kontra” and the creature's health, or `noStrength` where a rule with „Odskocz” held and the character's resource did not reach its cost; and `strengths`, the character's resource and the creature's stamina (null for a creature without a defence) after the character's turn, after the creature's turn and after the return at the end of the round. `src/browser/view/combat-line.ts` reads neither `characterFirst` nor `rules` of the creatures any more. The walk plays a fight with each animal in both layouts, in the chronicle and in the window of the end of a map run, from a state composed for it and not reloaded in the fight: a saved fight of the new form loads only from Slice 18 on.
- **Change:** `src/browser/view/combat-line.ts` · `src/browser/sim/data/creatures.ts` · `tests/view/combat-line.test.mjs` · `tests/view/combat-line-powers.test.mjs` · `tests/view/combat-line-spells.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/types.ts:300-445` the record of a fight · `.runs/task-cycles/walka-z-zapowiedzia/task.md:67-67` To do, item 9 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:74-74` To do, item 16 · `.claude/skills/loop2-play/SKILL.md:70-114` Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-464` Compose a game state · Foundation entries, rows 6, 12 and 39
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** none
- **Checks:** written first, failing: `tests/view/combat-line.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/combat-line.test.mjs tests/view/combat-line-powers.test.mjs tests/view/combat-line-spells.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop; one browser at a time, headless, with at least 6 GB free, for the walk of the Goal
- **Depends on:** Slice 9 · Slice 44 · Foundation entries, rows 6, 12 and 39

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. — see the line of the Foundation entries row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-140, a round is an announcement and two turns, each with the other side's reaction, which takes no turn of its own; the sentences on lost turns and on burning stay, and a creature that loses its turn neither defends nor attacks; „Załóż” takes the character's turn — D-140
- Foundation entries, row 12 — D-147, the paragraph gives before the turns the sequence of blows and one sentence on the defence, and in each round the announcement, the action, the creature's reaction, its blow and the character's defence; „Unik się nie udał” and „Brak sił na unik” are told apart — D-147
- Foundation entries, row 39 — „round of a fight”, an announcement and two turns, and „combat turn”, one side's action with the other side's reaction — no entry

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:67-67`

9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:74-74`

16. Kronika przed walką podaje ciąg ciosów i jedno zdanie o obronie. W rundzie podaje zapowiedź, czynność postaci, reakcję zwierzęcia, cios zwierzęcia i obronę postaci. Odróżnia „Unik się nie udał” od „Brak sił na unik”.
