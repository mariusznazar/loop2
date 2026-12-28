# Executor report, slice 13 — The sentence that nobody works at the camp yet goes

**Status:** done

**Commit:** `542fcdf7` on branch `task/praca-w-obozie` (parent `b35cf337`).

## Files changed (git show --stat)

```
guidelines/styleguide-browser-view.md   |  3 +--
src/browser/character-screen.css        | 11 +++--------
src/browser/view/character-programs.tsx | 15 ++++-----------
src/browser/view/program-head.tsx       | 14 ++++----------
src/browser/view/team-lines.ts          |  4 ----
tests/view/camp-programs.test.mjs       | 34 +++++++++++++++++++++++----------
6 files changed, 36 insertions(+), 45 deletions(-)
```

What changed:

- `src/browser/view/team-lines.ts`: removed `CAMP_NOT_YET_SENTENCE` and its doc comment.
- `src/browser/view/program-head.tsx`: `ProgramsHead` gives no note above a camp program, also not the map-run sentence. The note for a map program is unchanged. Doc comment updated. Prettier reflowed the one changed line.
- `src/browser/view/character-programs.tsx`: removed the sentence under „Program w obozie”, the now-unused `children` prop of `ProgramField`, the `ReactNode` import and the sentence import. Doc comment updated.
- `src/browser/character-screen.css`: removed `.character-program-note` (only the sentence used it); updated the comment above `.character-programs`.
- `guidelines/styleguide-browser-view.md`: in the Postać rule (about line 1148) removed the words on the sentence under „Program w obozie” and added that no sentence stands under either list; in the Programy rules removed the bullet about the sentence above the editor of a camp program. `.program-run-note` stays for map programs.
- `tests/view/camp-programs.test.mjs`: the cases that held the sentence now assert that it stands nowhere (editor case, new camp program case, header card case). Added `decision:` lines, word for word:
  - `// decision: D-166 "No sentence stands above the editor of a camp program."` (editor case; new camp program case)
  - `// decision: D-446 "No sentence stands under either list."` (header card case)

## Checks

Red first (the changed cases fail before the code change):

- `npm test -- tests/view/camp-programs.test.mjs` — exit 1, 3 of 15 failed for the expected reason: the sentence was still rendered (`expected undefined, got "Postacie jeszcze nie pracują…"`) at the editor case (test line 263), the new camp program case (line 379) and the header card case (line 459). Log: `.runs/executor-13-red.log`.

Green after the code change:

- `npm test -- tests/view/camp-programs.test.mjs` — exit 0, 15 pass, 0 fail (log `.runs/executor-13-camp-programs.test.log`; rerun after prettier, exit 0, `.runs/executor-13-final-camp.log`).
- `npm test -- tests/view/team-lines.test.mjs` — exit 0, 19 pass.
- `npm test -- tests/view/program-panel.test.mjs` — exit 0, 62 pass.
- `npm test -- tests/view/character-screen.test.mjs` — exit 0, 49 pass.
- `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U 'jeszcze\s+nie\s+pracują'` — only `tests/view/camp-programs.test.mjs:57` (the constant that the absence cases use). As the handoff expects.
- Same search with `'do\s+not\s+work\s+at\s+the\s+camp\s+yet'` — no match.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (log `.runs/executor-13-foundation.log`).
- `npm run typecheck` — exit 0.
- `npx prettier --check` on the four TS/test files — first run flagged `program-head.tsx`; fixed with `prettier --write` on that file only; second check passes.
- `npx eslint` on the four TS/test files — exit 0.

Not run: the full suite (`npm test` without arguments) and `tests/browser/` — the cycle's own run and CI cover them, per the cycle's rules. No CI result in this stage.

## Own-work check (section 3 of the method)

- Requirement: the sentence stands nowhere on the screen (Programy camp editor and Postać lists); a map program still shows its waiting-run sentence.
- Check: the camp-programs cases above, plus a browser read of the running game (section below).
- Showed: the sentence is absent in both screens in both layouts. The map program run sentence is covered by the existing `running()` case in `camp-programs.test.mjs` (ON_MAP line, still green); it was not re-read in the browser.

## Walkthrough (walkthrough.md, the change alters what the user sees)

Way to the product: `npm run local` (address `https://127.0.0.1:51769`), an account made through the login card (`walk13@example.test`, made-up address), the save sent with the composed state of `.claude/skills/loop2-play/compose-state.mjs` through `PUT /api/saved-game` (answer `200 {"revision":1}`), then reloaded. Playwright CLI 0.1.22, one session at a time, headless. Verdicts rest on DOM reads (`eval`) and on the phone-measure script of the skill.

Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| 1. Postać, computer 1280 × 720: both lists present, no `.character-program-note`, sentence absent from page text | `eval` on `#/postac/1` | pass |
| 2. Programy, computer: „Nowy program obozowy” creates „Obóz”; editor shows title „Obóz”, no `.program-run-note`, no trip plan, sentence absent from page text | click by reference, `eval` on `#/programy/2` | pass |
| 3. Postać, phone 360 × 740 with touch: both lists present, sentence absent, measure clean (`scrollsToTheSide` false, no frames scrolled, no text over frame, no touch area under 48 px) | `eval`, `phone-measure.js` after dismissing first-visit tutorial windows | pass |
| 4. Programy camp editor, phone 360 × 740: title „Obóz”, no run note, sentence absent, measure clean | `eval`, `phone-measure.js` | pass |
| 5. Map program editor while a manual map run waits: its run sentence stays | not in browser; covered only by the jsdom case `running()` (ON_MAP) | unchecked in browser, passes in jsdom |
| 6. Programy camp editor while a map run goes on (the sentence must not come back) | not in browser; covered by the jsdom case with `running()` | unchecked in browser, passes in jsdom |
| side observation | see below | — |

What I did not check: the look of both screens (no screenshot taken or published; the cycle did not ask for one); the map run in the browser (steps 5 and 6), because a run needs a discovered map and a pause-window dance not needed for this change.

Side observation: on the first visit of Postać, the tutorial windows („Samouczek · 1 z 3”, „Nowe · Umiejętności”) cover some touch areas, so the phone measure reports them until they are dismissed. That is the tutorial working as designed, not a defect of this slice; I dismissed them before the final measure.

Errors outside the task's scope: none seen.

Browser cleanup: the browser session was closed; `npm run local:stop` exit 0.

## Reaches beyond the dispatch (section 1)

- `guidelines/coding-browser-module.md` read whole (listed in the handoff's Read list only by coding and testing files; I read it because the change touches a `browser-view` file).
- `guidelines/styleguide-browser-view.md`: read lines 1–852 whole, then lines 1214–1235 (the screen Programy rules), plus grep hits; the rest (lines 853–1366) not read. The Postać bullet at line 1148 was located with grep and read in context.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–257 (start, Playwright CLI, phone layout) and 391–465 (compose a state), not the whole file.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` read whole (the method asks for them).
- `a note in the author's private notes` read before the commit (the user's rule; a hook asked for it on the first commit attempt).
- Foundation entries D-166 (`foundations/decisions.md:10013-10033`) and D-446 (`foundations/decisions.md:5202-5222`) read whole, as named.
- `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole; `task.md` lines 20–39 read.

## Other places that state what changed

Searches:

- Phrase `jeszcze nie pracują` (whole repo except `.the-way` and `foundations`, whitespace-tolerant): only the absence test in `tests/view/camp-programs.test.mjs`.
- Phrase `do not work at the camp yet` (English): none.
- `CAMP_NOT_YET`: removed everywhere except none left (the grep showed only the four code sites, all changed).
- `character-program-note` and `program-run-note`: the first removed; the second still used by the map-program note (in `program-head.tsx`) and in `program-panel.css`, whose comment (lines 68–71) still describes the map run sentence correctly.
- Styleguide, the two rules named by the slice: changed (line ~1148 and the Programy bullet at ~1226).
- `src/browser/view/team-cards.tsx` doc comment of `CardStatus` near lines 60–62 said the card's camp line is „W obozie” alone. **Changed outside my *Change*, on the coordinator's instruction** (a comment only): it now names what `campLine` in `view/camp-lines.ts` adds. Commit `f94fd527`; `npx prettier --check` passes, `npm run typecheck` exit 0.

Repeats of code: none taken over; the only removed code is the `ProgramField` `children` slot, which had one caller.

## Searches not found or unclear

- None unresolved.

## Choices made

- Removed the `children` slot of `ProgramField` (no caller left) rather than keeping an unused prop. Cost if wrong: none; it is a local prop.
- For the absence cases, the test asserts `textContent.includes(NOT_YET) === false` on the panel, the screen or the card, instead of asserting one element. Rejected: an element-level check would miss the sentence if it moved to another element.
- Kept `.program-run-note` (map run sentence) unchanged.

## Changed invariant tests

None. No invariant of the foundation was changed; no entry of the foundation was changed.

## Decision entries now held by a test (for the orchestrator's record)

- D-166, *Verification*: "No invariant and no test checks … that no sentence stands above the editor of a camp program." Now held by `camp-programs.test.mjs` (editor case and new camp program case).
- D-446, *Verification*: "No invariant and no test checks … that no sentence stands under a select list of programs." Now held by `camp-programs.test.mjs` (header card case).

Entries not changed.

## Working copies

- `.playwright-cli/` (state document `state.json`, `send-state.js`, snapshots and console logs of the browser session) — removed, with the whole directory.
- Logs of my test and check runs remain under `.runs/executor-13-*.log`. These are outputs, not working copies; they are ignored by git.
- `.runs/executor-13-ph-before.tsx` (a copy of `program-head.tsx` I made before the formatter pass) — removed.
- `npm run local` wrote its database under `.runs/local-start/` (the skill's own place; removed by the next start).

## Problems as observed

- The first commit attempt was refused by a hook that asked me to read `git.md`; I read it, then committed with the same message and explicit paths. No content changed.
- No other problems observed.
