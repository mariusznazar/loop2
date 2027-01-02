# Slice 25 report — what the tutorial takes out of reach, and the width of the page

**Status:** done

## Change

| File | Added | Removed |
|---|---|---|
| `src/browser/view/tutorial-layer.tsx` | 4 | 2 |
| `src/browser/styles.css` | 3 | 2 |

Commit: `b1c3eb8c3` on `task/nieaktualne-opisy-fundamentu` (base `7fb1d002f`), English message with an emoji, files added by path.

What changed:

- `tutorial-layer.tsx`, header comment on `data-tutorial-reach`: the comment now names the one control let into reach, the „Zamknij” of a sentence of a loss, which stands over every screen and closes that sentence alone (D-529). The rest of the paragraph is unchanged in meaning; the lines were rewrapped.
- `styles.css`, comment above `.app-main`: "the full width of a narrower window" is replaced by "the width of the window less the page's side padding where that is narrower (D-280)", the wording D-280 uses. No rule or value changed.

No code and no rule of a style changed.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Typecheck | `npm run typecheck` | 0 | passed (run before and after the rewrap) |
| Focused view test | `npm test -- tests/view/tutorial-layer.test.mjs` | 0 | 18 pass, 0 fail (run before and after the rewrap) |
| Quality invariants | `npm test -- tests/quality/test_quality_invariants.py` via `python the shared heavy-run queue script -- …` | 0 | 8 tests OK (run before and after the rewrap) |

Environment: `LOOP2_INVARIANT_PROCESSES=2`; disk had 158 GB free on C:. Only the three files named by the slice's *Checks* were run; no whole directory, no full gate.

Comment-only change, so no failing run was expected and none was seen. No invariant test was written or changed; the "seen failing" rule does not apply.

## Own-work check

Requirement: the comment on what a modal hint takes out of reach names the „Zamknij” exception (D-529); the `.app-main` comment speaks of the window less the page's margin, as D-280 does. Check: `git diff` read line by line against D-529 (the „Zamknij” of a sentence of a loss stays in reach) and D-280 ("the width of the window less the page's side padding where that is narrower"). Both match.

## Other places that state what changed

Searched the whole of `src/` for `full width of a narrower window` (no hits, so no other copy of the old wording) and for `Zamknij` in the tutorial files. The tracker and page comments that the task also names (`tutorial-tracker.ts`, `page-places.ts`, `react-tutorial-step.tsx`, `react-tutorial-window.tsx`, `tutorial-reach.ts`) already name the exception. Those came in earlier commits (`7bb2fbdaa`, `7fb1d002f`) and were not touched here; the slice's *Change* does not include them.

Not searched: `foundations/` and `guidelines/` beyond the D-280 and D-529 entries the slice gave (no search for the old comment wording there, since the slice changes code comments only).

## Reach beyond the dispatch

- Read `guidelines/styleguide-browser-view.md` only for lines 1–778 of 1476, because the file was truncated on read. The unread part (lines 779–1476) is not in this slice's passages. Nothing in this change touches a colour, a length or a rule of that guide.
- Read `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md` whole, as the method names.
- Read `.ai/rules/git.md` before the commit, as the user's instructions name it (the rules hook also printed it on the first commit attempt, which was refused once and then repeated unchanged).

## Unread material

- `guidelines/styleguide-browser-view.md` lines 779–1476 (see above).
- `foundations/decisions.md` D-529 and D-280 were read in full as the handoff ranges give them.
- `src/browser/styles.css` read at lines 280–310 (the handoff range `285-305` plus context).

## Working copies

None made. Test and typecheck logs were written to the session scratchpad, which is not a working copy. No worktree was created, so nothing to remove.

## Process remarks

- In one edit I sent a placeholder string instead of the real text for `styles.css`. The edit failed and changed nothing; the correct edit followed. No effect on the result.
- The first commit attempt was refused by the rules hook; repeating the call unchanged succeeded.

## Searches not found or unclear

none
