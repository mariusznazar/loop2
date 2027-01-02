# Report — slice 23 (styleguide, with the code and comments its sentences speak of)

- **Status:** done with concerns
- **Commit:** `cd6d99454` (base `7a95e22f0`), branch `task/nieaktualne-opisy-fundamentu`
- **Files (added/removed lines):**
  - `guidelines/styleguide-browser-view.md` +21 −16
  - `src/browser/tokens.css` +2 −2
  - `src/browser/view/run-screen.tsx` +2 −2 (comment)
  - `src/browser/view/screen-registry.ts` +6 −6 (two comments)
  - `tests/view/screen-focus.test.mjs` +5 −5 (test name, header comment)

## Concerns

1. The *Good* of Visible focus says that after a reload the container takes the focus at the next change of the address, as the task's *To do* 8 says. There is one case the sentence does not name: `game-view.ts` shows the notice of `catching-up.tsx` where the catch-up after a load is long, and when it goes with the focus on the body, `registry.focusIfLost()` gives the container the focus with no change of address. I read this in the code; I did not run it. The sentence is an example, not the rule, so I left it in the task's wording.
2. The role `page` now has a second use in the table of roles (the strip under the ring of the switch of joined buttons). D-40 states only "here is the game" for `page`; the strip is stated by the styleguide's own rule of states (D-501, D-42 in its Decision list), and by no sentence of a decision I found (I searched `foundations/decisions.md` for `page` beside ring, outline and focus). The rule "Each role in its meaning" asks for a decision for a new meaning of a role. The task orders the table change; no decision was written here.

## Checks

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npm test -- tests/view/screen-focus.test.mjs` | 0 (2 pass) |
| `npm test -- tests/view/run-screen.test.mjs` | 0 (27 pass) |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 (2 tests) |
| `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 (8 tests, about 65 s, no wait in the queue) |

`LOOP2_INVARIANT_PROCESSES=2` was set; 159 GB were free before the runs. No new test and no invariant test: the slice changes prose, comments and one test's name.

## Own-work check

- Requirement most likely unmet: the new claim that a screen opened by a key shows no ring where the pressed button went with the screen before, as „Wejdź” on Mapy (*To do* 14). It had only been read from the code.
- Check: a one-off probe on jsdom (built game view, map page, focus on „Wejdź jako Ala →”, click, every `focus()` call recorded).
- Result: the button was no longer connected, and the container `screen run-screen` was asked with `{"preventScroll":true,"focusVisible":false}`. jsdom counts every focused element as `:focus-visible`, so the `false` shows that the button had left before the focus moved. The ring itself was not looked at in a real browser.

## Behaviour a user sees

The slice alters none: only the styleguide, comments and a test's name change, so there is no walk and no UI check.

## The `--scene-sky` source

The words "read from no place" became "read from the pixels of the designer's still picture of the forest for this task, whose sky is rgb 189, 172, 194"; the screenshots the value was judged on stay. `#bdacc2` is rgb 189, 172, 194. The fact stands in the review of pull request #237 and in the record of that cycle (commit `6c6b35e62`, `executor-8-report.md` and `review-8-report.md`). The picture itself lay in the ignored `.runs/` and has no address a reader can open; commit `c7b1a5c14` had removed the earlier wording for that reason.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`: the method the handoff names.
- `src/browser/view/game-view.ts`, `catching-up.tsx`, `page-places.ts`, `maps-entry.ts`: where the focus moves, to verify the sentences on the ring.
- `src/browser/styles.css` (window of the tutorial) and `run-screen.css` (layers of the phone layout): to verify the sentences on the window and the bar of tabs.
- `foundations/decisions.md`, by search: D-40 and D-42 on `page` and the switch.
- History of `--scene-sky`: pull request #237's description, commits `c7b1a5c14` and `6c6b35e62`; the description of pull request #243 for N1 and M5.

## Choices

- Visible focus rule: "gdy fokus nie przyszedł z klawiatury" became "chyba że kontrolka, która trzymała fokus dotąd, pokazywała własną", since the old words contradict the „Wejdź” case. Rejected: adding the exception only. Cost if wrong: one paragraph.
- Focus does not fall to the page: "wtedy zostaje reguła przeglądarki" became "wtedy dostaje `focusVisible: true`", as the code does.
- Drawings page: the sentence that counted the page's rows as a further exception of D-396 now says the page is not one of the game's screens D-396 speaks of (M5 of pull request #243). The rule it holds (the row scrolls, the page never) stays.
- The tall window of the tutorial is described as "wyższe niż miejsce, które ma na ekranie" (the code limits it to the room under the header and a sentence of a loss), not as "wyższe od ekranu".
- Foundation entries, row 1 ("A number stays with its unit or noun"): read, unchanged.

## Working copies

`.runs/slice-23/` held the edit script, three test logs, the quality log and the probe; removed whole. No worktree or clone was made.

## Other places that state what changed

Searched (whitespace-tolerant over tracked files, `.the-way` and `docs/` left out): "unless the focus came", "ring unless", "każda ich część", "each part they", "dates and joining", "leaves the ring", "nie przyszedł z klawiatury", "za którymi idzie", `page` beside ring or strip; and "read from no place" in tests, guidelines and foundations.

- Changed in my *Change*: the `focusShown` comment in `screen-registry.ts`, the header comment of `screen-focus.test.mjs`.
- Named only, outside my *Change*: `src/browser/view/controls/tutorial-reach.ts:200-202`, the comment of `focusQuietly` ("with no ring unless the focus came from the keyboard: the element that held it shows its own ring"). It defines its words by the ring of the element that held the focus, so it is not wrong, but it has the shape of the old sentence.
- Consistent, no change: `src/browser/kitchen-sink/kitchen-sink.css:52` and `src/browser/styles.css:1444` (strip in `page` under the ring).

No code was taken over, so no repeat.

## Unread material

- `guidelines/styleguide-browser-view.md`: read whole, in parts.
- `src/browser/tokens.css`: lines 1-362 read, the rest not (my lines are 32 and 235; whole-file comments changed nowhere else).
- `src/browser/view/run-screen.tsx`: the module comment's head, the passages around lines 209-216 and 268-459 by search and diff; not whole.
- `src/browser/view/knowledge-card-facts.ts`: lines 1-50, which hold the ranges named.
- All else named was read whole.

## Searches not found or unclear

- No sentence of a decision says that `page` lies as a strip under the focus ring (see Concerns 2).
- No address a reader can open for the designer's still picture of the forest.
