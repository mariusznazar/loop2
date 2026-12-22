PASS 8eb90e6e171806578483dc19017f5e34e4bc0634

Review of correction 1, range `1d9176f5..8eb90e6e` (one commit, two files).

## The remarks

1. **Cap colour stays.** Made: the range changes no picture and no colour. Moving it in the request's description from the questions to the settled matters is not in the commit; it is left to whoever writes the description.
2. **Two cases in the running game.** Made; both hold, and I repeated both in a browser instead of relying on the author's report.
   - Meeting under reduced motion: at minute 20 the run stops with "Poznano: rzemieślnik" and one `.scene-figure` stands beside the mage. After "Wznów" the clock went on to 31, then to the next discovery stop at 34; no figure was left.
   - Second run of Zbocze: at minute 20 the entrance tile (4,0) was explored and carried `rock, wood-stick, berry-bush, herbs-bundle`. No `anvil` on any of the 25 tiles, no meeting, no figure.
   - The author's screenshot opens at its link (HTTP 200) and shows the meeting with only the test character "Agent". A still cannot itself prove reduced motion. Putting both results and the picture in the description remains to be done there.
3. **Health card 4 px wider.** Made. In a 706 px row: 228.67 / 228.67 / 232.67 at the base, 230 / 230 / 230 at the head. The mage's four cards are 170.5 each at both commits.
4. **Decisions read only in changed lines.** Asks for nothing.

## Findings

- Critical: none
- Important: none
- Minor: none
- Out of scope: none

## What was judged

- **The rule.** With row width W and gap g, the first pair gets g + 2(W-2g)/3 and the second (W-2g)/3, so each of the three cells is (W-2g)/3 at any width. Below 1280 px the row is a column, where the new basis acts on height; the pair's content is taller than it, and the probe shows no box moved.
- **The new test.** It reads the declaration, since jsdom lays nothing out, as `world-look.test.mjs` does for the four cards. With the base stylesheet it fails (3 pass, 1 fail); with the head's it passes. It alone does not prove equal widths; the browser measurement does.
- **Other places that state what changed.** Search repeated for `2 1 0`, `two thirds`, `dwie trzecie`, `trzy karty`, `three cells`, `three cards`. The comment in `run-screen.css` is corrected. The comment in `src/browser/view/body-row-cells.tsx` and the sentence on the cards in the styleguide's "The screen of a map run" stay true.
- **Author's own-work check** names the right requirement (equal laid-out widths), and its measurement would catch it unmet. Its user-visible judgment and its cases agree with the change.
- **Not timed by the author, timed here:** under reduced motion the leaving craftsman stood at the same x (377) for about 300 ms and was then gone, as the styleguide says.
- No foundation entry, guideline, invariant test, trust boundary or reserved choice is changed; no screenshot is in the commit.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `node layout-probe.mjs <root> <out>`: stylesheets of both commits in headless Chrome, design tokens included, with stand-in cell markup and without the game fonts; page widths 1600, 1281, 1280, 1279, 360, 320 | craftsman equal at 1280 and up on the head; craftsman below 1280 and mage at every width identical at both commits (`layout-probe.txt`) |
| Live run, `npm run local`, Playwright CLI, `prefers-reduced-motion: reduce`, account `review@example.test`, 25-tile Zbocze | both cases hold (`live-a.json`, `live-b.json`); console 0 messages |
| `node --test tests/view/body-row-archetype.test.mjs` in a copy of the head, then with the base's `run-screen.css` | 4 pass; then 3 pass, 1 fail (the new case) |
| `node --test tests/view/body-row*.test.mjs tests/view/world-look.test.mjs` | 75 pass, 0 fail |
| `npx eslint` on the test file (the author had not run it) | exit 0 |
| `npx prettier --check` on both files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn (exit code not read) |

Not run: the full `npm test` and `progression` (handoff). Not repeated: the author's 331- and 943-case runs and the invariant tests of the tokens. The card widths were not measured in the live game by me, only in the probe; its 1280 px figures equal the author's live ones. The live run was at computer width only.

The live scripts needed several attempts: a link name of mine was wrong, one start was opened at a dead port, and a tutorial window held the page until its button "Pokaż umiejętności" was clicked. None is a fault of the change. The kept `live-*.js` scripts therefore do not run through unaided. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: the rules for the CSS and the test.
- `guidelines/styleguide-browser-view.md`, section "The screen of a map run": what it says of the cards and the met figure.
- D-509 and D-178 in `foundations/decisions.md`: cited by the changed comment.
- `src/browser/sim/game.ts` (`figureToMeet`), `src/browser/view/scene-archetype-figure.tsx`: why a later run carries no figure.
- `.claude/skills/loop2-play/SKILL.md`, `reports/executor-21-compose-zbocze.mjs`: running the game and composing a state.
- `reports/correction-1-handoff.md`: what the author was asked.

## Working copies

- `reports/correction-1-review-probes/base-copy/`, `chrome/`, `layout-probe.html` and `.playwright-cli/`: removed. Both local starts stopped, the browser closed.
- Kept in `reports/correction-1-review-probes/`: the scripts, their results, `state.json`, and `shot.png`, a download of the author's screenshot, ignored by git.

## Unread material

- `task.md`: only the lines a search for the entrance and reduced motion showed, and its opening.
- `guidelines/testing.md`: its first part, with long table lines cut; the rest not read.
- `guidelines/styleguide-browser-view.md`: only the section named above.
- `.claude/skills/loop2-play/SKILL.md`: the parts on starting, operating, the phone and composing a state.

## Searches not found or unclear

- The skill `loop2-play` does not say that a tutorial window covers the page after a first ended run and takes the clicks on the menu.
- Nothing else.
