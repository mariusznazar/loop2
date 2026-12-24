# Handoff — executor of slice 7

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `429dc989`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-7-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-7/`. Other files of the record directory are not yours to read.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 7 — „Zaklinanie przedmiotów” is a skill of the mage with a tree of five branches

- **Goal:** The skill `enchanting`, „Zaklinanie przedmiotów”, stands last among the character skills and last among the predispositions of „Mag żywiołów” alone, grown by the four actions of slice 6 (`enchantFlame`, `enchantEmber`, `enchantFrost`, `enchantWarmth`) with every target, one practice for each finished enchanting, the one that replaces a flame included; thresholds 1, 3, 6, 10, 16, 24. Its branches, in this order: `strongerWeaponFlame` „Mocniejszy płomyk”, tier 1, prices 1, 1, the flame 1 more for each rank, „Płomyk w broni mocniej osłabia cios stworzenia”, preview „4 obrażenia mniej → 5 obrażeń mniej”; `longerClothingWarmth` „Dłuższe ciepło”, tier 2, price 1, 30 minutes more, „Ciepło w ubraniu trwa dłużej”, preview „60 min → 90 min”; `weaponEmber` „Żar w broni”, tier 3, price 2, opens `enchantEmber`, „Pozwala zakląć broń żarem, który podpala stworzenie”; `weaponFrost` „Szron w broni”, tier 4, price 2, opens `enchantFrost`, „Pozwala zakląć broń szronem, który odbiera stworzeniu turę”; `cheaperEnchanting` „Tańsze zaklinanie”, tier 5, prices 1, 1, the standing kind of effect `spellEnergy` with 5 less for each of the four actions, „Zaklinanie kosztuje mniej energii natury”, preview „40 energii natury → 35 energii natury”. The numbers are taken from the enchanter's ranks at the moment of the enchanting and stay in the piece; a rank bought later changes no piece. The skill and the branches stand in `src/browser/sim/data/enchanting.ts`, as constants of their own, without importing `src/browser/sim/data/skills.ts`, which includes them at the end of both its lists and is the place where their shape is checked; it has 14 lines left to the limit and task 11 moves a part of it, so add those two inclusions and no more. Two new kinds of effect, for the flame and for the warmth, join `src/browser/sim/data/branch-effects.ts`. `enchantEmber` and `enchantFrost` get as their event the discovery of the new tree in place of the one slice 6 lent them. `sameRevelation` in `src/browser/sim/understanding.ts` compares the `property` of two `craftedAny` events too, which it does not today (found by the review of slice 5), and a test holds it. The crafting of a thing now happens in play as the event `craftedAny` too (`src/browser/sim/understanding.ts`; slice 5 brought the kind), so the first weapon crafted of the four brings „Zaklnij płomykiem”, the tree and with it „Zaklnij żarem” and „Zaklnij szronem”, and the first clothing crafted „Zaklnij ciepłem”, with the same tree where it is new; the stick, the hatchet and a flint bring none. The craftsman reads „robi to mag”, a mage without the branch „gałąź niewykupiona”, both with no code of their own. A mage of an older save gets the skill with practice 0, and a player who holds „Odnów” gets „Zaklnij płomykiem”, the tree, „Zaklnij żarem” and „Zaklnij szronem” at the carrying, while „Zaklnij ciepłem” waits for the next clothing crafted: a case on the document of version 29, and one that „Zaklnij płomykiem” held without „Odnów” brings no „Odnów”. The failing test first, a new file: a mage that crafted nothing yet, and the club crafted; then each branch, the points of the whole tree (6 of its 9), and the practice. `tests/sim/carried-versions.test.mjs`, red since slice 6, follows. Left red here and named so, beside those slice 6 named: `tests/sim/skills.test.mjs`, `tests/sim/archetypes.test.mjs`, repaired by slice 14; `tests/sim/team.test.mjs`, `tests/sim/tending.test.mjs`, `tests/sim/discovery.test.mjs`, `tests/sim/spells-discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/tree-entry.test.mjs`, `tests/sim/tiers.test.mjs`, repaired by slice 15; `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs` and `tests/view/knowledge-trees.test.mjs`, repaired by slice 16. This slice's walk, in both layouts, covers also what slice 6 left to it, the passages of To do, point 2, named in Read: the band of the discovery, the pick with the price and the four descriptions, a rule that enchants on a map run with its status, its reasons beside the rule, the card of the action on Wiedza, and the tree on Postać and Wiedza, where the two branches that open an action show a price alone.
- **Change:** `src/browser/sim/data/enchanting.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/enchanting.ts` · `src/browser/sim/understanding.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/enchanting-tree.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1727-1760` The screen Postać · `guidelines/styleguide-browser-view.md:1824-1844` The screen Wiedza · `.runs/task-cycles/zaklinanie/task.md:30-54` To do, points 1 and 2 · `.runs/task-cycles/zaklinanie/task.md:70-78` To do, point 5 · `.runs/task-cycles/zaklinanie/task.md:86-88` To do, point 7 · Foundation entries, rows 1, 3, 4, 6, 12, 20, 21 and 22 · `foundations/decisions.md:8406-8418` D-195 · `foundations/decisions.md:8472-8540` D-199 · `foundations/decisions.md:5143-5166` D-416 · `foundations/decisions.md:15157-15168` D-473 · `foundations/decisions.md:8761-8776` D-493 · `foundations/decisions.md:8778-8792` D-494 · `foundations/decisions.md:8845-8858` D-498 · `tests/sim/saved-game-fixture.mjs:1-60` the head of the document · `tests/sim/saved-game-fixture.mjs:225-240` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:295-330` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:355-372` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:690-710` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:1410-1430` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:1735-1750` a list of the skills of a mage · `tests/sim/saved-game-fixture.mjs:1980-2000` a list of the skills of a mage · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — one tree meets the Understanding, the repertoire, the price and the carrying
- **Risk:** none
- **Checks:** `npm test -- tests/sim/enchanting-tree.test.mjs` · `npm test -- tests/sim/enchanting.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/sim/cheaper-spells.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 6 · Foundation entries, rows 1, 3, 4, 6, 12, 20, 21 and 22

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Mag zaklina na wyprawie, regułą programu, poza walką; zaklinanie trwa długo, a napaść je przerywa i praca przepada. Wybór człowieka. — D-792
- Settlements to record, row 3 — Zaklęcie kosztuje kieł wilka, godzinę gry i 40 energii natury. Wybór człowieka. — D-792
- Settlements to record, row 4 — Siłę zaklęcia dają tylko gałęzie maga w chwili zaklinania, nigdy los ani ryzyko porażki. Wybór człowieka. — D-470
- Settlements to record, row 9 — Kieł i energia schodzą w ostatniej minucie zaklinania; przerwane, także pęknięciem ubrania, zabiera sam czas. — D-792
- Settlements to record, row 13 — Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. — D-793, D-495, D-496, D-497, D-379
- Settlements to record, row 14 — „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. — D-121

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-790 „Who enchants a piece of an item?” — D-790
- Foundation entries, row 3 — 3. D-792: how the mage enchants and what it costs — on a map run, by a program rule, outside combat; the fang, the hour, the nature energy; taken in the last minute, an interrupted one costing time alone, a garment that breaks included — D-792
- Foundation entries, row 4 — 4. D-793: what the enchanting branches other than „Tańsze zaklinanie” give, and at what prices, on the model of D-498 — D-793
- Foundation entries, row 6 — 6. D-470: the numbers of an enchantment come from the enchanter's branches at that moment, never from chance — D-470
- Foundation entries, row 12 — 12. D-121: what reveals the four actions — D-121
- Foundation entries, row 20 — 20. D-495 and D-496: the curve and the tiers of the new tree; twenty-one skills, also in the question of D-495 — D-495
- Foundation entries, row 21 — 21. D-497: „Tańsze zaklinanie”, also in its question — D-497
- Foundation entries, row 22 — 22. D-379: its question names D-793 — D-379

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-195: `foundations/decisions.md:8424-8437`
- D-199: `foundations/decisions.md:8490-8559`
- D-416: `foundations/decisions.md:5145-5169`
- D-473: `foundations/decisions.md:15242-15254`
- D-493: `foundations/decisions.md:8779-8795`
- D-494: `foundations/decisions.md:8796-8811`
- D-498: `foundations/decisions.md:8869-8883`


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
