# Handoff — executor of slice 9

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `fbb9262f`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-9-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-9/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 9 — the words of a piece tell its enchantment

- **Goal:** Wherever the numbers of a piece stand — the badge of the main hand on the screen of a map run, the lines, the tiles' names and the pick of the gear on Postać, the tile and the details in the chest — its enchantment follows them after a comma, with no new sign and no new colour: „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „…, żar 5 na turę”, „…, szron”, „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”. The numbers are those the piece holds in its field `enchantment` (slice 2: `kind` and `value`), so a warmth of 90 reads „ciepło 90 min”: the whole time of a map run, not what is left. A piece with none reads as today. One function in `src/browser/view/gear-lines.ts` writes it, inside `pieceNumbers`, from which every one of these places takes its words. The failing test first: the four examples. This slice's walk, in both layouts and at a page area 360 px wide, covers also what slice 2 left to it, the first lines of To do, point 6: an enchanted club in the hand on a map run, an enchanted tunic on Postać, in the pick of a slot and in the chest, with an unenchanted piece of the same kind beside it as a tile of its own.
- **Change:** `src/browser/view/gear-lines.ts` · `tests/view/gear-words.test.mjs` · `tests/view/wearable-words.test.mjs` · `tests/view/hand-piece-words.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1727-1760` The screen Postać · `guidelines/styleguide-browser-view.md:1693-1725` The screen Siedziba · `.runs/task-cycles/zaklinanie/task.md:79-79` To do, point 6 · Foundation entries, rows 2 and 23 · `foundations/decisions.md:15011-15028` D-467 · `foundations/decisions.md:15187-15200` D-475 · `src/browser/sim/pieces.ts` · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here) · `src/browser/view/chest-lines.ts` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/wearable-words.test.mjs` · `npm test -- tests/view/hand-piece-words.test.mjs` · `npm test -- tests/view/item-badges.test.mjs` · `npm test -- tests/view/item-details.test.mjs` · `npm test -- tests/view/chest-pieces.test.mjs` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 7 · Foundation entries, rows 2 and 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. — D-791
- Settlements to record, row 5 — Tarczy się nie zaklina. Wybór człowieka. — D-791
- Settlements to record, row 7 — Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. — D-791, D-144
- Settlements to record, row 10 — Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. — D-791
- Settlements to record, row 11 — Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. — D-791
- Settlements to record, row 15 — Zaklęcie stoi w słowach egzemplarza po jego liczbach; gdzie mapa wygasza zaklinanie, mówią to te słowa na ekranie wyprawy i linia w „Odbiera” na stronie mapy. — D-467, D-327
- Settlements to record, row 18 — Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. — D-791
- Settlements to record, row 19 — Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. — D-791

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-791: what the enchantment in a piece gives — the spell's power acting by itself in the hands of any character; the shield left out; one enchantment for good, flame alone giving way; the flame beside the waiting reduction; ember and frost as effects of combat with numbers of their own; the power that acted, not the one that waited; the flame acting at the blow that carries it — D-791
- Foundation entries, row 23 — 23. D-467: the enchantment after the numbers of a piece, and „tu nie działa” — D-467

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-467: `foundations/decisions.md:15088-15108`
- D-475: `foundations/decisions.md:15272-15286`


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
