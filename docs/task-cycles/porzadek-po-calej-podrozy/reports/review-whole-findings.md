# Findings to fix (review of the whole change, range 99facb883..e5fa732af)

No blocking finding. The Minor findings within the task, in the reviewer's words:

### Minor

1. **The rule that the card keeps its room stands in no guideline.** `guidelines/styleguide-browser-view.md`, section of the screen of a map run (lines 1353-1355). The section states for the window of the large map that the line of a tile keeps its height, and says nothing of the same for the card „Rysunek mapy” and „Okolica” in the computer layout, which item 8 now makes a rule (room of the longest line of the map or of all lands; none on the phone). It is held only by a comment in `src/browser/run-screen.css` (1633-1637) and by three tests. Why it matters: who changes the card next from the styleguide does not learn that the empty rows are meant. Evidence: no line about it in the styleguide, D-19, D-1100 or D-1476. No slice was asked to write it; the task names no such edit.
2. **Two value imports from one module.** `src/browser/view/character-screen.tsx:43` and `:46` both import from `../sim/loop-state.js` (`runOfLoop`, `journeyGoesOn`). One line would do. ESLint passes it. Slice A.
3. **One expression in two places.** `WANDER_DIRECTIONS.away.label.toLocaleLowerCase("pl")` stands in `src/browser/view/scene-picture.ts` and in `src/browser/view/rule-sentence.ts`. Why it matters: this change removes such repeats, and a changed wording of the direction would have to be made at both. Slice B named it itself (its choice 5). Slice B.
4. **One long line in the play skill.** `.claude/skills/loop2-play/SKILL.md` and its copy `.agents/skills/loop2-play/SKILL.md`, the paragraph on the permanent browser tests: the line beginning "other states, the motion" was not wrapped again after the insertion. No effect. Slice C.

