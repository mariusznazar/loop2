# Report: executor of slice 34 — styleguide and token comments describe the new scene

- **Status:** done with concerns
- **Commit:** f2ac8589 (`docs: :memo: describe the three.js scene in the styleguide and the token comments`), base 4bfaa389
- **Files:** `guidelines/styleguide-browser-view.md` +32 -26, `guidelines/coding-browser-module.md` +2 -0, `src/browser/tokens.css` +3 -3 (comments only, no value changed)

## What changed
- Screen section: line "Plik:", the layers, tint, Otulina, frost and last-image points; two new points (still picture with its sentence; grey of the pause and of the dead mage and extinguished fire); the archetype point (drawn before the character, first frame of the standing sheet).
- Rule of design tokens: files of the scene's geometry, where the times of motion and the frost's geometry stand.
- Rule of value sources: the glow's kind of source no longer waits for the human (D-415); the clause that a CSS rule of the tint's return carries the date 2026-11-11 is removed (no such comment exists); the agent without a human may also choose where a decision gives the choice to the maker (D-415, not the cold layer).
- Stylesheet rule: `styles.css` holds the frames of the camp pictures, not of the scene.
- Both **Decision:** lists got D-550 to D-555.
- Table of browser modules: added `scene-archetype.ts` and `scene-sheet.tsx` (copy); no deleted scene file had a row.
- `tokens.css`: the glow comment follows D-415; the two speck comments name D-271, D-415 and that the ratio holds against the lit snow at a completion.

## Checks
- `git ls-files -z -- guidelines src/browser | xargs -0 rg -U` for the four phrases: exit 123/0 by batches; one match, `src/browser/view/stage-finish.ts:95` (`mix-blend-mode`). See concern.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors", no report naming a file of *Change*.
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, 2 tests OK (also run after the last comment edit).
- `npx prettier --check` on the three files: passes.
- `node --test tests/view/scene-frost-contrast.test.mjs`: exit 0, 3 pass (run before the last comment edit, which touches no token value).
- Not run: the full gate and `progression` (handoff).
- **Own-work check:** requirement "every file of the scene has its line and no deleted one stays": a loop over `git ls-files 'src/browser/view/scene*' 'src/browser/view/stage*'` against the table, and over the table's scene and stage rows against the disk. It printed nothing missing and nothing deleted.
- **Walk:** no behaviour a user sees changes (prose and CSS comments).

## Concern
- The plan's search asks for no match of `mix-blend-mode` that speaks of the scene. The remaining one is a doc comment in `stage-finish.ts`, outside *Change*; it is true (the finish lays hue by that formula), so I left it. In the styleguide I wrote "wzorem trybu mieszania „color” z CSS".

## Choices
- D-550 to D-555 put in both Decision lists whole; rejected: each only where it bears, which would need a judgement the handoff did not give. Cost if wrong: extra identifiers in a list.
- Geometry files named by the globs `scene-*.ts` and `stage*.ts`, not listed one by one; rejected: a list, which goes stale. Cost if wrong: a reader opens a file with no geometry (`scene-sheet.tsx` is `.tsx`, outside the glob; page percentages are named through `scene-view.tsx`).
- The sentence on the agent's choice of a value (D-415) is an addition the *Goal* did not name; without it the rule contradicts D-415. Cost if wrong: one clause.
- Speck ratios kept as 4.2:1 and 3.3:1: recomputed from the token colours against luminance 0.593 (executor 32, snow at a completion), not measured again. The date 2026-12-23 is that of the reckoning.

## Adaptations
- Line numbers of the handoff had moved; places found by their words. The specks' tokens stand at `tokens.css:236-237`.

## Reaches beyond the dispatch
- D-550, D-551, D-552, D-555 and D-271 read for the meanings the text states; D-316 and D-315 by identifier.
- Scene code in `src/browser/view/` (stage*, scene-host, scene-view, scene-timeline, scene-look and others) for names; `run-screen.css`, `styles.css`; `tests/view/scene-frost-contrast.test.mjs`; reports of executors 20, 24 (the styleguide lines they named) and 31, 32 (speck numbers); the base version of two lines through `git show 32172129:`.

## Other places that state what changed
- Searched (tracked files, without `.the-way` and `foundations/decisions.md`): `scene\.tsx`, `scene-archetype-figure`, `data-moment-playing`, `human\s+judges`, `ocenia\s+człowiek`, `the\s+human\s+at\s+the\s+request`, `Warstwy\s+sceny`, `Szron\s+buduje`.
- Only named, outside *Change*: `.claude/skills/loop2-scene-art/SKILL.md:17,86,180` and `.agents/skills/loop2-scene-art/SKILL.md:17,86,180` ("the human judges", old D-415; task item 19 and *Context*, another slice's).
- `guidelines/styleguide-browser-view.md:1731` matches `Warstwy sceny` as the new text.
- Repeats of code: none (no code changed).

## Working copies
- `.runs/executor-34/` not made. One output file `.runs/executor-34-fc.txt` (foundation check), removed.

## Unread material
- `guidelines/styleguide-browser-view.md`: read lines 1-1792 except parts of 1-60 covered by the first read and lines 1350-1352 overlap; nothing skipped. `foundations/decisions.md`: D-315, D-316, D-415, D-550 to D-553 and D-555 read whole, D-554 only its sentence.
- `spec.md`, `task.md`: the passages the handoff copies.

## Searches not found or unclear
- The handoff's "Foundation entries" rows do not say which of the two Decision lists gets which of D-550 to D-555.
