# Executor-19 report — Slice 19: the chronicle names a replaced dish

**Status:** done with concerns (see "Problems as observed").

## Commits

- `8104637e1` feat: :sparkles: write the chronicle entry of a dish that another dish replaced — `src/browser/view/chronicle-entries.ts` (+27 −1), `tests/view/chronicle-dish.test.mjs` (+52, new file)
- `7106e2470` test: :white_check_mark: quote the sentence of D-344 that the chronicle test holds — `tests/view/chronicle-dish.test.mjs` (+4 −4). The first commit quoted a clause of D-344 that does not begin a sentence; `foundation_check.py` reported three errors on it, and this commit fixed the quotation.

## What changed

- `chronicle-entries.ts`: a new case in `eventEntry` for the event `dishReplaced` (Slice 13, `src/browser/sim/run.ts:109`), which gives the kind `world`, the game minute of the event, the role `text` and the text `replacedDishWords(event.item)`. The text is the dish's name from `ITEMS` (capitalized) and the verb from a table `STOPPED_WORKING` keyed by the name's gender: masculine „przestał działać”, feminine „przestała działać”, neuter „przestało działać”, plural „przestały działać”. The docstring of `eventEntry` lists the new case.
- The new test file has three cases, written first and failing (see the red run below): the feminine soup, the masculine brew, and `eventEntries` giving the same single entry.
- No simulation change. The simulation already emits `dishReplaced` only when a working dish is replaced by a different one (`run.ts:362-370`); the time that passed and the same dish eaten again give no event, so they give no entry.

## Checks (command — exit code)

- Red run, written first: `node --test --test-concurrency=2 tests/view/chronicle-dish.test.mjs` after `npm run build` (exit 0) — **exit 1**, three tests failed on `assert.deepEqual` (the entry was not there). Log: `reports/executor-19-walk/red-run.log`.
- `npm run build` — **exit 0** (final build, after the source edit).
- `node --test --test-concurrency=2 tests/view/chronicle-dish.test.mjs tests/view/chronicle-entries.test.mjs tests/view/lantern-words.test.mjs` — **exit 0**, 29 pass, 0 fail (run with the final source; the test file was then reformatted by prettier and rerun alone: `node --test tests/view/chronicle-dish.test.mjs` — **exit 0**, 3 pass, 0 fail).
- `npx prettier --check src/browser/view/chronicle-entries.ts tests/view/chronicle-dish.test.mjs` — **exit 0** (the new test file was formatted with `prettier --write` first, one run, exit 0).
- `npx eslint src/browser/view/chronicle-entries.ts tests/view/chronicle-dish.test.mjs` — **exit 0**.
- `python -B .the-way/elements/common/foundation_check.py` — after the first commit **exit 1** (three errors: the quotation of D-344 did not begin a sentence); after the second commit **exit 0**, "0 errors".

Not run:
- The full gate `npm test`: not run on this computer (the cycle's rule: CI on the request is the gate).
- `tests/quality/test_function_and_file_size.py`: not named by the slice and not run. Size by the rule's constants (`tests/quality/eslint-size-rules.mjs`: 200 lines per function, 800 per file): `chronicle-entries.ts` is 568 lines, `eventEntry` about 85 lines; the change adds 7 lines to `eventEntry`. No claim of a pass is made for that test.
- `tests/sim/dish-effect.test.mjs`: not run by me. It holds the simulation side of the negative cases (below).

## The walk (`.claude/skills/loop2-play/SKILL.md`, walkthrough.md)

What the change alters: the chronicle, kind „Świat”, gets an entry when a dish eaten while another dish still works takes its place. The shared code touched is `eventEntry`, which every event of the chronicle passes through; `eventEntries` (the entry list) is the same function's caller, so the other kinds are unaffected by a new `switch` case.

Setup: a document composed by `reports/executor-19-walk/compose-replace.mjs` (the game's own `newGame`, `createCharacter`, `send` on Skraj lasu, `fullUnderstanding`, and `withCopyProgram` for the copy program), with a working dish „zupa jagodowa” (`berrySoup`, 180 minutes) and one „gorący wywar z mchu” (`mossBrew`) in the backpack, and a copy program with one rule `Zawsze → Zjedz — Gorący wywar z mchu`. Loaded: `loadSavedGame` ok. Sent through the page's own save request: `200 {"revision":1}`. Local game: `npm run local` at `https://127.0.0.1:54601`, account `agent-s19@example.test` (a made-up address at `example.test`), headless Chromium through Playwright CLI 0.1.22, one browser, closed after the walk; `npm run local:stop` reported "Local starts stopped: 1".

Plan of cases and verdicts:

| Case | By what | Verdict |
|---|---|---|
| Before the brew is eaten, the satiety line shows the soup working | run screen, body row, page text | checked — `Sytość 100 % bez jedzenia 206 min zupa 180 min` |
| The brew is eaten while the soup works; the chronicle shows „Zupa jagodowa przestała działać” | run screen, Kronika tab, page text after „Wznów” (minute 19 when read) | checked — pass; text in the page `Zupa jagodowa przestała działać` (`reports/executor-19-walk/executor-19-page-text.txt`) |
| After the brew is eaten, the temperature line shows the brew working | body row, page text | checked — pass; `wywar 227 min` under the temperature |
| After the brew is eaten, the satiety line no longer shows the soup | body row, page text | checked — pass; `bez jedzenia 103 min`, no `zupa` in the line |
| A dish whose time passed writes no entry | would need a second composed state (soup at 0 minutes) | not walked, for time; the simulation side is `tests/sim/dish-effect.test.mjs` (not run by me) and the chronicle maps only emitted events |
| The same dish eaten again writes no entry | would need a second composed state | not walked, for time; `tests/sim/dish-effect.test.mjs` (not run by me) |
| Side observation | page console, `playwright-cli console debug` | 0 messages, 0 errors (`reports/executor-19-walk/executor-19-console.txt`); the discovery dialog „Nowa postać: Kucharz” appeared on load of the composed state (the composer's full Understanding, not a product fault, noted) |

Not checked in the walk: the kind filter „Świat” (the entry appeared under „Wszystko”; the kind is asserted by the test); Firefox and Edge; the phone layout (no layout change here). The evidence is saved under `.runs/checks/` (console and chronicle), and the walk inputs under `reports/executor-19-walk/`. The `.playwright-cli/` directory was removed after the walk.

## Own-work check (section 3)

Requirement: a replaced dish writes „{Potrawa} przestała/przestał działać” in the gender of the name, kind „Świat”, role `text`, at the minute of the event; nothing for a dish whose time passed or the same dish again.
Check written: the three cases in `chronicle-dish.test.mjs` (both genders and the event-list path), and the walk above. A wrong gender table would fail the feminine or masculine case; a wrong kind or role fails the deepEqual. The negative requirement is held by the simulation's event, not by the chronicle: no test of mine checks it, and the walk did not reach it.

## Mutation thinking (section 2)

- Gender table with the wrong entry: caught by the feminine and masculine cases.
- A missing `case "dishReplaced"`: the default returns null, caught by all three cases.
- Using `event.minute` wrongly (e.g. `after.run.minute`): not caught by the current cases, since they use `minute` 12 and 40 with `after` null; the minute is read from the event, which the tests pass. Accepted as a small gap.

## Choices and reaches

- Choice: a fixed table `STOPPED_WORKING` keyed by `Gender`, the same shape as `WENT_OUT` in the same file (D-344). Rejected: reusing `WENT_OUT` with a different verb — it would have kept two tables of the same shape in disguise. Cost if wrong: none visible.
- Reach beyond the dispatch: read `task.md` whole (the dispatch named only its line 38); read `guidelines/testing.md` and `coding.md` whole (the dispatch named them); read `guidelines/styleguide-browser-view.md` lines 1-843 of 1373 (the rest unread, see below); read `tests/view/chronicle-entries.test.mjs` whole; read `run.ts` lines 80-130 and 340-380; read `tests/sim/dish-effect.test.mjs` lines 1-60 and 150-185; read `compose-state.mjs` whole; read `loop2-play/SKILL.md` lines 31-115, 290-311, 391-465 and 756-772 (the dispatch named the first three ranges and 756-772); read the-way's `task-cycle/change/slice.md`, `walkthrough.md` and `SKILL.md` whole; read the user's rules `scripts.md` and `git.md`.
- Working copies: none made outside `.runs/`. The scratch directory `.runs/executor-19/` (composer, bisect script, logs) was removed; the composer and the state document are kept at `reports/executor-19-walk/`. `.runs/checks/executor-19-console.txt` and `.runs/checks/executor-19-page-text.txt` stay until the end of the cycle, per the play skill. The local game's database remains under `.runs/local-start/` (stopped; the skill says it is no leftover).

## Other places that state what changed

No file states a count, name, list or path that this change alters: D-344 already states the entry (the decision the cycle quotes). I did not run a repository-wide prose search; the change alters no list that another file repeats.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 844-1373 (the rest of the file; the change adds no screen element or colour, so the styleguide's rules on roles and layout do not bear on it).
- `run.ts`: only the lines named above; `loop2-play/SKILL.md` lines 116-290 and 312-390 and 466-755.
- Decisions D-340, D-338 and D-1023's rationale: not read beyond the ranges the dispatch named (D-1023's rationale states the rejected alternatives, not the text the test holds).

## Searches not found or unclear

- The sentence of the chronicle the decision holds is in English inside a Polish decision; the test's decision line quotes its Polish sentence, which the foundation check accepts.

## Problems as observed

1. **A write reached the main checkout.** Some of my edits of `src/browser/view/chronicle-entries.ts`, made with the Edit tool through the worktree path, reported success but were found in `src/browser/view/chronicle-entries.ts` (the main checkout), and not in the worktree. `git diff` in the main checkout showed only my own added text (70 insertions, 1 deletion). I restored that one file there with `git -C the main checkout checkout -- src/browser/view/chronicle-entries.ts`, and the main checkout's `git status` is empty afterwards. Cause not verified. A guess: the edits that failed to persist all contained the Polish quotation marks „ and ” in `new_string`; the first edit that persisted contained none. Next edits used the Windows-style absolute path and ASCII text, and landed in the worktree. The main checkout was not otherwise touched by me.
2. **A hand-made copy program is refused on load.** Composing the state by setting `run.copy.program` directly made `loadSavedGame` answer `shape`. Composing it through `withCopyProgram` from `src/browser/sim/programs.ts` (it also reconciles `ruleCounts`) loads as ok. The cause is a guess (the count reconciliation); the fix is verified.
3. The walk's composed state shows the cook's discovery dialog on load, because the composer's full Understanding also lists the cook's discovery. Not a product fault.

## Checks left unchecked by this slice's named list

The full gate `npm test` and `tests/quality/test_function_and_file_size.py` (see above). Nothing else.
