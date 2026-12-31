FAIL 49a20517627f28d4a516c240b8be7c97512cec4d

Range reviewed: `bac1674dc..49a205176`.

## Findings

### Critical

none

### Important

**1. D-276 loses its only hold on Siedziba keeping its two tabs in the computer layout. Blocking, within the task (the return step's own edit).**

- Place: `foundations/decisions.md:5953-5957`, D-276, *Verification*, the line `complies:`.
- What is wrong: the commit removes „Drużyna and Skrzynka of Siedziba as two tabs in the computer layout too" from the pair of examples, on the claim in the author's report that a test holds it. No test holds the words „in the computer layout" for Siedziba. The test named by its line `decision:`, `tests/view/headquarters-screen.test.mjs:378`, sets no width, so it runs at jsdom's default 1024 px, which is the phone layout (below 1280 px, `src/browser/view/over-screen.tsx:71`). *Verification* does not name the part as unchecked either.
- Why it matters: D-276 says „one section shown at once, in the computer layout and in the phone layout alike", and its *Rejected* names this very departure: „Drużyna and Skrzynka of Siedziba as two cards side by side in the computer layout, with tabs in the phone layout alone". After this commit neither a test nor an example would show it. The base and the foundation step gave the part an example; a change that leaves such a part with no invariant, no test and no pair is Important (WAY-419).
- Evidence, a probe in a worktree of the head with a copy of `dist`: in `dist/browser/view/headquarters.js` both `hidden: tab !== "team"` and `hidden: tab !== "chest"` became `hidden: window.innerWidth < 1280 && tab !== "..."`, so the computer layout shows both sections at once. The 54 files of `tests/view/` that hold „Skrzynka" or „headquarters": 891 pass, 0 fail. Control, the content of „Drużyna" never hidden in either layout: the test at line 378 fails, so the mutation is reachable and only the width is missing.
- Command of the probe:
  `sed -i -E 's/hidden: tab !== "(team|chest)"/hidden: window.innerWidth < 1280 \&\& tab !== "\1"/g' dist/browser/view/headquarters.js`, then
  `node --test --test-concurrency=2 $(git grep -lE 'Skrzynka|headquarters' -- 'tests/view/*.test.mjs')`.
- Either way out settles it: the test of the two tabs also run at the width `COMPUTER` that the file already has; or the example put back and the part named as unchecked in *Verification*.

### Minor

**2. The violating example of a wrapping bar is narrowed to Wiedza, while no local test catches a wrapping bar anywhere.**

- Place: `foundations/decisions.md:5957`, D-276, *Verification*, the line `violates:`: „a bar of four tabs on a phone wrapping to a second line" became „the bar of the four tabs of Wiedza on a phone wrapping to a second line".
- What is wrong: the narrowing reads as if a test held the wrapping of the other bars, the new four-tab bar of a map run among them. The comment of `tests/view/shared-controls.test.mjs` on the stylesheets of the bar says it breaks when the bar „wraps its tabs to a second line", but the test never reads `flex-wrap`.
- Evidence: `flex-wrap: wrap` added to `.tabs` in `src/browser/styles.css`, once in the plain rule and once in the phone block: `shared-controls`, `run-screen-phone` and `run-screen-phone-look` pass 212 of 212 both times.
- Why Minor: the sentence keeps a pair, all bars share one rule of the stylesheet, and so a wrap there breaks the example of Wiedza too. The former general wording, or one assertion on `flex-wrap`, removes the doubt.

## What was checked and holds

- D-276, the other removed examples: the line of the chosen tab in another role is held by `shared-controls.test.mjs:1671` (`accent` for the tab); the four tabs of a map run on a phone, one content at a time, by `run-screen-phone.test.mjs:396`, which sets the phone's width.
- D-276, the parts left in *Verification* agree with the examples left.
- D-515, *Rationale*: „The counters say from under their tabs what waits in them" agrees with „nothing under „Teren"" in the binding sentences and with the test of the counters. No binding sentence changed.
- D-1420, the line `decision:` in `tests/view/world-goods.test.mjs`: the quotation is the whole binding sentence, word for word; the test compares the exact children of both cards, so it holds the part „„Plecak" holds only the backpack, the gear and the lines below them". The tab and the table are held by `run-screen-phone.test.mjs:398` and `run-screen-phone-look.test.mjs:240`, both opened.
- D-1420, *Verification* `none` agrees with those tests.
- The search for other places that state the old layout, repeated over tracked files by „three tabs", „Kronika and Plecak", „„Kronika" and „Plecak"" and the Polish forms, and by „Plecak" or „Teren" near a word for a tab in the guidelines and skills: nothing stale found.
- No reserved choice, no trust boundary, no change of what a user sees, no screenshot in the range. No invariant test changed.

## Declined to judge

- The binding sentences of D-515, D-276 and D-1420, and the product code: outside this range, written in the earlier commits.
- Whether the computer layout is unheld for the tabs of Postać in the same way (`character-screen.test.mjs:1791`, no width set in the test): beyond the task, since the pair never held an example of it and this change does not touch it. Not probed.

## Checks

- `git rev-parse HEAD`: `49a20517627f28d4a516c240b8be7c97512cec4d`, the head given.
- `node --test --test-concurrency=2` on `world-goods`, `headquarters-screen`, `run-screen-phone`, `run-screen-phone-look` of `tests/view/`: 98 pass, 0 fail.
- The same on `shared-controls`, `run-screen-phone`, `run-screen-phone-look`, `world-goods` in the scratch worktree, before any mutation: 219 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check`: `tests/view/world-goods.test.mjs` clean; `foundations/decisions.md` gives a warning, and gave it at `bac1674dc` too, so it is not of this range.
- The three probes above. A first form of the probe of finding 1, with only „Drużyna" always shown on a computer, ran on a wider set of files: 1369 pass, 0 fail.
- Not run: the whole gate and `tests/browser/`, held back for CI by the handoff. By reading, `tests/browser/screen-layout.test.mjs` measures widths under each tab and does not assert that one content shows at a time; that it would miss finding 1 is not verified by a run.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, section "Verification": the rules for the pair of examples and the line `decision:`.
- The tests that carry a line `decision:` of D-276, D-515 or D-1420, and `tests/browser/screen-layout.test.mjs`: to open what holds each removed example.
- `src/browser/styles.css` (the bar of tabs), `src/browser/view/over-screen.tsx`, `headquarters.tsx`: for the probes.
- The diff `fb2698582..bac1674dc` of foundation, guidelines, skills and source: to see what the base and the foundation step held.

## Working copies

- `.runs/review-return/wt`, a worktree of the head with a copy of `dist`, and `probe.txt` beside it: removed, with the directory `.runs/review-return/`.

## Unread material

none

## Searches not found or unclear

none
