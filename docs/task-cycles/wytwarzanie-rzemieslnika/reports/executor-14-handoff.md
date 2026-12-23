# Handoff — executor-14

You are the executor of slice 14 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 14 alone, commit it, and return.
- Slice base: 99e71043342b71d5730d03259d7e158a385d4e13
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-14-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-14/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- The computer is short of memory: run one test run at a time and do not start a browser (no Playwright, no local game, no view walk) until told otherwise; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 14 — the reason names the archetype that makes the thing, met or not

- **Goal:** In a map run of a mage every thing of the craftsman's as a target of „Wytwórz” stands greyed with „robi to rzemieślnik”, „Wytwórz” itself stays open, „Napraw” stands greyed whole, and a rule with such an action gives the same reason in place of „jeszcze nieodkryte”, also before the Understanding holds the craftsman: from the first fibre on Las on. Today `teachingArchetype` and `cellTaughtElsewhere` in `src/browser/sim/understanding.ts` look only among the archetypes the Understanding holds; that filter goes. The reason still stands before „gałąź niewykupiona”, and outside a map run there is no such reason. In a map run of a craftsman the things of the craftsman's skills are open; the tests that expected „robi to mag” there at „Tłuk” and at „Napraw” take a spell of the mage as their example, none is removed. „Wytwórz” chosen in a mage's map run writes the first target that is not greyed into the rule.
- **Change:** `src/browser/sim/understanding.ts` · `tests/sim/archetype-reason.test.mjs` · `tests/view/archetype-picks.test.mjs` · `tests/view/rule-pick-view.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1517-1543` Program editor and the editing of a rule · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:77-77` To do, point 6 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:520-520` Settlements to record, row 12 · `foundations/decisions.md:11286-11354` D-289 · `foundations/decisions.md:11605-11652` D-310 · `foundations/decisions.md:8819-8860` D-120 · `foundations/decisions.md:8268-8286` D-196 · Foundation entries, rows 21 and 22 · `src/browser/view/rule-picks.ts:175-184` actionCells · `src/browser/view/rule-picks.ts:219-228` ownCellReason · `src/browser/view/rule-picks.ts:242-251` archetypeCellReason · `src/browser/view/item-target-pick.ts:114-123` archetypeReason · `src/browser/view/item-target-pick.ts:129-139` targetGreyed · `src/browser/view/program-editor.ts:248-259` switchItems · `src/browser/view/program-editor.ts:211-224` withActionKind
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/archetype-reason.test.mjs` · `npm test -- tests/view/archetype-picks.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/sim/suppression-reasons.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 10 · Foundation entries, rows 21 and 22

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Powód „robi to {archetyp}” przy rzeczy, której archetyp postaci nie uczy, nazywa archetyp, który ją robi, od razu — także zanim Zrozumienie zna ten archetyp (u maga „robi to rzemieślnik” od Lasu). — D-289, D-310

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 21 — D-289: the reason names an archetype the Understanding does not know; „Naostrz” with no known target — D-289
- Foundation entries, row 22 — D-310: the same sentence on the archetype — D-310

## Passages of the task your section reads (word for word)

### task.md lines 77-77

6. Wybór panelu reguły i wiersz reguły w programie pokazują w przejściu cel albo czynność, których archetyp postaci przejścia nie uczy, tak jak odpowiedź na Q9: u maga stoją wyszarzone z powodem „robi to rzemieślnik” wyroby rzemieślnika jako cele „Wytwórz” (sama komórka „Wytwórz” zostaje otwarta, bo mag robi nią jedzenie, opał i opatrunki) i w całości komórki „Skrzesaj — ognisko”, „Skrzesaj”, „Napraw”, „Naostrz” i „Załataj” (punkt 12), których mag nie uczy się z żadnym celem — tak dzieli komórki i cele punkt 3 *To do* zadania 4, a po wybraniu „Wytwórz” do reguły wchodzi pierwszy cel, który nie jest wyszarzony (tamże): archetyp stoi w tym zdaniu swoim słowem do zdań z danych archetypu, które wprowadza zadanie 4 — „mag”, „rzemieślnik” (Q15 b) — a wiersz reguły z taką czynnością podaje ten sam powód zamiast „jeszcze nieodkryte”. Powód archetypu stoi w kolejności przed „gałąź niewykupiona” (zadanie 4, punkt 3 *To do*), więc „Naostrz” u maga nie mówi o gałęzi. U rzemieślnika „Naostrz” stoi wyszarzone jak każda czynność z gałęzi: przed kupnem „Ostrzenia” z „gałąź niewykupiona”, także gdy gracz nie zna jeszcze toporka, a po kupnie, dopóki go nie zna, z „nie znasz jeszcze celu” (D-289; tę kolejność ma już `actionCells` w `src/browser/view/rule-picks.ts`). U rzemieślnika wyroby jego umiejętności, które w zadaniu 4 stoją u niego wyszarzone z „robi to mag”, stają się dostępne. Zmianę D-289 i D-310 dla tego przypadku pisze zadanie 4, scalane wcześniej (jego Q8 a); to zadanie rozszerza jej brzmienie i kod tam, gdzie po zadaniu 4 obejmują tylko czary maga u rzemieślnika albo tylko czynności, a nie cele. Powód nazywa archetyp, który rzecz robi, także wtedy, gdy Zrozumienie jeszcze go nie zna: mag, który na Lesie zebrał pierwsze włókno, widzi od tej chwili przy sznurze, czapce, kaftanie i nogawicach z włókna, a także przy „Naostrz” i „Załataj”, które wchodzą do Zrozumienia ze swoimi drzewami (D-195), powód „robi to rzemieślnik”, choć rzemieślnika spotka dopiero na Zboczu (Q14 a).

### task.md lines 520-520

| 12 | Powód „robi to {archetyp}” przy rzeczy, której archetyp postaci nie uczy, nazywa archetyp, który ją robi, od razu — także zanim Zrozumienie zna ten archetyp (u maga „robi to rzemieślnik” od Lasu). | sentence of D-289 i sentence of D-310 | Q14, z *Not chosen* | cykl dałby powód „jeszcze nieodkryte” albo „mag tego nie umie” do spotkania rzemieślnika |

