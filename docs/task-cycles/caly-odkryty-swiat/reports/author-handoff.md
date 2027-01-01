# Handoff: the one author

Read `reports/common-handoff.md` beside this file first; it binds you.

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task: `.runs/task-cycles/caly-odkryty-swiat/task.md`, whole. It is the requirement, with its three rows of *Settlements to record* and the projected entry under *Decisions in play* (goes in under D-1476).
- Report: `.runs/task-cycles/caly-odkryty-swiat/reports/author-report.md` (input of the cycle's scripts). Directory for your working copies: `.runs/author/`.
- Foundation to read: decisions D-19, D-40, D-41, D-42, D-276, D-311, D-396, D-512, D-515, D-1100, D-1166, D-1420, D-1473, D-1476 in `foundations/decisions.md`, and the index of its section "Journeys" (`python -B .the-way/elements/common/decision_index.py --output <file in .runs/author/> --section Journeys`), opening an entry whole only where it bears; the part `browser-view` of `foundations/part_map.md`; the invariants of that part; the glossary terms you use.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `src/browser/AGENTS.md`. Skills: `.claude/skills/loop2-play/SKILL.md` for the browser; `.claude/skills/loop2-scene-art/SKILL.md` only if you add a picture or an icon.

## Your files, and the parallel part

A second agent writes, at the same time and in another worktree, `guidelines/styleguide-browser-view.md` and everything under `.claude/skills/loop2-play/` (the measure `phone-measure.js` included). **Do not edit those files.** Where they need to say something you learned (a name, a behaviour), put it in your report. The contract between the two parts: the element of the phone layout that scrolls the world of the journey is a `div` with the class `journey-world-frame`, the only new frame allowed to scroll to the side in the phone layout. Everything else of the change is yours: `src/browser/**`, `tests/view/**`, `tests/browser/**`, the foundation entries.

## Points of the requirement that are easy to miss
- A finger that has nothing left to pan in a direction scrolls the page, as in an ordinary scrolled frame of a browser.
- After the player panned, the frame keeps showing the same tiles while the world grows, in every direction of growth.
- Every drawn tile can be brought to the middle of the frame, and the frame never loses all of them — the drawn world need not be a rectangle.
- A drag does not pick a tile.
- With the world of a journey of 1800 game minutes the drawings keep up at pace 2×.
- The drawing of a game map, its heading and its window do not change.

## Check in the real game
At 1280 × 720 and 360 × 740 with touch: close to the camp, a dozen or so tiles and at least 40 tiles from it, and after the end of the journey. Save screenshots of the computer and the phone at the three distances where the product settles for screenshots (`.the-way/task-cycle/change/ui_check.md`), and list their addresses in your report: they go into the pull request.
