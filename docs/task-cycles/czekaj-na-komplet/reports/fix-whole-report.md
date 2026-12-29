# Fix of the Minor findings of the review of the whole change

## Status

done

## Commits and files

Range `e9ed291ed..7559bba9c`, not pushed:

- `a1474ccda` fix(simulation): :bug: answer the review of the whole change of waiting for the whole set
- `7559bba9c` docs(simulation): :memo: close the rejected list of the report decision at its end

Added / removed lines over the range:

- `foundations/decisions.md` 44/67
- `guidelines/coding-saved-game.md` 6/1, `guidelines/coding.md` 1/1
- `src/browser/sim/`: `carried-closing.ts` 5/11, `carried-save.ts` 2/6, `document-checks.ts` 7/0, `game.ts` 4/18, `gear.ts` 3/2, `judging.ts` 10/10, `loop.ts` 15/15, `saved-game.ts` 1/1, `types.ts` 9/8, `waited-things.ts` 1/1, `waiting-loop.ts` 7/5
- `src/browser/view/`: `end-window.tsx` 10/5, `headquarters.tsx` 1/1, `maps-phone-bar.tsx` 1/1, `send-card.tsx` 1/1, `send-lines.ts` 5/3
- `tests/sim/`: `carried-waiting-loop` 7/0, `document-checks` 10/0, `judging-whole-take` 1/0, `waited-things` 2/1, `waiting-loop` 1/0, `waiting-report` 1/1, `whole-take` 5/0 (all `.test.mjs`)
- `tests/view/`: `end-window` 6/1, `send-card-waiting` 2/0, `send-lines` 34/6, `waiting-card` 1/0, `waiting-report` 10/4 (all `.test.mjs`)

Staging was by `git add -u`, not by listed paths; the staged files are the ones above and no other.

## Findings

1. Fixed. D-246 now says that a `text` line whose loop waited says how long. The stopped line is in `danger`, so its fixed words stand and the code is unchanged. Test: `waiting-report.test.mjs`, "the line of a loop a death stopped says nothing of its waiting".
2. Fixed. The D-179 *Verification* pair that held "the earning loop not starting" is removed; what it described is held by tests, and the entry keeps its invariants. `foundation_check.py`.
3. Fixed. D-244 says "takes from the chest or wears out"; the same word in the comment of `waited-things.ts` and in a test title. `foundation_check.py`.
4. Fixed. D-246 *Rationale* adds "and when it sets off after waiting".
5. Fixed. D-246 takes the format from D-244 ("says how long, as D-244 gives") and derives from D-244. Tests: `waiting-report.test.mjs`.
6. Fixed. `textKeys` moved to `document-checks.ts`, imports repointed, listed in `guidelines/coding.md`, with a test under `// invariant: saved-game-reader`.
7. Fixed. The history sentences of the header of `carried-closing.ts` are removed.
8. Fixed. The D-546 *Verification* no longer calls the closing of a waiting loop unchecked.
9. Fixed. Cases for a negative and a non-number moment, and a test of the seed `0xffffffff`, in `carried-waiting-loop.test.mjs`. The moment cases were seen failing on a broken build; the largest-seed test was not.
10. Fixed. `readableWait` uses `uint32`, now exported from `saved-game.ts`.
11. Fixed. `coding-saved-game.md` names `waiting` with `run: null` in both places.
12. Fixed. The D-241 *Verification* no longer calls a waiting loop in the game state unchecked.
13. Fixed. The *Verification* of the named decisions keeps only the unchecked parts (D-182, D-239, D-243, D-453, D-462, D-505, D-1010, D-1022 are `none`); tests hold the sentences by `// decision:` lines. D-200, D-492 and D-985 are untouched. `foundation_check.py`: 0 errors. The review marked 8, 12 and 13 "For the return step"; they are done here because the handoff says to fix all 17.
14. Fixed. `send-lines.test.mjs`, "the line of a character whose loop waits says so after the map"; seen failing with the words removed from the built file.
15. Fixed. `enterActive(state, picked, missing)` holds the whole condition and its comment says so; both users call it. The header of `headquarters.tsx` says "the first character that can be sent". The new assertion was seen failing.
16. Fixed. `useWindowRoom` also observes the window's fixed parts. `end-window.test.mjs` was seen failing without it; browser check below.
17. Fixed. The long doc lines are rewrapped; `lacksWholeSet` is removed and `send` and `restart` call `waitsForWholeSet`.

## Checks

- `python the shared queue script of this computer -- npm run build`: first run exit 1 (TS2459, `carried-save.ts` still importing `textKeys` from its old place), after the repoint exit 0.
- `heavy.py -- node --test --test-concurrency=2 <58 focused files of tests/sim and tests/view>`: exit 0, 909 passed, 0 failed. An earlier start of the same command was stopped by me before its end, because eslint showed `enterActive` unfinished.
- After that run only one assertion in `send-lines.test.mjs` and the text of `decisions.md` changed; `send-lines.test.mjs` rerun, exit 0.
- Seen failing, on the built files broken on purpose: `node --test --test-concurrency=2` of `end-window`, `send-lines`, `waiting-report`, `document-checks`, `carried-waiting-loop`: exit 1, 5 failed of 55 (textKeys and waiting moment under `saved-game-reader`, end window, `enterActive`, stopped line). The waiting-line test did not fail then, because my break had hit a comment; broken again in the code: `node --test tests/view/send-lines.test.mjs` exit 1. After a rebuild both runs exit 0 (55 of 55).
- The new tests were written after the code, so there is no test-first run.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (earlier exit 1: D-246 over 600 words, and quotations that no longer matched; both mended).
- `heavy.py -- python -B -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables`: exit 0, 4 tests.
- `npx eslint` on the changed code files: exit 0 (earlier exit 1, unused `missing`, mended).
- `npx prettier --check`: clean on the changed code and tests; it warns on `foundations/decisions.md`, which it also does on that file at `e9ed291ed`.
- Not run: the full gate, `npm test`, StrykerJS (the handoff excludes them).

## Own-work check

Requirement most likely unmet: finding 16 in a real browser, since jsdom only shows that the parts are observed. Check: `reports/fix-whole-walk.mjs` (run from `.runs/fix-whole/`; output in `reports/fix-whole-walk.txt`), headless Chromium of `playwright-core` against the local game, the end window open while a hungry character at the camp eats a waited-for berry. Exit 0, 2 of 2:

| layout | before | after "Brakuje do kompletu: jagoda 1." | `--end-window-fixed` |
| --- | --- | --- | --- |
| phone 360x740 | buttons 73 px | buttons 96 px, „Restart” off | 152.6 to 175.6 px, equal to the measured fixed parts |
| computer 1280x720 | buttons 73 px | buttons 96 px, „Restart” off | 160.6 to 183.6 px, equal to the measured fixed parts |

I looked at one screenshot of each layout: the window fits and the sentence reads under „Restart”. The screenshots are not shown to the human and were not kept. No walk with cases (`fix.md`).

## Reaches beyond the dispatch

- `.the-way/elements/decisions/` SKILL.md and template: writing the entries.
- `.the-way/task-cycle/change/ui_check.md`, a preview of `.claude/skills/loop2-play/SKILL.md`, `tests/browser/local-game.mjs` and `known-game.mjs`, `src/browser/sim/camp-state.ts`: the browser check.

## Working copies

`.runs/fix-whole/` under the worktree (scripts, logs, the walk and probe scripts, two screenshots) is removed. The walk script and its output are kept in `reports/`. The local game of the walk ends and removes its own directory.

## Other places that state what changed

Searched over `git ls-files` without `.the-way`, with any whitespace between words: "chest or wears", `lacksWholeSet`, `textKeys`, `enterActive`, "first character at the camp", `--end-window-fixed`, `readableWait`, "when it sets off", the list "`isPlainObject`, `ownData`", `ResizeObserver`, "at the ends of its map runs" and its Polish form.

- Changed: the list of shared checks in `guidelines/coding.md`; the header of `waiting-loop.ts`, which now also names the whole set.
- Every other hit already states the new form (callers, tests, the two decision sentences).

Repeats: the two answers to "is the whole set short" (`game.ts`, `waiting-loop.ts`) and the two copies of the main button's condition (`send-card.tsx`, `maps-phone-bar.tsx`) are each merged into one.

## Defects left uncorrected

- Seen in the browser check, `src/browser/view/end-window.tsx` and its styles: with the sentence under „Restart”, „Zakończ” stands lower than „Restart”, centred on the button and sentence together. I do not know whether that is intended.
- The review's out-of-scope finding is not touched.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read. The fix changes no style and no words on a screen; the end window only measures its room anew.
- `.the-way/elements/decisions/` `read.md` and `decide_entry.md`: not read; of `SKILL.md` the first 140 lines, of the template the *Verification* section.

## Searches not found or unclear

- The first walk inputs were refused by the load with `shape`: a chest holding `flint` as a count only. My guess, not verified, is that flint is kept piece by piece; the walk uses berries alone.
- Both screenshots show „Nie udało się zapisać postępu”. My guess, not verified, is the walk's moved page clock.

## Choices

- Finding 1: the exception through the word `text`, code unchanged. Rejected: the waiting part in the stopped line, which changes words D-246 fixes. Cost if wrong: the player does not learn how long a loop that then died had waited; one part added in `away-report.ts` and in D-246.
- Finding 5: D-246 points at D-244 for the format. Rejected: a sentence of its own, which took D-246 over 600 words, and a split of the entry. Cost if wrong: a change of D-244's format changes the report too.
- Finding 6: `textKeys` also added to the guideline's list. Rejected: leaving the list short of one shared check. Cost if wrong: one line.
- Finding 15: `missing` became a parameter of `enterActive`. Rejected: rewording the comment only. Cost if wrong: two call sites.
- A second commit for the misplaced text in D-246 *Rejected*, not an amend.
