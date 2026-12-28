# Slice 22 report — the game says the cook does not cook yet

**Status:** done with concerns

**Commit:** `cab169aea` on `task/kucharz` (base `77f1cc6f2`). Its author e-mail is the private address the repo's `mariusznazar` rule gives.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/archetypes.ts` | 13 | 0 |
| `src/browser/view/team-cards.tsx` | 6 | 1 |
| `src/browser/view/character-screen.tsx` | 6 | 1 |
| `src/browser/headquarters.css` | 7 | 0 |
| `tests/view/archetype-note.test.mjs` (new) | 173 | 0 |

`src/browser/character-screen.css` is not changed: the paragraph reuses the existing class `character-screen-skills-note`, which already has its rule there. `src/browser/view/character-trees.tsx` was edited once and reverted before the commit, so it is not in the commit.

What changed:
- `archetypes.ts`: an optional `note` field on `ArchetypeDef`, the sentence on the cook, and `archetypeNote(id)`, a helper that reads the field. The helper exists because the `as const` data makes `.note` fail to type-check on the union of archetypes.
- `team-cards.tsx`: the creation tile draws the note of the chosen archetype under the picks (or the single archetype line), before the name field.
- `character-screen.tsx`: the skills tab draws the note above the trees, outside `CharacterTrees`.
- `headquarters.css`: `.team-add-note`, in the font size and colour of the line above it.

## Checks (commands and exit codes)

- Test written first: `npm test -- tests/view/archetype-note.test.mjs`. Before the code existed, 4 of its 6 cases failed on assertions (`got undefined`, `no note under the picks`, `no note above the trees`, and the cook-alone case, which first failed on a setup error that I then fixed in the test). The two absence cases passed on the base, as they should. Log of that run is not kept.
- After the change: `npm run build` exit 0, `npm run typecheck` exit 0.
- `npm test -- tests/view/archetype-note.test.mjs` exit 0, 6 pass.
- `npm test -- tests/view/archetype-choice.test.mjs` exit 0, 7 pass.
- `npm test -- tests/view/character-screen.test.mjs` exit 0, 49 pass.
- `npm test -- tests/sim/content-identifiers.test.mjs` exit 1, 5 pass, 1 fail: `src/browser/view/chronicle-entries.ts names the item lantern by its identifier "lantern"`. This is not this slice's failure. That file is not in my change, and the line comes from commit `31f003a81` (lantern in the chronicle), which is an ancestor of the base. I did not run it on the base in a separate worktree, so this rests on the history and not on a run. Named here for the orchestrator.
- `python -B -m pytest tests/invariants/test_browser_view_token_values.py -q` exit 0, 4 passed.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, `0 errors`, run after the commit.
- All of the above ran through `heavy.py` in the queue, one process at a time, with the local start stopped at the end.
- Not run: the full `npm test`, which the handoff does not ask for; `tests/quality`.

## Own-work check

- Requirement: the sentence stands under the pick while the cook is picked, above the trees on the cook's Postać, and nowhere for other archetypes; the views name no archetype.
- Check: the tests above, plus `grep` of the three view files and the CSS for `kucharz`, `cook`, `Kucharz`: none.
- Showed: all green except the content-identifiers failure described above, which is in a file I did not touch.

## Walk in the running product

The local start ran at `https://127.0.0.1:63797`, headless Chromium via Playwright CLI, one browser at a time. The state was composed with `createCharacter` and `discover` from `dist/browser/sim/` and sent through `PUT /api/saved-game`: a mage and a cook in the Understanding, one character of the cook, with the trees of exploration and gathering known. The account was made through the login card with `walk22@example.test`.

Plan of cases, with verdicts:

| Case | By what | Verdict |
|---|---|---|
| Creation, mage picked, both layouts: no note | Playwright CLI, DOM read and screenshot | checked, passes (desktop and phone) |
| Creation, cook picked, desktop: the sentence under the picks, above the name field | DOM order and rect, screenshot `desktop-creation-cook.png` | checked, passes |
| Creation, cook picked, phone 360 x 740: the sentence under the picks, wraps to two lines inside the tile | DOM read, screenshot `phone-creation-cook.png` | checked, passes |
| Cook's Postać, skills tab, desktop: the sentence above the trees | DOM order and screenshot `desktop-cook-screen-skills.png` | checked, passes |
| Cook's Postać, skills tab, phone: the sentence above the trees | DOM order and screenshot `phone-cook-screen-skills.png` | checked, passes |
| Mage's Postać (created in the game), desktop and phone: no note in any tab | DOM read of the visible tab, screenshots `desktop-mage-screen-skills.png`, `phone-mage-screen-skills.png` | checked, passes |
| Side observation | the tutorial windows "Samouczek" and "Pokaż umiejętności" cover the screens after a fresh load; I dismissed them through the DOM | noted only |

Caveats:
- The walk was run on the build before the last change, which moved the paragraph from `CharacterTrees` into `character-screen.tsx` (a DOM move, no CSS change: the wrapper it left has no rule). The jsdom test passes after that move, but the browser was not repeated for it. That is the one case that rests on the test alone.
- The clicks were made through `element.click()` in `eval`, not through touch taps on the phone layout.
- The gear tab shows no note. The handoff places the note above the trees, so this is by design, but it means a cook who has no known trees yet (so no skills tab) sees the sentence nowhere. Whether that matters is for the orchestrator to decide.

## Screenshots shown to the human

All in `.runs/show/`:
- `desktop-creation-cook.png`: the creation tile, desktop, cook picked; the sentence stands under the two cells.
- `desktop-creation-mage.png`: the creation tile, desktop, mage picked; no sentence.
- `desktop-cook-screen-skills.png`: the cook's Postać, skills tab, desktop; the sentence above the trees.
- `desktop-mage-screen-skills.png`: the mage's Postać, skills tab, desktop; no sentence.
- `phone-creation-cook.png`: the team tab, phone; the cook's cell chosen and the sentence in two lines under the cells.
- `phone-creation-mage.png`: the creation tile, phone, mage picked; no sentence.
- `phone-cook-screen-skills.png`: the cook's Postać, phone, skills tab; the sentence above the trees.
- `phone-mage-screen-skills.png`: the mage's Postać, phone, skills tab; no sentence.

Other files already in `.runs/show/` (`arkusz-kucharza.png`, `cook-postac-computer.png` and others) are not from this slice.

## Working copies

- `.runs/executor-22/` (composer script, saved-state JSON, the send script, page snapshots): removed.
- My run logs in `.runs/executor-22-*.log`: removed.
- The local start was stopped with `npm run local:stop` (exit 0). The Playwright session is closed.
- `.playwright-cli/` in the worktree root holds the CLI's own files; it is git-ignored and was not removed.

## Reaches beyond the dispatch

- The handoff's file list does not name `character-trees.tsx`. I briefly edited it and reverted it, so the commit does not touch it.
- `character-screen.css` is listed in the handoff's Change, but was not changed.
- Guideline files: I read `guidelines/coding.md` and the handoff's named passages. The output of the command that cat'd `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md` was saved to a file I did not open, so those three were **not read**. `src/browser/AGENTS.md` was read whole, and the token rule it sets is met: the new CSS uses `var(--…)` and `margin: 0`.

## Other places that state what changed

Searched: the three view files, the CSS and the data for `kucharz`, `Kucharz`, `cook`. Nothing else states the note, and the change alters no count, name, list or path. Result: none.

## Unread material

- `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`: not read (see above).
- `docs/task-cycles/kucharz/task.md` line 41: read. The rest of the task was not opened, as the handoff does not name it.

## Searches not found or unclear

- Whether the sentence needs a recorded decision (the handoff's Settlements rows 1 to 3 concern other items, and the test carries no `decision:` line). I did not find a decision for this sentence, so the test has none. The orchestrator should confirm.
- Whether a cook with no known tree sees the sentence anywhere (see the gear-tab caveat above).

## Defects left uncorrected

- `content-identifiers`: `src/browser/view/chronicle-entries.ts` names the item `lantern` by its identifier. The line comes from commit `31f003a81`, outside this slice's Change. Not corrected here.
