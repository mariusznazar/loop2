# Planner report, turn 2 — repair of the plan, pierwsze-narzedzie

- Status: done with concerns
- Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md` (12 slices, was 11)
- Size report: `docs/task-cycles/pierwsze-narzedzie/plan-size.md`. Every slice fits. Slice 6 fits by ranges of `tests/sim/saved-game.test.mjs`, and Slice 10 fits by ranges of `guidelines/styleguide-browser-view.md`.

## What changed in the plan

### 1. A gap: the time the program editor shows

New **Slice 9**, „the time the program editor shows with a toporek in a pocket”, placed after the gathering slice (8). It changes:
- `src/browser/view/program-editor.ts` (`actionTime`)
- `src/browser/view/item-target-pick.ts` (`itemTargetTime`)
- the callers in `src/browser/view/rule-list.tsx` and `src/browser/view/rule-panel.tsx`
- a new test file, `tests/view/hatchet-time.test.mjs`

The view passes the action's target (item or resource) and the run's character to the simulation's one computation of an action's minutes. No code of the view names the tool or its rule (Choices, row 13). The bare cell „Zbierz” keeps the time of the verb with no target.

The slice walks the row and the panel of „Zbierz — Patyk” and „Zbierz — Jagoda” during a map run, with a toporek in a pocket and with none. Its Read names the styleguide's rules „Program editor” and „The window of a rule and of a rule group” (lines 1369-1528). Its Checks include the size test, since `program-editor.ts` stands at about 787 lines of code against 800. I counted those without comments and blank lines; ESLint's own count was not run.

**Slice 8**, the gathering slice, now gives the one computation:
- the simulation's computation of an action's minutes (today `actionMinutes` in `src/browser/sim/skills.ts`, now in its *Change*) takes the gear and the target;
- it takes the tool's minutes off beside the branches' before the one floor;
- `startActivity` calls it.

Choice row 9 is reworded to match.

The renumbering is: Slices 9, 10 and 11 of turn 1 are now 10, 11 and 12.

### 2. Foundation entries written before Slice 1

**No slice writes an entry any more.**
- `foundations/decisions.md` left the *Change* of Slices 2, 4, 7, 8 and 9 (old numbering).
- `foundations/invariants.md` left Slices 3 and 8.
- `foundations/environment_facts.md` left Slice 3.
- The method files of the decision, invariant and environment-fact skills left the Read lists.
- Each *Goal* now states the behaviour, code and tests that make its entries true, and names those entries as standing.

**Tests that quote a sentence a slice's rows change stay in that slice's *Change*:**
- Slice 2: `tests/sim/pieces.test.mjs`, and `tests/sim/saved-game-pieces.test.mjs`, which was added for its quotes of D-469 and D-471.
- Slice 4: the data and discovery tests.
- Slice 7: `gear-wear`, `gear-combat-wear` and `pressure`.
- Slice 8: `skills`.

**Note above the table.** Some tests quote sentences that the agent of the entries may rewrite rather than add to, and no slice's own rows reach them. They are named per entry, as found at the base:
- D-471's sentence on wear: `clothing`, `shield`, `weapon-wear`, `weapon-wear-runs`, `gear-lines`, `wearable-words`.
- D-374: `craft-and-tend`, `eating-time`, `tending`.
- D-469's first paragraph: `catalog-loot-weapons`, `catalog-wearables`, `pieces-run`.

They fail the foundation check after the entries step. They go to the orchestrator as places outside the files of the entries (WAY-420). Which of them actually fail depends on how the agent of the entries words the entries.

**Rows 10 and 11** are marked as no foundation entry: they are data, a comment and a test, made by Slices 3 and 4, and the agent of the entries writes nothing for them.

**The icon.** The agent of the entries chooses it, because the environment fact of its title is written first. It picks an icon of game-icons.net that shows a hatchet or a small axe and reads its page. It then records the fact with the title, the page and the author, and adds the fact to what `icon-credits` rests on. Slice 3 takes the icon file of that page and chooses none of its own.

## Concerns

1. **Rewritten sentences.** Which existing tests fail the foundation check after the entries step depends on whether the agent of the entries rewrites the quoted sentences of D-471, D-374 and D-469 or adds sentences beside them. Adding beside leaves the quotes valid. The plan does not word the entries.
2. **Room in `program-editor.ts`.** Slice 9 leaves `src/browser/view/program-editor.ts` near the threshold of 800 lines. The Goal asks the change to replace the call it holds rather than add lines. If the size test still fails, the executor reports it, and a move of part of that file comes back as a plan question.
3. **Slice 8 has more to carry.** Slice 8 now changes the signature of the one computation of an action's minutes. Its other callers stay valid only if the new arguments are optional or passed: `program.ts:349` (minutes of a step) and the view's two functions, which are changed in Slice 9. `src/browser/sim/program.ts:340-360` is in Slice 8's Read so that the executor sees that caller.
4. **Model and harness facts are unchanged from turn 1.** No command of the product ran here, because the worktree has no `node_modules`. The code counts come from a small script of mine.

## Reaches beyond the dispatch

- `.the-way/task-cycle/skill/SKILL.md:474-513`, step 9: how the entries are dispatched before Slice 1.
- `src/browser/view/program-editor.ts:840-900`, `rule-list.tsx:272-290`, `rule-panel.tsx:585-596` and `:225-233`, `item-target-pick.ts:60-80` and `src/browser/sim/skills.ts:175-190`: to cut Slice 9.
- A search for `decision: D-…` lines in `tests/`, per changed decision, to name the tests that quote them.
- A search of the styleguide for its rules' headings, to range the rules of the program editor.

## Working copies

My working directory `.runs/planner/` held a script counting code lines and the size outputs. I removed it with `rm -rf` on its full path; nothing remains. The last size output is kept as `plan-size.md`.

## Unread material

- From turn 1, unchanged: the styleguide whole and `guidelines/coding-browser-module.md` were read by a subagent; `guidelines/testing.md` lines 181-510 were read by a second subagent; `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-balance/SKILL.md` were not read.
- This turn: `guidelines/styleguide-browser-view.md:1369-1528`, which Slice 9 reads, I located by its headings and did not read.

## Searches not found or unclear

- Whether `targetItem` in `src/browser/sim/skills.ts` returns the resource of „Zbierz”. It reads only actions that take an item. Slice 8 must pass the gathering's target to the computation by another way, and its executor finds that way.
- The page of the toporek's icon on game-icons.net is left to the agent of the entries.

## Questions still open

None that block the plan.
