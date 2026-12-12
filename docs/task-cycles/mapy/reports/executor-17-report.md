# Executor report — slice 17 („the words and the picks of the card „Wyślij na wyprawę”, as pure functions”), task `mapy`

**Status:** done with concerns (the concerns are in the last section; the foundation check still exits 1 on files outside this slice).

## Commits (branch `task/mapy`, after base `34d74bdc`)

- `02b72d47` test: the failing cases of `tests/view/send-lines.test.mjs` with a stub of `src/browser/view/send-lines.ts`, and the decision lines of `tests/view/team-lines.test.mjs` re-pointed or removed (see below).
- `bd4dffed` feat: `src/browser/view/send-lines.ts` as the real module. This commit also carries a Prettier format of `tests/view/send-lines.test.mjs` (the file was staged before the commit, so the format went into this commit, not the test commit).

## Files changed

| File | Added | Removed | Commit |
|---|---|---|---|
| `src/browser/view/send-lines.ts` | 149 | 0 | `02b72d47` (stub), `bd4dffed` (real) |
| `tests/view/send-lines.test.mjs` | 208 | 0 | `02b72d47`, `bd4dffed` (format) |
| `tests/view/team-lines.test.mjs` | 4 | 10 | `02b72d47` |

`src/browser/view/team-lines.ts` is unchanged. Its `resurrectionLine` is still drawn by `maps-screen.tsx:278` (the old section „Kto idzie”, which slice 18 removes), so the function stays (see concerns).

## What the module gives

Pure functions, none drawing anything, all tested in `tests/view/send-lines.test.mjs` (10 cases):

- `takesPick(state, id)`: `inCamp` from `character-status.ts` (not in an earning loop and not the character of the manual map run, whether it goes on, waits or has ended).
- `firstPick(state)`: the first character of `state.team.characters` (creation order, D-54) that takes a pick, or `null`.
- `pickAfter(state, picked)`: the picked character while it stays in the team and takes a pick, otherwise `firstPick`.
- `tileLine(state, id, nowMs)`: parts with roles. Takes a pick: `W obozie · ` in `text-secondary`, then `wskrzeszenia {u} z {c}` in `text-secondary`, or `danger` at zero uses. Takes none: one part in `text-disabled`, `Pętla: {mapa}` or `Przejście: {mapa}`, with ` · postać zginęła` or ` · mapa rozwiązana` after the map run ended, then ` · wskrzeszenia {u} z {c}`. No dot, no minute.
- `enterText(state, picked)`: `Wejdź jako {imię} →` or `Wejdź →`.
- `enterActive(state, picked)`: a character is picked and no manual map run stands in the game.
- `runNote(state)`: `{ parts: { lead, link }, runCharacterId }` while `state.run` is not null, from `runWaitingParts` in `team-lines.ts`; the sentence stands under the button whether a character is picked or not.
- `emptyTeamSentence(state)`: „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” for an empty team, else `null`.

## Tests

- Red: `npm test -- tests/view/send-lines.test.mjs` against the stub, exit 1, 10 of 10 failing on their assertions. Saved as `reports/executor-17-red-run.txt`. The first red attempt failed for a different reason (no solved map in the fixture: "map forest is not available"); the fixture now sets `solvedMaps: ["forestEdge"]`, then the red run above was recorded. One case first passed on the stub (the „no dot” case) and was made exact before the recorded red run.
- Green: `npm test -- tests/view/send-lines.test.mjs`, exit 0, 10 pass.
- Mutation check, in the worktree and then restored: (a) the non-pick line in `text-disabled` changed to `text-secondary`: 1 failing case; (b) `danger` at zero uses changed to `text-secondary`: 1 failing case. Both restored; the file equals the committed version.

## Own-work check (SKILL.md section 3)

- Requirement most likely missed: the non-pick tile is `text-disabled` in every part, also at zero uses (D-217, D-505, plan row 15); and the „wskrzeszenia 0 z {c}” of a pickable tile alone is `danger` (D-217). Check: the cases „the line of a character that takes no pick …” and „… takes a pick …”, plus the two mutations above. Result: both caught.
- Requirement: the pick passes on to the first character in D-54 order that takes one (plan row 4). Check: the case „the pick passes to …”, including the all-in-loop case that yields `null` (row 5). Result: passes.
- Requirement: the main button is inactive and the D-287 sentence stands under it while a run waits or has ended (plan rows 6, 13). Check: the enterActive and runNote cases. Result: passes.
- Requirement: no dot before a tile line (row 18). Check: the exact-text case. Result: passes.
- Mental mutations not run: a wrong `BALANCE.resurrectionUses`, a swapped order of the run death and completion checks in `stateOutsideCamp`. The second would surface only for a run with both `death` and `completion` set, which the game does not produce; not tested.
- Module imports touch no DOM: the test file imports the module under Node and passes.

## Walk (walkthrough.md)

No walk: the change alters no behaviour a user sees, since the module draws nothing and no screen, API or command uses it yet. The requirements that the card draws (plan rows 4–7, 11, 13, 15–18 as drawn, and the card's layout in row 7) are left to slice 18, as the slice's *Goal* names. `ui_check.md` was not needed for the same reason.

## Checks

- `npm test -- tests/view/send-lines.test.mjs`: exit 0, 10 pass (after the red run recorded above).
- `npm test -- tests/view/team-lines.test.mjs`: exit 0, 23 pass.
- `npm test -- tests/view/maps-screen.test.mjs`: exit 0, 53 pass. Not measured on base: the file is unchanged and passes on the commit.
- `npm run typecheck`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (prints OK).
- `node node_modules/prettier/bin/prettier.cjs --check` on the four files: exit 0 (after `--write` on the two new files).
- `node node_modules/eslint/bin/eslint.js` on the four files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 86 errors. Base (`34d74bdc`) had 96. The 10 removed errors are the `team-lines.test.mjs` quotations; no error names `send-lines.ts`, `send-lines.test.mjs` or `team-lines.test.mjs`. The 86 remaining are in other test files (`account-screen`, `maps-screen` and others) and were there on base; they are not this slice's (the handoff lists no failing tests to fix).
- Not run: the full product gate (`npm test` with no file argument, CI, `gate_times.py`), held back by the handoff.

## Other places that state what changed

Search: `git grep -n "team-lines"` over tracked files outside `.the-way` and `.runs`. Hits: `guidelines/coding-browser-module.md:88` (table row for `team-lines.ts`, status copy: still true); `guidelines/coding-browser-module.md:293` (names `loopLine` in `team-lines.ts`: still true); `src/browser/view/headquarters.tsx:25`, `team-cards.tsx:7`, `resurrection-plaque.tsx:6` (name `team-lines.ts` functions: still true); the import sites. None states a list that the new module changes. The coding-browser-module table has no row for a file added after its audit (line 223), so `send-lines.ts` needs no row. Changed outside my *Change*: none. Named only: none.

## Unread material

- `guidelines/testing.md`: read lines 1–165 of 511 only. The rest (lines 166–511, including the rules for browser-view tests and the Verification rules for decision lines) was not read. The new test file follows the testing rules already read (behaviour, literals for expectations, decision lines on the assertion's break).
- `foundations/decisions.md`: D-39, D-40, D-149 and the rest of D-287's *Verification* were not read. D-51, D-54 and D-55 were read only in their first lines (the bodies I used: D-55 "one manual map run at a time", D-54 "created order"). D-329, D-504, D-505, D-217, D-244 and D-447 were read whole or in the range given. D-287's first part was read; its *Verification* was not.
- `.runs/task-cycles/mapy/plan.md`: read lines 8–60 (Foundation entries table, rows 3, 16, 19, 21, 31) and the Foundation entries rows through the ranges I used. The rest of the plan was not read (not named by the slice).
- `.runs/task-cycles/mapy/task.md`: read lines 46–60 (To do 10–11) and 612–631 (Settlements to record, rows 1–18). Other passages not read.
- `guidelines/styleguide-browser-view.md`: read 1359–1558 (the range the slice names).
- `src/browser/AGENTS.md`: read whole (the design-token rule; this slice writes no colour or length).
- `.the-way/task-cycle/change/ui_check.md`: not read; no screen changes.
- `.the-way/project-level/technology/reserved_choices.md`: not read; no technology choice was needed.

## Searches not found or unclear

- Unclear: the slice's *Change* says the „Kto idzie” resurrection line in `team-lines.ts` "is gone where nothing else draws it". It is still drawn by `maps-screen.tsx:278` in this slice (the old section stays until slice 18), so the function was kept.
- Not found: no binding sentence in D-217, D-244 or D-287 for the old „Kto idzie” wording (`Wskrzeszenie drużyny: użycia …`, „A character in the section „Kto idzie” …”). The foundation check reported those quotations; see the next point.
- Not found: a current sentence of D-217 for the explanation's time line other than the one used (`followed by „Następne za …”` appears in the sentence beginning „A click or a touch on the plaque …”, which I quoted).

## Choices and adaptations

- Choice: the `// decision:` lines of `tests/view/team-lines.test.mjs` quoting the old „Kto idzie” wording of D-217 (6 lines: the full-stock, the part-of-stock, the no-use-left, the 7 h 59 min, the 60 min and the 1 min cases) were removed, not re-pointed, because no sentence of D-217 still states that line. The way rejected: keep quoting, which the foundation check refuses. Cost if wrong: those cases test a function that has no binding decision until slice 18 removes the section; their behaviour is still checked by the maps-screen tests.
- Choice: the decision quotations of the D-244 line (loop line) and of the D-287 sentence were re-pointed to the wording the entries now give (their meaning is unchanged, so the repoint is the rule's). The D-217 explanation case (`plaqueAt … explanation.next`) was re-pointed to the sentence of the explanation that still holds the time line.
- Choice: the module's `tileLine` returns parts with roles rather than one role per line, so the state word and the count can carry their own roles (D-217 Verification: "„wskrzeszenia {u} z {c}” … in `danger` at zero uses alone"). The way rejected: one role for the whole line, which contradicts that Verification. Cost if wrong: the card of slice 18 must render the parts, one `<span>` each.
- Choice: `runNote` shows whenever a manual map run exists, as the old „Kto idzie” section does (`RunWaitingNote` in `maps-screen.tsx:424`). The way rejected: show only while the run waits or has ended, which would need the pause state. Cost if wrong: the sentence shows while a run goes on in the background; D-287 speaks of a run that waits or has ended.
- Choice: the test file's expected values are literals (`Las`, `W obozie`, `wskrzeszenia 3 z 3`, the sentence of D-287); the fixtures are built by the real `newGame`, `createCharacter` and `send`, with `solvedMaps: ["forestEdge"]` as the precondition of `forest`.

## Concerns

1. The `resurrectionLine` in `team-lines.ts` is kept (drawn by the old section). Slice 18 must remove both the function and its cases when it removes the section; I did not do that here.
2. The foundation check still exits 1 (86 errors) on files outside this slice; the cycle's gate will report them until the other slices fix their quotations.
3. The `tests/view/send-lines.test.mjs` format change is in commit `bd4dffed`, not in the test commit `02b72d47`.
4. The first red attempt was not recorded; the recorded red run (`reports/executor-17-red-run.txt`) is the second one, after the fixture fix and the exact „no dot” case. Both show the expected assertion failures.
5. Working copies: `.runs/executor-17/` (foundation-check outputs, a script for quotations, mutation copies of `send-lines.ts`) was removed with `rm -rf` by its full path. No other copy was made; no worktree was added.
