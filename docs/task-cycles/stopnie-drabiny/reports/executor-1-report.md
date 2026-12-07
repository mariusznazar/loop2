# Executor report — Slice 1 of `stopnie-drabiny`: the heading „Kto idzie” clears the frame of hint 1

**Status:** done with concerns (concerns listed under **Unread material** and **Searches not found or unclear**).

## Commit and files

- Commit `c2af248f` on `task/stopnie-drabiny`: `fix: :bug: clear the focus outline of the heading Kto idzie from hint 1`.
- `src/browser/maps-screen.css`: 4 added, 2 removed lines.
  - Rule `.maps-who-heading`: `margin: 0 0 var(--space-m)` changed to `margin: 0 0 var(--space-l)`. One rule, no `@media`, no new token.
  - The comment above the rule gained one sentence saying why `--space-l` stands (the heading's focus outline reaches 4 px below it, `--focus-width` 2 px plus `--focus-offset` 2 px, and must stand wholly above the frame of hint 1 in both layouts).
- Working tree is clean after the commit. The commit is by path (`git add src/browser/maps-screen.css`).

## Checks (command, exit code)

Each check was run on the base `aa7584bf` and again after the change.

| Check | Base | After change |
|---|---|---|
| `npm test -- tests/view/hints-maps-screen.test.mjs` | exit 0 (pass, 8 of 8 listed by the runner) | exit 0 (pass 8, fail 0) |
| `npm test -- tests/view/maps-screen.test.mjs` | exit 0 | exit 0 (pass 54, fail 0) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0 (`OK`) | exit 0 (`OK`) |

- No check failed, so no failed-and-rerun pair exists.
- Not run by me: the full gate (`npm test` with no file), held back by the handoff; the foundation check and the instruction check (the slice touches no foundation file).
- Also run: `npm run build` (exit 0), needed so the running game serves the new stylesheet. `npm run local` and `npm run local:stop` ran as the walk requires.
- Failing-test proof of the slice: not applicable as a red-green run. The slice is a CSS value with no unit test that reads the layout; the measurement in the walk below is the verdict.

## Walk (`.the-way/task-cycle/change/walkthrough.md`)

**Does the change alter behaviour a user sees:** yes. It moves the „Kto idzie” heading and everything under it down by 4 px on the Mapy card of every map with characters, in both layouts. Judged by the walk, not only by the tests.

**Way to the running product:** `npm run local` (server `https://127.0.0.1:50205`, start at 12:33:51 on 2026-12-06, stopped at about 12:40). Browser: Playwright CLI 0.1.22 (`playwright-cli`), Chromium, no touch for the computer layout; the phone layout was made by `playwright-cli resize 360 740` on the same page, without touch emulation (see limitations).

**Setup of the state:** a new account through the login card (made-up address at `example.test`), one character „Ala”, the map „Skraj lasu” opened from the list of maps. Hint 1 („Nie sterujesz postacią bezpośrednio…”) stood at the first character's program list, as the data says (moment `mapCard`, place `whoGoesProgram`).

**Measurement:** the heading's focus outline is computed as the heading box plus 4 px on each side. Keyboard focus was given by `focus()` on „Wejdź — wybierz postać” and `Enter`, so the heading showed `:focus-visible`. The distance is the top edge of the hint frame minus the bottom edge of the outline.

| Layout (page area) | Base (margin 12 px) | After (margin 16 px) |
|---|---|---|
| Phone 360 × 740 | outline bottom 878.44, frame top 876.06: **overlap 2.38 px, not clear** | outline bottom 510.44, frame top 512.06: **clear by 1.63 px** |
| Computer 1280 × 720 | outline bottom 383.08, frame top 382.66: **overlap 0.42 px, not clear** | outline bottom 383.08, frame top 386.66: **clear by 3.58 px** |

The heading stayed focused (`document.activeElement`) in both layouts, and the outline stayed on it.

**Plan of cases and verdicts:**

| Case | By what | Verdict |
|---|---|---|
| Heading outline wholly above hint 1's frame, phone 360 px wide | measurement of the running game (getBoundingClientRect, Chromium) | **checked, pass** (clear by 1.63 px) |
| Same, computer 1280 × 720 | same | **checked, pass** (clear by 3.58 px) |
| Heading keeps the focus and its outline with hint 1 standing | `document.activeElement`, `:focus-visible` | **checked, pass** |
| Page after the change: no sideways scroll, no text crossing a frame, no control under 48 px, nothing outside the window (phone) | `.playwright-cli/phone-measure.js` on the open phone page, after closing hint 1 with „✕” | **checked, pass** (`scrollsToTheSide` false, all three lists empty) |
| Hint 1 closed with its „✕” | click on „Zamknij podpowiedź” | click succeeded; the frame's disappearance and the heading's position after it were **not measured**, so this row is unchecked as a verdict |
| Touch tap on „Wejdź — wybierz postać” in the phone layout | not performed (see limitations) | unchecked |
| Other maps and other characters (the margin applies to all of them) | not performed | unchecked, reason: the change is one rule with the same margin for all cards; not separately walked |
| Side observation | none noticed that is outside the task | noted below |

**What I did not check, and why:**
- Touch in the phone layout: the page was resized, not opened as a touch phone (the phone config file of the skill, `cli.phone.config.json`, needs a new session and a new sign-in). The layout measurement does not depend on touch, but a tap behaviour was not walked.
- Other screens that use the rule: none; the rule is `.maps-who-heading` only, used once in `maps-screen.tsx:634`.
- The screenshot: taken, kept locally, not published (see **Other places** / remainder below).
- Before-and-after comparison of the whole card: only the two measured points.

**Side observations:** none that bear on the task.

**Requirements left to a later slice:** none named by this slice's *Goal*.

**Errors outside the task's scope:** none found.

## Screenshot (`ui_check.md`, loop2-play "Show a screenshot to the human")

- One screenshot was taken, of the phone layout after the change and after closing hint 1: `.playwright-cli/heading-phone-after.png`.
- Not published. The handoff does not name the public screenshots repository, and the route in the skill pushes to a public repo with the owner's `gh`. I did not push; no link is available for the request.
- Remainder: the file stays at that path because the orchestrator has not decided on the push; the reason is that the publication step is not in the handoff. The folder `.playwright-cli/` is ignored by git.
- Also taken: no computer-layout screenshot (the measurements cover it).

## Own-work check (`SKILL.md` section 3)

- Requirement most likely not met: the outline must clear the frame in the phone layout at 360 px, and the margin is 12 px to 16 px; the frame moves 4 px down with its list, so the gain is exactly 4 px. The check that catches it: the measurement above, which reads both boxes in the running game. It showed 1.63 px clear in the phone layout and 3.58 px clear in the computer layout.
- Requirement: "one rule for both layouts, no new token and no `@media` block": met, the diff has no `@media` and no new token.
- The token invariant passed, so the new value is read through `var(--space-l)`.

## Working copies

- `.runs/executor-1/` (logs, `measure.js`, build log): removed.
- `.playwright-cli/phone-measure.js`: removed.
- `.playwright-cli/heading-phone-after.png`: kept, remainder, see the screenshot section.
- The game was stopped (`npm run local:stop`: "Local starts stopped: 1"); the browser was closed (`playwright-cli close`).
- `dist/` was rebuilt by `npm run build` (ignored output of the build, not committed).

## Unread material

- `guidelines/styleguide-browser-view.md` (named by the handoff, "read whole"): read lines 1–509 of 2427 only. The part read covers the roles table, „Each role in its meaning”, „Every background with its text”, „No value in place of a design token”, „Visible focus”, „Contrast of every pair”, „States of shared controls” and its shared-control entries, and the start of „A fault of one screen is fixed in its component”. Not read: lines 510–2427, which include the rule „Hints of the tutorial”, „The screen Mapy”, „Two layouts and one threshold between them” and the rules after them. The read part does not forbid the change; the unread rules were not checked against it.
- `foundations/decisions.md` D-482 (the handoff's range 14076–14180): read the part that the handoff's range 14061–14163 names (the whole D-482 entry through its Rejected list), not the adjacent text past the entry.
- `task.md` lines 35–39 read (item 7). `plan.md` not read (the handoff copies the slice word for word).
- `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` (partial), `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.
- The `src/browser/maps-screen.css` file read whole before the edit.

## Searches not found or unclear

- Search for other places that state the heading's space (`space under the heading`, `odstęp pod nagłówkiem`, `maps-who-heading`) across `foundations/`, `guidelines/`, `src/`, `tests/` and `docs/`: found only `src/browser/view/maps-screen.tsx:634` (the element with the class) and the tests at `tests/view/hints-maps-screen.test.mjs` lines 123, 141, 345, 352, 360 and `tests/view/maps-screen.test.mjs` lines 719, 802 (they read the element and its text, not its margin). No place states the margin value. Nothing changed outside `src/browser/maps-screen.css`.
- The styleguide rule „Hints of the tutorial” was not searched for a statement of the heading's space (it lies in the unread part of the styleguide; see above).

## Other places that state what changed

- Search: `margin`, `space-m`, `maps-who-heading`, and the comment text about the space under the heading, across the repository (excluding `.the-way`): no other file states the value 12 px or `--space-m` for this heading. The comment in `maps-screen.css` was updated in the same change.
- Changed: `src/browser/maps-screen.css` only.
- Outside my *Change*: none.

## Own choices

- Chose the step `--space-l` as the slice's *Goal* gives; no other value was tried. The alternative `--space-xl` (24 px) was not measured: `--space-l` already clears both layouts with margin to spare, and a larger step would push the names down more than needed.
- Did not change the text of D-482 or the styleguide; the slice does not require it.

## Problems observed

- None in the product's behaviour. The baseline overlap (2.38 px phone, 0.42 px computer) was measured before the change and agrees with the goal's wording.
- Cause of the overlap (verified by measurement): the heading's outline reaches 4 px below its box, and the frame of hint 1 is anchored to the top of the program list, which lies 12 px below the heading's margin, so the margin alone decides the gap.
