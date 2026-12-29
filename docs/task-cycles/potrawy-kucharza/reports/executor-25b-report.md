# Executor report — slice 25b (the sentence that the cook does not cook goes)

**Status:** done with concerns

- Concern 1: one claim in the handoff (the card of sending a character names „Ugotuj” and „Ugotuj garnek” rightly at a mage and at a craftsman) is not verified; see "Searches not found or unclear".
- Concern 2: the screenshot is kept in the agent directory only; it was not pushed to the public screenshots repository (see "Walk").

## Commit and files

- Commit: `203ac6c55` on `task/potrawy-kucharza` — "chore: :fire: remove the sentence that the cook does not cook yet". Nothing under `.runs/` is committed; no merge or rebase done.
- `src/browser/sim/data/archetypes.ts`: field `note` and its doc removed (13 lines deleted); the cook's `note` line removed; function `archetypeNote` removed.
- `src/browser/view/team-cards.tsx`: import of `archetypeNote` removed; the note line under the picks removed; the doc sentence "Under the pick stands the note of the chosen archetype…" removed.
- `src/browser/view/character-screen.tsx`: import removed; `note` constant and its comment removed; the `<p className="character-screen-skills-note">` removed. The CSS class stays in use by `src/browser/view/character-trees.tsx:210`, so `src/browser/character-screen.css` is unchanged.
- `src/browser/headquarters.css`: the comment and the `.team-add-note` selector removed; the two `.team-add-archetype` rules merged into one (same declarations, same look).
- `tests/view/archetype-note.test.mjs`: removed with `git rm` (178 lines deleted). Cause: task item 11, "Znika zdanie, że kucharz jeszcze nie gotuje."
- Total of the commit: 5 files, 5 insertions, 212 deletions.

## Checks run (command and exit code)

- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "jeszcze\s+nie\s+gotuje|Potrawy\s+dojdą|archetypeNote|team-add-note"`: printed nothing. `xargs` exited 123 because one batch had no match, as the method says; the printed output is empty.
- Wider search after the change, same method, pattern `archetype-note|Kucharz\s+jeszcze|nie\s+gotuje|dojdą|dojdzie\s+w|z\s+następnych\s+zmian|Potrawy\s+dojd`: printed only `tests/view/camp-programs.test.mjs:58` (see "Other places").
- `npx prettier --check` on the four changed source files: "All matched files use Prettier code style!", exit 0.
- `npx eslint` on the three changed TS/TSX files: exit 0, no output.
- `npm run build`, through the shared queue (`python the shared test queue script -- npm run build`): exit 0.
- `node --test --test-concurrency=2 tests/view/character-screen.test.mjs tests/view/archetype-choice.test.mjs tests/view/headquarters-screen.test.mjs tests/sim/archetypes.test.mjs`, through the queue: exit 0, 136 tests, 136 pass, 0 fail, 0 cancelled, 0 skipped. Output in `.runs/task-cycles/potrawy-kucharza/reports/executor-25b-node-tests.txt`.
- `python -B .the-way/elements/common/foundation_check.py`, run after the commit: exit 0, last line "0 errors". Output in `.runs/task-cycles/potrawy-kucharza/reports/executor-25b-foundation.txt`.
- Not run: `npm test` (the full gate; forbidden on this computer by the cycle's rules, CI runs it on the pull request). `python -B .the-way/instruction-files/check_instructions.py` not run on its own (not part of this slice's checks).
- Test first / failing run: none; this slice removes behaviour, so no test was written. The removed test was not seen failing; the sentence's absence is checked by the search above and by the walk.

## Walk (`.the-way/task-cycle/change/walkthrough.md`, `loop2-play` skill)

Judgement: the change alters what a user sees (the creation tile and the screen Postać of a cook), so the walk was made. The product ran as `npm run local` (address `https://127.0.0.1:62580`, `Loop` at `http://127.0.0.1:62579`). Browser: `playwright-cli` 0.1.22, headless, one session at a time, desktop 1280 × 720 (no touch) and phone 360 × 740 (`--config=.playwright/cli.phone.config.json`, touch, `isMobile`). The account was made through the login card with the made-up address `agent@example.test`. The state was composed with `.runs/executor-25b/compose-cook.mjs` (after `npm run build`), a team of one cook named Ala, the Understanding knowing the mage and the cook and the tree "Eksploracja", and every hint counted except `cookWindow`. It was sent with the page's own `PUT /api/saved-game` (answer `200 {"revision":1}`, then `{"revision":3}` for the second send).

| Case | By what | Desktop 1280 | Phone 360 touch |
|---|---|---|---|
| The cook's window „Nowa postać” at the entry to Siedziba shows its first point „Tylko on gotuje.” | snapshot of the page, text of the dialog | pass | pass (reached after leaving and coming back to Siedziba; a reload alone did not show it) |
| Creation tile: picks „Mag żywiołów” and „Kucharz”; with the cook picked the tile reads picks, then field, no note | `eval` of `.team-add.open` (text, children, `.team-add-note` absent) | pass (children: picks, input, main, secondary) | pass (tapped) |
| Screen Postać of the cook, tab „Umiejętności”: no note; the first element of the tab is the tree | `eval` of the visible `.character-tab` | pass | pass; no sideways scroll (`scrollWidth` equals `clientWidth`) |
| The sentence "jeszcze nie gotuje" is in no part of the page | `document.body.innerText` | pass | pass |
| Visual inspection of the phone Siedziba (card of Ala, tile „+ nowa postać”) | screenshot `.runs/executor-25b/phone-siedziba.png` read by me | pass (no sentence; tile plain) | — |
| Send card on the map page (`#/mapy/forestEdge`) names „Ugotuj” and „Ugotuj garnek” rightly at a mage and a craftsman | `eval` of the card text | not checked (see below) | — |

What was not checked and why:
- The send-card claim (handoff item): the composed team holds only the cook; the card of the cook shows no "Ugotuj" text (text read: "Wyślij na wyprawę / Ala / W obozie · wskrzeszenia 3 z 3 / Program / Program / Wejdzie: nic / Wejdź jako Ala → / …"). The handoff's claim concerns a mage and a craftsman, which I did not create. Left unchecked; the orchestrator should decide whether it belongs to this slice.
- No desktop screenshot; the phone screenshot is the one inspected. The screenshot is not pushed to `github.com/mariusznazar/screenshots` (the public repository of `ui_check`/skill, place `loop2/potrawy-kucharza`): a public push is a step for the human to approve. The file is at `.runs/executor-25b/phone-siedziba.png`.
- Side observation: after a reload of the state the cook window did not stand until the player left Siedziba and came back; this matches the tracker's rule of waiting for the next entry (D-528), so I report it only as an observed behaviour.
- The game and the browser were stopped (`npm run local:stop`: "Local starts stopped: 1"), the browser closed, and `.playwright-cli/` removed.

Requirements left to a later slice: none named by this slice's Goal.

## Reaches beyond the dispatch

- Read whole: `guidelines/styleguide-browser-view.md` (1373 lines, in two reads), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/team-cards.tsx`, `src/browser/view/character-screen.tsx` (both before the edits, as the rule for changed files says). `src/browser/headquarters.css` was read by the handoff's range 465–520 only; the rule for ranges in the handoff covers it.
- Read by passage: `.claude/skills/loop2-play/SKILL.md` (start, Playwright, compose, phone check, screenshot section partly, end) and `.the-way/task-cycle/change/{SKILL,slice,walkthrough,ui_check}.md`, `common.md`.
- Read for the cook window and tracker: `src/browser/sim/data/hints.ts` around `cookWindow`, `src/browser/view/tutorial-tracker.ts` (window rules), `tests/view/tutorial-archetype-window.test.mjs` (head and window test), `.claude/skills/loop2-play/compose-state.mjs`.
- Read `the task's note in the author's backlog` before writing the composer (the hook asked for it).

## Other places that state what changed

- Search of section 1 (the phrase search above): no place in the repository (outside `.the-way`) states the removed sentence or `archetypeNote`/`team-add-note` now.
- `tests/view/camp-programs.test.mjs:57–58` (constant `NOT_YET`, used at lines 315, 449, 528): holds the sentence "Postacie jeszcze nie pracują w obozie. Program zacznie działać po jednej z następnych zmian gry." It is a different sentence about camp programs, used as a negative check (the screen must not show it). Not changed; not part of this slice's Change.
- The comment in `src/browser/character-screen.css:430–431` ("the sentence of an unfinished map run") still describes the class `.character-screen-skills-note`, which is still used by `character-trees.tsx`; unchanged.

## Defects left uncorrected

- none observed in the walked cases.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: the sections not in the dispatch's ranges (for example "Show a screenshot to the human" in full, the "Save the console" part) were read only in part.
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: read whole.

## Searches not found or unclear

- The handoff's claim that the send card names „Ugotuj” and „Ugotuj garnek” rightly at a mage and at a craftsman: not verified (no mage or craftsman in the composed team; the cook's card shows no such text). Unclear what the expected result is.
- Searched for other cook-not-yet or dishes-later words in `src/browser/view/team-cards.tsx`, `character-screen.tsx`, `character-trees.tsx`, `character-skills.ts`, `hints.ts`, `skills.ts`, `branches-of-cooking.ts` (words: jeszcze, następn, później, kolejn, potraw, dani, gotow): none of the matches states that the cook does not cook yet or that dishes come later.

## Choices

- Merged the two `.team-add-archetype` rules instead of leaving a second rule with the same selector; the declarations and cascade order are the same, so the look is unchanged. Way rejected: keep two rules (smaller diff, but a stale double selector).
- Did not remove `.character-screen-skills-note` from the CSS or rename it; it is shared with the map-run sentence in `character-trees.tsx`.
- Removed the whole archetype-note test file rather than only its cook cases; every case in it tested the removed sentence.
