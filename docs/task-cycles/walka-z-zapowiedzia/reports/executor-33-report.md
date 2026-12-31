# Report: executor-33 (Slice 33)

**Status:** done

## Commits and files

`a2f062c19` docs: describe the fight of rounds in the guides and withdraw D-771 and D-1241 (base `3412861c6`).

| File | + | - |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 13 | 9 |
| `.claude/skills/loop2-scene-art/SKILL.md` and its `.agents` twin | 17 | 2 |
| `.claude/skills/loop2-scene-art/reserved_icons.md` and its `.agents` twin | 0 | 10 |
| `foundations/decisions.md` | 3 | 45 |
| `src/browser/view/controls/react-game-icon.tsx` | 2 | 2 |
| `src/browser/view/icon-look.ts` | 2 | 1 |

- Styleguide: two turns of a round with the reaction, the signs of a round above the stars, the fourth card „Wytrzymałość”, the row of the creature, the sign at a condition, the caption of the turn, a move of a creature among what an icon is drawn for.
- Skill of the drawings: the section „The signs of a fight” left the reserved list; the signs stand in „A spell and a sign”; the dodge and the counterattack stand in „An animal in a fight”.
- Decisions: D-771 (successors `none`) and D-1241 (successor D-1262) removed and listed under *Withdrawn identifiers*. D-1060 *Verification* lost the clause on reserved pictures given in words, since the list gives none now.

*Verification* lines that say no test checks a part (D-1242 to D-1245, D-193, D-582, D-791, D-833 and rows 1-41): not touched, as the handoff leaves them to the return step, though the Goal of the section names them.

## Checks

- `heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs`: exit 0, 47 pass.
- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"`: exit 0, 2 tests.
- The same with `-p "test_guideline_tables.py"`: exit 0, 2 tests.
  - The background command that ran these three ended with exit 1 from my final `tail` on two files; the three runs each printed exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "D-771|D-1241|kickPaw|kick-paw|pawKick|agileDodge"`: the two withdrawn rows, `former-names.ts`, the carried documents of older versions and their tests.
- Free memory before the tests: 19.3 GB.
- Not run: the full gate (CI on the branch), any other test.

## Own-work check

Requirement: the guides agree with the game. I read each new sentence against the code: `roundSigns`, `DEFENCE_SIGNS`, the wolf's `dodge` row, `scene-turn-looks.ts`, `opponent-row.tsx` with its CSS, `body-row-cells.tsx`, `RuleSide` and `announced-sign.css`. The two copies of each skill file are equal by `cmp`. Nothing was looked at in a browser.

## Walk

No behaviour a user sees changes: the only product files changed have their comments changed.

## Other places that state what changed

Searched for the list of what an icon is drawn for, the reserved signs of a fight, the count of body row cards and the two withdrawn numbers.

Changed (inside my Change): the four lists of icon kinds in `react-game-icon.tsx`, `icon-look.ts`, the styleguide and the section „Icons” of the skill (both copies); the styleguide's „karty są trzy”, now „poza walką”; D-1060 *Verification*.

Named only:
- `src/browser/styles.css:1676` (outside my Change): the comment lists icon kinds without a move of a creature.
- `src/browser/run-screen.css:994` (outside my Change): „A character without nature energy has three cells” without „outside a fight”; a fight adds the cell of stamina.
- `foundations/decisions.md`, D-1060 binding sentence (quoted by `tests/view/icons.test.mjs:359`): „things, creatures, archetypes, buildings, actions or signs of the interface” has no move of a creature. A change of a binding sentence, so not mine here.
- `foundations/decisions.md`, D-833 *Verification*, example „violates: the sign of a guard drawn over the stars”: there is no guard and no sign of one in the scene now. For the return step.

## Mismatches with the plan

- „the ice and the mark of a cut blow go”: neither skill file states them at this base, so there was nothing to remove.
- The handoff's ranges held; no row's words were missing.

## Reaches beyond the dispatch

- Entries D-143, D-309, D-720, D-830, D-831, D-1221, D-1262, D-1263, D-1264 in `foundations/decisions.md`, to check what the guides may say.
- Code: `fight-effects.ts`, `creature-movements.ts`, `scene-turn-looks.ts`, `scene-fight-steps.ts` (by search), `fight-time.ts`, `opponent-row.tsx` and `.css`, `body-row-cells.tsx`, `rule-row.tsx`, `rule-pick.tsx` and `announced-sign.css`, for the same reason.
- `tests/view/icons.test.mjs` (by search), since it reads the reserved list.
- `.the-way/task-cycle/change/slice.md`, `.the-way/elements/decisions/skill/decide_entry.md`, the passages on withdrawn numbers of `elements/decisions/template.md` and `elements/common/rules.md`, for the withdrawal.
- The sections of `merge-5-report.md` and `plan.md` (Foundation entries, Slice 33) that the section names.

## Working copies

`.runs/executor-33/` held an edit script and test logs; removed.

## Unread material

- `foundations/decisions.md`: D-1240, D-1242 to D-1245, D-582, D-771, D-774 and D-1241 were read whole or as printed; D-140, D-1060, D-833 without *Rationale* and *Rejected*; D-791 and D-193 were not read, since their *Verification* is left to the return step; of *Withdrawn identifiers* the table's header and last rows.
- `guidelines/styleguide-browser-view.md`: the truncated parts of the long outputs (lines of „States of shared controls” and of the screens Postać, Mapy, Programy, Wiedza) were not read; I changed it by search in the sections I read.
- Task lines 71-75: read in the handoff's copy.

## Searches not found or unclear

- The ice and the mark of a cut blow in the skill of the drawings (see Mismatches).
- The Goal asks for the *Verification* lines and the handoff leaves them to the return step; I followed the handoff.
