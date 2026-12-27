You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are an agent of the foundation step: you write the foundation entries of the plan's *Foundation entries* that the section below names, before any code. Your stage is named by `.the-way/task-cycle/skill/foundation_step.md` — read it whole, and the `SKILL.md` of an element when you write an entry of it. Method of making the change and reporting: `.the-way/task-cycle/change/SKILL.md`; you take none of the rows of its table of variants.
- Boundary: slice 2 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/foundation-1-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/foundation-1/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 2 — the entries whose content changes

- **Goal:** The decisions of Foundation entries, rows 1-7 and Foundation entries, rows 9-15 say what the task settles, each through the method of the skill `record-decision`, as a revision of the entry that stands. What each says: D-306, the opened line of a condition also holds the switch of the direction, under the list of conditions and above the number and the target, a change of direction keeps both, and a condition freshly picked starts in today's direction, „Zapas” and „Wolne miejsca w plecaku” in „poniżej”; D-491, a single condition is reversed and a bracket is not; D-376, „co najmniej” holds from the number up for every condition with a number, both directions are false where there is nothing to ask about (the opponent's health outside combat, nature energy of a character that has none, the time to a possible attack during a fight), on a map with no attacks „Czas do możliwej napaści co najmniej N” holds, no burning campfire is 0 minutes, „Zapas” takes 0 to 50 from 8, and „Wolne miejsca w plecaku” takes 0 to 50 in steps of 1 from 1, below 1 being a full backpack; D-121 and D-143, the events of the task's points 4, 5 and 6; D-128, one thing may be revealed by more than one event, the first that happens; D-305, the first reason holds for every condition and its opposite, with different numbers too; D-423, the one condition „Zapas” with Patyk and 8 in both directions; D-151, D-290, D-459, D-345 and D-288 as the task's section „Decisions in play” says, D-459 adding that „zajęte” holds only when every slot of the place is taken; D-549, a successor of a condition may carry a direction. The names and directions are those of the table of the task's point 1: „Zapas poniżej” and „Mam co najmniej” are the one condition „Zapas”, „Zostało mniej niż — ognisko” is „Czas palenia ogniska”, „Z dala od — ognisko” is „Ognisko tutaj” in the direction „nie ma”, „Puste” is „Miejsce wyposażenia” in the direction „puste”, „Przeciwnik ma poniżej” is „Zdrowie przeciwnika”, „Napaść możliwa za mniej niż” is „Czas do możliwej napaści”; the others lose their direction word where the condition itself is meant, and keep it, as „Zapas poniżej 8 szt. · Patyk”, where a sentence of the game is quoted. Many tests quote these entries, a quotation being words from the beginning of a binding sentence on, so a sentence that stays true keeps its words to the letter, a sentence that gains something gains it at its end or in a new sentence after it, and only a sentence that names a condition by a name that goes is reworded. The foundation check then still reports quotations of old sentences in tests. Slice 4 puts right `tests/sim/attack-possible.test.mjs`, `tests/sim/combat.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/conditions.test.mjs`, `tests/sim/encounters.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/flint.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/gear-condition.test.mjs`; Slice 5 `tests/balance/craftsman-start.test.mjs`, `tests/sim/craftsman-run.test.mjs`, `tests/sim/judging.test.mjs`, `tests/sim/spells-actions.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/gear-combat.test.mjs`, `tests/sim/gear-state.test.mjs`, `tests/sim/held-items.test.mjs`, `tests/sim/extraction.test.mjs`, `tests/sim/action-targets.test.mjs`; Slice 6 `tests/view/spells-pick.test.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/held-items-bar.test.mjs`, `tests/view/item-badges.test.mjs`, `tests/view/world-goods.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/world-area.test.mjs`; Slice 14 `tests/sim/rule-conditions.test.mjs` and `tests/sim/rule-faults.test.mjs`; Slice 15 `tests/sim/rule-signs.test.mjs`; Slice 17 `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/gear-rule-panel.test.mjs` and `tests/view/item-at-least-editor.test.mjs`; Slice 20 `tests/sim/rule-pick-data.test.mjs`; Slice 21 `tests/sim/data.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/item-at-least.test.mjs` and `tests/sim/extraction-discovery.test.mjs`.
- **Change:** `foundations/decisions.md`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-73` To do ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:150-184` Decisions in play and Settlements to record ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` ·
  `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` ·
  `.the-way/elements/common/rules.md` ·
  `.the-way/elements/common/way_of_working.md` ·
  `foundations/decisions.md:11834-11855` D-306 ·
  `foundations/decisions.md:9975-10005` D-491 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:9385-9443` D-128 ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:8085-8105` D-151 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/decisions.md:15276-15289` D-459 ·
  `foundations/decisions.md:13775-13795` D-345 ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:11246-11308` D-288
- **Model:** same — fourteen entries that other entries and quotations rest on are reworded together
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`, whose remaining errors are only quotations in the test files the Goal names.
- **Depends on:** Foundation entries, rows 1-7 · Foundation entries, rows 9-15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Warunek nazywa to, co sprawdza, a kierunek („poniżej / co najmniej”) wybiera przełącznik pod nim. — D-306
- Settlements to record, row 2 — Odwraca się pojedynczy warunek, nie cały nawias. — D-491
- Settlements to record, row 3 — Gdy nie ma o co pytać, niespełnione są oba kierunki; na mapie bez napaści „Czas do możliwej napaści co najmniej N” jest spełniony. — D-376
- Settlements to record, row 4 — Pełny plecak zapisuje się jako „Wolne miejsca w plecaku poniżej 1”, a nie osobnym warunkiem „pełny”. — D-376
- Settlements to record, row 5 — „Wolne miejsca w plecaku” przychodzi z pierwszym pełnym plecakiem, razem z „Wyrzuć”. — D-121
- Settlements to record, row 6 — „Zdrowie” odsłania pierwszy mech albo pierwsza napaść, co nastąpi wcześniej, więc jedną rzecz może odsłaniać więcej niż jedno zdarzenie. — D-128
- Settlements to record, row 7 — Znak „!” łapie każdy warunek połączony ze swoim przeciwieństwem, gdy obu nie da się spełnić naraz, także przy różnych liczbach. — D-305
- Settlements to record, row 8 — „Zapas poniżej” i „Mam co najmniej” są jednym warunkiem „Zapas”, znanym od pierwszej eksploracji, który w obu kierunkach zaczyna od 8. — D-423

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-306 — the switch of the direction in the pick of a condition — D-306
- Foundation entries, row 2 — D-491 — a single condition is reversed, not a bracket — D-491
- Foundation entries, row 3 — D-376 — both directions of every number, nothing to ask about, „Zapas” and „Wolne miejsca w plecaku” — D-376
- Foundation entries, row 4 — D-121 — what the first exploration, the first moss and the first full backpack bring — D-121
- Foundation entries, row 5 — D-128 — more than one event may reveal one thing, the first that happens — D-128
- Foundation entries, row 6 — D-305 — the mark „!” at every condition and its opposite — D-305
- Foundation entries, row 7 — D-423 — one condition „Zapas” starting with Patyk and 8 — D-423
- Foundation entries, row 9 — D-151 — the opponent's health outside combat false in both directions — D-151
- Foundation entries, row 10 — D-143 — „Zdrowie” with the first attack only where no moss brought it — D-143
- Foundation entries, row 11 — D-290 — the conditions of the four groups under their new names — D-290
- Foundation entries, row 12 — D-459 — „Miejsce wyposażenia” empty or taken — D-459
- Foundation entries, row 13 — D-345 — the example of a discovery's entry — D-345
- Foundation entries, row 14 — D-549 — a successor of a condition may carry a direction — D-549
- Foundation entries, row 15 — D-288 — the opened line of a condition holds the switch, and the names in its examples — D-288

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-306: `foundations/decisions.md:11834-11856`
- D-491: `foundations/decisions.md:9975-10006`
- D-376: `foundations/decisions.md:9899-9929`
- D-121: `foundations/decisions.md:9144-9216`
- D-128: `foundations/decisions.md:9385-9444`
- D-305: `foundations/decisions.md:11526-11594`
- D-423: `foundations/decisions.md:11595-11612`
- D-151: `foundations/decisions.md:8085-8106`
- D-143: `foundations/decisions.md:7818-7848`
- D-290: `foundations/decisions.md:11737-11763`
- D-459: `foundations/decisions.md:15276-15290`
- D-345: `foundations/decisions.md:13775-13796`
- D-549: `foundations/decisions.md:4634-4649`
- D-288: `foundations/decisions.md:11246-11309`

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
