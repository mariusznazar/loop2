# Handoff — slice 15, executor

The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Method (read it whole, and a file it names only when its step comes): .the-way/task-cycle/change/SKILL.md, variant "a slice, or the retry of a slice"
- A foundation entry you write (only where your section says so) goes by the SKILL.md of its element at .the-way/elements/<element>/skill/SKILL.md.
- Commit by path on the task branch, message in English in the form of the repository's commits. Do not push.
- Spec: none. Task branch base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6. Trust boundary of the task: the saved game and program-check.ts.
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md, plan.md, task.md or other agents' handoffs and reports unless this handoff names them.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/executor-15-report.md
- Your directory for working copies: .runs/executor-15/

## Your section of the plan (.runs/task-cycles/zmienne-w-funkcjach/plan.md:178-186)

Where a range of lines in it differs from a current range below, the current one holds; a range of code or tests may have moved with earlier slices — the identifier or name after it is the address.

### Slice 15 — the chronicle and the end of a map run read the filled rules

- **Goal:** The places of the view that still read the rules of a function as it holds them read them with the values of the use, so nowhere outside the page of a function does a player meet a thing the use does not hold. (Slice 1 gave the filled rule in `src/browser/sim/function-variables.ts`; Slice 8 the words of a value in `src/browser/view/variable-words.ts`.) In `chronicle-entries.ts` the entry of a rule with a function gives its values, so a changed value reads „Zmieniono regułę 2.1: „… → Przerób — Jagoda · …” na „… → Przerób — Patyk · …””; the entries of a changed function read its rules as the first use of it fills them, and an edit after which those filled rules are the same — a variable added or named — gives none. In `end-window-lines.ts` the rules that never fired are filled with the values of their use. `now-lines.ts`, `rule-fault.tsx`, `rule-fault-words.ts`, `send-card.tsx` and `maps-phone-bar.tsx` read the expanded program already and stay; the test holds one case of a value in „Teraz” and one in the sentence of a rule on the send card, where a value does not fit included. Neither this slice nor an earlier one changes a text of the hints of the tutorial: none names „Zrób z tego funkcję”. The walk covers To do 14, and at its end one map run with a filled function from „Wyślij” to the end window. `subjectOf` of `unusable-rule-words.ts` would read „patyk — patyk tu nie pasuje” on the send card for a misfit part (made by Slice 1 as a gone part with a `misfit` key): it says the reason once.
- **Change:** `src/browser/view/chronicle-entries.ts` · `src/browser/view/end-window-lines.ts` · `tests/view/filled-rules-reading.test.mjs` · `src/browser/view/unusable-rule-words.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · src/browser/sim/function-variables.ts (made by an earlier slice) · src/browser/view/variable-words.ts (made by an earlier slice) · `tests/sim/function-fixture.mjs` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-175` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:756-772` End the check · `.runs/task-cycles/zmienne-w-funkcjach/task.md:53-53` To do, item 14 · `foundations/decisions.md:9963-10012` D-93 · Foundation entries, rows 2 and 14
- **Model:** same — its reading of about 137 000 tokens and its walk are too much for a cheaper class
- **Risk:** none
- **Checks:** first the failing case of a changed value in the chronicle; then `npm run build`, `node --test --test-concurrency=2 tests/view/filled-rules-reading.test.mjs tests/view/chronicle-entries.test.mjs tests/view/now-lines.test.mjs tests/view/unusable-rules-card.test.mjs tests/view/function-words.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`; the walk in a headless browser at 1280 × 720 and 360 × 740
- **Depends on:** Slice 1 · Slice 8 · Slice 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Użycie funkcji działa tak, jakby w jego miejscu stały reguły funkcji z wartościami tego użycia. — D-1141
- Settlements to record, row 14 — Wiersz reguły z funkcją pokazuje wartości zaraz za nazwą, jak cel innych czynności: „Przerób — Patyk · Szczapa · 3 szt.”. — D-1147

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — a use acts as the function's rules with the values of that use — D-1141
- Foundation entries, row 14 — the values after the name in the row, and in the unfolded rules — D-1147

## Foundation entries it names, at their current ranges (read each whole)

- D-93 — foundations/decisions.md:9967-10015
- D-1141 — foundations/decisions.md:10581-10596
- D-1147 — foundations/decisions.md:10673-10695

## Passages of the task your section names (they bind where the section says less)

From .runs/task-cycles/zmienne-w-funkcjach/task.md:53-53

14. „Teraz”, „Potem”, kronika, powody, ocena programu, karta wysłania i pętla czytają reguły z wpisanymi wartościami. „Rozwiń na reguły” wpisuje wartości tego użycia do nowych reguł; jest nieaktywne, ze zdaniem dlaczego, także wtedy, gdy któraś wartość nie działa w tej wersji gry albo nie pasuje do reguły.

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

- `function-variables.ts`: `filledRule`, `unfitRules`; `function-uses.ts`: `unfitUses`; `gone-parts.ts`: `passedOverPart`. `variable-words.ts`: `showVariable`, `useVariableWords`, the words of a value.
- A walk in the browser: `npm run local`, one browser on this computer at a time (check before each start), headless, at least 6 GB free. Check the 5 GB of free memory before every test run and build. Name test files one by one; never a directory pattern. Run `tests/quality` scripts only through the shared queue. Do not read other agents' reports.
