# Report of the planner — Tusze i mięso

**Status:** done with concerns

- Plan: `docs/task-cycles/tusze-i-mieso/plan.md`, 18 slices, 30 lines in *Foundation entries*.
- Final size report: `docs/task-cycles/tusze-i-mieso/plan-size.md`. All 18 slices fit; slices 8, 9, 11, 14, 15 and 17 fit by the ranges of one large file.

## The first step of the task: the description against the base

HEAD is the base 41339c38b, and `.the-way` stands on the pinned commit. I compared the decision numbers, the version of the saved game, the loot of the wolf, the bear and the fox, the maps where they attack, the maps that keep food out or ask for feeding or a dish, and the places in the code. **No drift changes how the game behaves**, so no question goes to the human. The new maps of the mage keep no food out and ask for no dish.

Drift that changes only where the code lies, taken into the plan:

- `chestRefusal` in `camp-pick.ts` is already shared by making and cooking, so of the doubled question "does it fit in the chest" only the separate reckonings of the room remain. Slice 1 is smaller there than the task says.
- The price of an action stands in `action-price.ts`, not in `program.ts`.
- The three maps with lists of food stand in `map-rows-cook.ts`, `map-rows-orders.ts` and `map-rows-ore.ts`.

## Concerns

1. **Quotes in the tests.** Many tests quote, on lines `decision:`, sentences that the entries change. Between the writing of the entries and Slice 1 the foundation check fails on them. Slice 1 changes these comment lines by one script over path patterns, since by hand they pass the limit of 10 files.
2. **The short check of three maps** (`forestCrossroads`, `forestSaplings`, `slopeAlp`) and the `sweep` proof belong to the orchestrator (steps 2 and 3 of the plan). An agent of a cycle may not run a command longer than 30 minutes.
3. **Tests left failing between slices.** Slices 6, 7, 12 and 13 leave named tests failing, each with the slice that makes it pass. I found them by reading, not by a run, so others may turn up; those go into the slice's report and need an owner.
4. **Tight slices.** Slices 3, 5, 7, 8, 11, 15 and 16 read 145 000 to 149 200 of the 150 000 tokens, mostly because `guidelines/styleguide-browser-view.md` goes whole to every slice of the view. An addition to their *Read* may put them over.
5. **Version 48** may be taken on `main` first; step 5 of the plan says what to do then.
6. **Slice 16 without Slice 17.** Between them the mark `notBrought` has no words and the view throws when it is shown. The branch is not released in that state.
7. **One walk at the end.** Slice 18 walks nearly every screen of the change and takes the screenshots, because no carcass can be had in the running game before Slice 12. A fault of a screen shows late.

## The rest the method asks for

- **Guidelines missing or uncertain:** none missing. Uncertain: `guidelines/coding-simulation-module.md` lists `takenBy` as a place a new action needs an entry; Slice 1 takes it off the list.
- **The order against the styleguide example** („Plan of a user-interface change”: libraries, then values, then one screen, then its states): the plan needs no library and no new value of a role. It puts the rules of the game first, then the screens, then the walk of their states. *Choices* gives the reason.
- **Reach beyond the dispatch:** `.agents/skills/loop2-scene-art/reserved_icons.md`, the second copy of the list of icons, which must stay equal to the first; `guidelines/coding-simulation-module.md`; the skill `.claude/skills/loop2-balance/SKILL.md`, read for the proof and the short check; the plan of an earlier cycle in the git history, read for its form.
- **Working copies:** one directory of scripts and indexes, `.runs/planner`, removed before the return. No worktree, clone or stash was made.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: the roles, the sections of the screens the task touches, and the example of a plan; not the rest.
- `.claude/skills/loop2-scene-art/SKILL.md`: the order of steps, the checks, movements, icons and who judges; not the rest.
- `.claude/skills/loop2-play/SKILL.md`: starting, operating, the phone layout, composing a state, screenshots and the end; not the rest.
- `definicja_projektu_6_loop2.md`: the projected foundation changes, D-479 and D-1004 whole and the list of changed decisions; not the rest. It also names decisions to look at beside D-64, D-50, D-480 and D-479 (among them D-85, D-128, D-369, D-446, D-452, D-455, D-456, D-481); I did not check them for wording on pieces, and the writer of the entries should.

**Searches not found or unclear:**

- The index of `decision_index.py` was made for the part `simulation` and the sections; the ranges in the plan come from my own index of the headings, checked against the log at the base.
- The large test files (`data.test.mjs`, `saved-game.test.mjs`, `send-card.test.mjs`, `program-editor.test.mjs`) were searched, not read whole.

## Open questions

None that stop the work.

## Checks

Passed: `slice_size.py` on the plan; each range of a decision in the plan opens at its heading. Not run: tests, build and the foundation check, since the plan changes no tracked file.
