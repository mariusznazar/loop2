# Executor report: slice 6 — the records on the strip „Podróż” and on the page of a journey

**Status:** done, with concerns (listed at the end). Nothing pushed, nothing merged, no other slice started.

## Commits

Branch `slice/rekordy-6`, base `0c5b56a1c`:

- `c4aefe20f` test: :white_check_mark: expect the records of a journey on the strip and on the page
- `48a066965` feat: :sparkles: show the records of a journey on the strip and on the page

Author e-mail on both: the account's own address, as the user's rule for this account gives it.

## Files changed (added / removed lines, base to HEAD)

| File | + | − |
|---|---|---|
| `src/browser/view/journey-strip.tsx` | 38 | 5 |
| `src/browser/view/journey-page.tsx` | 44 | 1 |
| `src/browser/view/maps-screen.tsx` | 2 | 0 |
| `src/browser/journey-strip.css` | 11 | 2 |
| `src/browser/journey-page.css` | 8 | 2 |
| `tests/view/journey-strip.test.mjs` | 90 | 9 |
| `tests/view/journey-page.test.mjs` | 96 | 0 |

What it does:

- `journey-strip.tsx`: new pure function `recordsCharacter(characters, viewerId)`. It returns the character picked in the switch; with „Cała drużyna” or no switch it returns the one with the largest `farthest`, the first in team order on ties. The strip shows `{name} · najdalej {tilesText(farthest)} · najdalej z powrotem {farthestReturn}` with the name in its own span, in place of the lands' names, but only while that character's `farthest` is above 0.
- `maps-screen.tsx`: hands `state.team.characters` and the switch's pick (`shownViewer`) to `JourneyStrip`.
- `journey-page.tsx`: new section `OwnRecords` above „Krainy” for the character picked in the card (`card map-page-part journey-page-own`): heading „{imię} w podróży”, two lines „najdalej” and „najdalej z powrotem” with `fromCampText(...)`, and the practice sentence (the „wszystko, poza obozem” form at 0, the „tylko to, dalej niż … od obozu” form otherwise). No section where the card has no picked character.
- CSS: records line in the same colour and shadow as the lands' names, name emphasised; page sentence in `text-secondary`.

## Decision on the switch test (changed expectation)

The existing test „the search and the switch of characters leave the strip as it is…” asserted that the switch changes nothing. It is rewritten: the search still changes nothing, and the switch now changes the records. Cause: D-1013 (its last paragraph) and D-1470 (the strip paragraph), as the handoff's Foundation rows 15 and 16 and task item 7 state. Expected values are hand-written literals (31/18, 5/2, 9/9, 4/4, 7/3).

## Test-first evidence

- Base sources restored temporarily, new tests run: `node --test --test-concurrency=2 tests/view/journey-strip.test.mjs tests/view/journey-page.test.mjs` → exit 1, 15 pass, 5 fail. The five fail for the expected reasons: strip records absent (whole team; equal records; the switch check), the page section absent (both records and sentences; the follow-the-card check). Log kept at `reports/executor-6-evidence/fail-base.log`.
- Three new tests pass on the base by design, as guards: no section with no pick, the search leaves the strip, the zero case shows names (the last one as a guard of the old behaviour). Not counted as failing.
- Implementation restored; two of my own expectations were wrong and were fixed (not the code): „2 kafelki” (the few form, from `tilesText`), and the zero-case test mounted with the whole team, where Ola at 9 is correctly the one shown.
- No test was weakened, skipped or removed.

## Checks run (command → exit code)

- `npm ci` through `python <the shared queue script> -- npm ci` (queued, ran in background) → 0.
- `npm run build` → 0 (three runs, the last after the final CSS change).
- `node --test --test-concurrency=2 tests/view/journey-strip.test.mjs tests/view/journey-page.test.mjs tests/view/maps-who.test.mjs tests/view/maps-screen.test.mjs` → 0; 38 pass, 0 fail (final run, after all edits).
- `npm run typecheck` → 0.
- `npx eslint` on the seven changed files → 0 (an unused `send` import in the strip test was found at first, removed).
- `npx prettier --check` on the seven changed files → 0 (after one `--write` on my own files; base formatting was clean).
- `python -B .the-way/elements/common/foundation_check.py` → 1, 8 errors, none in my files; all were there before my commits and are in files I do not touch: `tests/sim/carried-journey.test.mjs:79`, `:103`, `:362`; `tests/sim/carried-versions.test.mjs:1446`; `tests/sim/closed-outings.test.mjs:303`; `tests/sim/journey-beside.test.mjs:195`; `tests/sim/journey-run.test.mjs:511`; `foundations/invariants.md:1652` (`journey-practice` has no test citing it). The decision quotes in my two test files are not reported, so they pass the check.
- `python -B .the-way/instruction-files/check_instructions.py` (run on its own, as the process asks) → 0; 0 errors, 0 warnings, 156 info. Log at `reports/executor-6-evidence/check_instructions.log`.

Not run, by the user's limits on this computer: the full suite, `npm test`, `tests/quality`, the whole directories `tests/sim` and `tests/view`. GitHub Actions is the run for those. Nothing else was left unchecked among the handoff's listed checks.

## The walk

Method: `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`; the running game from `npm run local` (address on the start line), headless Chromium through `playwright-cli`, the browser lock taken and released by its full path. Composed state (`reports/executor-6-evidence/compose-records.mjs`, sent with the page's own `PUT /api/saved-game`): two characters, Ala and Ola, journeys open (`forestEdge`, `forest`, `forestDeep` solved). Ala 31 / 18, Ola 5 / 2 in the first send; Ala 0 / 0, Ola 9 / 9 in the second.

The walk was done in the running product, not by reading code. Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| 1. Strip with the whole team: Ala's records shown, name emphasised | browser, computer 1280 × 720, no touch | pass: „Ala · najdalej 31 kafelków · najdalej z powrotem 18” |
| 2. Switch on Ola: Ola's records shown | browser, computer | pass: „Ola · najdalej 5 kafelków · najdalej z powrotem 2” |
| 3. Records stand left of the button, nothing scrolls sideways | DOM rectangles, computer (records x 37–366, button x 1073–1243, document width 1280 = window) | pass |
| 4. Page of journey, computer: section „Ola w podróży” above „Krainy”, two lines, sentence | browser, screenshot `a screenshot of the walk, kept outside the repository` | pass: „najdalej 5 kafelków od obozu”, „najdalej z powrotem 2 kafelki od obozu”, „Wprawę daje tylko to, co Ola zrobi dalej niż 2 kafelki od obozu, jeśli wróci.” |
| 5. Strip, phone 360 × 740 with touch: records above the button, nothing leaves the frame | browser, CDP touch emulation, screenshot `a screenshot of the walk, kept outside the repository` | pass after one correction (see below) |
| 6. Skill's phone measure on Mapy | `.claude/skills/loop2-play/phone-measure.js`, `reports/executor-6-evidence/measure-mapy-phone-2.json` | pass: `scrollsToTheSide` false; the only frames that scroll are the region strips, which the rule exempts; `textOverItsFrame` []; `touchAreasSmallerThan48` [] |
| 7. Page of journey, phone: card first, then the section, then „Krainy” | browser, phone emulation; tops 306 (card), 690 (section), 854 („Krainy”); capture `a screenshot of the walk, kept outside the repository` | pass; the measure on that page is clean (page 360 × 740, nothing to the side, no text over its frame, no small touch area) |
| 8. Zero case: whole team shows Ola 9 / 9; switch on Ala (0) shows the land names; switch on Ola shows her records again | browser, phone emulation, text read from the DOM | pass: „Ola · najdalej 9 kafelków · najdalej z powrotem 9” → „Las · Pustkowie · Martwa strefa” → „Ola · najdalej 9 …” |
| 9. Search does not change the strip | jsdom test only (`tests/view/journey-strip.test.mjs`) | covered by the test; not walked in the browser |
| 10. The strip's button still leads to the page | jsdom test only; not clicked in the browser | covered by the existing test for the link; not walked in the browser |
| 11. No picked character → no section | jsdom test only (`tests/view/journey-page.test.mjs`) | covered by the test; not walked in the browser |
| 12. Side observation | see below | — |

**Fault found on the walk and corrected.** On the phone the records line wrapped to two lines above the button, as the task asks, but in `text-secondary` it was faint over the bright picture. I changed the CSS to the colour and shadow the lands' names already use, with the name emphasised (`src/browser/journey-strip.css`, commit `48a066965`). I checked it again in the browser. There is no test for this: jsdom does not apply CSS, so the look is checked in the browser, as `ui_check.md` gives.

**Side observations (for the next walker).**
- Playwright's own element and viewport screenshots reset a CDP touch emulation set by `Emulation.setDeviceMetricsOverride`, and `playwright-cli` forgets it between commands. A phone measurement or screenshot must set the emulation in the same call. My first phone screenshots were taken after such a reset and showed the text clipped; the CDP capture (`Page.captureScreenshot`) and the DOM rectangles show the real layout.
- The `--config` phone file of the skill did not take effect in this session (the page stayed 1280 × 720); the CDP emulation in one call was used instead.
- In a full-length capture of the phone page the bottom bar covers the section's heading. That comes from the sticky bar over a tall capture; in a scrolled window it scrolls under the bar. I did not verify the scrolled window.

**Not checked in the browser:** cases 9–11 (covered by jsdom tests only); Firefox and Edge; a real phone; the section's heading in a scrolled phone window.

## Screenshots

I inspected the screenshots myself. I did not push any of them to the public screenshots repository: this handoff does not ask for a publication, and a push to a public repository is an outward step. They are kept locally in `reports/executor-6-evidence/` (`a screenshot, kept outside the repository`, `a screenshot, kept outside the repository`, `a screenshot, kept outside the repository`, `a screenshot, kept outside the repository`). Whether to publish them is the orchestrator's call.

## Working copies and cleanup

- Working copy `.runs/wt-slice-6/.runs/executor-6/` (impl backup, logs, screenshots, probe scripts): removed. Its evidence that the report needs is in `reports/executor-6-evidence/`: the composer, the two composed state documents, the probe scripts (`phone-cdp-shot2.js`, `phone-measure-mapy.js`, `phone-page.js`, `zero-check.js`), the measure output, the base-run and final-run logs, and the instruction check log.
- `.playwright-cli/` in the slice worktree: removed after the evidence was taken. No `.playwright-mcp` files were made.
- Browser session: closed. `npm run local` started and stopped (`Local starts stopped: 1`).
- Browser lock directory `.runs/browser.lock` of the task worktree: removed by its full path.
- The slice worktree `.runs/wt-slice-6` itself stays: it was made for the slice by the orchestrator, and the branch holds the commits.

## Other places that state what changed

- Searched the tracked files for the strip's wording (`pasek/pas/strip „Podróż”`, `Las · Pustkowie`, `Martwa strefa`, `najdalej z powrotem`, `journey-strip-lands`). Changed by me: the docstrings of `JourneyStrip` and `OwnRecords` and the CSS headers in the two stylesheets. Nothing else states the strip's content. Other hits are the loop2-play skill (`.claude/skills/loop2-play/SKILL.md:122` and its `.agents` copy: „Wyrusz w podróż →” on the strip), `src/browser/maps-screen.css:4` and `src/browser/view/maps-screen.tsx:3`, which still describe the strip correctly; nothing to change there.
- **Named, not changed (foundation, written only through the-way skills):**
  - `foundations/decisions.md:13677` (D-1013, *Verification*): "No invariant and no test checks that the switch picks the records of the strip." Now stale: the strip tests check it.
  - `foundations/decisions.md:17839` (D-1470, *Verification*): "No invariant and no test checks the records on the strip or the section of the character on the page." Now stale: the two test files check it.
  - The foundation step should update both *Verification* lines (not the decision sentences, which match the code).
- Repeats of code: none taken over; `OwnRecords` reuses the page's existing `map-page-*` classes for the label/value table, as the page already reuses `map-page-side` and `map-page-columns`.

## Unread material

- `guidelines/coding.md`: read whole.
- `guidelines/testing.md`: read lines 1–47 (headings and levels), 76–160 (expected values, changing an existing test, behaviour not implementation). The rest, including the browser-test recipe and the trust-boundary rules, unread; the new tests follow the file's own pattern (decision quotes, "Catches …" comments).
- `guidelines/coding-browser-module.md`: read headings and lines 155–230 (TypeScript and DOM, data names, hooks, effects). The rest unread, including the examples for the screens.
- `guidelines/styleguide-browser-view.md`: read 103–160 (tokens), 370–440 (sources), 535–730 (stylesheets, the two layouts, scrolling, touch, checks in both layouts), 965–1004 (cards and headings), 1234–1284 (the screen Mapy). The rest unread.
- `src/browser/AGENTS.md`: read whole.
- `.claude/skills/loop2-play/SKILL.md`: read the sections the handoff names. `phone-measure.js`: read its first 30 lines and ran it whole.
- `src/browser/view/card-pick.ts`, `journey-words.ts`, the `MapsView` function (lines 305–466): read.
- `foundations/decisions.md`: read D-1013 (13666–13684) and D-1470 (17826–17850) whole.

## Searches not found or unclear

- `.the-way/task-cycle/change/SKILL.md` and the rules about the task's *Settlements to record* rows 2 and 7 (`task.md:179`, `:184`): the rows' words are in the handoff; the words I used for the checks come from the handoff's passages.
- Nothing else unclear.

## Choices made

1. **Colour of the strip's records:** hero-name colour with the lands' shadow, name emphasised, rather than `text-secondary` for the rest. Rejected: `text-secondary` for the whole line (faint over the picture on the phone, seen in the walk). Cost if wrong: a colour change in one CSS rule.
2. **Unit in the strip's return record:** the strip writes „najdalej z powrotem 18” with no unit, as the task's wording gives; the page writes „18 kafelków od obozu”. Taken literally from the task. Cost if the orchestrator wants a unit: one line in `journey-strip.tsx`.
3. **Pure function location:** `recordsCharacter` in `journey-strip.tsx`, as the plan's Goal says; `maps-screen.tsx` passes the team and the pick.
4. **Two commits** (tests first, then code), so the failing state is visible in history. Rejected: one commit. Cost: the test commit alone fails the focused tests; the orchestrator can squash if it prefers one.
5. **The two remaining suite files** named in the handoff (`tests/view/maps-who.test.mjs`, `tests/view/maps-screen.test.mjs`) pass with the two edited ones.

## Concerns

- Stale *Verification* lines in D-1013 and D-1470 (named above).
- Screenshots not published (named above).
- The walk did not cover the search, the button click and the no-pick case in the browser (covered by jsdom tests).
- The eight foundation-check errors are from earlier slices, not from this one.
- Full test suite not run on this computer; GitHub Actions is the run for it.
