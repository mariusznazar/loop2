# Executor report — slice 12 of `czary-maga`: the tests of the rule panel name the spells in their groups

**Status:** done

## Commits

- `00cf9268` — `test: :white_check_mark: the tests of the rule panel name the spells in their groups` (on base `c2f4e14b`, branch `task/czary-maga`).

## Files changed

| File | Lines (+ / −) |
|---|---|
| `tests/view/rule-editor.test.mjs` | +12 / −1 |
| `tests/view/pressure-pick.test.mjs` | +10 / −3 |
| `tests/view/gear-editor.test.mjs` | +4 / −1 |

Total: 26 insertions, 5 deletions. No product code changed.

What changed:

- `rule-editor.test.mjs`, the case at line 1700: renamed from "the five groups … " to "the six groups Ruch, Zbieranie, Ogień, Żywność i walka, Wytwarzanie and Czary". The expected list adds Iskra (10), Podmuch (20) and Zawierucha (30) after Odskocz and before Ucisk in Żywność i walka, each with its price in brackets, and adds the sixth group Czary with Otul (25), Wyczuj (10) and Odnów (15) energii natury.
- `pressure-pick.test.mjs`, line 67: the two positional asserts (`labels[at+1] === "Ucisk"`, `labels[at+2] === "Załóż"`) are replaced by one `deepEqual` of the group's tail from Odskocz: Odskocz, Iskra, Podmuch, Zawierucha, Ucisk, Załóż. The icon assert is unchanged. Test name changed from "after „Odskocz”" to "after the spells of combat".
- `gear-editor.test.mjs`, line 145: the Żywność i walka list gets the three spells with prices between Odskocz and Ucisk; Załóż still last. Test name changed to "after „Odskocz” and the spells of combat".

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | built |
| Failing run on base (before my edit, at `c2f4e14b`) | `node scripts/test-node-file.mjs tests/view/rule-editor.test.mjs` | 1 | 81 pass, 1 fail: "the actions stand in the five groups …" (the list lacks Czary and the spells) |
| Failing run on base | `node scripts/test-node-file.mjs tests/view/pressure-pick.test.mjs` | 1 | 6 pass, 1 fail: "„Ucisk” stands in „Żywność i walka” after „Odskocz” …" (got `Iskra (10 energii natury)` where `Ucisk` was expected) |
| Failing run on base | `node scripts/test-node-file.mjs tests/view/gear-editor.test.mjs` | 1 | 9 pass, 1 fail: "„Załóż” sits at the end of „Żywność i walka” …" (list lacks the spells) |
| After change | `node scripts/test-node-file.mjs tests/view/rule-editor.test.mjs` | 0 | 82/82 pass |
| After change | `node scripts/test-node-file.mjs tests/view/pressure-pick.test.mjs` | 0 | 7/7 pass |
| After change | `node scripts/test-node-file.mjs tests/view/gear-editor.test.mjs` | 0 | 10/10 pass |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Each of the three failures on the base is the change the plan names (slice 1 added the groups and spells; the tests were left failing until this slice). None of the failures was caused by another test file.

I did not run `npm test` or any full gate.

## Own-work check

- **Requirement judged weakest:** the spell prices in the expected lists must be the game's data, not a copy of what the view prints. I checked the `natureEnergy` values in `src/browser/sim/data/actions.ts` by grep: spark 10, gust 20, gale 30, wrap 25, sense 10, renew 15. These match the expected labels (Iskra 10, Podmuch 20, Zawierucha 30, Otul 25, Wyczuj 10, Odnów 15). The expectations also agree with `tests/view/spells-pick.test.mjs` (slice 11), which I read as it stands.
- **Check:** the three edited test files, run after the change; plus the data grep above.
- **Showed:** all 19 cases pass; the values agree with the data. No assertion was removed or weakened: the pressure-pick check is stricter than the two positional checks it replaces.
- **Mutation thought:** a spell moved into Czary, a spell placed after Ucisk, or a price changed would each fail at least one of the three edited tests.

## Walkthrough

This slice alters no behaviour a user sees: it changes three test files only. `ui_check.md` and `walkthrough.md` do not apply, so I did not walk them.

## Reaches beyond the handoff

- I read `tests/view/spells-pick.test.mjs` in full (named by the orchestrator's note, not by my *Read*).
- I grepped `src/browser/sim/data/actions.ts` for the six spells' `natureEnergy` values (the handoff names it only for slice 1's fields).
- I read the whole of `tests/view/rule-editor.test.mjs` (2245 lines) and the whole of `pressure-pick` and `gear-editor`, as the guideline "read whole before change" requires; the handoff named only lines 1700-1766 of the first.

## Working copies

- No worktree or clone was made.
- `.runs/executor-12/` held my base and after logs and the foundation-check log. Removed with `rm -rf` by its full path; contents summarised above.
- `.runs/executor-12-build.log` (the build log) removed by full path.
- The `dist/` output of `npm run build` in the worktree is the product's own build output, git-ignored; not a working copy. The `node_modules` junction was not touched.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-518 of 2213 only. The rest is unread. It governs browser-view product files; this slice changes no product file, so I did not read the rest.
- `foundations/decisions.md:10193-10223`: named in the slice's *Read* (as "D-290"). Not read. The handoff's current range `10294-10329` is the D-290 entry, which I read whole (10290-10331). I used the current range, as `slice.md` gives.
- The plan's Foundation entry D-290 (`.runs\task-cycles\czary-maga\plan.md`): not read; its text is the entry in `decisions.md`, which I read.
- `src/browser/sim/data/actions.ts`: read by grep for the energy values only.
- `guidelines/testing.md`, `guidelines/coding.md`: read whole.

## Searches not found or unclear

None.

## Choices

1. In `pressure-pick`, one `deepEqual` of the group's tail instead of two positional asserts. Rejected: keeping the two positional asserts and adding a separate spells check. Cost if wrong: the test fails on any reordering of the spells, which is the intent here.
2. Renamed the three test names ("five" to "six"; "after Odskocz" to "after the spells of combat"). Rejected: keeping the names. Cost if wrong: none known; the names now say what the lists assert.
3. In `gear-editor`, exact prices in the list rather than names only. Rejected: a name-only check. Cost if wrong: a price change in the data breaks this test, which is the data the plan wants checked.

## Problems observed

- The first `git commit` attempt was stopped by the session's rules hook (it asked me to read `.ai/rules/git.md` first). I read the rule and retried with the same change and message; the commit is `00cf9268`. The commit author is the address the conditional git config gives for this remote, as the rule describes.
- No other problems observed.
