# Slice 19 — „Mam co najmniej” becomes „Zapas”

**Status:** done with concerns

The concern: the slice broke three test files that the plan did not list (five counting the two that only held an old literal), and I changed them outside the *Change* (see "Adaptations").

## Commits and files

`c9bf98bb` feat: :sparkles: make the stock from a number up a direction of „Zapas” (not pushed)

| File | + | - |
| --- | --- | --- |
| src/browser/sim/data/conditions.ts | 3 | 18 |
| src/browser/sim/data/former-names.ts | 1 | 1 |
| src/browser/sim/program-check.ts | 0 | 8 |
| src/browser/sim/program.ts | 2 | 4 |
| src/browser/sim/rule-conditions.ts | 5 | 14 |
| src/browser/sim/rule-faults.ts | 1 | 2 |
| src/browser/sim/types.ts | 1 | 2 |
| src/browser/sim/understanding.ts | 1 | 3 |
| tests/sim/former-names.test.mjs | 11 | 1 |
| tests/sim/program-closed-lists.test.mjs | 1 | 3 |
| tests/sim/condition-contradictions.test.mjs (outside Change) | 4 | 16 |
| tests/sim/condition-direction-check.test.mjs (outside Change) | 4 | 7 |
| tests/view/rule-fault-both.test.mjs (outside Change) | 1 | 1 |
| tests/view/rule-fault-words.test.mjs (outside Change) | 4 | 4 |
| tests/view/rule-fault.test.mjs (outside Change) | 1 | 1 |

## Checks

Each test ran alone as `python ../../heavy/heavy.py -- npm test -- <file>`; 14.4 GB was free before the first.

- Test written first, `tests/sim/former-names.test.mjs`, before the change: exit 1 (19 pass, 1 fail: actual `{kind:'today', id:'itemAtLeast'}`, expected `{kind:'today', id:'itemBelow', opposite:true}`). After: exit 0.
- After the change, exit 0: tests/sim/program-closed-lists, saved-game, rule-conditions, rule-faults; tests/view/program-editor, rule-pick-view, item-at-least-editor, rule-picks; tests/balance/agreement.
- `python .../heavy.py -- npm run typecheck`: exit 0.
- `git grep -n itemAtLeast -- src balance`: one match, `src/browser/sim/data/former-names.ts:30`.
- tests/sim/condition-contradictions: exit 1 after the source change (31 pass, 4 fail); on the base (c9bf98bb's parent) exit 0, 35 pass; after the test edit exit 0.
- tests/sim/condition-direction-check: exit 1 after the source change (6 pass, 1 fail); base exit 0, 7 pass; after the edit exit 0.
- tests/view/rule-fault-words: exit 1 after the source change (34 pass, 3 fail); base exit 0, 37 pass; after the edit exit 0.
- tests/view/rule-fault and rule-fault-both: exit 0 both before and after their one-literal edit.
- The first base run of the three files exited 1 because the base worktree had no `node_modules` (tsc not found); rerun with a junction to the worktree's `node_modules`, exit 0 as above. The junction was removed first, then the worktree.
- `npx eslint` and `npx prettier --check` on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 50 errors, all "quotation stands in no binding sentence" in craft-and-tend, data, discovery, extraction-discovery, item-at-least, rule-pick-data and summon tests, which the plan leaves to Slices 20 and 21. None is in a file of this commit. I did not run it on the base.
- Not run: the test files the *Goal* leaves failing (discovery, craft-and-tend, summon, item-at-least, extraction-discovery, data, rule-pick-data, carried-versions, carried-fields), the full suite, `tests/quality` (the cycle's and CI's run). No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: "a player who knew „Zapas poniżej” or „Mam co najmniej” knows „Zapas”, once", and an old program reading „Zapas co najmniej 5 szt. · Patyk”. Check: a probe over `carriedSave` and `loadSavedGame` on version 34 documents with the understanding `[itemBelow, itemAtLeast]` and `[itemAtLeast]`, each with a rule `itemAtLeast stick 5`. Result: load refused with `shape`; carried understanding `["always","itemBelow"]` in both; carried rule `{"kind":"itemBelow","item":"stick","value":5,"opposite":true}`.

## Walk through the running product

Windows 11, headless Chromium through `playwright-cli` 0.1.22 (session `exec19`), local start `https://127.0.0.1:59660`. Computer layout 1280 x 720; phone layout 360 x 740 with touch.

| Case | By what | Verdict |
| --- | --- | --- |
| Before the first exploration the Plecak group of the pick offers no „Zapas” | new account, Skraj lasu, rule editing, 1280 | pass (group empty) |
| The first finished exploration reveals „Zapas” | chronicle after „Eksploruj” | pass: „W regułach można teraz sprawdzić: Tu leży, Zapas.” |
| The first gathered ingredient (Patyk) brings no condition | chronicle after „Zbierz — Patyk” | pass: the discovery names no condition |
| The Plecak group holds „Zapas” once, no „Mam co najmniej”; it starts „poniżej 8 · Patyk” and switches to „co najmniej” keeping number and target | pick, 1280 | pass |
| A save with „Mam co najmniej 5 szt. · Patyk” loads as „Zapas co najmniej 5 szt. · Patyk” | composed version 34 document sent by the save request, screen „Programy” | pass, under „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”, expected for a version 34 document with the old kind |
| The same pick on the phone: one „Zapas”, the switch both ways, the number stays 5 | taps, 360 px | pass |
| Phone layout measure on the open pick | `phone-measure.js` | pass: nothing scrolls, no text over a frame, no touch area under 48 px |
| Side observation | the whole walk | nothing found |

What I did not check: „Wolne miejsca w plecaku” in the pick (the backpack was never full; Slice 6's ground); the Wiedza screen for the count of known conditions (the probe above reads the data); the balance instrument's output in a walk (the agreement test ran).

A screenshot was inspected for each layout; none is shown to the human, and both were removed.

## Adaptations

- **Five test files outside the *Change*** held the literal `itemAtLeast` and are not in the *Goal*'s list of files left failing. Cause: the requirement, the kind leaves the closed list. Three failed; two (rule-fault, rule-fault-both) passed but described a condition that no longer exists.
  - condition-direction-check: „Mam co najmniej” left the one-direction list and the test title; the refused saved document now holds plain `itemAtLeast` (it was `itemAtLeast` with `opposite`), which holds the *Goal*'s sentence that a version 34 document naming it is refused.
  - condition-contradictions: `stickAtLeast` removed; its contradiction test now uses „Zapas” from 5 up; the two covering cases that set „Mam co najmniej” against „Zapas” from became one, „a lower stock from up”, since both sides are now one kind.
  - the three view files: the literal written as `itemBelow` with `opposite: true`; three expected quotes now read „Zapas co najmniej”.
- **`program.ts` `conditionHolds` calls `isOpposite`.** Once the old kind left, `isOpposite` became the same expression as the local one in `conditionHolds`; merged.
- **`types.ts`:** the old comment went with its variant; `itemBelow` got the comment naming „Zapas”.
- **`program-closed-lists`:** in the groups program the old kind's group now holds `itemBelow` with `opposite: true`, so the count of groups stays.

## Choices

- The new former-names case carries a `decision: D-376` line quoting "It is „Zapas” in the direction „co najmniej” ..."; rejected: no line. Cost if wrong: one comment.

## Other places that state what changed

Searched `itemAtLeast` and `Mam\s+co\s+najmniej` over git-tracked files (without `.the-way` and the carried documents), and „fourteen|czternaście|one direction” in src, balance, guidelines and skills.

- Changed: the files above.
- Named only, outside my *Change*: `src/browser/view/rule-picks.ts:363`, a comment naming „Mam co najmniej” as a condition of today. The *Goal* says the view names `itemAtLeast` nowhere, which holds; the Polish label stays in this comment.
- Left to later slices as the plan says: the tests discovery, craft-and-tend, summon, item-at-least, extraction-discovery, data, rule-pick-data, the kept saved documents.
- Left as they are: *Rejected* of D-376 and D-423 in `foundations/decisions.md`; filters `kind !== "itemAtLeast"` in tests/view/program-editor, rule-picks and item-at-least-editor, which now filter nothing and pass (dead lines, a later slice or the return step may drop them); the register in former-names.test.mjs, which keeps it on purpose.
- Repeats of code: only `isOpposite`, merged.

## Reaches beyond the dispatch

- `former-names-lookup.ts`, `carried-programs.ts`, `carried-save.ts` (parts): to see how the direction and the understanding are carried.
- `revealing-events.ts`, `rule-fault-words.ts` (parts): to see what the old kind's revelation and sentences touched.
- The five test files under "Adaptations".

## Working copies

- `.runs/executor-19/` (edit scripts, logs, probe, walk scripts, composed state, screenshots): removed.
- `.runs/executor-19/base` (worktree of the base, with a junction `node_modules`): junction removed, then `git worktree remove --force` and `git worktree prune`.
- `.playwright-cli/`: removed. The local start was stopped with `npm run local:stop`, which ends every start of this checkout; it reported 1.

**Unread material:** `.claude/skills/loop2-play/SKILL.md` lines outside the ranges the dispatch names, not needed.

**Searches not found or unclear:** the plan says the comment at about line 48 of `types.ts` takes the new name, but that comment belongs to the variant that leaves; read as above.
