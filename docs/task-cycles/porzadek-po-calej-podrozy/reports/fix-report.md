# Fix report: findings of the review of the whole change

**Status:** done

## Findings

1. **Fixed** (the rule that the card keeps its room). One bullet added in `guidelines/styleguide-browser-view.md`, section "The screen of a map run", line 1356, after the bullet on the distance: in the computer layout the card „Rysunek mapy”, and on a journey „Okolica”, keeps under the drawing the room of the longest tile line of the map or the journey, on a journey counted from all lands; the line stands whole and a shorter one leaves empty room; the phone card keeps none; reason given. It agrees with `tests/view/journey-map.test.mjs`, "the card of a computer keeps the room of the longest line of a journey of any land, and the phone none" (passed).
2. **Fixed** (two value imports from `../sim/loop-state.js`). One line in `src/browser/view/character-screen.tsx`.
3. **Fixed** (one expression in two places). `AWAY_TARGET` is exported from `src/browser/view/rule-sentence.ts`; `actionSentence` and `badgeWords` of `src/browser/view/scene-picture.ts` both use it. `scene-picture.ts` already imported from `rule-sentence.ts`, so no new link between files. The shown words do not change (`scene-badge-words` and the sentence tests pass).
4. **Fixed** (long line in the play skill). The paragraph rewrapped from "other states, the motion" to its end, in `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md`; words unchanged.

## Files and commits

| File | Added | Removed |
|---|---|---|
| `.agents/skills/loop2-play/SKILL.md` | 6 | 5 |
| `.claude/skills/loop2-play/SKILL.md` | 6 | 5 |
| `guidelines/styleguide-browser-view.md` | 1 | 0 |
| `src/browser/view/character-screen.tsx` | 1 | 2 |
| `src/browser/view/rule-sentence.ts` | 4 | 4 |
| `src/browser/view/scene-picture.ts` | 2 | 3 |

- `7dd5eacf3` refactor: name the direction away from the camp once and import the loop state in one line
- `6ff583d88` docs: say in the styleguide that the card of the drawing keeps the room of the longest tile line
- `0f7e23166` style: rewrap the paragraph on the browser tests in the play skill

Not pushed.

## Checks

The checks ran on the staged content that was then committed.

| Command | Exit |
|---|---|
| `npm ci` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/view/{branch-picks,extraction-pick,gear-editor,journey-page,journey-signposts,program-editor,rule-pick-view,scene-badge-words,spells-pick,walk-fields,scene-picture,character-screen,journey-skills-tab,waiting-character-screen}.test.mjs` (297 of 297) | 0 |
| `node --test tests/view/journey-map.test.mjs` (14 of 14, run after the commits) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_styleguide_length.py` | 0 |
| `npm test -- tests/quality/test_source_tool_scope.py` | 0 |
| `npm test -- tests/quality/test_guideline_tables.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 error, 0 warn) | 0 |

Not run: the full suite (the cycle's run), the browser tests and no mutation run. No test was written: findings 2 and 3 are moves with no change of behaviour, 1 and 4 are prose. No check ran longer than 15 minutes; no long measurement is left to the orchestrator.

**Own-work check:** the requirement most at risk is that no shown text changes outside points 7 and 8 of the task (finding 3 rewrites how both texts are built). Check: the sentence and badge test files above, and a search for a second `away.label` expression in the two files, which finds only the definition of `AWAY_TARGET`. All pass.

## Other places that state what changed

- `AWAY_TARGET`: searched `WANDER_DIRECTIONS` in `src/`. The other uses (`rule-pick.tsx` description, `rule-picks.ts` label with its capital) are not the same expression; left. No repeat of the lower-cased form remains.
- The card's room: searched "room of the longest" and "najdłuższą linię" in `src`, `tests`, `.claude`, `.agents`, `guidelines`, `foundations`. Found the comment in `src/browser/run-screen.css:1634`, the comment in `src/browser/view/map-card.tsx:239` and the title of the test in `tests/view/journey-map.test.mjs:322`; they agree with the new bullet and stay. `src/browser/program-panel.css:1057` is about another room (the reason of an open rule).
- The merged import and the rewrapped paragraph alter nothing a file states.

**Defects left uncorrected:** none.

## Reaches beyond the dispatch

- `src/browser/view/map-card.tsx` (the card's lines), `src/browser/view/tile-list.ts` (`longestTileLine`) and `src/browser/run-screen.css` (the `.tile-line` rules): to state the rule of finding 1 as the code holds it.
- `guidelines/styleguide-browser-view.md`, lines 370-565: the rules of writing the styleguide.

## Unread material

`guidelines/styleguide-browser-view.md` was read in part, as the handoff bounds it: lines 1-12, 370-565 and 1330-1419.

## Working copies

`.runs/fix/` of the task worktree held the edit script and the logs of the checks; removed. `node_modules/` and `dist/` made by `npm ci` and the build stay in the task worktree.

## Searches not found or unclear

none
