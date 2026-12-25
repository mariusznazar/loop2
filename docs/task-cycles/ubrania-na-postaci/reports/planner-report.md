# Report of the planner — ubrania-na-postaci

**Status:** done with concerns

- Plan: `.runs/task-cycles/ubrania-na-postaci/plan.md` — 23 slices, 10 foundation entries, all changed, none new.
- Size report: `.runs/task-cycles/ubrania-na-postaci/plan-size.md` — exit 0: every slice `fits` or `fits by ranges of <file>` (Slices 13, 16, 17, 18, 19 and 22).
- No open design choice and no reserved choice found. No slice that moves code out is needed: of the files the slices add to, the longest by the size rule's count are `run.ts` (683 code lines), `scene-memory.ts` (567), `drawings-list.ts` (544) and `scene-timeline.ts` (542), against a threshold of 800.
- Nothing was built, tested or opened in a browser. The base of each slice's checks is therefore not measured.

## Concerns

1. **The full measurement of the balance in Slice 1.** The skill `loop2-balance`, "Changes that need a measurement before the merge", asks one `--full` before and one after for a rebuilt function of the simulation. About 35 minutes each on many threads, much longer on 2 processes. The one kept file, `progression-0af24ea2.txt`, probably does not serve as "before": files of `src/browser/sim/data/` and `balance/cli.mjs` changed between 0af24ea2 and 8f9d9abf. I did not compute the base's fingerprints.
2. **Guidelines not read whole by the executors.** `styleguide-browser-view.md` (about 243 000 characters) with `testing.md` (195 000), `coding.md` and `coding-browser-module.md` is over the limit of 375 000 characters. Slices 16 to 19, which change Siedziba, Postać and Mapy, name the style guide whole. The slices of the scene (5, 10 to 14) name the section "The screen of a map run" and not the whole file. **This departs from the handoff for the screen of the map run:** with the whole style guide those slices do not fit beside their code and tests. `testing.md` is named without most of its section "Trust boundaries", and in the screen slices by its rules and the section on the document imitation only.
3. **Slices close to the limit.** The size of a file an earlier slice creates is not counted. Slices 16 to 19 stand at 142 000 to 148 000 of 150 000 tokens and read `standing-figure.tsx`, not yet made, too; at about 5 000 characters it still fits. Slice 20 stands at 142 000.
4. **Foundation entries and quotations.** The agent of the foundation step has to bring the quotations on lines `decision:` in tests to the reworded sentences, or the foundation check fails until Slice 19. The plan says so under its table and names the tests at risk.
5. **Tests may fail between the foundation step and a slice** only by what they assert of the code; the plan leaves no test failing on purpose.
6. **The six drawings are judged by eye.** If Slice 7, 8 or 9 is too much for one agent, the cut is by item.

## Questions open, with proposed answers

1. Does Slice 1 make both full measurements? Proposed: yes, in the background through the shared queue, while the next slices go on; its result is needed before the merge, not before Slice 2. Without it the evidence that play did not change is the simulation's tests alone, which the skill calls insufficient.
2. Is the departure on the style guide for the scene's slices accepted? Proposed: yes; the reviewer of the whole change reads the style guide and `testing.md` whole.

## The style guide's example of an order of work

Its example goes environment, values, one screen, that screen's states. The plan goes data and scripts, the view's rule, the drawings page, the scene, then the screens one by one. It departs because no new values of design are made and because the drawings page must exist before the drawings can be judged in motion. Each screen is still finished with its states in one slice.

## Reaches beyond the dispatch

- `scripts/`, `tests/` and `src/browser/` files the change touches — to name files, sizes and ranges.
- `.claude/skills/loop2-play/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md` — sections the walks and the drawings need.
- `.claude/skills/loop2-balance/SKILL.md`, "Changes that need a measurement before the merge" and the timing — for Slice 1.
- D-418 and D-419 — where the screenshots go. D-425 — the size rule.
- `.the-way`: `reading.md` of the product guidelines, `foundation_step.md`, `walkthrough.md`, `ui_check.md`, part of the style guide's skill, the head of `handoff_rows_check.py`.
- `README.md`, the list of pictures and the text on the two characters; `package.json`, the commands; the names and line counts of `.runs/pomiary/full/`.
- This planner's own session transcript — to recover the text of the plan after a hook had stopped the command that wrote it.

**Working copies:** `.runs/planner/`, holding only the plan's source text and three helper scripts; removed. No worktree was made.

**Unread material:**
- `guidelines/testing.md`: read lines 1-60, 393-452, the headings and truncated lines of its tables.
- `guidelines/styleguide-browser-view.md`: read 850-897, 1638-1714, 1964-1978 and the headings.
- `guidelines/coding-browser-module.md`: headings and sizes only.
- Read in part: D-190, D-271, D-272, D-322, D-389, D-415, D-425, D-446, D-452, D-481, D-539, D-554, D-600, D-640, D-710, D-711, D-720, D-830, D-831. D-418 and D-419 read nearly whole.
- `foundations/invariants.md` `map-run-repeatability` and the glossary entry combat turn: named in the plan, the first by its heading only.

**Searches not found or unclear:**
- Whether the base's fingerprints equal those of the kept measurement: not computed.
