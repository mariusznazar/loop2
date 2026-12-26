# Executor report — slice 10 (comments of the kitchen-sink page)

**Status:** `done`

**Base:** 120283a2a873ce6a5dd5e8f0db6db6aaef847478
**Commit:** 26986573 `docs: :memo: drop the styleguide pointers from the reasons of the kitchen-sink page` (on branch task/skrocic-przewodnik-wygladu; no push)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/kitchen-sink/run-control-samples.tsx` | 1 | 1 |
| `src/browser/kitchen-sink/sample-parts.tsx` | 1 | 1 |
| `src/browser/kitchen-sink/tile-kind-samples.tsx` | 3 | 3 |

Total: 3 files, 5 insertions, 5 deletions. Only comment lines changed in `src/`.

## Changed comments

Each comment that headed "in the words of the styleguide's rule" now reads "as the page states it" (the item tile and thing tile comments keep their decision numbers D-503 and D-535):

- `run-control-samples.tsx:39` — `NOT_APPLYING` (run-control)
- `sample-parts.tsx:104` — `NOT_APPLYING` (shared)
- `tile-kind-samples.tsx:16` — `TILE_NOT_APPLYING`
- `tile-kind-samples.tsx:56` — `ITEM_TILE_NOT_APPLYING`
- `tile-kind-samples.tsx:91` — `THING_TILE_NOT_APPLYING`

## Comparison of the reasons with the rule (`guidelines/styleguide-browser-view.md`, "States of shared controls", now at lines 331–705)

Each of the five comments heads reasons that the rule, as it now stands, does not state. So none of the five stays as it was.

- `run-control-samples.tsx` `NOT_APPLYING`: `switchEach` (the row reason "pozostałe stany stoją w wierszu wyżej") and `moreOpenState` (the open menu sits in the normal column) are not in the rule.
- `sample-parts.tsx` `NOT_APPLYING`: `linkDisabled` ("odnośnika nie da się wyłączyć") is not in the rule, which gives links the same states as the main button. The link case is used by `control-samples.tsx:151`. Most other reasons in the object do stand in the rule.
- `tile-kind-samples.tsx` `TILE_NOT_APPLYING`: the loading reason "kontrolka tego rodzaju nie ma tekstu oczekiwania" is stated in the rule only for the value cell, not for the tile of the gear; the empty reason "ma ikonę" is not in the rule.
- `ITEM_TILE_NOT_APPLYING`: "siatka bez przedmiotów nie ma kafli" is not in the rule.
- `THING_TILE_NOT_APPLYING`: "siatka bez rzeczy nie ma kafli" is not in the rule; "nie przyjmuje wyłączenia" differs from the rule's "zawsze da się kliknąć".

Comments that stay: the file headers of `run-control-samples.tsx` (lines 2–8), `control-samples.tsx:3`, `kitchen-sink.tsx:3,5` and the "seven states" lines, which name the rule for its list of seven states; the `role-samples.tsx` references to the table Roles and "Every background with its text" heading. The reasons, the page texts and the decision numbers are unchanged.

## Checks

- `git grep -n -i -E "styleguide" -- src/browser/kitchen-sink` — exit 0. Every remaining hit names the rule for its seven states, the table Roles, or the heading "Every background with its text", as the handoff allows. Read against the rule, none of them points at a reason the rule no longer states.
- `git diff` of the three files, changed comment lines alone — shown above; 5 insertions, 5 deletions, comments only.
- `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore <three files>` — exit 0, "All matched files use Prettier code style!"
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Not run: `npm test` and the full suite (the plan names no full run for this slice; the cycle runs it). No test was written: the change is comments only and no behaviour changed.

## Own-work check (section 3)

- Requirement: "Gra wygląda i działa jak przed zmianą: w `src/` zmieniają się tylko komentarze." Check: the diff of `src/` above contains only `/** ... */` and ` * ...` comment lines. Result: confirmed; no code line changed.
- Requirement of item 7: a comment that points at the styleguide where the reason stands on the page alone no longer does. Check: `git grep -i styleguide` on the kitchen-sink, read against the rule. Result: as in Checks above.

## Working copies

None made. Scratch files written under `.runs/executor-10/` (the foundation check output and the commit message file) were removed, and the directory was removed as well. No worktree was created.

## Incident: edits landed in the main checkout first

My first three Edit calls used the main checkout path `src/browser/kitchen-sink/...` rather than the worktree path `src/browser/kitchen-sink/...`. I noticed it when `git grep` in the worktree still showed the old text. Before reverting, I checked the main checkout's `git diff` on the three files: it held only my five comment lines, and no other change. I then ran `git checkout -- <the three paths>` in the main checkout, which restored them to HEAD; `git status` there shows those paths clean. The same five edits were then made in the worktree and committed from there. The main checkout's other state was not touched by me.

## Reaches beyond the dispatch

- Read the whole "States of shared controls" section of `guidelines/styleguide-browser-view.md`, rather than only the passages the plan names, because the slice compares each reason with the rule. Read the section by its heading as the handoff asks.
- Read `control-samples.tsx` lines 141–152 via grep (not the whole file) to confirm `linkDisabled` is used.
- Read `task.md` lines 44–59 (item 7 and the acceptance criteria) and the three kitchen-sink files and `sample-parts.tsx` in part.
- Did not read `cycle.md`, other agents' handoffs or reports, or `plan.md` beyond the section copied in the handoff.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`, `src/browser/AGENTS.md` and `foundations/part_map.md` (lines 3–35), `foundations/decisions.md` (D-32 and D-45 ranges): named by the handoff, not read whole. The change is comments only and touches no API, module or decision text, so I judged that reading unneeded for this slice; the foundation check passes. This is a gap in what I read, stated here rather than hidden.
- `guidelines/styleguide-browser-view.md`: read only the "States of shared controls" section (lines 331–705) and the grep hits for `odnośnik`, `siatk`, `tekstu oczekiwania`, `zawsze niesie`, `nie przyjmuje wyłączenia`, `nie ma listy`, `pozostałe stany`, `w kolumnie`.

## Searches not found or unclear

- The grep for "tekstu oczekiwania" found only the value-cell entry in the rule; the tile of the gear and the item tile do not state it. Recorded in the comparison above.
- The grep for "siatk" in the rule found no statement that a grid without items or things has no tiles.
- Whether "zawsze niesie nazwę" (badge empty reason, `sample-parts.tsx`) stands: the rule says the badge carries "tekst, który daje ekran", which I read as standing; not a clear match, so I did not treat it as a failing reason.
- The rule has no entry for the "Przełącznik z każdym przyciskiem w mocy" row.

## Choices made

- Wording of the replacement: "as the page states it" (English, matching the surrounding comments). Rejected: deleting the phrase outright, which leaves a doc line without its subject, and naming a different source. Cost if wrong: a reviewer may prefer another phrase; no behaviour depends on it.
- All five comments changed, not a subset: every comment heads at least one reason the rule does not state (see comparison). Cost if wrong: a reason I read as standing (e.g. "zawsze niesie nazwę") could have been left alone; the comment would then point at the rule for it. The change is reversible by one line.
- Commit type `docs: :memo:`, as the recent commits on this branch use, though the change touches `src/` comments only.

## Other places that state what changed

- Search: `git grep -n -i -E "styleguide"` over `src/browser/kitchen-sink`, plus the phrase "in the words of the styleguide" over the repository's tracked files — the only places that stated the old wording are the five comments changed here.
- Changed: the five comments listed above.
- Named but not changed: none.

## Defects left uncorrected

Not a defect of the task, but noted: `control-samples.tsx:151` uses `NOT_APPLYING.linkDisabled` from `sample-parts.tsx`, and that reason is not stated in the rule. The comment at `sample-parts.tsx` now says "as the page states it", so the page reason stands on the page alone, which matches item 7. Whether the reason itself is right is a question for the rule, not this slice.

## Problems observed

None beyond the above.
