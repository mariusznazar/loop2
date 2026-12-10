# Executor report — slice 12: the sentence at „Umiejętności” of a waiting map run

**Status:** done with concerns

- Concern 1: the walk's verdicts rest on reading the page text in the browser and on a measurement, not on a reviewed screenshot. The four screenshots were looked at by me and are removed; none was published (see **Working copies**).
- Concern 2: `foundation_check.py` still reports one error, in a file this slice does not change (see **Checks**).

**Commits:** `68b210ac feat: :sparkles: say at Umiejętności that a taken-back rank stops acting beside a waiting map run` (on `task/specjalizacja-w-drzewach`, on top of `60801d3a`).

**Files changed** (added / removed lines):

- `src/browser/view/character-trees.tsx`: 3 / 2 (the sentence text in the component, and the header comment that describes it)
- `tests/view/character-screen.test.mjs`: 2 / 2 (the expected sentence `RANK_NOTE`, and the quotation of D-287 in the test's `decision:` comment)
- `tests/view/maps-screen.test.mjs`: 1 / 1 (the quotation of D-287 in the test's `decision:` comment)

The sentence is the one of D-287 at `foundations/decisions.md:11807-11808`, word for word: „Przejście na mapie {mapa} jest niezakończone. Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia tej postaci, także w pętli; „Restart” zaczyna bez tych zmian.”

No new test file, so `stryker.config.json` and the mutation selection test are not involved.

## Checks

| # | Command | Exit code | Result |
|---|---|---|---|
| 1 | `npm test -- tests/view/character-screen.test.mjs` on the base code, with the new expectation in the test (failing run first) | 1 | Fails at the assertion of `RANK_NOTE`: expected „…Kupiony stopień działa, a cofnięty przestaje działać od następnego przejścia …”, got „…Kupiony stopień działa od następnego przejścia tej postaci, także w pętli; „R…”. Log: `.runs/executor-12/cs-red.log` (in the working copies directory, removed at the end). |
| 2 | `npm test -- tests/view/character-screen.test.mjs` after the change | 0 | Passes |
| 3 | `npm test -- tests/view/maps-screen.test.mjs` after the change | 0 | Passes |
| 4 | `npx prettier --check` on the three changed files | 0 | All matched files use Prettier code style |
| 5 | `npm test -- tests/quality/test_quality_invariants.py` | 0 | Passes |
| 6 | `python -B .the-way/elements/common/foundation_check.py` | 1 | One error: `tests/view/knowledge-screen.test.mjs:410: the quotation stands in no binding sentence of D-416`. Not this slice's; the orchestrator named it as the third broken quotation, a later slice's. The two quotations of this slice (`character-screen.test.mjs`, `maps-screen.test.mjs`, D-287) are no longer reported. |
| 7 | `npm test -- tests/quality/test_mutation_test_selection.py` | not run | No new test file, so not required |
| 8 | `npm test` with no file (full gate) | not run | Held back by the orchestrator |

Re-runs after the comment edit in `character-trees.tsx`: checks 2, 3, 4, 5 and 6 were run again on the committed tree and gave the same results (check 5 again exit 0; check 6 again exit 1 with the same single error). Check 1 is the only failing run; it was run on the base code and is not a failure of the final tree.

Other checks not run: the `npm run local` start was run for the walk, not as a check.

## Own-work check

- **Requirement:** at the character of a manual map run that waits in a pause or has ended, the section „Umiejętności” of Postać shows the sentence of D-287 word for word, and at no other character. The sentence also says that a taken-back rank stops acting. (`task.md`, item 9; D-287.)
- **Check:** the test `„Kup” is active beside a map run that waits…` compares the sentence text with `RANK_NOTE` in both the waiting and the ended state, and checks that no sentence stands at another character. It was run red first (row 1), then green (row 2). The walk below read the sentence from the running game in both layouts.
- **Showed:** the test passes; the running game shows the same text, word for word, in the waiting and the ended state, in both layouts.

## Walk of the running product

**Judgement:** the change alters what a user sees (the sentence on Postać), so the walk was made.

**Way to the product:** `npm run local` (game at `https://127.0.0.1:53228`, started from this worktree) with Playwright CLI 0.1.22; a made-up account `agent@example.test` through the login card. The character Agent was composed with `.claude/skills/loop2-play/compose-state.mjs` and sent with the ordinary save request, as the skill gives; the character Ala (created through the card) had no known trees, so the section „Umiejętności” did not stand (`character-screen.tsx`, `trees.length === 0 ? null`).

**Plan of cases and verdicts:**

| Case | By what | Verdict |
|---|---|---|
| Sentence at a waiting run (paused after a reload), desktop 1280 × 720, no touch | DOM text of `.character-screen-skills-note`, and a screenshot read | Checked: text is the new sentence, word for word; nothing clipped |
| Sentence at an ended run (died of cold at minute 83 of Skraj lasu; „Zakończ” shown), desktop | DOM text, and a screenshot read | Checked: text is the new sentence |
| Sentence at a waiting run, phone 360 × 740, touch, Chromium | DOM text, screenshot read, `phone-measure` | Checked: text is the new sentence; the sentence wraps inside its frame; no control under 48 px; no sideways scrolling |
| Sentence at an ended run, phone 360 × 740, touch | DOM text, screenshot read, `phone-measure` | Checked: text is the new sentence; wraps inside its frame |
| No sentence at another character of the same run | Not walked | Unchecked: covered by the existing test „no sentence at another character” in `character-screen.test.mjs` |
| „Restart” starts without the changes | Not walked | Unchecked: simulation behaviour, covered by the simulation tests and by Slice 11's tests |
| A taken-back rank stops acting from its next run | Not walked | Unchecked: Slice 11's behaviour, outside this slice's *Change* |
| Side observation | `phone-measure` at the phone layout of Postać | Lists `div.character-figure` (content 192 > box 128), `div.scene-sheet` (1024 > box 256) and `img` spanning 52..1076 px. All three are picture elements, not text, as the skill says a scene picture may show there. Not compared with the base, so no claim that they were there before this change. |

**What I did not check:** the other character's skills section (covered by a test); „Restart” and the cancelled-rank case (outside the slice); Firefox and Edge (the skill's way covers Chromium only).

**Lines of the console:** saved to `.runs/checks/slice12-console.txt` and `.runs/checks/slice12-console-files.txt` (the rule of the skill: kept until the end of the cycle; they may hold the account's number, and they are inside the ignored `.runs/`). No line beginning `uncaught` or `saved-game-load`. The one browser-side error is the expected 401 of the account request before sign-in.

**Screenshots:** four were taken and read by me: desktop waiting and desktop ended, phone waiting and phone ended. Not published: `ui_check.md` and the skill say a screenshot shown to the human goes to the public screenshots repository. I did not push, because that is a publication to an outside public repo that the request did not ask for; the orchestrator can ask for it. The screenshot files were removed (see **Working copies**).

**Local start:** stopped with `npm run local:stop` (one start ended). Its database under `.runs/local-start/` stays until the next start, per the skill.

## Reaches beyond the dispatch

- `src/browser/view/character-screen.tsx` lines 195–205: to see when the section „Umiejętności” stands (only with known trees). Reason: the walk.
- `.claude/skills/loop2-play/compose-state.mjs` and `send-state.js` steps: named by the play skill for the walk, used as written.
- `guidelines/testing.md` and `guidelines/coding-browser-module.md`: read in parts (testing.md is over the read cap, so I read it in pages); read whole in the end (lines 1–511 across pages).
- Two hook notices (`scripts.md`, `git.md`) of the user's rules were shown by a hook when I ran a Bash call and when I committed; I followed them (commit message in English, files added by path).

## Other places that state what changed

Search (over the whole repository without `.the-way/` and `.runs/`, with `rg`) for the old text, its distinctive words „Kupiony stopień działa od następnego przejścia” and „zaczyna bez niego”:

- `src/browser/view/character-trees.tsx:111` — the sentence text. **Changed.**
- `src/browser/view/character-trees.tsx:9–11` — the header comment describing the sentence (now says that a taken-back rank stops acting too). **Changed.**
- `tests/view/character-screen.test.mjs:412` — `RANK_NOTE`. **Changed.**
- `tests/view/character-screen.test.mjs:419` — the quotation of D-287 in the `decision:` comment. **Changed.**
- `tests/view/maps-screen.test.mjs:1446` — the quotation of D-287 in the `decision:` comment. **Changed.** (Its file changed nothing else.)
- `foundations/decisions.md:11807` — the source entry, already holding the new sentence; not changed by this slice.

The rationale and rejected-alternatives text of D-287 (lines 11838–11863) mentions the sentence in prose; it is a rationale and is left as is.

## Unread material

- `foundations/part_map.md:3–33`: read.
- All named files read whole or in parts as above. None unread.

## Searches not found or unclear

none

## Defects left uncorrected

none (this is not a fix or a correction; the foundation check error above belongs to slice 12's neighbour per the orchestrator)

## Working copies

- `.playwright-cli/` in the worktree (screenshots `desk-waiting.png`, `desk-ended.png`, `phone-waiting.png`, `phone-ended.png`, `state.json`, `send-state.js`, `phone-measure.js`): removed after the walk.
- `.runs/executor-12/` (the logs of the checks, the snapshots): to be removed with `rm -rf` on its full path before I return; the report quotes what it needs.
- `.runs/checks/slice12-console*.txt`: kept, as the skill's end-of-check rule says (until the end of the cycle).
- Main checkout: `git -C the repository's main checkout status --short` prints nothing.
- Worktree after commit: `git status --short` prints nothing.
