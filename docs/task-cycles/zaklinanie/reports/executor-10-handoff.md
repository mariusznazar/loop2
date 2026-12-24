# Handoff — executor of slice 10

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `de38df5b`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-10-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-10/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 10 — Martwa strefa puts out enchanting and silences the enchanted things

- **Goal:** `suppresses` of `deadZone` in `src/browser/sim/data/maps.ts` holds the skill `enchanting` (slice 7) last, and its rungs inherit it. On a map that suppresses `enchanting` no power in a thing acts, for any character, a craftsman too: not in a weapon, not in clothing. The one function of `src/browser/sim/enchanting.ts` that says which power a piece carries now (slice 3) reads it from the map, so the fight and the body's step both stay silent; the piece keeps its enchantment and it acts on another map again. A rule „Zaklnij” there names „wygaszone na tej mapie”, with no code of its own. The player reads it in two places more. The section „Odbiera” of the map's page: „gasi: Zaklinanie przedmiotów” comes by itself, and after the lines „gasi:” one line „zaklęte rzeczy działają tu jak zwykłe” in `warning`, only where the map suppresses `enchanting` (`capLines` in `src/browser/view/map-lines.ts`). The badge of the weapon in the hand on the screen of a map run on such a map: after the power „tu nie działa”, with no comma, such as „tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń, szron tu nie działa)”; a weapon with no power gets no such words, and the chest and Postać never write them, since they speak of no one map (`gearBadges` in `src/browser/view/gear-lines.ts`, called in `src/browser/view/world-area.tsx`, gets the map). Failing tests first, in `tests/sim/suppression-effects.test.mjs`: the same club with flame in a fight on Martwa strefa and on Las, in the hands of a craftsman, and a warm tunic in both; the lists of suppressed skills and actions in the two tests of suppression follow by hand; `tests/view/suppressed-pick.test.mjs` is left red where it lists them, and slice 16 repairs it. The walk, in both layouts and at a page area 360 px wide: the page of Martwa strefa and the badge with a frost club there, whose words may wrap.
- **Change:** `src/browser/sim/data/maps.ts` · `src/browser/sim/enchanting.ts` · `src/browser/view/map-lines.ts` · `src/browser/view/gear-lines.ts` · `src/browser/view/world-area.tsx` · `tests/sim/suppression.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/view/map-lines.test.mjs` · `tests/view/item-badges.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening rules and the roles · `guidelines/styleguide-browser-view.md:1762-1805` The screen Mapy · `guidelines/styleguide-browser-view.md:1846-1888` The screen of a map run · `.runs/task-cycles/zaklinanie/task.md:66-69` To do, point 4 · Foundation entries, rows 11, 23 and 24 · `foundations/decisions.md:8992-9033` D-120 · `foundations/decisions.md:15011-15028` D-467 · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md`
- **Model:** same — one rule reaches the fight, the body, the map's page and the badge
- **Risk:** none
- **Checks:** `npm test -- tests/sim/suppression-effects.test.mjs` · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/sim/suppression-reasons.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/weapon-powers.test.mjs` · `npm test -- tests/sim/warm-clothing.test.mjs` · `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/map-page.test.mjs` · `npm test -- tests/view/item-badges.test.mjs` · `npm run typecheck` · the walk · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 9 · Foundation entries, rows 11, 23 and 24

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Na mapie, która wygasza zaklinanie, nie działa też moc w rzeczach, u każdej postaci; na innej mapie działa znowu. Wybór człowieka. — D-120
- Settlements to record, row 15 — Zaklęcie stoi w słowach egzemplarza po jego liczbach; gdzie mapa wygasza zaklinanie, mówią to te słowa na ekranie wyprawy i linia w „Odbiera” na stronie mapy. — D-467, D-327

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — 11. D-120: a map that suppresses enchanting silences the powers in things, for every character — D-120
- Foundation entries, row 23 — 23. D-467: the enchantment after the numbers of a piece, and „tu nie działa” — D-467
- Foundation entries, row 24 — 24. D-327: the line of enchanted things in „Odbiera” — D-327

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-120: `foundations/decisions.md:9048-9094`
- D-467: `foundations/decisions.md:15088-15108`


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
