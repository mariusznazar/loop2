# Handoff: executor of slice 11

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 6372d1bb
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-11-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-11/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Your slice

### Slice 11 — the card, the header, the menu and the end window warn of each thing an entry loses

- **Goal:** Slice 2 gave `src/browser/sim/trip.ts` the function that says whether a working entry of a take list names an item of the map's list `keepsOut`, and slice 10 gave `src/browser/view/map-lines.ts` the sentence „Na tę mapę nie wniesiesz: {rzeczy}.” with the whole list. What a trip plan loses at an entry becomes a list of sentences in place of one or none (`tripWarning` in `src/browser/view/trip-lines.ts` and its callers): first the clipped plan, „Plan wyprawy wejdzie przycięty: …”, whose total no longer counts the listed items, then the sentence of the list, which stands where the take list names a listed item, whatever the chest holds. The card „Wyślij na wyprawę” reads the chosen program of the picked character; the header beside „Restart”, the menu „⋯” of the phone layout and the end-of-run window read the current copy. Each draws every sentence as a line of its own, in that order, in `warning`, with keys of their own in the menu, and „Wejdzie: …” already leaves the listed items out. The styleguide's point on the warning beside „Restart” in the section „The screen of a map run” speaks of both. The new `tests/view/entry-warnings.test.mjs`, which starts red, shows on laid maps, in each of the four places, none, one, the other and both; existing tests of the clipped plan keep their expectations. No map of the game has a list, so the running game shows nothing new and there is nothing to walk through.
- **Change:** `src/browser/view/trip-lines.ts` · `src/browser/view/send-card.tsx` · `src/browser/view/run-header.tsx` · `src/browser/view/end-window.tsx` · `guidelines/styleguide-browser-view.md` · `tests/view/trip.test.mjs` · `tests/view/entry-warnings.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` the opening, Roles and the first rules · `guidelines/styleguide-browser-view.md:1715-1757` The screen of a map run · `docs/task-cycles/mechanizm-zamowien/task.md:41-41` To do, point 4, what does not go in · `docs/task-cycles/mechanizm-zamowien/task.md:66-66` Acceptance criteria, the trip plan · `docs/task-cycles/mechanizm-zamowien/task.md:190-190` Context, the three places beside „Restart” · `docs/task-cycles/mechanizm-zamowien/spec.md:165-165` Decision 12, warnings of an entry · `docs/task-cycles/mechanizm-zamowien/spec.md:226-226` Left to the maker, two warnings in a line · `foundations/decisions.md:10287-10307` D-188 · `foundations/decisions.md:13092-13109` D-515 · `src/browser/sim/trip.ts:44-62` sendTake · `src/browser/sim/trip.ts:134-154` tripEntryCut · `src/browser/view/controls/react-more-menu.tsx` · `tests/view/run-header-phone.test.mjs:1-110` the setup of the phone's header · `tests/view/end-window.test.mjs:715-790` the warning in the end window · `tests/view/send-card.test.mjs:798-850` the warning in the card
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/view/entry-warnings.test.mjs` · `npm test -- tests/view/trip.test.mjs` · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/view/run-header-phone.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2 and 10 · Foundation entries, rows 6 and 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-188: the clipped plan counted without the listed items; the sentence of the list — D-188
- Foundation entries, row 9 — D-329: the warnings of D-188 and D-327 in the card — D-329

The plan's measure gave this slice `fits by ranges of guidelines/styleguide-browser-view.md`: read that file by the ranges named, not whole. The page helpers for tests now stand in `tests/view/map-page-setup.mjs`.

## Current ranges of the foundation entries

- D-188: `foundations/decisions.md:10306-10328`
- D-515: `foundations/decisions.md:13114-13132`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:41-41 — To do, point 4, what does not go in

   - Strona mapy wymienia, czego nie da się wnieść: „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.” Gdy plan wyprawy wybranej postaci zawiera taką rzecz, zdanie stoi także przy wysyłaniu i przy „Restart” (11.6 a, brzmienie z Q20 b).
### docs/task-cycles/mechanizm-zamowien/task.md:66-66 — Acceptance criteria, the trip plan

- Postać, której plan wyprawy wymienia rzecz z listy mapy, wchodzi bez niej, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
### docs/task-cycles/mechanizm-zamowien/task.md:190-190 — Context, the three places beside „Restart”

- Ostrzeżenie „przy »Restart«” stoi dziś w trzech miejscach: w nagłówku przejścia, w menu „⋯” na telefonie (oba `src/browser/view/run-header.tsx`) i w oknie końca (`src/browser/view/end-window.tsx`).
### docs/task-cycles/mechanizm-zamowien/spec.md:165-165 — Decision 12, warnings of an entry

- **Warnings of an entry.** What the trip plan loses at an entry becomes a list of sentences in place of one or none: the clipped plan, then the list of items. The card, the header, the menu „⋯” and the end-of-run window draw them in that order, each as a line of its own. The second stands where a working entry of the take list names a listed item, whatever the chest holds. It names the whole list. In the card the sentence of decision 11 follows them.
### docs/task-cycles/mechanizm-zamowien/spec.md:226-226 — Left to the maker, two warnings in a line

- The exact markup of two warnings in a row in the header and the menu, within the styleguide.
