# Handoff: executor of slice 7, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-7/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-7-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 7 — The words of an explanation

- **Goal:** A new pure module of the browser view, `src/browser/view/rule-fault-words.ts`, writes the explanation of a fault that `src/browser/sim/rule-faults.ts` gives (Slice 3: contradictory with the pair, its numbers and where each stands; covered with the covering rule; threshold with the item, the needed number, what needs it and the written number of the gathering rule), with the name of the character of the map run in the nominative and no word that changes with a sex (D-530). The sentences are those of the task's To do 4, word for word, with the player's numbers:
  - threshold, action: „Ta reguła nigdy nie ruszy. Ognisko wymaga 6 patyków, a {imię} przestaje je zbierać, gdy ma 4.”; the subject is the thing made („Sznur wymaga 3 włókien”), „Zapalenie ogniska wymaga 2 patyków” for lighting it, with the flint too, and „Łatanie wymaga 2 włókien”, „Naprawa wymaga…” and the like for an action that mends, where the task gives no wording; a thing whose `gender` is `plural` takes „wymagają” („Nogawice z włókna wymagają 6 włókien”);
  - threshold, condition: „Ta reguła nigdy nie ruszy. Czeka na 6 patyków, a {imię} przestaje je zbierać, gdy ma 4.”, and with the condition in the group „Jej grupa czeka na 6 patyków, a…” after the same first sentence;
  - covered: „Do tej reguły postać nie dojdzie. Wyżej stoi „Zawsze → Wędruj”, a wędrować można prawie zawsze.”, and with another condition „Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.”, the quotation as the row of that rule writes it; where the rule is „Zawsze” and its group not, the group's condition; where both have another, both joined by „i”;
  - contradictory: „Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.”; „Ta reguła nigdy nie ruszy. Jej grupa działa przy zapasie patyków poniżej 4, a reguła czeka na co najmniej 6.”; „Ta reguła nigdy nie ruszy. Jej grupa czeka na co najmniej 6 patyków, a reguła działa przy zapasie poniżej 4.”; „Ta reguła nigdy nie ruszy. W warunku jej grupy zapas patyków nie może być naraz poniżej 4 i co najmniej 6.”
  The number inflects the name: „czeka na 3 patyki”, „czeka na 6 patyków”, „wymaga 3 patyków”, from `plural` and `accusative` of the item, through `counted-name.ts` where it serves. The module also gives the words a reader of the screen hears at the mark, „Dlaczego ta reguła nie ruszy”, and at the mark of a folded group, „Dlaczego reguła tej grupy nie ruszy”. The failing test of each sentence comes first.
- **Change:** `src/browser/view/rule-fault-words.ts` · `tests/view/rule-fault-words.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:48-58` To do 4 · Foundation entries, row 1 · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-520` AI in tests to Where in code · `foundations/decisions.md:15578-15592` D-530 · `foundations/decisions.md:11110-11173` D-288 · `foundations/invariants.md:1277-1285` cross-part-imports · `foundations/part_map.md:1-60` browser-view and simulation · src/browser/sim/rule-faults.ts, made by Slice 3, whole · `src/browser/sim/data/items.ts` · `src/browser/sim/data/actions.ts` · `src/browser/view/rule-sentence.ts` · `src/browser/view/counted-name.ts` · `src/browser/sim/element-words.ts` · `tests/view/counted-name.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/view/rule-fault-words.test.mjs tests/view/counted-name.test.mjs tests/view/condition-lines.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, row 1


## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- `npm run build` and `npm run typecheck` run directly when at least 5 GB of memory are free. tests/quality, npm ci, stryker and larger batches of tests run in the background through the machine-wide queue: `python the heavy-command queue script of the main checkout -- <command>` (it runs up to three at a time, in order of arrival, and returns the command's exit code). A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
