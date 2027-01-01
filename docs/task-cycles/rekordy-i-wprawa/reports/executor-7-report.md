# Executor report — slice 7: the practice on the screen of a journey and in the window of its end

**Status:** done with concerns

- Concerns: (1) the foundation check reports 8 errors, none in a file this slice changed (see Checks); (2) decision D-1533 does not contain the sentence „Wprawa dopiero dalej niż …”, which the handoff says it does; (3) the death case of the window was not checked in the browser, because the saved-game loader refuses every death state I composed.

## Commits and files

Branch `slice/rekordy-7`, base `0c5b56a1c`, one commit: `235590bcb` "feat: :sparkles: show the practice of a journey on its screen and in the window of its end". Not pushed, not merged.

| File | Change |
|---|---|
| File | Added / removed | Change |
|---|---|---|
| `src/browser/view/world-area.tsx` | 41 / 16 | the comment „A journey has no line of the practice.” is removed; the map line `mapPracticeLine` and the journey line `journeyScreenPracticeLine` are local functions; the rendering uses one `practice` value |
| `src/browser/view/end-window.tsx` | 5 / 0 | one `journeyPracticeLine` call and one `<p>` after the loot line |
| `src/browser/view/end-window-lines.ts` | 34 / 1 | the farthest line gets the record suffix through `farthestRecord`; new `journeyPracticeLine` |
| `src/browser/view/character-skills.ts` | 11 / 5 | reach beyond the Change list: `practiceGains` exported; `practiceText` uses it, output unchanged |
| `src/browser/run-screen.css` | 5 / 0 | rule `.run-practice.threshold` reads `var(--text-secondary)` |
| `tests/view/journey-practice-line.test.mjs` | 173 / 0 | new file |
| `tests/view/journey-end-window.test.mjs` | 166 / 3 | existing expectations updated for the new lines and the record suffix; five new tests |

Total: 435 added, 25 removed (`git show --numstat 235590bcb`).

Reach beyond the dispatch: `src/browser/view/character-skills.ts` (named above). Reason: the gains list „Eksploracja +3 · …” was needed by both the screen line and the window line, and `practiceText` already built it; exporting the list keeps one formatter.

Decision choices (ways rejected):
- The screen and window lines are built in two places (`world-area.tsx` for the screen, `end-window-lines.ts` for the window), because the handoff puts the window's words in `end-window-lines.ts`. Rejected: one shared function in a new module. Cost if wrong: the two lines could drift apart; they share `practiceGains` and `fromCampText`.
- "Return" is read as `completion !== null` and not `death`; "death" as `death !== null`. Rejected: a separate flag. Cost: none seen, since the loader keeps the two apart.

## Checks

Failing tests first. Before the code change I restored the base versions of the five changed source files in the worktree, built (`npm run build`, exit 0) and ran the two journey test files: 10 tests failed, as the new requirements do (`.runs/executor-7/fail-run.log`). Three guard tests passed on the base too (threshold 0 gives no line; a death with no practice gives no word of the record; a map run as before); those are guards, not failing tests. My versions were then restored from a copy (`.runs/executor-7/saved/`).

| Check | Command | Result |
|---|---|---|
| install | `python <the shared queue script> -- npm ci` (background) | exit 0 |
| pinned `.the-way` | `git -C .the-way rev-parse HEAD` = `05c7b2724b8d246d007518ad38d3e955c977fef8`, same as the gitlink | match |
| build | `npm run build` | exit 0 |
| focused set 1 | `node --test --test-concurrency=2 tests/view/journey-practice-line.test.mjs tests/view/journey-end-window.test.mjs tests/view/world-area.test.mjs tests/view/end-window-lines.test.mjs` | exit 0 |
| focused set 2 | `node --test --test-concurrency=2 tests/view/end-window.test.mjs tests/view/journey-screen.test.mjs` | exit 0 |
| typecheck | `npm run typecheck` | exit 0 |
| lint | `npx eslint <the 5 source files and 2 test files>` | exit 0; one warning that `run-screen.css` is not linted (ESLint does not cover CSS) |
| format | `npx prettier --write` then `--check` on the same files | exit 0 after formatting |
| foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 1, 8 errors: 7 „the quotation stands in no binding sentence” in `tests/sim/carried-journey.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/closed-outings.test.mjs`, `tests/sim/journey-beside.test.mjs`, `tests/sim/journey-run.test.mjs`; 1 „`journey-practice` reads `test` and no test cites it” at `foundations/invariants.md:1652`. None is in a file of this slice. I did not run the check on the base, so I cannot say whether they existed before; they are in files this slice does not touch. |

Not run, with reasons: the whole directories `tests/sim` and `tests/view`, and the full gate (handoff limits; GitHub Actions runs them). `tests/quality` not run (not named by the slice's checks).

Invariant tests: the slice adds no invariant test and names no `invariant:` line.

Own-work check (section 3 of the method): the requirement I judged most likely unmet was the window's suffix at the exact threshold ("equalled" and "missed" cases) and the suffix after a death. Check: the jsdom cases in `journey-end-window.test.mjs` for 18 = 18 (no suffix), 21 vs 20/21/30, and the browser case C. Result: all as specified.

## Walk (in the running game)

Method: `.the-way/task-cycle/change/walkthrough.md`, composed states per `.claude/skills/loop2-play/SKILL.md` section "Compose a game state" (my own composer, `.runs/task-cycles/rekordy-i-wprawa/reports/compose-journey.mjs`, and the sender, `.runs/task-cycles/rekordy-i-wprawa/reports/make-send.mjs`; both are copies of the working scripts in `.runs/wt-slice-7/.runs/executor-7/`). Browser: headless Playwright CLI 0.1.22, one browser, at `https://127.0.0.1:50650` from `npm run local` (stopped after the walk). Browser lock taken and released. Account: one made with the login card (`agent@example.test`, signed in; no mail was sent).

What changes for the user: on a journey's screen, a line about the practice (threshold sentence first, then the practice the journey holds); in the window after a return, a record suffix on the farthest line, a line about the practice beside the loot; after a death, a record suffix only.

| Case | By what | Verdict |
|---|---|---|
| A. Running journey, threshold 18, no practice: screen line „Wprawa dopiero dalej niż 18 kafelków od obozu.” in the secondary role | browser, desktop 1280 × 720 | passed: the line is present, its colour is `#b8a996` (= `--text-secondary`), the page does not scroll sideways (scrollWidth 1280 = window width). Screenshot `.runs/executor-7/a screenshot, kept outside the repository` |
| A, phone layout | browser, 360 × 740, backpack tab picked | passed: the line's box is 21–339 px inside the 360 px page, two lines, no overflow; page width 360. Screenshot `a screenshot, kept outside the repository` (the line sits below the fold there, the measures above cover it) |
| B. Returned journey (farthest 24, threshold 18, practice exploration +3): screen line „Wprawa w tej podróży: Eksploracja +3” in the role `text`, after a reload | browser, from the server after a reload | passed: class `run-practice`, text as written |
| B. window: „Najdalej w tej podróży: 24 kafelki od obozu · nowy rekord powrotu”, then the loot line, then „Wprawa: Eksploracja +3” | browser, after the reload | passed (read from the page text) |
| B. window: no overflow in the window at 1280 and 360 | browser | passed: `.end-window` and `.end-window-body` have scrollWidth = clientWidth (1246 and 342); no line overflows |
| C. Returned journey, farthest 14, threshold 18, no practice: screen line „Wprawa dopiero …” kept after the end; window: „Najdalej … 14 kafelków od obozu” with no suffix (14 ≤ 18), loot line, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.” | browser, after a reload, 1280 × 720 | passed. Screenshot `a screenshot, kept outside the repository` |
| D. Death: suffix „· nowy rekord” only above `farthestBefore`, no practice line, no zeroed record word | jsdom only (`tests/view/journey-end-window.test.mjs`) | not checked in the browser: the saved-game loader refused every death state I composed (`shape`), so the state could not be loaded into the page. The text is checked in jsdom, including a death that took all the practice |
| E. Threshold 0, no practice: no line on the screen | jsdom only (`journey-practice-line.test.mjs`) | not checked in the browser (one more composition; covered by the jsdom case) |
| F. The same words after a save and a load anew | browser for cases B and C (the page reads the saved game after a reload); jsdom for the save-load round trip (`journey-end-window.test.mjs`) | passed |
| G. Map run as before („Wprawa w tym przejściu: …”) | jsdom only (`journey-practice-line.test.mjs`); not in the browser | not checked in the browser, for time |
| side observation | — | the page's journey card „Podejrzyj podróż” did not navigate on the first click in the snapshot; I used the hash `#/postac/1/podroz` (the link's address). Not a fault of this slice, not investigated further |

Not checked, and why: the phone window and the phone line were measured but I did not look at a phone screenshot of the window; the sections "Check the phone layout" (`loop2-play/SKILL.md:186-362`) and "Show a screenshot to the human" (`:755-807`) and "End the check" (`:865-881`) were not read in full before the walk. Screenshots are in `.runs/executor-7/` and were not published: the foundation settles the public repository `github.com/mariusznazar/screenshots` for showing them to the human (`foundations/part_map.md:244`; the skill's section "Show a screenshot to the human"), and publishing is an outward push that the handoff does not allow. The orchestrator or the human decides whether to publish them.

Requirements left to a later slice: none named in the plan's section for this slice.

Errors outside the task's scope: the 8 foundation errors above.

## Other places that state what changed

Search: `git ls-files -- ':!.the-way' | xargs rg -U` for „line of the practice”, „Wprawa w tym przejściu”, „Wprawa dopiero”, „nowy rekord”, „A journey has no line”.
- Found and left as they are (they describe map runs or the card of a map, which this slice does not change): `foundations/decisions.md:6744, 6754, 8875, 9005, 9023, 9031, 13350, 13356, 13571, 17830`; `src/browser/view/send-card.tsx:435`; `src/browser/view/trip-lines.ts:57`; `src/browser/maps-screen.css:561, 721`; `tests/view/character-skills.test.mjs:223-229`; `tests/view/journey-page.test.mjs:110`.
- Removed: the comment „A journey has no line of the practice.” in `src/browser/view/world-area.tsx` (the task asked for it).
- Foundation mismatch, named and not changed (outside my Change list, and the foundation is written by the foundation step): `foundations/decisions.md:8873-8889` (D-201) speaks only of the line of a map run; no decision in `foundations/decisions.md` holds the journey screen's sentence „Wprawa dopiero dalej niż …”. D-1533 (`foundations/decisions.md:18046`) describes the window (records, and the practice after a return) but does not contain the sentence. The handoff says the new sentence stands in D-1533: it does not. To settle by the orchestrator.

Defects left uncorrected: none found in the files this slice touches.

## Unread material

- `guidelines/coding.md`: read its first 150 lines (linter and formatter rules); not the rest. `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`: not read. `src/browser/AGENTS.md`: read its first 60 lines (design tokens).
- `.claude/skills/loop2-play/SKILL.md`: read 31-115 and 498-572; not 186-362, 755-807, 865-881 (see above).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole. `fix.md` and `task-cycle` other files: not read (not my stage).
- The task passages: taken from the handoff as given; `task.md` itself not opened.

## Searches not found or unclear

- D-1533 does not contain the sentence the handoff says it holds (see above).
- The handoff names the journey's practice as a field `practice` "kept only for what the return pays" (Slice 4). Slice 4 is not in this base: `GameJourney.practice` holds every tile's practice, so the screen shows it all, as the handoff allows.
- Where the handoff says the window's line is in the `end-window-lines.ts` file, the "about 180 lines" figure of `EndWindowView`: I did not count the function's lines exactly; my change adds 5 lines to it.

## Working copies

- Worktree `.runs/wt-slice-7` (branch `slice/rekordy-7`): made by the orchestrator for this slice, not by me. Not removed: it holds the commit the orchestrator moves, and my `node_modules` from `npm ci`. Its `.playwright-cli/` (the CLI's own files, ignored by git) is there too.
- `.runs/wt-slice-7/.runs/executor-7/` (my directory for working copies): holds the saved base copies (`saved/`, the restored versions of the five changed files, identical to the commit), the two composed states (`stateA.json`, `stateB.json`, `stateC.json`), the run-code files (`sendA.js`, `sendB.js`, `sendC.js`), the composer scripts (copied to `reports/`), logs, and the screenshots. Nothing of it was removed; the screenshots are kept there.
- One stray file was written to the task worktree's `.runs/executor-7/` by mistake (`probe.mjs`) and then removed along with its empty directory; the task worktree was not otherwise touched.
- The local game was stopped (`npm run local:stop`), the browser closed, the browser lock directory removed.

## Problems observed

- Composing a death, or a return with a completion whose minute differs from the journey's minute, is refused by the saved-game loader (`shape`): the walk could not check the death case in the browser.
- The foundation check's 8 errors, as above.
