# Handoff — slice 14, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-14-report.md
- Your directory for working copies: .runs/executor-14/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:168-176)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 14 — a variable in the editing of a rule of a function

- **Goal:** In the editing of a rule of a function, on its page and unfolded in a program, the pick of a thing offers before the things the thing variables of the function, on `variable-field`, and the number of a condition the number variables of that kind of condition, beside the typing of a number. (Slice 6 gave `src/browser/sim/variable-edits.ts`: the exchange of a plain thing or number for a variable and back, and whether a variable may stand in a place; Slice 9 the file of the panel's edits; Slice 8 the context that says whether names or values stand; Slice 13 the function's content with its variables at each edit.) A pick of a plain thing, the one under the mark included, or a typed number takes the variable away. Where the function is unfolded in a program, beside the name stands the value of that use. A variable that would leave no thing fitting all the rules with it is greyed with „żadna rzecz nie pasuje do wszystkich reguł z tą zmienną”. The row of the condition, the row of the action and the sentence of the editing show the name, on Programy and in a map run. The change of the kind of a condition or of an action drops the marks that cannot stand in the new kind and keeps none by chance. The editing of a rule of a program shows no variable. The walk covers To do 9 and, for a camp function, To do 16. Picking a variable in the editing of a rule of a function is decided in D-1203 (D-306 is unchanged). The same wording goes to `condition-field.tsx` (near line 651) and `rule-pick.tsx` (near line 293), which call `goneWords(part.gone)`: they take `passedOverPart(part).reason` of `gone-parts.ts`. A plain thing or number put in the place of a variable goes through `withPlainAt` of `variable-edits.ts`, which takes the mark away.
- **Change:** `src/browser/view/rule-pick.tsx` · `src/browser/view/variable-picks.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-panel-edits.ts` · `src/browser/view/condition-field.tsx` · `src/browser/program-functions.css` · `tests/view/variable-picks.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/variable-edits.ts (made by an earlier slice) · src/browser/view/variable-words.ts (made by an earlier slice) · `src/browser/view/condition-field.tsx:640-735` rowText, ConditionRow, ConditionPart · `src/browser/view/thing-pick.tsx` · `tests/view/function-panel.mjs` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-175` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.runs/task-cycles/zmienne-w-funkcjach/task.md:46-48` To do, item 9 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:55-55` To do, item 16 · `.runs/task-cycles/zmienne-w-funkcjach/task.md:111-115` question 10 · Foundation entries, rows 5, 8 and 12
- **Model:** same — a second kind of cell in the shared picks
- **Risk:** none
- **Checks:** first the failing case of the thing variables before the things in „Zbierz”; then `npm run build`, `node --test --test-concurrency=2 tests/view/variable-picks.test.mjs tests/view/rule-pick-view.test.mjs tests/view/rule-picks.test.mjs tests/view/rule-editing.test.mjs tests/view/condition-edits.test.mjs tests/view/function-editing.test.mjs`, `node tests/quality/eslint-size-rules.mjs`, `python -B .the-way/elements/common/foundation_check.py`; the walk in a headless browser at 1280 × 720 and 360 × 740
- **Depends on:** Slice 6 · Slice 8 · Slice 9 · Slice 10 · Slice 12 · Slice 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Gdy wpisana rzecz nie pasuje do reguły funkcji, w tym użyciu pomijana jest tylko ta reguła, z powodem „{rzecz} tu nie pasuje”, a zdanie przy użyciach funkcji je wskazuje. — D-1202, D-126
- Settlements to record, row 8 — Zmienna jest wyszarzona tam, gdzie żadna rzecz nie pasowałaby do wszystkich reguł z tą zmienną. — D-1203
- Settlements to record, row 12 — Przy wypełnianiu gra pokazuje tylko odkryte rzeczy, które pasują do każdego miejsca, w którym zmienna stoi. — D-1206

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — a thing that does not fit passes over only that rule, with its reason, and the sentence of the uses names it — D-1202, D-126
- Foundation entries, row 8 — a variable greyed where no thing would fit all its rules — D-1203
- Foundation entries, row 12 — filling shows only the discovered things that fit every place — D-1206

## Foundation entries it names, at their current ranges (read each whole)

- D-126 — foundations/decisions.md:10017-10044
- D-306 — foundations/decisions.md:12525-12552
- D-1202 — foundations/decisions.md:10780-10794
- D-1203 — foundations/decisions.md:10797-10811
- D-1206 — foundations/decisions.md:10850-10864

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:46-48

9. W edycji reguły funkcji zamiast rzeczy można wskazać zmienną, która jest rzeczą, a zamiast wpisania liczby zmienną, która jest liczbą z tego samego rodzaju warunku; stoją przed rzeczami do wyboru. Tak samo można wrócić do zwykłej rzeczy albo liczby. Gdy funkcja jest rozwinięta w programie, przy nazwie na tej liście wyboru stoi wartość z tego użycia.
   - Gdy po zmianie funkcji rzecz wpisana w którymś użyciu nie pasuje do reguły, gra pomija w tym użyciu tylko tę regułę i podaje powód „{rzecz} tu nie pasuje”, na przykład „patyk tu nie pasuje”. Powód stoi przy tej regule po rozwinięciu i na zwiniętym wierszu użycia, na ekranie Programy i w przejściu. Na zwiniętym wierszu stoi zawsze, także gdy inna reguła funkcji działa; gdy takich reguł jest kilka, stoi powód pierwszej od góry. Wartość zostaje, aż gracz ją zmieni.
   - Zmienna, której nie da się tam wstawić, bo żadna rzecz nie pasowałaby do wszystkich reguł z tą zmienną, jest wyszarzona ze zdaniem „żadna rzecz nie pasuje do wszystkich reguł z tą zmienną”.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:55-55

16. Funkcja obozowa ma zmienne na tych samych zasadach, tylko z rzeczami i liczbami dozwolonymi w programie obozowym.

From .runs/task-cycles/zmienne-w-funkcjach/task.md:111-115

- 10. Czy zmienną da się wstawić tam, gdzie żadna rzecz nie pasuje do wszystkich reguł?
  - Answer: Nie, jest wyszarzone ze zdaniem dlaczego. Przyjęty koszt: gracz, który przerabia funkcję po kolei, musi najpierw zmienić drugą regułę.
  - Not chosen:
    - da się wstawić — powstaje funkcja, której nie da się poprawnie wypełnić
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „10 a”

## Working copies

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


## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.


## What earlier slices left

- `variable-edits.ts`: `variablesAt`, `withVariableAt`, `withPlainAt`; `variable-words.ts`: `showVariable` gives the pieces; `ShownVariablesContext` in `function-editing.tsx` says whether names or values stand. Slice 13: `contentOf` keeps the variables; `function-editing.tsx` has the choice and the list.
- `gone-parts.ts`: `passedOverPart(part)` words both a gone and a misfit part.
- `condition-field.tsx` reads by ranges (the plan's size report).
- A walk in the browser: `npm run local`, one browser on this computer at a time (check), headless, at least 6 GB free.
- Check the 5 GB of free memory before every test run and build; run `tests/quality` scripts only through the shared queue.
