# Report of the executor of slice 22

**Status:** done

## Commits and files
- `ef0042d3` fix: scroll a step of a later moment to an element mostly out of the window
- `src/browser/view/controls/react-tutorial-step.tsx` (new exported `laterScroll`; `measuredStandingScroll` builds one `StandingInput` and calls `laterScroll` for a later moment, `standingScroll` for a first visit; header comment updated)
- `tests/view/tutorial-step-place.test.mjs` (+ one case, written first)

## Choice
`laterScroll` (pure, in the step's file, beside `standingScroll`) returns 0 only where the visible part of the element is at least half of min(element height, window height) AND the frame has a place whole in the window as the page stands; otherwise `standingScroll` with `nearest`, which already minimises the part of the element left out first, so "as little as brings it in" comes with it. The threshold "half" is mine (the task names no number); rejected: a fixed px share (breaks for tall elements), "any part visible" (the old rule, the bug). Cost if wrong: a step scrolls slightly more or less often at the boundary of half.

## Checks (command, exit)
- Case first, failing: `npm test -- tests/view/tutorial-step-place.test.mjs` exit 1 ("expected 166, got 0"), with the old condition (any part visible) inside `laterScroll`.
- After: same command exit 0 (5 pass); `npm test -- tests/view/tutorial-step.test.mjs` exit 0 (30 pass); `npm test -- tests/view/tutorial-step-reach.test.mjs` exit 0 (16 pass). `npx eslint` on both files exit 0; `npx prettier --write` left both unchanged.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 0 errors (the six expected ones did not show, none other).
- Not run: the full gate (held back); `check_instructions.py`.
- Name of the break the case catches: a later-moment step that leaves the page where it stands with only a sliver of its element in the window (bug), or one that scrolls an element standing mostly in the window (bug).

## Own-work check
Requirement most likely unmet: on the phone, from the top of the page, the band of a discovery with 21 px in the window comes into the window with its step. Check: the real product (below). Showed it does. Mutation in the head: threshold removed (old behaviour) fails the case (seen); `nearest` dropped would scroll to the middle (the 166 expectation catches it); a first-visit step is untouched (not passed through `laterScroll`; `tutorial-step.test.mjs` first-visit case at line 760-785 passes).

## Walk (walkthrough.md)
Alters what a user sees: yes (scroll of later steps). Where: Windows 11, Chromium via `playwright-cli` against `npm run local` of this worktree (https, a made-up account at example.test), phone = `.playwright/cli.phone.config.json` (360 x 740, touch), desktop = 1280 x 720 no touch.

| Case | By what | Verdict |
|---|---|---|
| 360 px touch, page at top, discovery stop of a map run (rule "Zawsze - Eksploruj" added, 16x), band `.discovery-band` at 719..948 (21 px of 229 in the window); "Pokaż podpowiedzi od nowa", dismiss the earlier step "Niezapisane zmiany", Odkrycie step stands | `getBoundingClientRect` of band and step, `scrollY` | pass: scrollY 0 -> 209, band 510..739 whole in the window, step 222..498 above it |
| 1280 x 720, same moment | same reading | pass: scrollY 0 throughout, band 137..290, step 302..548 |
| Side observation | - | On the phone, the first step of the restored queue ("Niezapisane zmiany") scrolled 0 -> 645 as its element stood out of the window; not this slice's rule (its element not in the window), not compared with the base. |

Not checked: base comparison in the browser (no second build of the base; the unit case failing on the old condition stands for it); the band of a discovery after a reload; a phone walk where the Odkrycie step is the first of the queue (it came second, after I scrolled to the top). Left to a later slice: none. Errors outside the task: none seen.

## Other places that state what changed
- Searched `wholly out of the window`/`only where its element` (git-listed files, multiline): one hit outside my Change: `tests/view/tutorial-step.test.mjs:791`, the title "a step of a later moment scrolls the page only where its element stands wholly out of the window, and then as little as brings both in" — still true for its three cases, but now narrower than the behaviour (mostly out also scrolls). Named, not changed.
- The doc comment of the file header (changed, in my Change).

## Unread material
- `guidelines/styleguide-browser-view.md`: not read (no visual change; the change is a scroll rule in TypeScript).
- `guidelines/coding-browser-module.md`: not read.
- `guidelines/testing.md`: read whole; `guidelines/coding.md`: read whole; `src/browser/AGENTS.md`: read.
- `task.md:46` item 14: not opened; I worked from the handoff's copy of the slice.
- `.claude/skills/loop2-play/SKILL.md`: lines 1-281 and 599-615 read.
- `tests/view/tutorial-step.test.mjs`: read lines 770-850 only.
- `ui_check.md`: not read (no screenshot shown).

## Searches not found or unclear
- none

## Working copies
Walk files in `.runs/executor-22/` and `.playwright-cli/` removed; local start stopped (`npm run local:stop`, 1 stopped).
