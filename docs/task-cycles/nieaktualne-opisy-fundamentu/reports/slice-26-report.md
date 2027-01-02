# Slice 26 report: one name for a game begun after a loss

**Status:** done

## Commit and files

- Commit `85ad70b4a` on `task/nieaktualne-opisy-fundamentu`, on top of the base `b1c3eb8c3`. Working tree clean after it.
- Files changed (git stat: 17 lines added, 15 removed in total):
  - `src/browser/view/page-sentences.tsx`: type `CarriedLoad` renamed to `StartNotice`, role `"carried"` to `"started"`, in the union `LossSentence`, in `standsUntilClosed` and in the branch of `PageSentence`; the doc comment of the type now names the reset case too (D-661).
  - `src/browser/view/app.ts`: the role of the carried notice (`startFrom`, `case "carried"` of the opened save kept as it is) and the role of `RESET_HAPPENED` in `newStart` (the whole reset „Zacznij od nowa” after an unknown outcome) now `"started"`.
  - `src/browser/view/page-swap-acts.ts`: the role of the part-reset loss now `"started"`.
  - `tests/view/page-reset-scope.test.mjs`: the expected role in the test of the reset that names the program of its copy (line 360) now `"started"`.
  - `tests/view/memory-limit.mjs`: the comment on the limit now gives D-268's figures: the largest file on a document imitation after the division, 644 MiB, measured over 121 files on an imitation, the whole Node stage at about 5.1 to 5.5 GiB with the one case aside. „about twice” became „about three times” (2048 / 644 is about 3.2; D-268 itself does not state that ratio, it is arithmetic on its figures). The limit (`DEFAULT_LIMIT_BYTES`) is unchanged.

## Choice made

- Name: type `StartNotice`, role `"started"`. The role must cover the carried game (D-96), the part reset's loss (D-546) and the whole reset that started anew (`RESET_HAPPENED`, D-661); all three are notices above a game that began from a saved state or a reset. Rejected: keeping `carried` and only extending the comment, since the word would still describe a carry the reset does not do. Cost if wrong: a local rename in five files. The union name `LossSentence` now also holds a start notice that is not a loss; I left that name, since the plan did not ask for it.
- The kind `"carried"` of `opened-save.ts` and of the simulation (`carried-save.ts`) is untouched, as the plan asks. The remaining `"carried"` hits in `src/browser/view` are those kinds and the `case "carried"` in `app.ts`.
- No player-visible change: `PageSentence` picks the branch by role, renders the same `page-notice` markup for both roles, and the role is not a CSS class or a stored key.

## Checks

| Check | Command | Result |
|---|---|---|
| Typecheck | `npm run typecheck` | exit 0 |
| Focused, view | `npm test -- tests/view/page-reset-scope.test.mjs` | exit 0, 10 tests pass, 0 fail |
| Focused, view | `npm test -- tests/view/page-restore.test.mjs` | exit 0, 8 pass, 0 fail |
| Focused, view | `npm test -- tests/view/page-carried-save.test.mjs` | exit 0, 7 pass, 0 fail |
| Focused, quality | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK, 56 s |

Run with `LOOP2_INVARIANT_PROCESSES=2`, one file at a time, sequentially in one background chain. Log: `.runs/slice-26/checks.log`. Disk free on C: about 158 GB, well above the 5 GB floor. No check took longer than 15 minutes. No test failed, so no failing-then-passing rerun exists.

Not run: the whole gate, `tests/sim` and `tests/view` as directories (forbidden by the cycle's rules), and the foundation check, which the slice's Checks do not name. The change alters no decision or invariant text; D-268 was read, not edited.

Invariant tests: this is a rename and a comment, with no new behaviour, so there is no invariant test to see failing first.

## Own-work check

- Requirement: the role of the notice covers the „Zacznij od nowa” case, and no `carried` role remains where the notice is meant. Check: `git grep` over `src/browser/view` and `tests/view` for `CarriedLoad` and `"carried"`; the only hits left are `opened-save.ts` and the `case "carried"` of `app.ts`, which the plan keeps. Result: as required.
- Requirement: the reset test still sees the same sentences. Check: `tests/view/page-reset-scope.test.mjs` run, 10 of 10 pass, including the case that asserts the role of the loss notice.
- Walkthrough: the change alters no behaviour a user sees, so I did not open `walkthrough.md` and did not walk the game in a browser. Reason: only identifiers and one comment changed; the rendered markup is identical for both roles.

## Other places that state what changed

- Searched `git grep` across the repository (excluding the pinned `.the-way`) for `CarriedLoad`: none left.
- Searched for the role string `"carried"` and the phrase „role ... carried” across `src`, `tests`, `guidelines` and `foundations`: only the kinds named above, none in a document. `guidelines/coding-browser-module.md:443` names the file `carried-notice.ts`, which exists and is unrelated to the role; it stays.
- Searched for `2.9 GiB`, `1076`, `about twice`, `24 files`, `644 MiB` across the repository: the only hits outside D-268 are in `tests/view/memory-limit.mjs`, which I changed. D-268 (`foundations/decisions.md` lines 1665–1672) keeps its old figures in its Rationale, which the rules keep as it is; I did not touch it. Name it to the orchestrator as a place that now differs in wording from the comment, by design.
- Changed outside my Change: none.

## Defects left uncorrected

none

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1–778 read; the next read of lines 779–1476 was refused for size and not repeated with `allow_large`, so lines 779–1476 are unread. The slice changes no CSS or token, so the styleguide's rules do not bear on it, but the file was not read whole as the handoff asks.
- `foundations/decisions.md` D-268: read at lines 1626–1705 as the handoff gives.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`: read whole.
- The task and plan files: not opened, as the handoff says; the handoff's passages were used.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: the method named by the handoff and the section it points to.
- `previous-save-lines.ts` lines 15–30, for the text and decision of `RESET_HAPPENED`, to decide the role name.
- Vault rule `a private note of the author`, before the commit, as the global instructions require. Its first call was refused by a hook that printed it; I repeated the call.

## Working copies

None made. I worked in the task's worktree itself. `.runs/slice-26/` holds only the check log named above; it is a log, not a copy, and it is ignored by `.gitignore`.

## Questions

None.
