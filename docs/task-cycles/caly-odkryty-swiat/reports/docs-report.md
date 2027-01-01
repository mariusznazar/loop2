# Report: the styleguide and the skill loop2-play

- **Status:** done

The section "After the merge of the two parts" at the end holds the state of today; what stands before it
was written on the branch of the documents, and its four concerns are settled there.

## Commits (branch task/caly-odkryty-swiat-docs)

- 5324e6190 docs(skills): :memo: bring the two copies of loop2-play in line
- fe925c09c docs(skills): :memo: say what the drawings of a journey show and how to move its world on a phone
- d18037513 docs(guidelines): :memo: describe the drawings of a journey and let its world scroll in its frame

Added, removed, file:

- 45	4	.agents/skills/loop2-play/SKILL.md
- 45	4	.claude/skills/loop2-play/SKILL.md
- 17	9	guidelines/styleguide-browser-view.md

## Concerns: what has to follow, outside my files

1. **The second copy of the skill: settled.** On the orchestrator's message `.agents/skills/loop2-play/SKILL.md`
   was made equal to the first copy and committed (`5324e6190`); the test of the two copies passes.
2. **The list `ALLOWED` of `tests/browser/screen-layout.test.mjs`** needs an entry for the frame:
   decision `D-1595`, in `framesThatScrollToTheSide`, at `div.journey-world-frame `, for the screen of
   the journey. The measure names an element by its first class, so `journey-world-frame` has to be
   the first class of the `div`.
3. **D-1595** is not in the log of this branch: the foundation check gives 7 errors, all
   "`D-1595` names no decision of the log", until the other agent's entry is merged.
4. The styleguide says the dark outline of the arrow has at least 3:1 against each colour of a land
   and names no role for it, since the code picks it. The list of files of the section "The screen of a
   map run" names no new file, since I do not know which the other agent makes; a new file of the
   drawing is to be added there.

## What changed

- Styleguide: the frame of the world as the third exception in the rule on scrolling to the side, in its
  paragraph on the measure too; „Powiększ” beside „Okolica”; the window of the world among the blocks a
  click outside closes; seven points in the section of the screen of a map run (window; distance and
  legend; arrow; frame of the phone; following and „Pokaż postać”; limits of moving; no animation).
- Skill: what the two drawings show, how to move the world by a swipe, a note on tapping a tile out of
  sight, the frame among what the measure may list.
- `phone-measure.js` is not changed: it lists every frame that scrolls and holds no list of allowed
  ones; what is allowed stands in `SKILL.md` and in `ALLOWED`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B -m unittest tests/quality/test_styleguide_length.py` | 0 | 154645 characters of 170000 |
| `python -B -m unittest tests/agent_workflow/test_loop2_play_skill.py` | 0 | 8 of 8 pass; before the second copy was brought in line it exited 1, on the identity of the copies |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, all D-1595, concern 3 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

Own-work check: the requirement most likely missed was that the skill's instructions for the phone work
as written. In headless Chromium at 360 × 740 with touch, on a made-up page with a
`div.journey-world-frame` of 320 × 380 px over a drawing of 1500 × 900 px, scrolled to 300, 200:

- the swipe first written, `Input.synthesizeScrollGesture`, moved nothing at once, so touch events
  replaced it; the code as it stands in the skill moves the frame from 300, 200 to 684, 520;
- `phone-measure.js` lists the frame as `div.journey-world-frame "" content 1500 > frame 320` and
  nothing else; with the class changed to `other` it lists `div.other`, so no other frame is let through.

Not checked: the texts against the real screen, whose code the other agent makes at the same time; the
note that Playwright first scrolls the frame to a tile out of sight, which rests on how `tap` is known to
work. Prettier is not installed in this worktree and was not run. The full suite is CI's. The change
alters no behaviour a user sees, so there is no walk.

## Other places that state what changed

Searched for `Rysunek mapy`, `framesThatScrollToTheSide`, `region-scroll`, `phone-measure`, and "drawing"
with "journey" in the guidelines and skills. Changed on the orchestrator's
message: `.agents/skills/loop2-play/SKILL.md`. Named, not changed, all outside my files: `ALLOWED` in `tests/browser/screen-layout.test.mjs`; D-19, D-396,
D-1100 and D-1476 in `foundations/decisions.md`, the *Verification* of D-396 among them, which names only
a bar of tabs and the strip of a region; the head comments of `src/browser/view/map-card.tsx` and
`src/browser/journey-map.css`, which say that a legend stands under each drawing of a journey.

## The rest

- Choices: the swipe is written out in the skill rather than left to each agent, at the cost of about 30
  lines; the description stands in the section of the screen, not in the general rules, since it
  concerns one screen.
- Reaches beyond the dispatch: D-931 with its test (the limit of the length), D-1420 (the tab „Teren”),
  `map-card.tsx`, `journey-map.css`, the window's rules in `run-screen.css`, `screen-layout.test.mjs`
  and `test_loop2_play_skill.py`, the mockup `caly-swiat-1.png`.
- Working copies: the scripts of the check stood in `.runs/docs/wt/.playwright-cli/` and the edit scripts
  in `.runs/docs/`; removed. `.runs/docs/wt/` stays, as the handoff says, with `.the-way` initialized.
- **Unread material:** none
- **Searches not found or unclear:** none

## After the merge of the two parts

Commits on `task/caly-odkryty-swiat`, not pushed:

- a65ce9ac5 docs(guidelines): name the files of the drawings of a journey and match their text to the code
  (`guidelines/styleguide-browser-view.md` +3 -3)
- 889f6bc1c docs(skills): read the move of a journey's world by the place of its camp
  (`.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md`, +8 -3 each)

The four concerns: the copies of the skill are equal; `ALLOWED` holds the frame; D-1595 stands in the log;
the three new files and `src/browser/journey-map.css` stand in the file list of the section.

What the code showed to be wrong in my text, and was corrected:

- The outline of the arrow is in `tile-hidden`; the styleguide now names the role.
- At the end of a pan the finger scrolls the page up and down only. To the side the frame keeps the move
  (`overscroll-behavior-x: contain`), since a browser may take it for the way back; the styleguide now says so.
- The swipe of the skill answered with `scrollLeft`, which the frame sets anew when it rests, so the numbers
  meant nothing. It now answers with where the camp stands in the frame.

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B -m unittest tests/quality/test_styleguide_length.py` | 0 | passes |
| `python -B -m unittest tests/agent_workflow/test_loop2_play_skill.py` | 0 | 8 of 8 |
| `npx prettier --check` on the styleguide and the skill | 1 | the styleguide passes; the skill is not in its style, nor was it on the base |

In the real game, in Chromium at 360 × 740 with touch, on the journey of `tests/browser/known-game.mjs` (a
small world), by a file run with `node --test`: the swipe as it stands in the skill moved the camp from
117, 218 to 117, 182 and „Pokaż postać” appeared; to the side there was nothing to show, so nothing moved.
`phone-measure.js` listed `div.journey-world-frame` alone among the frames that scroll, with the other
lists empty. A tap on „Pokaż postać” took the button away.

Not checked: that a tap by Playwright on a tile out of sight scrolls the frame first. The world of that
journey is small, and no tile of it stood out of sight.

For the review: `tile-hidden` means "a place not yet known" in D-41 and the table Roles, and the outline of
the arrow is a second use of it, for the contrast of D-42 alone. I changed neither the table nor D-41.

Removed: the worktree `.runs/docs/wt/`, the branch `task/caly-odkryty-swiat-docs`, and the files of the
check in `.runs/docs/`.
