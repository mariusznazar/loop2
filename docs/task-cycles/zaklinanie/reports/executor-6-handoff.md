# Handoff — executor of slice 6

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `4dee7ef8`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-6-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-6/`. Other files of the record directory are not yours to read.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 6 — a program rule enchants the weapon in the hand or the clothing worn

- **Goal:** The data hold four ordinary actions with an item as their target, at the end of the group „Czary”, right after „Odnów”, in this order: `enchantFlame` „Zaklnij płomykiem”, `enchantEmber` „Zaklnij żarem”, `enchantFrost` „Zaklnij szronem”, with the weapons marked `enchantable` as targets (slice 5 marked the club, the stone knife, the spear and the fang knife), and `enchantWarmth` „Zaklnij ciepłem”, with every item that has `clothing`. Each: 60 minutes, 40 nature energy, status „Zaklina”, question „Co zakląć?”, and its description word for word from the table of the task named in Read. Until slice 13 brings their icons all four show the icon of „Odnów” with its title. `enchantFlame` is revealed by the crafting of any `enchantable` item and `enchantWarmth` by that of any clothing, with the kind of event `craftedAny` slice 5 brought; `enchantEmber` and `enchantFrost` stand for now with the event of `enchantFlame`. No play makes that event happen before slice 7, so the running game shows none of them yet. The price is 1 „kieł wilka” from the backpack and the nature energy, the same for every target and power; the fang stands in `src/browser/sim/data/enchanting.ts` and `actionPrice` of `src/browser/sim/program.ts` gives it for the bare verb too, so the pick and the card of Wiedza write „1 kieł wilka, 40 energii natury” by themselves. `src/browser/sim/enchanting.ts` holds the refusal and the effect on the piece, on the model of `patchRefusal` and `patched` in `src/browser/sim/mending.ts`, with no import that closes a circle; `program.ts`, which has some 40 lines left to the limit of its size, only calls it. The mage enchants the piece in its main hand or the one it wears; nothing is taken from the backpack but the fang. The reasons, in this order: „nic do zaklęcia” where the main hand does not hold the weapon named or the character does not wear the clothing named; „już zaklęte: {rzecz}” where the piece carries an enchantment, except that a piece with `flame` takes `ember` and `frost`; „brakuje 1 × kieł wilka”; then, as for every spell, „brak energii natury: {ma} z {trzeba}”. The reasons of a rule outside the repertoire stay before them, as `judgeRule` has it. The same power is never put in twice, also after a branch was bought. The effect comes in the last minute: the piece gets the power with its number — the base number of `src/browser/sim/data/enchanting.ts`, from the enchanter's skills where slice 7 brings branches, never by chance — and the fang and the energy leave together with it. Where the piece is gone at that minute, a garment that broke on the way, nothing changes: no fang, no energy, no practice. An attack ends the action and costs time alone, by today's rule. A numeric field of the fixture that lists the minutes by action gains the four kinds, at 0. The failing test first, a new file: a mage enchants a club in the hand on a map run and leaves with it; the start with the fang and with the energy lacking; each reason and their order; ember in place of flame, not in place of frost; flame refused on flame; an attack in the middle; a tunic with fewer than 60 minutes left; `enchantWarmth` on worn leggings. Left red here and named so: the tests that list the actions by hand — `tests/sim/program-closed-lists.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/data.test.mjs` and `tests/sim/spells-data.test.mjs`, repaired by slice 14, and `tests/view/spells-pick.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/rule-picks.test.mjs`, `tests/view/rule-pick-view.test.mjs` and `tests/view/program-editor.test.mjs`, the first two repaired by slice 13 and the rest by slice 16; and `tests/sim/carried-versions.test.mjs`, repaired by slice 7, since the reader already gives a holder of „Odnów” the actions a crafted club reveals. The walk is left to slice 7, which makes the actions discoverable: `.runs/task-cycles/zaklinanie/task.md:30-54`.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/enchanting.ts` · `src/browser/sim/enchanting.ts` · `src/browser/sim/program.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/run.ts` · `src/browser/sim/landing.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/enchanting.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:209-209` Trust boundaries, src/browser/sim/program-check.ts · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/zaklinanie/task.md:31-54` To do, point 2 · Foundation entries, rows 2, 3, 17 and 28 · `foundations/decisions.md:11788-11835` D-310 · `foundations/decisions.md:11854-11873` D-363 · `foundations/decisions.md:9844-9859` D-380 · `foundations/decisions.md:8238-8286` D-177 · `foundations/decisions.md:8365-8386` D-193 · `foundations/decisions.md:9861-9881` D-443 · `foundations/invariants.md:977-985` nature-energy-range · `foundations/invariants.md:187-196` action-in-progress · `foundations/invariants.md:385-394` program-world-reference · `foundations/invariants.md:1477-1485` function-and-file-size · `src/browser/sim/mending.ts` · `src/browser/sim/action-targets.ts` · `tests/sim/mending.test.mjs:1-70` the helpers of a mending
- **Model:** same — four actions cross the data, the check, the refusal, the price and the landing
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/enchanting.test.mjs` · `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 5 · Foundation entries, rows 2, 3, 17 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. — D-791
- Settlements to record, row 2 — Mag zaklina na wyprawie, regułą programu, poza walką; zaklinanie trwa długo, a napaść je przerywa i praca przepada. Wybór człowieka. — D-792
- Settlements to record, row 3 — Zaklęcie kosztuje kieł wilka, godzinę gry i 40 energii natury. Wybór człowieka. — D-792
- Settlements to record, row 5 — Tarczy się nie zaklina. Wybór człowieka. — D-791
- Settlements to record, row 7 — Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. — D-791, D-144
- Settlements to record, row 9 — Kieł i energia schodzą w ostatniej minucie zaklinania; przerwane, także pęknięciem ubrania, zabiera sam czas. — D-792
- Settlements to record, row 10 — Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. — D-791
- Settlements to record, row 11 — Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. — D-791
- Settlements to record, row 17 — „Zaklęcie” to moc włożona w egzemplarz przedmiotu; to, co mag rzuca, to „czar”. — glossary `enchantment`
- Settlements to record, row 18 — Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. — D-791
- Settlements to record, row 19 — Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. — D-791

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-791: what the enchantment in a piece gives — the spell's power acting by itself in the hands of any character; the shield left out; one enchantment for good, flame alone giving way; the flame beside the waiting reduction; ember and frost as effects of combat with numbers of their own; the power that acted, not the one that waited; the flame acting at the blow that carries it — D-791
- Foundation entries, row 3 — 3. D-792: how the mage enchants and what it costs — on a map run, by a program rule, outside combat; the fang, the hour, the nature energy; taken in the last minute, an interrupted one costing time alone, a garment that breaks included — D-792
- Foundation entries, row 17 — 17. D-380: the order of the reasons of „Zaklnij” — D-380
- Foundation entries, row 28 — 28. „Zaklęcie” against „czar” — glossary `enchantment`

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-310: `foundations/decisions.md:11854-11902`
- D-363: `foundations/decisions.md:11920-11940`
- D-380: `foundations/decisions.md:9906-9926`
- D-177: `foundations/decisions.md:8256-8305`
- D-193: `foundations/decisions.md:8383-8405`
- D-443: `foundations/decisions.md:9927-9948`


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
