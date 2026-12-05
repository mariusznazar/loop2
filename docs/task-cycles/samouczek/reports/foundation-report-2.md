# Report 2: foundation entries of the plan, task samouczek — the answers and the places to change

## Status

done

Both questions of `foundation-report.md` are answered with way a and written; the three places of `foundation-answers-handoff.md` are changed.

## Questions

none

## Files and commits

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 29 | 9 |
| `foundations/invariants.md` | 1 | 1 |
| `tests/invariants/test_design_token_contrast.py` (docstring alone) | 3 | 2 |

Commit `8cec86731b0e8633ce7e04d5230481d40595cef7` on `task/samouczek`, after `f698edb4fba5faea8be8b115a88d500d69a63757` of the first report.

For the request (WAY-03): the change alters an invariant test, `tests/invariants/test_design_token_contrast.py`, in its docstring only, which repeats the reworded sentence of `design-token-contrast`; no check of it changed.

## Entries

No precedence between decisions is recorded.

| Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|
| D-04 | the cycle's | The browser view also draws from a page memory of the hints that stood and do not yet count as shown and of the hint moments that still last, and passes a hint that comes to count as shown to the simulation. | Widok rysuje też z pamięci strony: które podpowiedzi stały i jeszcze się nie liczą jako pokazane oraz które chwile podpowiedzi trwają; podpowiedź, która zaczyna się liczyć jako pokazana, przekazuje symulacji. |
| D-207 | the cycle's | The game also saves right after a hint comes to count as shown. | Gra zapisuje stan także od razu, gdy podpowiedź zaczyna się liczyć jako pokazana. |
| D-42 | the cycle's | `window-frame` as the frame of a hint keeps the same 3:1. | `window-frame` jako ramka podpowiedzi też ma co najmniej 3:1. |
| invariant `design-token-contrast` | the cycle's | The sentence names the frame of a hint among the uses of `window-frame`; the checked pairs and thresholds are the same. | Zdanie wymienia ramkę podpowiedzi wśród użyć `window-frame`; sprawdzane pary i progi się nie zmieniają. |

### Passages of the accepted task that give each outcome

- D-04: task *To do* 3, "Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu."; *To do* 4, "w oknie reguły, od chwili, gdy gracz wybierze w nim czynność wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel — aż okno zamknie". Orchestrator's answer: a memory of the page is the smaller reading, and keeping those facts in the saved game would cost a version of the save to undo.
- D-207: task *To do* 3, "Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry"; row 2 of *Settlements to record*, "pokazana raz nie wraca w tej grze na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry — raz na grę, nie na postać." Orchestrator's answer: that needs the state that counts the hint saved.

### Added and changed text, word for word

- D-04, third paragraph, new second sentence: "For the hints of the tutorial (D-482) the browser view also draws from a memory of the page, in neither the game state nor the save, of which hints have stood on the screen without yet counting as shown and of which moments of hints, once begun, still last, and it passes a hint that comes to count as shown to a function of the simulation."
- D-04, *Rationale*, appended: "A hint that stood and does not yet count as shown stands again when the player returns to its place, which the hints shown in the game state do not tell, so a memory of the page holds it; held in the saved game, such facts would change its shape, which only another version of the save undoes. Accepted with it: a reload empties that memory, so a hint that did not yet count as shown stands again at the next start of its moment."
- D-207, new paragraph: "The game also saves the game state right after a hint of the tutorial (D-482) comes to count as shown." *Relations* from `none` to `derives from D-482`.
- D-207, clause `tests:`: "a reading that changes the state without ending one sending nothing" now reads "a reading that changes the state without ending one, and brings no hint to count as shown, sending nothing", since the old words would no longer hold of every such reading.
- D-207, *Rationale*, appended: "A hint that counts as shown does not come back on any device (D-482), so the state that counts it is saved at once, also where the end of its moment and no act of the player brought it. Accepted with it: a save request that no act of the player caused."
- D-42, new paragraph after the first: "`window-frame` is also the frame of a hint of the tutorial (D-482), with a contrast ratio of at least 3:1 against the colours it touches." The older gloss stays word for word, since `tests/view/headquarters-screen.test.mjs:461` quotes its whole sentence.
- `design-token-contrast`, wording at the fork point: "`control-border`, `focus` and `window-frame`, the frame of the window of a rule or of a rule group, have at least 3:1 against each of those five"; new: "`control-border`, `focus` and `window-frame`, the frame of the window of a rule or of a rule group and of a hint of the tutorial, have at least 3:1 against each of those five". No test quotes the sentence by its line `invariant:`. The three cases citing it, all in `tests/invariants/test_design_token_contrast.py`, read against the new wording: they hold the value of `window-frame` against the five backgrounds, whatever it frames, so they still check the sentence whole.

### Added pairs, word for word

- D-04, appended, complies: "a hint that stood remembered by the page until its moment ends, and standing again after the player leaves the screen of its place and returns". violates: "the start of a hint's moment, or that a hint stood without yet counting as shown, written into the game state or the save". Slices 7 and 8 test that memory; the return step removes what a test holds.
- D-207, appended, complies: "the end of the character's chill at a reading bringing the hint at the cold, which stood, to count as shown, and one save request following it". violates: "a hint that comes to count as shown and that no save carries until the player's next act". The sections of Slices 7 and 8 that I read hold the mark going through `act` and name no case that counts the save requests; unless a later test does, this pair stays.

D-42 takes no pair: the invariant holds the ratio.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm ci --no-audit --no-fund` | 0 | the worktree had no `node_modules` |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 | 3 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` (before and after the commit) | 1 | 2 errors, both expected: `tests/view/body-row.test.mjs:553` (Slice 17) and `tests/view/shared-controls.test.mjs:899` (Slice 18) quote the changed sentence of D-337 |

The invariant's test was not seen failing: the new words add no pair, threshold or value that it could fail on.

Not run: `npm test` whole and any other test file (handoff).

## Own-work check

Requirement most likely unmet: the docstring repeats the invariant's new sentence exactly, and no sentence a test quotes moved. Check: a comparison of the two texts with runs of spaces and line breaks made one space (exit 0, equal, 1206 characters each), and the foundation check above, which shows no quote broken beyond the two of D-337. The one line of the test file over 100 characters stands so at the base.

No walk: the change alters no behaviour of the running product.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-42 gets a paragraph of its own for the hint's frame | rewording the gloss: it breaks the quote of `tests/view/headquarters-screen.test.mjs:461`; a fourth sentence in the first paragraph: over its limit of three | D-42 names the uses of `window-frame` in two places |
| The invariant's sentence names "a hint of the tutorial" with no decision number | "(D-482)" in the sentence: *Derives from* would then be due a further link | one link a reader follows through D-40 or D-42 |
| D-04 keeps *Relations* `none` | `derives from D-482`: the entry on what the game is built with serves no decision on hints | one link |

## Reaches beyond the dispatch

- `.the-way/elements/invariants/skill/{SKILL,decide_entry,draft,write}.md`, `template.md`, `examples.md` and the six entries of the-way's invariants it names: the reading of the element's skill.
- `tests/`: the lines `decision:` of D-42 and `invariant: design-token-contrast`.
- `src/browser/view/game-view.ts:170-182` and `state-store.ts:129-134`, and a search of the repository outside `foundations/` for the places listing moments of saving, page memories and the gloss of `window-frame`.
- `package.json`, the line of the test command.

## Working copies

`.runs\foundation\` (scripts of the edits, outputs of reads and checks): removed. `node_modules` of the worktree, installed by `npm ci` for the focused test, stays as the worktree's dependencies.

## Other places that state what changed

Searched for: moments of saving, the memories of the page, the gloss of `window-frame`.

- Changed, outside the files of rows 1 to 8 and changed because the orchestrator sent me back to them: `foundations/decisions.md` D-42; `foundations/invariants.md`, `design-token-contrast`; the docstring of `tests/invariants/test_design_token_contrast.py`.
- Named only: `src/browser/view/game-view.ts:176-178`, a comment listing what is a moment of saving, which will lack the hint counted as shown once Slice 8 makes the mark; Slice 8's *Change*, as I read it, does not hold that file.
- Named only: `guidelines/styleguide-browser-view.md:25` and `:202`, the gloss of `window-frame`; Slice 1.
- The other places of the first report stay as listed there.

## Unread material

none

## Searches not found or unclear

- The answers handoff asks to change the gloss of D-42, whose whole sentence a test quotes; I added a paragraph beside it instead.
