# Report of the planner

- Status: done with concerns
- Plan: .runs/task-cycles/potrawy-kucharza/plan.md, 25 slices
- Final size report: .runs/task-cycles/potrawy-kucharza/plan-size.md; every slice fits, six of them by ranges of one file (Slices 5, 7, 11, 12, 18, 20)
- Open design choice or reserved choice: none found

## Concerns

1. Slice 5 (the icons) reads about 149 300 tokens of the 150 000 allowed, counted by ranges. Anything added to its *Read* goes over.
2. Tests of the saved game fail from Slice 2 to Slice 12. The red files are named in the *Goal* of Slices 2, 9 and 10. They come from a measure: the things, actions, condition and tree were added as a stub to a copy of the code and most tests of `tests/sim` and `tests/view` were run. The stub held rough data, so a slice may meet a further red test or find one of the named ones green.
3. The two tests of the drawings page that need the installed packages could not run in the copy (`drawings-list`, `drawings-motion`, `drawings-page`, `drawings-unit`). That `drawings-list.test.mjs` needs a change is read from the change that brought the lantern, which changed it, and not measured.
4. Slice 3 makes the actions without tests; Slice 4 adds them. The reason is the size: one exhaustive list of the view (`DOING_NOUN` in `src/browser/view/rule-fault-words.ts`) brings the guidelines of the view into the slice of the actions.
5. The version of the save is 39 in the plan, one above this branch's base. Another session takes 39 too, so the orchestrator settles the number when it takes main; then the names `carried-document-38.mjs` and `carried-fields-38.test.mjs` move with it.
6. A dish that works at the camp, the camp's embers and the generator of the extra portion are passed over when a later version carries this save, as D-206 leaves other work at the camp. The cost is written under *Choices*.
7. The move out of `run.ts` rests on an estimate of 20 to 30 lines against 25 free.

## Guidelines missing or uncertain

- No guideline says whether an action that is no combat one needs its movement in the same change; two tests of the view ask for it, so Slice 8 follows.
- `guidelines/coding.md` with the guidelines of the view and of the tests takes about 283 000 of the 375 000 characters a slice may read, so every slice of the view has to be small. That is why there are 25 slices.

## The order against the styleguide's example

The example goes from fonts to tokens, then one screen, then its states. This change needs no font and no token, so the first two steps fall away. After the rules of the game come the shared cell of a value and its screen (Slice 18), then the chronicle, the pick, the scene, the card and „Wiedza”.

## Reaches beyond the dispatch

- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": how a move and the unchanged measurements are proved (Slices 1 and 17).
- `balance/craftwork.mjs` and the tests of the balance instrument: whether a dish would enter its lists.
- The history of the change that brought the lantern: which tests a new thing and a new action change.
- `src/browser/sim/furnace.ts` and its embers: the pattern for the embers of a campfire.
- `foundations/environment_facts.md`, entries of icon titles: what an icon needs.
- `.the-way/task-cycle/handoff_rows_check.py`: how the entries of the plan's table are numbered.

## Working copies

One copy of the sources and tests stood in `.runs/planner/wc` under this worktree, with a stub of the new data. It is removed, and so is `.runs/planner`. The run of tests in it went through the shared queue with 2 processes; I stopped its first run, by its process identifiers, to leave out the slowest tests, and started it again.

## Checks

- `slice_size.py`: exit code 0.
- No gate, no `foundation_check.py` and no test of the repository itself were run; this stage changed only the three files of the record.

**Unread material:** `foundations/glossary.md`, its headings alone; most invariants, their headings and ranges alone; D-22, D-438, D-477 and further long decisions in part; `src/browser/sim/saved-game.ts`, `understanding.ts`, `program-check.ts`, `data/items.ts`, `data/skills.ts`, `src/browser/view/body-row.ts` and `chronicle-entries.ts` in part; `.claude/skills/loop2-play/SKILL.md`, its headings alone; `guidelines/coding-node-script.md` and `guidelines/coding-balance-instrument.md` not read; most test files, their lists of tests alone.

**Searches not found or unclear:** no test file of the card of adding a character by the name of its module, `team-cards.tsx`; `archetype-choice.test.mjs` and `headquarters-screen.test.mjs` cover it. Whether `styles.css` needs an own style for the second line of a cell in the phone layout was not measured.

## Open questions

none
