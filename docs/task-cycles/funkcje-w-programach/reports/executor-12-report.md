# Executor report: Slice 12

## Status
done with concerns (one, under "Problems observed": an amber rule inside an unfolded function does not start the hint step).

## Files and commit
Commit `cf44c9c51` „fix: :bug: number a rule of a function in „Teraz” and „Potem” and count a use that cannot start”.

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/now-lines.ts` | 28 | 8 |
| `src/browser/view/now-rows.tsx` | 19 | 15 |
| `src/browser/view/tutorial-moments.ts` | 41 | 9 |
| `tests/view/function-words.test.mjs` (new) | 134 | 0 |

- „Teraz” and „Potem” give „reguła 3.1.2” (`ruleLabel` of `now-lines.ts`, over `innerRuleOf`), and a row naming a rule of a function is a control that leads to it (before: no number, plain text).
- `amberRules` counts a use whose row stands amber, not while its rule is carried out while another wins.
- Kept unchanged after checking: `chronicle-entries.ts` (Slice 9 holds: one entry per change under the first use, the function named; add and delete now have a case in the new test), `end-window-lines.ts` (rules never fired apart for each use), `run-screen-state.ts` (`pickMarks` of `rule-row.tsx` already leads composed numbers to the using rule's row or the inner one, covered by `tests/view/function-rows.test.mjs`).

## Checks
- Failing first: `node --test --test-concurrency=2 tests/view/function-words.test.mjs` after `npm run build`, exit 1: 4 of 5 failed (no number in „Teraz”; `amberRules` gave `[]` twice; the fourth was a wrong literal of mine, „Jagody” for „Jagoda”, corrected). The case „carried out while another wins does not count” passed before the code (the old code counted no use).
- `npm run build` through `heavy.py`: passed (exit not printed, output clean).
- `node --test --test-concurrency=2` through `heavy.py` on the nine files of *Checks* plus `tutorial-moments`, `tutorial-copy-amber`, `function-rows`, `function-make`, `gear-words`, `archetype-death`: 193 of 194 passed; the one failure was in my new test (its „Potem” fixture had no next rule). After the fixture was changed, `node --test tests/view/function-words.test.mjs`: 5 of 5, exit 0. The other files were not run again (no code changed after that run).
- `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`: OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `npx eslint` on the four files: no output.
- Not run: the full gate (the handoff forbids it).

## Own-work check
Requirement most likely unmet: the number and action of the inner rule in all three places for a function used twice, matching the rows of the program. Checked in the walk below; all matched.

## Walk
Windows 11, `npm run local` over `https://127.0.0.1`, headless Chromium through Playwright CLI. Game made by PUT of a composed state before any function existed; no reload after. „Zrób z tego funkcję” made „Zwiad” (3 rules) from group 1 (group condition never holds), and „+ reguła” of group 2 took it again, so the uses are 1.1 and 2.1.

| Case | By what | Verdict |
| --- | --- | --- |
| „Teraz” and „Potem” name the rule inside the use that acts, as its row | run screen, computer and 360 px | pass: „reguła 2.1.2” in both, plaques „teraz” and „potem” on row 2.1.2 |
| A rule added to and deleted from the function in the run: one entry, number of the first use | Kronika, computer | pass: „Dodano regułę 1.1.4: …”, „Usunięto regułę 1.1.4: …” though it was done from use 2.1 |
| „Zrób z tego funkcję” and a picked function give the entries of the changed rules | Kronika | pass: group changed, rules removed, rule 1.1 and 2.1 naming „Zwiad” |
| The window of the end names unfired rules apart for each use | end window after a death from hunger, computer | pass: 1.1.1, 1.1.2, 1.1.3, 2.1.1, 2.1.3; 2.1.2 (fired) absent |
| Tap or click on „Teraz” of an inner rule | computer and 360 px | no error; the scroll itself not measured (the existing test of `function-rows` holds it) |
| Phone layout at 360 px (touch and `isMobile` set on the same session, no reload) | `phone-measure.js`, run screen | pass: no side scroll, no text over a frame, no small touch area |
| Side observation | | see below |

360 px side scroll of Slice 9: not reproduced. Head: scroll width 360, header right edge 352, paused, running and after a tap on „Teraz”; the scene badge's box ends at 487 inside the scene and scrolls nothing. Base `c5b4d6638` (built in a worktree, phone config, paused and running): the same 360, 352 and 487. Nothing mended. The state in which Slice 9 saw it is not known to me.

Not checked: „Przesunięto regułę” of a function's rule in the browser (unit cases of `function-make.test.mjs`); „Rozwiń na reguły” entries in the browser (same file); „Potem” naming a rule other than the one of „Teraz” in the browser (the unit test does, 1.2.2 then 1.2.3); the hint step on an amber use in the browser (unit cases only); the end window at 360 px; Firefox and Edge.

On the base, with the tutorial step standing, `phone-measure.js` listed several rule rows as smaller than 48 px (about 40 px) or covered by the step; this is on the base, outside this task's change, and I did not examine it.

Screenshot for the request (made-up account, no address in view): `https://github.com/mariusznazar/screenshots/blob/e7ed78df4bd1b10152f78e84c5a03b5a7602fce5/loop2/funkcje-w-programach/slice-12-teraz-360.png?raw=true` — the run screen at 360 px with „reguła 2.1.2” beside „Teraz”. Pushed to the branch `loop2/funkcje-w-programach` of the screenshots repository (D-418, D-419); nothing of loop2 was pushed.

## Reach beyond the dispatch
- `src/browser/view/rule-row.tsx`, `function-rows.tsx`: how rows judge a use and mark the pick, so the hint step and the pick agree with them.
- `src/browser/sim/run-readouts.ts`, `pick-reading.ts`, `gone-parts.ts`, `function-acts.ts`, `programs.ts` (`withCopyReplaced`): where composed numbers come from and whether the copy keeps a function's name after its use goes (it does).
- `tests/sim/function-fixture.mjs`, `tests/view/function-rows.test.mjs`, `function-make.test.mjs`, `compose-state.mjs`: fixtures.

## Working copies
`.runs\executor-12\` (compose script, states, screenshots, the clone of the screenshots repository, the base worktree `base\`): base removed with `git worktree remove --force` and `git worktree prune`, then the directory removed. Both local starts and the browser are stopped. `.playwright-cli\` holds the tool's own files.

## Other places that state what changed
Searched `holdsRule` (removed; the other hits are another function, `holdsRuleWith`), `nowRows(` (tests keep working: the new parameter is last and optional), `amberRules` (comments in its own file updated). Nothing else states it.

Repeats named, not merged (outside my *Change*):
- The judgement of a use whose own condition holds a gone part: `standsAmber` in `src/browser/view/tutorial-moments.ts` and `judgedUse` in `src/browser/view/function-rows.tsx`. A merge would put one function where both read it.
- The composing of the inner number „{n}.{at}”: `ruleLabel` (`now-lines.ts`), `unfiredRules` (`end-window-lines.ts`), `functionPlaces` (`chronicle-entries.ts`); one template line each.

## Unread material
None of the dispatch's entries, guideline files and task line. `src/browser/sim/program-functions.ts` read whole. Of `.claude/skills/loop2-play/SKILL.md` I also read lines 116-260 and 391-466 and the screenshot section.

## Searches not found or unclear
The plan's Read gives ranges of D-334, D-335 and D-342 that differ from the handoff's; I read the handoff's.

## Choices
- `ruleLabel` lives in `now-lines.ts` and reads `innerRuleOf`; rejected: a new lookup in `src/browser/sim/program-functions.ts` (outside *Change*). Cost if wrong: a move of one function.
- A blocked use counts as its own rule (the number of the using rule), as its row carries the bar; rejected: the numbers of the inner amber rules, which have no row while folded.

## Problems observed
- With a function unfolded, a rule inside it can stand amber while the use as a whole can start (seen in the walk: 2.1.3 amber, use 2.1 green). `amberRules` does not count it, so it starts no hint step and gets no hint mark. D-527 says the moment lasts „while any bar is amber”. The plan asks to count a use that cannot start, so I counted the use only. Ways: (a) leave it, the step stands at program rules and uses; (b) count inner rules of unfolded functions too, which needs the list's unfolded state in the moment, not held by the game state. Recommended: (a).
