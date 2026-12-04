# Report: the return step of correction 1, task pierwsze-narzedzie

**Status:** done

Nothing in the foundation or the part map no longer matches the code of the correction. No file
changed and no commit; the head stays `66ec8d4e647c54fc1343677a568ec024c9ede416`, the head the review
passed.

## Return step

- **Foundation compared with code:** nothing no longer matched.

| Entry or part | Compared with | Result |
|---|---|---|
| D-387, written by the correction | `sim/gathering.ts`, `sim/tools.ts` | „A hatchet leaves „Obchód — Patyk” and the gathering of other resources as they are” holds: a patrol takes no tool, `toolPocket` serves the verb and target of the hatchet alone, and the chance and the pieces read the skills, no tool. *Verification* names what the tests hold (the minutes) and keeps its pair for the chance, the pieces and the effects, which no test of the correction holds |
| D-456, *Verification* written by the correction | the new case of `tests/sim/gear-wear.test.mjs`, which passed on the built simulation at this head (18/18, `correction-1-report.md`) | The clause „„Załóż — Toporek” putting a hatchet of the backpack into a pocket” is what the case runs. The pair on the strike and the shield beside a hatchet stands for a part no test holds |
| D-288 | `view/rule-window.tsx`, `program-panel.css` | The window lies over the rows below, the rows it lies over are out of reach and get it back when it closes, and the list is made as tall as a window that reaches below its end: all as the code does. No binding sentence speaks of the height the list keeps between two drawings, so the new view case carries no line `decision:` and *Verification* does not change |
| D-306, D-350, D-295 | the same | The closing of the window, its place under the header of a folded group and the folded group at a drop are as before |
| D-336 | the same, `view/program-panel.tsx` (`scrollToRule` by the search of the correction) | The one scroll to the rule's row is unchanged; no drawing of the window takes the list's height away after it |
| D-311 | `view/run-screen.tsx` (the area of the program `hidden` under the end-of-run window), `rule-window.tsx` | By reading, not run: while the area is hidden every box reads zero, so a list grown before gets a minimum of `0px`, which changes nothing, and no row is `inert`; once the area shows, the next commit or the watch of the window's size lays the list down to the window. „stands again as it was” holds |
| Part map, `browser-view` | the files of the correction | `src/browser/view/**` and `tests/view/**` cover them; the responsibility, *Depends on* and the trust boundary are as they were |

- **The search by the names and words of the added code:** every foundation file for `useCoverBelow`,
  `rule-window`, `min-height` and `minHeight`, „inert”, „reaches below”, „past the end of the list”,
  „as tall as”, „list made”, „lower edge”, „under the pointer”, „scroll”, „window of a rule” and
  „rule panel”. The entries that bear on the height of the list, the place of the window or the
  scroll of the program are those of the table. The other matches are on the content of the rule
  panel, on colours and controls under the pointer, on the chronicle, the end-of-run window, the
  scene, the drawing of the map (D-19) or the width of the page, none of which the correction alters.
- **Decisions written or changed:** none.
- **Invariants written or changed:** none.
- **Environment facts:** none. The fix rests on what the browser does with a page scrolled to its end
  that is laid out shorter, measured in this product by the probes of the correction
  (`correction-1-mechanism-probe.js`), no source outside it.
- **Glossary terms:** none.
- **Part-map changes:** none.
- **Projected entries written whole or in part:** none.
- **Rows of *Settlements to record* written:** none.
- **A choice that binds after the merge:** the one candidate, that the rule list, once grown, never
  loses its height while the window stands, gets no entry: it is a matter of how one function lays its
  window out, and it stands in the code, in the doc comment of `useCoverBelow`, with the case of
  `tests/view/rule-window.test.mjs`, whose comment says why a change against it breaks the click.

## Files, commits and checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` at `66ec8d4e` | 0 | 0 errors |

No file changed, so no focused test is due. Not run: the whole suite (handoff); a browser check of the
window under the end-of-run window (D-311), which is compared by reading.

## Own-work check

Requirement most likely unmet: the sentence of D-311 that the window of a rule stands again as it
was once the end-of-run window closes, since the correction no longer clears the list's minimum height
at each drawing. Check: the reading of `useCoverBelow` and of `run-screen.tsx` in the row of D-311
above; no failure found. It was not run.

## Walk

None: the return step alters no behaviour a user sees.

## Reaches beyond the dispatch

- D-295, D-306, D-311, D-336 and D-350 whole: entries the search found that speak of the window, a
  folded group or the scroll of the program.
- D-19, its binding sentences: one of the matches, to see that its „window” is the browser's.
- `view/run-screen.tsx` and `run-screen.css` by search, `sim/gathering.ts` by search, `sim/tools.ts`.
- The section *Return step* of `.the-way/task-cycle/record_template.md`: the fields this report gives.

## Working copies

`.runs/correction-1/` was not made again. One file of the search, `.runs/correction-1-search.txt`,
stood directly under `.runs/` of the task's worktree, outside that directory; removed.

## Other places that state what changed

none

## Defects left uncorrected

none met in this step beyond the one `correction-1-report.md` names (`tests/sim/hatchet.test.mjs:57`
and `:95`).

## Unread material

- Of the matches of the search outside the table, the entries were not read whole: of each, one
  matched line was read around its match, and for D-19 the binding sentences.
- `review-correction-1-report.md`: not read; the handoff gives its findings as none of this step's.

## Searches not found or unclear

none
