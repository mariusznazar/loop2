# Report — agent of the plan's Foundation entries, rows 2 and 4

- **Status:** done with concerns
- Worktree: the worktree root, branch task/testy-karty-i-python, base 9eb99c56; `.the-way` at the pinned commit fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f (checked against `git ls-files --stage -- .the-way`).

## Commits and files

| Commit | File | Added | Removed |
|---|---|---|---|
| ae9c97d9 docs: :memo: add the rule of guidelines/coding.md that a new command of the operator on the server takes the reading of arguments, the exit codes and the check of the database file from src/server/operator-command.ts | `guidelines/coding.md` | 20 | 0 |
| bb27379c docs: :memo: record D-536, recovered from the code of the tutorial step: where the frame of a step stands beside its element and how the page scrolls to bring both into the window | `foundations/decisions.md` | 17 | 0 |

## Entries

### Plan row 2 — rule „A command of the operator on the server” of `guidelines/coding.md`

- Mark: `row 2` (task, *Settlements to record*, row 2).
- Identifier: the rule `### A command of the operator on the server` of `guidelines/coding.md`, after `### Checking a document from outside`; *Decision* D-112 · D-430 · D-436, *Invariant* none.
- Meaning (English): A command the operator runs on the server that changes or copies the account database takes the reading of its arguments, the stop with an exit code, the exit codes, the check of the database file and, for a command that changes one account, the opening of the database with its refusal sentences from the shared module `src/server/operator-command.ts`, and a variation it needs goes into that module, not into a copy.
- Meaning (Polish): Polecenie operatora na serwerze, które zmienia albo kopiuje bazę kont, bierze czytanie argumentów, zatrzymanie z kodem wyjścia, kody wyjścia, sprawdzenie pliku bazy, a gdy zmienia jedno konto — także otwarcie bazy ze zdaniami odmowy, ze wspólnego modułu `src/server/operator-command.ts`, a potrzebną odmianę dopisuje do tego modułu zamiast kopiować kod.
- Pair of examples added: none (a guideline rule; its *Good* and *Bad* lines are the rule's fields, not a decision's pair).
- What the module holds, read from `src/server/operator-command.ts`: `stop()`, `existingFile`, `readArguments`, `changeAccountDatabase`, the constants `exitDatabaseFailure` (1), `exitUsage` (2), `exitNoDatabase` (3), `exitNoAccount` (4), and the sentences of a missing file, of a file with no tables and of a database that could not be opened or changed (busy or not). The rule names the functions and the kinds of sentence, and copies no value (the codes' numbers stay in the module).

### Plan row 4 — D-536, the place of the frame of a step of the tutorial

- Mark: `the cycle's` (recovered from the code; no row carries it; the human accepts it at the merge).
- Identifier: new decision **D-536** — „How does a step of the tutorial place its frame beside its element and bring both into the window?”, at the end of the section `## Tutorial` of `foundations/decisions.md`, after D-530. *Scope* browser-view; *Relations* derives from D-501 · derives from D-482 · derives from D-529; *Origin* recovered from the code at `src/browser/view/controls/react-tutorial-step.tsx`, in `stepPlace`, `standingScroll` and `laterScroll`.
- Why a new decision and not a change of D-501: D-501 answers which shared controls the screens build on; where the frame of one of them stands and how the page scrolls to it can change without D-501, so it is a question of its own (template, "Changing a decision").
- Meaning (English): The frame of a step stands 12 px from its element at the first place that lies whole in the window off its element and every zone kept clear — under it; in the phone layout stuck 8 px above the bottom of the window; above it; beside it at its right, then its left, level with its top — at least 8 px from the side edges of the window, else under or above it out of the window, else under it past the zones; when a step stands the page scrolls once so that the frame stands whole in the window, a step of a later moment only where less than half of its element is in the window or its frame has no room, and as little as it can.
- Meaning (Polish): Ramka kroku samouczka stoi 12 px od swojego elementu w pierwszym miejscu, które mieści ją całą w oknie poza elementem i każdą strefą do ominięcia — pod nim; w układzie telefonu przyklejona 8 px nad dolną krawędzią okna; nad nim; obok, z prawej, potem z lewej, na wysokości jego góry — co najmniej 8 px od bocznych krawędzi okna, a gdy żadne nie pasuje, pod nim albo nad nim poza oknem, a w ostateczności pod nim za strefami; gdy krok staje, strona przewija się raz tak, by ramka stała cała w oknie, a krok późniejszego momentu tylko wtedy, gdy w oknie stoi mniej niż połowa jego elementu albo ramka nie ma miejsca, i najmniej, jak się da.
- Pair of examples added, word for word (it holds the decision until Slice 28 gives the tests their lines `decision:` for D-536; the return step removes the part the tests then hold):

```
- **Verification:** an agent compares a change with the decision:
  - complies: a frame 12 px under its element where the window holds it there off every zone; a frame beside an element too tall for the frame under or above it in the window; a step of a later moment at a band of a discovery that stands in the window to more than half its height leaving the page where it stands
  - violates: a frame laid on the bar pinned to the bottom of the window or on the open menu „Konto”; a frame beside its element where the window holds it under the element; a step of a later moment that scrolls its element to the middle of the window while that element stands whole in it
```

- *Rationale* quotes the descriptions of commits e61fe235, 4f273830 and a63c18e7 and the comment at `laterScroll`, and says that why 12 px, 8 px and the stuck place before the place above are what they are is unknown; *Rejected* holds the scroll of a later step to the middle of the window (from commit a63c18e7) and `unknown` for the rest (template, "Recovered decisions").

Values taken from the code and the tests, and which of them are details rather than settled rules:

| Value in D-536 | Where read | Settled rule or detail |
|---|---|---|
| 12 px from the element (`GAP`) | `react-tutorial-step.tsx:60`; tests `tutorial-step.test.mjs:33-61`, `tutorial-step-place.test.mjs:20-37` | The code's comment takes it from the design mockup and the spacing step `--space-m`; no decision gives its reason. Written as the rule, reason unknown. |
| at least 8 px from an edge (`EDGE`) | `react-tutorial-step.tsx:61, 106-109, 142-145, 113`; test `tutorial-step.test.mjs:79-92` | As above, spacing step `--space-s`; reason unknown. Under and above, the code asks only that the frame lie inside the window vertically (`inWindow`, no 8 px margin top or bottom); the 8 px holds across for every place, and vertically for the place beside and the stuck place alone — D-536 says so. |
| order under, (phone: stuck), above, right, left | `placing` and `stepPlace`, `react-tutorial-step.tsx:126-128, 177-186` | Settled by the code. The handoff and the plan list "under, above, beside …; stuck in the phone layout"; the code puts the stuck place **before** the place above in the phone layout, and D-536 follows the code. No test holds stuck before above where both fit (the test at `tutorial-step.test.mjs:96-129` holds only stuck skipped where it lies on the element). |
| level with the element's top beside it, moved into the window | `besidePlace`, `:142-145`; test `tutorial-step-place.test.mjs:41-66` | Settled. |
| never beside it on a zone kept clear | `besidePlace` `clear(rect)`, `:159`; test `tutorial-step-place.test.mjs:54-65` | Settled. |
| the zones kept clear: the header, zones marked in it (open menu „Konto”), zones the screen gives | `zonesOf`, `:356-366`; tests `tutorial-step.test.mjs:729-761, 846-895` | Settled. |
| fallback under/above out of the window, then under past each zone | `stepPlace`, `:187-196`; tests `tutorial-step.test.mjs:133-207` | Detail of the code, held by tests; written because the tests hold it and the frame never covering its element rests on it. |
| `standingScroll`: least out of the window, then least above, then nearest the middle; else element's top below the fixed or stuck zones at the top | `:226-265`; tests `tutorial-step.test.mjs:211-247, 765-787, 899-929`, `tutorial-step-place.test.mjs:74-112` | The order of the keys is a detail of the code, with a reason quoted from commit 4f273830 for "least above"; the fallback of `freeTop` is a detail no test I read holds. |
| `laterScroll`: only where less than half of the element (or of the window for a taller element) is in the window or the frame has no room; then the nearest scroll | `:274-290`; tests `tutorial-step.test.mjs:792-842`, `tutorial-step-place.test.mjs:117-135` | The half is a detail of the code (the comment's example is 21 of 187 px); written as the rule, held by tests. |
| scrolls again only at another element | `useEffect` with `[element, later]`, `:531-541`; test `tutorial-step.test.mjs:765-787` | Settled. |

Left out of D-536 on purpose: the smooth scroll under the system's setting (held by D-04 and its test), the frame in the coordinates of the window (commit b4702131; a means, not a place), and the frame moving with its element at every scroll (D-529 holds it).

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (after writing, before commit) | 0 | `0 errors` |
| `python -B .the-way/elements/common/foundation_check.py` (before commit) | 0 | `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | `0 error, 0 warn, 134 info`; `guidelines/coding.md` gives only a size line |
| Positive control: D-536's *Verification* set to `none` in the working tree, `python -B .the-way/elements/common/foundation_check.py` | 1 | `D-536 is added or changed by this change and nothing holds it …`, `1 error` — the check sees the new decision, and the pair is what holds it; the file restored from a copy before the commit |
| `python -B .the-way/elements/common/foundation_check.py` (after both commits) | 0 | `0 errors` |

Not run: no test file (the entries change no code and no test); the gate (`npm test` without argument), as the method forbids.

## Own-work check

- Requirement most likely unmet: every value of D-536 taken from the code and the tests, never from memory or from the handoff's list. Check: each value of D-536 set against its line of `react-tutorial-step.tsx` and a test's written-out numbers (table above). Result: one disagreement with the handoff found — the phone layout's stuck place comes before the place above in the code — and D-536 follows the code; the 8 px vertical margin applies only beside and stuck, and D-536 is worded so.
- Requirement: the new decision is held by something, so the foundation check does not fail it. Check: the positive control above. Result: held by the pair.
- Walk of `walkthrough.md`: the change alters no behaviour a user sees; it writes one guideline rule and one decision, no code.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-526, D-527, D-530 read whole (the rest of the section `## Tutorial`), D-396 by its heading line alone, to check that no decision of the section states the place and to name the phone layout.
- `foundations/glossary.md`: the entries `step of the tutorial` and the headings `phone layout`, `computer layout`, to check the terms D-536 uses.
- `git log` of `src/browser/view/controls/react-tutorial-step.tsx` and the bodies of commits ef0042d3, 4f273830, a63c18e7, e61fe235, b4702131, 68f889c2: the template's "Recovered decisions" makes a commit's description the source to look at before writing `unknown`.
- `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/coding/template.md`, whole: `maintain-coding-guidelines` names them as where the cycle's author learns how to write a rule of the coding guidelines.
- `.the-way/elements/decisions/examples.md` and WAY-03 of the-way's log (its first lines), as step 1 of `way_of_working.md` gives.

## Working copies

`.runs/foundation-2/` held a copy of `foundations/decisions.md` for the positive control (`decisions.backup.md`) and the outputs of the checks (`fc-skip.txt`, `fc.txt`, `ci.txt`, `fc-control.txt`, `fc-after.txt`); the directory was removed before returning. Nothing remains.

## Other places that state what changed

- Search for the rule of row 2: from the root in Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -i -U 'operator-command|wspóln\w*\s+modu\w*\s+polece|shared\s+module\s+of\s+the\s+operator|existingFile'` and `git ls-files -z -- ':!.the-way' ':!src' ':!tests' | xargs -0 rg -n -i -U 'nowe\s+polecenie\s+operatora|new\s+command\s+of\s+the\s+operator|command\s+added\s+later|polecenie\s+dodane'`. Found: the imports of the module in `src/server/account-role.ts:8`, `src/server/account-block.ts:8`, `src/server/account-previous-save.ts:8`, `src/server/account-backup.ts:12`, its header comment `src/server/operator-command.ts:10-15` (agrees), and D-436 `foundations/decisions.md:3077, 3083-3084, 3087` (a command added later, agrees). No place states the opposite; nothing changed beyond the rule.
- Search for the rule of row 4 over the foundation and the guidelines (WAY-33): `git ls-files -z -- foundations | xargs -0 rg -n -i -U -o '.{0,120}(frame\s+of\s+a\s+step|frame\s+of\s+the\s+step|frame\s+of\s+its\s+step|12\s*px|kept\s+clear|keeps?\s+clear|stuck\s+to|standingScroll|laterScroll|its\s+frame|the\s+frame\s+stands).{0,120}'`, and the headings of the section `## Tutorial`. No decision states the place or the scroll. Places that touch it, outside the files of my *Change*, named and not changed:
  - D-501 *Verification*, `foundations/decisions.md:5857`: „lighting up its element in a hole of the dimming and standing beside it in the window, off its element and the zones it keeps clear” — describes the tests of the place as tests of D-501; once Slice 28 moves their lines `decision:` to D-536, this clause overstates what D-501's tests hold.
  - D-482 *Verification*, `foundations/decisions.md:14687`: „its frame off the open menu „Konto”” — the test at `tests/view/tutorial-step.test.mjs:846` cites D-482 for the frame off the menu, which D-536 now states; Slice 28 decides which decision that test holds.
  - `src/browser/view/controls/react-tutorial-step.tsx:54-59` and `:214-216` name the mockup `samouczek.html` as the source of 12 px, 8 px and the scroll to the middle; `tests/view/tutorial-step.test.mjs:24-26` and `tests/view/tutorial-step-place.test.mjs:4-5` do the same — Slice 28's goal covers the tests; the comments of the control are outside every slice I know of.
  - `guidelines/styleguide-browser-view.md`, rule „Hints of the tutorial” — Slice 28 refers it to D-536.
- Code taken over: none.

## Choices

- Row 2, *Decision* D-112 · D-430 · D-436 rather than `none`. The handoff asks for a rule that cites these decisions. `product-guidelines/template.md` gives `none` with a one-sentence reason to a rule that only says how to write code, and a row with *Goes to* `guidelines: coding` is the route for such a rule. I cited the decisions because D-430 and D-436 bind a command added later to their sentences and exit codes "so that its author does not choose the sentence anew", D-112 binds its connection to the same rules, and the module is where those sentences and codes are. Cost if wrong: the reviewer asks for `Decision: none` and a reason sentence, a two-line edit; the reason would then be the task's Need — a fix in one copy of the command had to reach the others separately (commits 48c0d52c, ec7004e1, fc94ef7e).
- Row 2, place of the rule: among the product's further rules, after `### Checking a document from outside`, the rule nearest in kind (shared code instead of copies). The way rejected: a sentence under `### Recording a failure`, which lists the commands — that rule is about failures, and the module also holds the reading of arguments.
- Row 4, a new decision rather than a change of D-501 (see above). The way rejected: a paragraph in D-501 — it would put a part that changes on its own into a decision about which controls exist, and push D-501 toward its word limit.
- Row 4, the order of places taken from the code (stuck before above in the phone layout), not from the handoff's list.
- Row 4, `Relations` adds `derives from D-529` beside D-501 and D-482: the frame out of the window that the player reaches by scrolling stands on D-529 keeping the scroll.
- Row 4, the pair of examples kept for now, as `elements/decisions/skill/SKILL.md` step 3 gives for a decision whose sentences a later slice's tests hold.

## Unread material

- `tests/view/tutorial-step.test.mjs`: read lines 1-260 and 700-959, and the rest by a search of its test names, `decision:` lines and numbers; lines 261-699 and 960-986 not read whole.
- `.runs/task-cycles/testy-karty-i-python/plan.md`: read the section *Foundation entries* (lines 1-17) and Slices 25-28 (lines 260-298), not the rest.
- `.the-way/product-guidelines/coding/` step files (`recognize.md`, `starting_set.md`, `trial_run.md`, `kinds.md`, `settle.md`, `task_document.md`, `hand_back.md`): not read; they lead the refinement, while the cycle's author writes from the two templates, which I read whole.
- `elements/common/decision_index.py`: not run; the decisions read were chosen from the handoff's neighbours and the search above, not from an index of a selection.

## Searches not found or unclear

- The handoff asks for the rule of row 2 "following its rules for a rule that cites its decision (D-112, D-430, D-436)", while `product-guidelines/template.md` gives a rule accepted as a row of the task's table with *Goes to* `guidelines: coding` the *Decision* `none`; unclear which applies — I cited the three decisions.
- The handoff's and the plan's list of the places of the frame ("under, above, beside at the right then the left; … stuck to the bottom of the window in the phone layout") does not give where the stuck place stands in the order; the code puts it before the place above, and no test holds that order where both fit.
- No source found for why the frame stands 12 px from its element and 8 px from an edge of the window, or why the phone layout sticks it before placing it above: the code names a design mockup outside the repository and the spacing steps, and the commit descriptions are silent; D-536 says `unknown`.
- No test found that holds the last fallback of `standingScroll` (the element's top scrolled below the zones fixed or stuck to the top of the window).
