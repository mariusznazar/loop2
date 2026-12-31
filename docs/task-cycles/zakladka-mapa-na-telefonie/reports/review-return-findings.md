# Findings of the review of the return step (blocking)

Reviewed head: 49a205176. In the reviewer's words.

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

