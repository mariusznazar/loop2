# Planner report — phase 2, the chosen drawings in the game

- Status: done with concerns
- Plan: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/phase-2/plan.md`
- Size report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/phase-2/plan-size.md`; six slices, all fit, the largest (slice 1) at about 148 000 of 150 000 estimated tokens
- Run: the size script; `sheet-frames.mjs measure` on the chosen and the old sheets; the variant reader on a directory with the README alone (it returns an empty list). Not run: tests, build, browser, the foundation check.

## Order

1. Foundation entries. 2. The craftsman and his script. 3. The bear, the fox and the styleguide. 4. Credits and texts. 5. The scene's data. 6. The craftsman in the movement branch's data, conditional.

Slices 1 to 5 depend on nothing outside this branch. Slices 4 and 5 share no file and may go side by side.

## The movement branch

- Read at 27cbccff: it holds the figure's form, D-710 and D-711, and draws the craftsman today from two pictures cut from the old one.
- Only slice 6 depends on it, and only if it reaches `main` first. If this task merges first, slice 6 is dropped and its section can be handed to that session.
- No slice before 6 touches the five files the coordinator named.
- Slice 6 is measured without the files of that branch. After the merge the orchestrator adds their ranges and D-710 and D-711 to its *Read* and measures again; it may then have to be split, since it stands at about 140 000 tokens now.

## Concerns

- That branch's mage has the same fault as its craftsman: `mage-bodies.png` and `mage-arms.png` are cut from the pack's mage, which the mage and wolf task has replaced. No slice here covers it; the orchestrators of those two tasks have to settle who does.
- Both branches change D-271: that one adds a paragraph on arms drawn from a pack's character, this one removes the craftsman of a pack. The second to merge has to resolve it by hand.
- `task/krajobrazy-map` and `task/rekwizyty-zasobow` also change `scene.ts`, and `task/skutki-w-walce-i-czary` changes `credits.ts`: conflicts are possible at the merge.
- No map with night is on this branch, so the look by night stays unchecked unless one arrives. If the merge of `main` brings one after slices 2 and 3, the orchestrator adds the look.
- Slice 2 counts the four directories `craftsman*` of materials as one pattern; they are moved and removed, and only one of them stays. It then has ten files, the limit.
- Row 4 of *Settlements to record* is written by changing D-640, so the plan uses none of D-750 to D-769.
- Between slices 3 and 4 the game still credits the bears' pack.

## Guidelines missing or uncertain

- `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` are so large that no slice can read both whole. Slices 4 and 5 touch `browser-view` or the scene's data without the styleguide in *Read*, and slice 3 touches no test and does not name the testing file. Slices 4 and 5 change no look.
- Slices 4 and 5 do not name `guidelines/coding-browser-module.md`: 4 removes one entry of a list, 5 changes numbers in data.
- Relation to the styleguide's order-of-work example: departed from; no library, token, screen or control changes.

## Reaches beyond the dispatch

- `foundations/`: D-271, D-272 in part, D-415, D-445 in part, D-539, D-540, D-601, D-640, the two facts, `sprite-credits`, the part map's parts and external context — to name what changes.
- Code and tests of the scene, credits, scripts and icons, to find what names the three figures.
- `git diff` of the movement branch from the merge base, and its `figures.ts` in part, `figure-parts.ts`, `scene-pictures.ts` in part; the lists of files changed on three other task branches.
- The commit `e1ea397b`, which recorded the mage and wolf task's foundation entries: its message and list of files.

## Working copies

`.runs/planner-2/` held two helper scripts and a copy of one README; removed. No worktree was made.

**Unread material:** `cycle.md` whole; `stages.md` and `request.md` only the beginning; the diffs of 5761feb9 and a41535c3 in part, edabba82 its text files whole. `guidelines/coding.md`: not read. `guidelines/coding-node-script.md`: its table. `guidelines/testing.md`: the test files in the gate, changing a test, the lists. `guidelines/styleguide-browser-view.md`: the style of the mage and the wolf, the screen of a map run, the order of work. `.claude/skills/loop2-play/SKILL.md`: its opening and headings. Of the entries the slices name beyond those above, only places and sizes. The slices' *Read* names whole what their agents need.

**Searches not found or unclear:** whether `.the-way/elements/common/foundation_check.py` refuses a guideline that names a deleted file; slice 2 changes the guidelines together with the files, so it does not matter.

## Questions

None.
