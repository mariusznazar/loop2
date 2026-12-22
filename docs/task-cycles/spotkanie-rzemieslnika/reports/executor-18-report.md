# Executor report: slice 18 — the judging rows name the archetype, and no view file writes its word

**Status:** done with concerns (the styleguide was read only in the range of the rule touched; see *Unread material*).

**Base:** bd2e97c24c9a2bce965fc7a110988176baa5e501 · **Commit:** 2d0e04a7 `feat: :sparkles: name the judged character's archetype in the judging rows` · **Worktree:** the task worktree

## Files changed (git diff --stat HEAD~1 HEAD)

| File | Change |
|---|---|
| `src/browser/view/judging-lines.ts` | `seedLines(judging, words)` and the death rows take the archetype's word; `deathText` import replaced by `archetypeDeathText`; `sameLines` compares results directly (kind, cause, minute), no longer row text. +/- 45 lines |
| `src/browser/view/judging-result.tsx` | `JudgingResult` takes a `words: ArchetypeWords` prop. 16 lines changed in total (git diff --stat) |
| `src/browser/view/send-card.tsx` | imports `archetypeWords`; passes `archetypeWords(character.archetypeId)` to `JudgingResult`. +6 |
| `src/browser/view/now-lines.ts` | removes `DEATH_TEXTS` (the mage's death texts for the judging rows) and `deathText`. -16 |
| `tests/view/judging-lines.test.mjs` | MAGE and CRAFTSMAN words; the craftsman death-row case added; existing calls pass MAGE. +28 |
| `tests/sim/content-identifiers.test.mjs` | archetype entries carry `word`; tripwire key includes `word`; the scan checks the word and its capital-first form; new control test for the word. +64 |
| `guidelines/styleguide-browser-view.md` | rule „Wynik oceny” (line 1640): „{archetyp} zamarzł” etc., with the word taken from the data, lower case. +1 / -1 |

## Checks

Test first (both failing for the expected reason, before the code change):
- `npm test -- tests/view/judging-lines.test.mjs`, craftsman row case added: exit 1; actual `Ziarno 2: mag zamarzł w 37. minucie`, expected `Ziarno 2: rzemieślnik zamarzł w 37. minucie`. Log: `.runs/executor-18-run1.log` (in the worktree).
- `npm test -- tests/sim/content-identifiers.test.mjs`, word added to ENTRIES and the scan made to check it: exit 1; `src/browser/view/now-lines.ts names the archetype elementalMage by its capitalized word "Mag"`. Log: `.runs/executor-18-run2.log`.

After the change (all exit 0):
- `npm test -- tests/view/judging-lines.test.mjs`: 13/13
- `npm test -- tests/sim/content-identifiers.test.mjs`: 6/6
- `npm test -- tests/view/now-lines.test.mjs`: 13/13
- `npm test -- tests/view/headquarters-screen.test.mjs`: 66/66
- extra, because JudgingResult and the card render changed: `tests/view/map-page.test.mjs` 13/13, `maps-screen` 5/5, `judging-cache-page` 6/6, `judging-cache-gear` 12/12, `page-earning-loops` 7/7, `maps-record` 10/10
- `npm test -- tests/invariants/test_cross_part_imports.py`: OK (10 tests), run after the import was added
- `npm test -- tests/quality/test_quality_invariants.py`: OK (8 tests), run after the last edit
- `npm run build`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `npx prettier --check` on the six TS/JS files: clean (prettier --write was applied to three files first, formatting only)
- `npx eslint` on the same files: exit 0

Not run: the full gate (`npm test` with no argument) and the `progression` measurement, both as the handoff limits.

Own-work check (section 3): requirement — the rows of a craftsman's judging carry the word of the craftsman, and no view file outside the data writes "mag" as a word of the game. Check — the craftsman row test and the content-identifiers scan with the word. It showed the scan catching "Mag" in now-lines.ts before the change and passing after it.

## Other places that state what changed

Search (rg over `src/browser` TS outside `sim/data`, comments stripped by the test; and grep over the four view files and the styleguide):
- `now-lines.ts`: `DEATH_TEXTS` / `deathText` — removed (changed).
- `judging-lines.ts`: death rows now `archetypeDeathText` lowered; comment at line 5 names "the words of a death from the one place that names the causes" — kept, still true.
- `now-lines.ts` line ~198 comment "the mage's head" — a comment, allowed by the handoff; kept.
- `guidelines/styleguide-browser-view.md` rule „Wynik oceny” (line 1640) — changed.
- Named, not changed (outside this slice's *Change*):
  - `guidelines/styleguide-browser-view.md` lines 139, 153, 174, 176, 1686, 1698, 1700, 1702: scene rules with "mag" (`task.md` point 13, bullets 2–3) — other slices of the task.
  - `combat-line.ts`: the content-identifiers scan passed on it, so it holds no "Mag" token outside comments at this commit; its text is for another slice, per the plan.
  - `archetypes.ts` already has `word` for both archetypes; no data change was needed.
- No `rzemieślnik` token in `src/browser` TS outside the data before the change (grep found none).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `slice.md` (method), `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `guidelines/testing.md` (the handoff's *Read*, read whole).
- `src/browser/AGENTS.md`: read whole.
- `foundations/decisions.md` at the range the handoff gives for D-329 (11690–11714); the handoff's *Read* list also says 11581–11604 for D-329, which is a stale range: the current range was used and it does not mention archetype words, so the craftsman row case cites the task's requirement (point 15), not a decision sentence; no `decision:` line added.
- `foundations/invariants.md:236–246` `content-identifiers`: read whole.
- `src/browser/view/archetype-words.ts`: read whole.
- `a rule file of the author's private notes`: read before the commit (the user's rule; the hook asked for it on the first commit attempt, which was then repeated unchanged).

## Unread material

- `guidelines/styleguide-browser-view.md` (174 KB): only lines 1636–1641 read, the range of rule „Wynik oceny” that is changed. The rest not read.
- `.the-way/task-cycle/change/` other files: not needed by the executor method for a slice.
- Task passages: taken as the handoff gives them word for word; `task.md` itself was not opened, per the handoff.

## Searches not found or unclear

- none.

## Incident and repair

- Three content-identifiers edits (dataEntries/keyOf, the findings word checks, the control test) were issued with the main checkout path `tests/sim/content-identifiers.test.mjs` instead of the worktree path. The main checkout had only those edits; they were reverted there with `git checkout -- tests/sim/content-identifiers.test.mjs` in `the main checkout`, and that checkout's `git status` was empty afterwards. The same edits were reapplied in the worktree file, and the test-first run was made after that. No other main-checkout path was touched.
- `git add -N .` was run once by mistake in the worktree; `git status` showed no stray entries afterwards (`.runs` is ignored), and the commit used explicit paths.

## Choices made

- `sameLines` compares the results (kind, cause, minute) instead of the row texts, so it needs no words. Rejected: passing the words to `sameLines` and `maps-screen.tsx` (outside this slice's *Change*). Cost if wrong: none known; the text is a function of exactly those fields, and all `sameLines` tests pass.
- The death row lowers the first letter of `archetypeDeathText`, rather than exporting `DEATH_ENDINGS`. Rejected: exporting the table, which would widen now-lines.ts's surface. Cost if wrong: none known.
- `JudgingResult` receives `words` from the card, which knows the picked character; the judging is always the picked character's.

## Working copies

- No worktree, clone or script copy was made. Logs `.runs/executor-18-*.log` in the worktree are run records, kept.

## Problems observed

- The handoff's *Read* list gives D-329 at 11581–11604; the current range is 11690–11714 (the handoff's own *Foundation entries* section gives the current one). Used the current one.
