# Executor report, slice 21 — what the old screen Wiedza left goes

**Status:** done with concerns

**Commit:** `7f207b28` (on `task/wiedza`, on top of the slice base `ab957611`), subject `refactor: :fire: remove what only the old view of Wiedza used`.

**Worktree:** `the task's worktree`

**One-line check result:** focused checks all pass (knowledge-lines 10/10, knowledge-facts 4/4, knowledge-card 7/7, knowledge-view 11/11), typecheck, prettier and eslint on changed files pass, foundation check 0 errors; the grep check does NOT print no match: it still hits `guidelines/styleguide-browser-view.md` lines 1419 and 1433 and the Rejected sentence of D-416 in `foundations/decisions.md` line 4888 (outside the Change, see below).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/knowledge-screen.css` | 0 | 95 (net, with 3 comment rewrites) |
| `src/browser/view/knowledge-lines.ts` | 0 | 43 |
| `tests/view/knowledge-facts.test.mjs` | 47 | 177 |
| `tests/view/knowledge-lines.test.mjs` | 23 | 126 |

Total: 68 added, 303 removed, one commit (`git show --stat 7f207b28`: 4 files changed).

## What went, with its cause

**`src/browser/view/knowledge-lines.ts`**
- `KnownGroup` type, `knownGroups`, `thingsCounter`, `knownThingCount` removed. Cause: D-416 drops the counter „{n} poznanych rzeczy” and the groups of the left area; the tabs (`knownTabs`) replaced them after Slices 18/20. Nothing else imports them (grep of `src`, `tests`, `scripts`, `balance`). `actionThings`, `itemThings`, `creatureThings` stay, since `knownTabs` uses them.
- Header comment reworded (it said "the three groups").

**`tests/view/knowledge-lines.test.mjs`** (11 tests before, 10 now)
- Test "a counter takes the singular…": the `thingsCounter` column and its assertion removed; the tree, branch and step columns and their expected strings unchanged. Cause: D-416 dropped the things counter.
- Test "the groups list the actions, items and creatures…": removed whole. Cause: `knownGroups` goes; its order and campfire cases are covered by the test "a thing is new where its place…" and by `knownTabs` tests already in the file.
- Test "the number of things counts…": removed whole. Cause: `knownThingCount` goes; the quoted sentence „The counter „{n} poznanych rzeczy” counts…” is no longer in D-416.
- New case "an action and a creature give no line of where they come from and no base values": the expectations of the old `facts` case (`origins` `[]`, `values` `null`, for `eat` and `bear`), moved here and read through `knownTabs`, because `knowledge-facts.ts` has no function for an action or a creature. Expectations unchanged.

**`tests/view/knowledge-facts.test.mjs`** (6 tests before, 4 now)
- Reads now call `itemOrigins`, `campfireOrigins`, `itemBaseValues`, `campfireBaseValues` from `knowledge-facts.ts` directly (no `knownGroups`). Every expected string unchanged.
- Test "each thing shows the description of its own row": removed. Cause: the description is shown by the card, held by `tests/view/knowledge-card.test.mjs` (Slice 15; its line 44 reads `.item-details-description`).
- Test "an item says where it comes from…": the `explore` and `wolf` entries removed (moved, see above); the campfire case now `campfireOrigins()`.
- Test "the line of where a thing comes from names… and changes no Understanding": the `held`/`structuredClone` comparison removed. Cause: the functions take no Understanding, so the comparison has nothing to check; the three item expectations are kept.
- Header comment reworded.

**`src/browser/knowledge-screen.css`**
- Removed: `.knowledge-area-head`, `.knowledge-area-name`, `.knowledge-area-count`, `.knowledge-group`, `.knowledge-group-name`, `.knowledge-things` (grid rule and its list-style selector entry), `.knowledge-thing`, `.knowledge-thing-words`, `.knowledge-thing-description`, `.knowledge-thing-fact`, with their comments. Checked: no tracked `.tsx`/`.ts`/test file uses any of these classes (grep).
- Kept `.knowledge-heading`: `src/browser/view/knowledge-view.tsx:93` still draws `<h2 className="knowledge-heading">Wiedza</h2>` and `tests/view/account-screen.test.mjs:4402` reads it.
- Kept `.knowledge-trees`, `.knowledge-branches`, `.knowledge-steps` list reset (still used by `knowledge-trees.tsx`).
- Header comments rewritten (they described the two areas); one comment in the tree-row block changed from "a note as the counters of the areas are" to "a note".

## Checks run

Each with command and exit code (run from the worktree root):
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 0 (10 pass, 0 fail). Run twice (before and after the header comment edit).
- `npm test -- tests/view/knowledge-facts.test.mjs` — exit 0 (4 pass).
- `npm test -- tests/view/knowledge-card.test.mjs` — exit 0 (7 pass).
- `npm test -- tests/view/knowledge-view.test.mjs` — exit 0 (11 pass).
- `npm run typecheck` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py` (the form in Checks) — exit 0, `0 errors`.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "knowledge-understanding|knowledge-group|knowledge-thing-words|poznanych\s+rzeczy"` — printed matches, NOT the expected empty result: `guidelines/styleguide-browser-view.md:1419`, `guidelines/styleguide-browser-view.md:1433`, `foundations/decisions.md:4888` (see Other places).
- `npx prettier --check` on the three TS/JS files — exit 0.
- `npx eslint` on the three TS/JS files — exit 0.

Not run, on purpose: the full gate `npm test` with no file argument (held back by the human's instruction). The walkthrough of the running product was not run, and it is not needed: the change alters no screen (see Own-work check).

No check failed and then passed on a rerun. The own tests of the moved and changed cases were not seen failing first: the change removes or moves existing expectations (refactor of a view nobody draws), not new behaviour, so the test-first rule does not apply.

## Other places that state what changed

Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` with the four strings, plus a wording search for `Zrozumieni`, `Czynności · `, `poznan`. Result:

- **Outside my Change, not changed (named only):**
  - `guidelines/styleguide-browser-view.md:1419` — the "Good" example of the rule "Section headings, group headings and cards" describes the card „Zrozumienie” with the counter „{n} poznanych rzeczy” and a group heading „Czynności · 18”.
  - `guidelines/styleguide-browser-view.md:1430` — the same rule lists „Zrozumienie” among section headings of Wiedza.
  - `guidelines/styleguide-browser-view.md:1433` — the same rule names „{n} poznanych rzeczy” as a counter beside a section heading.
  - `guidelines/styleguide-browser-view.md:1438` — the same rule names „Czynności · {n}”, „Przedmioty · {n}”, „Stworzenia · {n}” as group headings of the screen Wiedza.
  - `foundations/decisions.md:4888` — the *Rejected* sentence of D-416 contains „{n} poznanych rzeczy”. Records of *Rejected* stay as they are (method section 1), so this one is expected to stay; it is why the grep cannot print no match without a change to the decision record.
  - The first three styleguide places are the ones the grep catches; line 1438 is not caught by the grep but states the dropped groups. The orchestrator decides whether they are changed in a later slice or by the foundation step; the styleguide rule itself is outside this slice's *Change*.
- **Changed by me:** the four files in the table above (their own wording, comments, tests).
- **Other places that state the old screen that the search found**: none beyond the styleguide lines and D-416 record above. `src/browser/view/knowledge-view.tsx:95` ("Wszystko, co poznano na wyprawach…") and `tests/view/knowledge-view.test.mjs:74` state the live sentence of the screen, not the dropped one; left as they are.

## Unread material

- `.the-way/task-cycle/change/SKILL.md` — read whole.
- `.the-way/task-cycle/change/slice.md` — read whole.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` — read whole (the styleguide in four pages of the Read tool, lines 1–1748).
- `foundations/decisions.md` D-416 — read whole (lines 4865–4888).
- Not read: `foundations/invariants.md` (not named by my Read list); D-387, D-487, D-531, D-534 and the invariant `understanding-order` — only their sentences as quoted in existing test comments, not the entries themselves.
- `tests/view/knowledge-card.test.mjs` — read by one grep (the description assertion at line 44 and the D-416 quotes at 61–62), not whole; I relied on it only as the cause for removing the description case.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — not read; the change alters no screen (see Own-work check), so the method does not require them.
- The task file `.runs/task-cycles/wiedza/task.md` and the plan — not read; the slice section in the handoff was taken as given.

## Searches not found or unclear

- `tests/view/knowledge-screen.test.mjs` — named by the handoff as a file with six errors "the quotation stands in no binding sentence of D-416"; it does not exist in this worktree (`rg` error: file not found). The foundation check shows 0 errors, so the six expected errors are gone (the quotes were in `knowledge-lines.test.mjs`, now removed).
- `knowledge-understanding` — no tracked file names it, neither before nor after my edit (the Checks grep is satisfied for this term).
- The handoff's expectation "the grep prints no match" does not hold (see the Checks and Other places sections). This is the reason for status `done with concerns`.

## Own-work check

- **Requirement 1 (Goal):** remove the unused groups, counter, things and their cases and rules, so the four strings go and the foundation check reports no dropped quotation. **Check:** `npm test` on the four focused test files, typecheck, both foundation checks, the grep. **Result:** tests pass, typecheck passes, foundation check 0 errors; the grep still matches the styleguide lines and the D-416 record (outside the Change, not changed).
- **Requirement 2 (Goal):** "Nothing a player sees changes." **Check:** grep of every removed class and function name across tracked `.ts`, `.tsx`, `.mjs`, `.html` and `.css` files: no element carries the removed classes and no non-test code calls the removed functions. Therefore the rendered screen is unchanged; I did not open the running product, and the method's walkthrough is not triggered by a change that alters no screen.
- **Requirement 3 (Goal):** no `knowledge-understanding`, `knowledge-group`, `knowledge-thing-words` in code. **Check:** the grep above. **Result:** none in code; the matches that remain are only `knowledge-group`-free text in the styleguide and D-416 (`poznanych rzeczy`, not a class).
- **Choice made:** moved the action and creature case to `knowledge-lines.test.mjs`, because `knowledge-facts.ts` has no function for them. Rejected: keeping that case in the facts test through `knownGroups` (goes against the slice) and dropping it (loses a checked expectation). Cost if wrong: small; the case reads the same data through `knownTabs`.
- **Choice made:** removed the facts test's `held`/`structuredClone` check instead of rewriting it through an Understanding. Rejected: passing an Understanding that the functions ignore. Cost if wrong: none; the check could only test that nothing reads the input, which the new signatures show by themselves.
- **Commit hook:** the first `git commit -m` call was blocked by the user's `rules-on-demand` hook, which asks for `-F` with multi-line messages; the commit was re-made with `git commit -F` from a scratch file under `.runs/executor-21/` (removed afterwards). The commit subject follows the repo's `type: :emoji:` form.
- **Working copies:** the only temporary directory was `.runs/executor-21/` (logs and the commit-message file); removed before this report. No worktree or clone was made.
- **Reaches beyond the dispatch:** none. I read the guidelines and the method the handoff names; the styleguide read was long but was named by the handoff.
- **Questions:** none for the orchestrator's answer; the styleguide lines are a decision for the orchestrator (change them in this slice's neighbours, a later slice, or the foundation step).
