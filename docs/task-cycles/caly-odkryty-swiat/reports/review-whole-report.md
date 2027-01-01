PASS 889f6bc1c85d8acc0d59b996b22c4c84dea11a0b

# Review of the whole change, range 4cd1e2ac5..889f6bc1c

The change is no plan (slice: none). Counts: Critical 0, Important 0, Minor 2, outside the task 0.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The outline of the arrow takes `tile-hidden` outside its written meaning.** `src/browser/journey-map.css:24-31` (`.camp-arrow`, `stroke: var(--tile-hidden)`). D-41 and the table of roles of the styleguide (`guidelines/styleguide-browser-view.md:42`) give this role one meaning, a place not yet known, and the styleguide's rule "Each role in its meaning" holds every role to it; the pair `accent` / `tile-hidden` is named neither in D-42 nor in the invariant `design-token-contrast`. The styleguide's own paragraph on the journey (line 1344) describes the use and names D-42 as its reason, so a reader finds the use but no decision that allows it. Nothing the player sees is wrong: the task prescribes this dark outline and says D-41 and D-42 stay unchanged, the ratio is above 3:1 and the test "the arrow has an outline that stands out from it and lets the pointer through" in `tests/view/journey-map.test.mjs` holds it. Fix outside this change: one sentence in the decision that holds the use, if the human wants the foundation to name it.
2. **Comments left unwrapped after an insertion.** `src/browser/run-screen.css:102` (about 150 characters) and `:1604`, `src/browser/view/terrain-drawing.tsx:122-123`, `src/browser/view/map-card.tsx:9-10` (a line broken after "Whether"), `tests/view/journey-terrain.test.mjs:1-3` (a line of two words). Each was wrapped before the change; Prettier does not rewrap comments, so no check catches it. Consequence: reading only.

### Outside the task

None that I confirmed. The two "Problems observed" of the author stand under **Declined to judge**.

## What I tried that could have failed

Browser probes on the built head, worlds made by hand, the journey paused (Chromium, headless, real scrollbars shown where a scrollbar was tried):

- **Window at 1280 x 720, a world 26 tiles high and one 21 tiles wide:** the whole world, the camp, the legend and the line of a tile stand in the window with no scroll (scrollHeight = clientHeight, 574; scrollWidth = clientWidth, 1073). Seen in the screenshots as well. This goes beyond the 42 tiles the author measured.
- **Phone, 360 x 740:** the card is 580 px high and the bar of the tabs 52 px, so the card stands whole under it with 108 px to spare.
- **Scrollbar, windows 1100 x 800 and 700 x 1000** (the author had not tried it): the thumb was dragged up and sideways with holds of 350 ms, longer than the 150 ms after which the frame sets its reach anew while the button is still down. The picture follows the thumb with no jump, in a straight world and in a bent one, also where the reach of the other axis changes during the drag.
- **Wheel:** pans, and at the edge scrolls the page.
- **Touch, real touch events in a bent world of 31 steps:** pans both ways, reaches the camp, marks nothing; at the edge the page scrolls (589 to 694) and the frame stays; a tap marks its tile, the mark outlives a pan, and "Pokaż postać" returns to exactly the first place.

One probe seemed to show a pan that marks a tile. The cause was the probe: it had clicked the tab with an emulated mouse, whose pointer stayed over the frame. With a tap in its place no pan marked anything.

By reading I also checked the geometry of the arrow, the 37 tiles of the surroundings, the line of a hidden tile, the unchanged path of a game map, the key by the seed for "Restart", following again after the tab and the screen, and that each tile can be brought to the middle; I found no fault.

## Judgement of the author's check and walk

The author's claims I repeated hold. The two gaps the author named, the scrollbar and the fit of the window beyond 42 tiles, are closed by the probes above. I did not repeat the walk of a running journey at pace 2x nor the measure of a long journey. The drawing of a game map (not a journey) was not opened in a browser in the large window by the author nor by me; its code path is unchanged by reading, and the tests on it pass in CI.

Trust boundary touched: none. Irreversible operation: none. Save version: unchanged. Invariant tests changed: none. No screenshot is in a commit.

## Declined to judge

- That hovering a tile makes the small card taller, so the table under it shifts (reported by the author as older): I did not compare it with the base.
- That the window may cover "Powiększ" at 1280 x 720: in my screenshots the button stands under the window's lower edge, visible; where it stands depends on how far the page is scrolled. D-1100 gives three other ways to close.
- Whether the pictures are pleasing: the human's, from the screenshots of the merge request.

**Parts neither checked nor named:** none.

**Checks the product gives this review:** mutation testing by the reviewer of the whole change is due only for a change of a rule of the simulation; this change has none. The comparison of the new tests with `guidelines/testing.md`: each names what it catches and reads behaviour; no exclusion under "Not tested on purpose" has met its condition of return. The styleguide: compared, finding 1. The size of functions and files: held by the quality test, which passed in CI.

## Checks run

- `git rev-parse HEAD`: the reviewed commit; `.the-way` at the pinned 05c7b2724b8d246d007518ad38d3e955c977fef8. Exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. Exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings. Exit 0.
- `python -B .the-way/task-cycle/change_file_sizes.py 4cd1e2ac5 889f6bc1c`: exit 0; the largest new file of code is `journey-world-frame.tsx`, 257 lines.
- `npm run build`, then `node --test --test-concurrency=2` on `journey-map`, `journey-pan` and `journey-terrain`: 28 pass, 0 fail.
- CI run 53126600220 on this very commit, the one command in four parts: success. So I ran neither the quality tests nor the size test again.
- The probes above: all pass in their last form. Earlier runs failed through faults of the probe itself: a hand-made save the game refused, a selector with two matches, a scrollbar outside the window.

Long commands: none over 5 minutes. Waiting for CI took under 4 minutes.

Reaches beyond the dispatch: none. Local servers and headless browsers of the probes ended with them.

Working copies: no worktree was made. Probes and their screenshots stood in `.runs/review-whole/` of the task's worktree and the directory was removed. The build wrote the ignored `dist/`.

## Unread material

Decisions read whole: 7 (D-41, D-499, D-512, D-1100, D-1420, D-1476, D-1595). D-42 was read but for the end of its rationale. D-19 and D-396 were read as their answers and their changed parts. Of the index of the selection I read the answers from D-75 to D-334 and of D-346, D-349, D-368, D-371, D-385, D-515, D-1160, D-1166, D-1473 and D-1474; the rest of the decisions listed in full and all those listed by heading alone I read as headings. Of the invariants I read the five reached by the change and `design-token-contrast`; of the glossary "journey" and "land"; of the part map the start of the entry of browser-view.

## Searches not found or unclear

None.
