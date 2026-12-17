# Return step report - przewodnik-reguly-ogolne

**Status:** done

**Commits:** `c3b3c23c` on top of `73055b80`: "docs: the comments of the body row, the tree bar, the bracket lines, the destructive buttons and the card of a character cite the decisions their sentences moved to". 15 files, 30 lines added, 30 removed, comments only, all under `src/browser/`: `character-screen.css`, `headquarters.css`, `maps-screen.css`, `program-panel.css`, `run-screen.css`, `styles.css`, `kitchen-sink/control-samples.tsx`, `kitchen-sink/kitchen-sink.css`, `view/body-row-cells.tsx`, `view/character-trees.tsx`, `view/condition-field.tsx`, `view/program-panel.tsx`, `view/rule-window.tsx`, `view/team-cards.tsx`, `view/world-area.tsx`. No guideline file changed, so the five guideline files stay at 119 922.8 tokens.

## Checks
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (before and after the commit).
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn, 136 info.
- `node --test tests/view/body-row-cells.test.mjs tests/view/run-header.test.mjs tests/view/program-panel.test.mjs tests/view/character-screen.test.mjs`: 144 pass, 0 fail.
- Full gate / `npm test`: not run (held back by the handoff). Unchecked.

## Return step
- **Foundation compared with code:** Compared D-507 to D-514, the changed D-38, D-39, D-40, D-44, the invariant `design-token-contrast` (its *Derives from* names D-509, D-331, D-320, D-133, D-322, D-513) and the part map (`browser-view`, `agent-workflow`, `product-foundation`) with the code, tests and guidelines. The entries matched (foundation check passes; D-38's example already says "ten required rules"; the part map needs no change: `guidelines/**` and `foundations/**` are already claimed and no part's files or description changed). What no longer matched: code comments that cite D-39, D-40 or D-44 for a sentence that now stands in another decision. Corrected, comments only, no change of behaviour: scale of temperature, frame of the temperature cell, number below threshold and roles of the fills of the body row (to D-509) in `run-screen.css`, `body-row-cells.tsx`, `kitchen-sink.css`, `control-samples.tsx`, `world-area.tsx`; bar of practice of a tree (to D-513; the header bar to D-133) in `character-screen.css`, `character-trees.tsx`; lines of a bracket (to D-511) in `program-panel.css`; destructive buttons (to D-507) in `styles.css`, `program-panel.css`, `condition-field.tsx`, `program-panel.tsx`, `rule-window.tsx`; bar of a requirement of the header (to D-133) in `run-screen.css`; frame of a character's card and the dot (to D-447) in `headquarters.css`, `character-screen.css`, `team-cards.tsx`; bar of solved maps of a region (to D-331) in `maps-screen.css`.
- **Decisions written or changed:** none in this step (D-507 to D-514 and the changes of D-39, D-40, D-44 and others came with the change).
- **Invariants written or changed:** none in this step.
- **Environment facts:** none.
- **Glossary terms:** none; the new decisions use no word in a meaning for which WAY-95 gives an entry.
- **Part-map changes:** none.
- **Projected entries written whole or in part:** none (the task writes none).
- **Rows of *Settlements to record* written:** row 1 -> D-507; row 2 -> D-508.

## Other places that state what changed
Searched `src/browser` for `D-39`, `D-40` and `D-44` and read the hits for the moved topics (scale and frame of temperature, bars of the body row, bar of a tree, bracket lines, state bar of a rule, destructive buttons, waiting texts, card frame and dot, bar of a region, plaques, "Odbierz"); changed the places above. Searched `guidelines/testing.md`, `guidelines/coding*.md`, `.claude/skills`, `.agents/skills`, `src/browser/AGENTS.md` and `AGENTS.md` for the three numbers: no hit states a moved sentence. Left as they were because the sentence they cite stayed: `src/browser/styles.css` (lines 443, 1585, 1597, 1834), `controls/react-button.tsx`. Named only: `src/browser/view/account-card.tsx:254` (waiting text of a submit button, cites D-44) and `src/browser/kitchen-sink/account-samples.tsx:25`; D-514 now holds the waiting texts while D-44 holds "disabled while waiting", so the citation is true in part and I left it. Not searched: comments in `tests/` beyond the `decision:` lines the change already moved.

## Defects left uncorrected
none

## Unread material
`task-frozen.md` read whole. `plan.md` not read (nothing in my *Read* named it). D-507 to D-514 read whole; D-133 read in its first two paragraphs and relations. D-39, D-40, D-44 not re-read whole in the log (read through the frozen task's quotation and the diff). The destinations D-320, D-322, D-331, D-447, D-246 were checked by searching for the moved sentence, not read whole. `foundations/glossary.md` read by headings only.

## Searches not found or unclear
none

## Working copies
none made.
