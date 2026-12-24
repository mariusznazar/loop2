# Handoff — executor of slice 11

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `fe1b25cc`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-11-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-11/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 11 — the paragraph of a fight tells the power of the weapon

- **Goal:** After the sentence of a blow whose record holds the key `power` (slice 3 brought it to the character's action of a turn: `flame`, `ember` or `frost`, present only where the power acted) the paragraph of a fight writes one sentence: „Płomyk z broni oślepia niedźwiedzia”, „Broń podpala niedźwiedzia”, „Broń mrozi niedźwiedzia”. The creatures' data gain the accusative of the name for it: „wilka”, „niedźwiedzia”, „lisa”. The sentence is read from the record alone; a power that waited is not written, the words of an older paragraph do not change, and the break of a weapon at that blow keeps its own entry of the chronicle after the paragraph. The turns of burning, the lost turn and the ends of an effect keep the sentences they have, so after a frost blow stand „Niedźwiedź grzęźnie w szronie” and „Niedźwiedź otrząsa się ze szronu”, and after the last turn of the ember „Niedźwiedź gaśnie”; the weakened blow shows its smaller number. All in the role `text`. Task 11 adds sentences of its own to `src/browser/view/combat-line.ts`, so the edit is a small local one. The failing test first: the three sentences, a whole paragraph of a frost blow at the bear, and a fight in which the power only waited. This slice's walk, in both layouts, covers also what slice 3 left to it, the paragraph of a fight in To do, point 6: a fight with each of the three weapons.
- **Change:** `src/browser/view/combat-line.ts` · `src/browser/sim/data/creatures.ts` · `tests/view/combat-line-powers.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1846-1888` The screen of a map run · `.runs/task-cycles/zaklinanie/task.md:80-80` To do, point 6 · Foundation entries, rows 2 and 16 · `foundations/decisions.md:7979-8037` D-147 · `foundations/decisions.md:13374-13462` D-340 · `foundations/decisions.md:7604-7617` D-444 · `src/browser/sim/types.ts:225-330` the record of a turn · `tests/view/combat-line-spells.test.mjs` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/combat-line-powers.test.mjs` · `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 10 · Foundation entries, rows 2 and 16

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. — D-791
- Settlements to record, row 5 — Tarczy się nie zaklina. Wybór człowieka. — D-791
- Settlements to record, row 7 — Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. — D-791, D-144
- Settlements to record, row 10 — Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. — D-791
- Settlements to record, row 11 — Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. — D-791
- Settlements to record, row 18 — Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. — D-791
- Settlements to record, row 19 — Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. — D-791

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-791: what the enchantment in a piece gives — the spell's power acting by itself in the hands of any character; the shield left out; one enchantment for good, flame alone giving way; the flame beside the waiting reduction; ember and frost as effects of combat with numbers of their own; the power that acted, not the one that waited; the flame acting at the blow that carries it — D-791
- Foundation entries, row 16 — 16. D-147: the sentence of a weapon's power — D-147

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-147: `foundations/decisions.md:7991-8052`
- D-340: `foundations/decisions.md:13432-13521`
- D-444: `foundations/decisions.md:7614-7628`


## Working copies (word for word from the cycle's skill)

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
