# Report: correction 1 after the human's remarks on the request, task pierwsze-narzedzie

**Status:** done with concerns

Concerns:

1. For Minor 2 one binding sentence of D-387 is split in two, with no change of meaning: a line
   `decision:` can quote only from the start of a sentence, and the part that two of the named cases
   hold ended the sentence.
2. Two further cases, not named by the remark, quote the whole hatchet sentence of D-456 while they
   hold part of it; they are not changed (under "Defects left uncorrected").

The click on „Wytwórz”: the cause was found, the fix is small and made with a test that failed before
it. **The game before the change (base `f56b65ba`) shows the same fault.**

## Commits and files

Range `84e61445ec0faa578fd96f26bdf07ff4f4a40441..66ec8d4e647c54fc1343677a568ec024c9ede416`, branch
`task/pierwsze-narzedzie`.

- `ace74da3` fix: the window of a rule keeps the height it gave the rule list
- `796ff16b` test: Minor 1, 2 and 3 (D-387, D-456)
- `66ec8d4e` docs: the comment of `withCatalogItems`

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-window.tsx` | 22 | 9 |
| `tests/view/rule-window.test.mjs` | 52 | 0 |
| `foundations/decisions.md` | 2 | 2 |
| `tests/sim/gear-wear.test.mjs` | 30 | 0 |
| `tests/sim/hatchet-gathering.test.mjs` | 6 | 1 |
| `tests/sim/data.test.mjs` | 1 | 1 |
| `tests/sim/gear-state.test.mjs` | 1 | 1 |
| `tests/view/hatchet-time.test.mjs` | 1 | 1 |
| `tests/sim/saved-game.test.mjs` | 3 | 2 |

## The remarks, as made

| Remark | Made | How |
|---|---|---|
| „Napraw albo przepuść” 1, 2, 3 | no change | Orchestrator's answer 1; the sentence for the *Open questions* of the project plan is not written by this cycle |
| „Napraw albo przepuść” 4, the first click on „Wytwórz” | fixed | See "The click on „Wytwórz”" |
| Minor 1 | made | New case in `tests/sim/gear-wear.test.mjs`, „„Załóż — Toporek” puts the hatchet of the backpack into the first empty pocket, its numbers and wear going with the piece”: a bandage in pocket 1, a hatchet of 5 min / 31 uses / wear 3 in the backpack, the action run to its end; the piece stands in pocket 2 with its numbers and wear, the backpack holds none. D-456 *Verification* names it again in the clause `tests:` („„Załóż — Toporek” putting a hatchet of the backpack into a pocket”) |
| Minor 2, `data.test.mjs:1221`, `gear-state.test.mjs:83` | made | The line `decision:` quotes „The hatchet fits a pocket of the belt too” |
| Minor 2, `hatchet-gathering.test.mjs:157`, `hatchet-time.test.mjs:66` | made | D-387: „…stay as they are, as do „Obchód — Patyk” and the gathering of other resources.” became „…stay as they are. A hatchet leaves „Obchód — Patyk” and the gathering of other resources as they are.”; both lines quote the second sentence |
| Minor 3 | made | The case now reads the wear on the character of the map run that `restart` starts (`restarted.run.character.gearPieces.pocket1.wear`, 4), beside the team's character; D-145 stays as it was |
| Findings outside the task's scope 2 | made | The comment of `withCatalogItems` says that a backpack of a saved game holds every item of the data and the chest may hold any subset; its eight uses are all counts of a backpack |
| „Przepuść bez zadania”, „Przyjmujesz scalając 5–9”, the line on the review of the foundation | no change | |

## The click on „Wytwórz”

**Base.** A worktree of `f56b65ba` with `.the-way` at the pinned commit and `npm ci`, local start,
Chromium through `playwright-cli` 0.1.22, 1280 × 720, a made-up account, a composed state with three
gathering rules (`correction-1-compose.mjs`). `correction-1-click-probe.js`, two tries
(`correction-1-click-base.out`): on mouse down the page scrolls from `scrollY` 371 to 358 (second try
398 to 385), the cell moves from top 549 to 562, and the verb is not picked.

**Cause, verified.** `useCoverBelow` in `src/browser/view/rule-window.tsx` (unchanged by the task
before this correction) ran after every drawing of the window: it took away the `min-height` it had
given the rule list, read the boxes, and set it again. At that reading the browser lays out a page
that is shorter by what stands under the list (13 px here), and clamps a page scrolled to its end;
the height comes back, the scroll does not. The press of the mouse on a cell gives it the focus, the
window records the cell the keyboard stands on and is drawn anew, so the cell moves from under the
pointer. `correction-1-mechanism-probe.js` on the base does only that removal, reading and restoring:
`scrollY` 425 to 412, page height 1145 to 1132 and back to 1145, `scrollY` stays 412
(`correction-1-mechanism-base.out`). A second click works because the cell already holds the cursor
and the window is not drawn anew.

**Fix.** The list, once grown, follows the lower edge of the window and gets its own height back only
when the window leaves it (an effect for unmounting, and a release when the window stands in another
list or in none). No layout and no shared control changes.

**After the fix** (`correction-1-click-head.out`, the same probe and state): `scrollY` and the cell
stay put on mouse down, and one click picks „Wytwórz”, in both tries.

Text for the request, in the task's language: „Pierwsze kliknięcie „Wytwórz”: błąd jest też w grze
sprzed zmiany (f56b65ba). Okno reguły przy każdym przerysowaniu na chwilę zabierało liście reguł
wysokość, którą jej dało, więc przeglądarka podciągała stronę przewiniętą do końca o 13 px spod
kursora. Poprawione, z testem.”

## Checks

Failing runs first (an assertion failing for the expected reason):

- `npm test -- tests/view/rule-window.test.mjs` before the fix, first form of the new case: exit 1,
  10 pass, 1 fail, `expected ["600px"], got ["","600px"]`.
- The final form of the case (its list box then follows its minimum, as a browser lays it out), with
  `rule-window.tsx` put back to `84e61445` for the run: exit 1, the same message.
- The final form with the clause `|| list.style.minHeight !== ""` removed from the fix: exit 1,
  `expected "500px", got "600px"`. The file was restored after both runs.

Final runs, one at a time:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11/11 |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 60/60 |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 | 82/82 |
| `npm test -- tests/sim/gear-wear.test.mjs` | 0 | 18/18 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 63/63 |
| `npm test -- tests/sim/gear-state.test.mjs` | 0 | 13/13 |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 15/15 |
| `npm test -- tests/view/hatchet-time.test.mjs` | 0 | 4/4 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 63/63 |
| `python -B .the-way/elements/common/foundation_check.py` (before the commits and at `66ec8d4e`) | 0 | 0 errors |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed code and test files | 0 | |
| `npx --no-install eslint` on the same files | 0 | |

The runs of `program-panel` and `rule-editor` stood on the fixed code before a rewording of the doc
comment of `useCoverBelow` and before the last form of the new view case. One Prettier check of
`tests/view/rule-window.test.mjs` failed (exit 1) after that last form was written; `--write` laid it
out, and check and test passed after it.

Not run: the whole suite (handoff); `tests/quality/test_function_and_file_size.py` (no changed source
file is near a limit); the mutation tool (no source of `simulation` changed); `check_instructions.py`
(no instruction file changed); the other tests of the repository. No test failed and then passed on a
rerun of the same code.

## Own-work check

Requirement most likely unmet: the list, which the fix no longer shrinks at each drawing, must still
follow a window that ends higher and get its own height back when the window goes. Checks: the last
assertion of the new case (seen failing on the broken clause, above), the existing case of the close
(`minHeight` empty after „✕”), and the walk below, cases 2 to 4 and 6.

## Walk

Windows 11, Chromium through `playwright-cli` 0.1.22, `npm run local` over `https://127.0.0.1:<port>`,
a made-up account at `example.test`, the composed state of `correction-1-compose.mjs`.

| Case | By what | Verdict |
|---|---|---|
| 1. The first click on „Wytwórz” with the page at its end picks it | Programy, 1280 × 720, window of a new rule | pass |
| 2. „Toporek” as its target by one click; the list as tall as the window | the same | pass: list bottom and window bottom both 790 |
| 3. „✕” gives the list its own height back | the same | pass: `min-height` empty, page 720 |
| 4. A window under the first row, under the last, a window of a group, Escape | Programy | pass: list bottom at the window's (618, 778, 568); empty after Escape |
| 5. One tap on „Wytwórz”; close | Programy, 360 × 740 with touch | pass; the page was not at its end there, so this shows no fault removed |
| 6. A window of the last rule during a running map run, the page at its end, game minutes 21 to 25 | map run screen, 360 × 740 with touch | pass: `scrollY` 2013 at every reading, the list down to the window; after close the page as before it |
| 7. Side observation | console | 401 of the account request before sign-in and 404 of the favicon only |

What I did not check: the screen of a map run in the computer layout; a real finger or a browser
other than Chromium; whether the base moves the page at each game minute of a running map run (by the
cause it would where the page is at its end; a guess, not observed). The member `duringRun` of
`correction-1-walk-phone.out` read the hidden list of Programy, a fault of my script;
`correction-1-walk-run.out` replaces it. Two first runs of walk scripts stopped on faults of the
scripts (a click on a row under the window, which is out of reach by D-288; a locator of the row of a
map).

Errors outside the task's scope: none seen. Requirements left to a later slice: none.

Screenshot (looked at; made-up account only), branch `loop2/pierwsze-narzedzie` of
`github.com/mariusznazar/screenshots`:

![The window of a rule on Programy with „Wytwórz — Toporek” chosen, the list reaching down to the window](https://github.com/mariusznazar/screenshots/blob/8b0a00371bb42d2b22ab834a2dbb1c8542091506/loop2/pierwsze-narzedzie/okno-reguly-wytworz.png?raw=true)

## Foundation entries written

Both marked `the cycle's`; no pair of examples added; no meaning changed.

- **D-387** (binding sentence split). EN: A hatchet leaves „Obchód — Patyk” and the gathering of
  other resources as they are, now said in a sentence of its own. PL: Toporek zostawia „Obchód —
  Patyk” i zbieranie innych zasobów bez zmian, co stoi teraz w osobnym zdaniu.
- **D-456** (*Verification*). EN: A test holds that „Załóż — Toporek” puts a hatchet of the backpack
  into a pocket. PL: Test trzyma to, że „Załóż — Toporek” wkłada toporek z plecaka do kieszeni.

Tests with lines `decision:` that this correction adds or alters, for the request (WAY-03 of the-way):

- `tests/sim/gear-wear.test.mjs`, the new case of „Załóż — Toporek” (D-456, D-458, D-471);
- `tests/sim/data.test.mjs`, „each item of the data fits the one place D-456 gives it…” (line shortened);
- `tests/sim/gear-state.test.mjs`, „the items the data give each place fit its slots…” (line shortened);
- `tests/sim/hatchet-gathering.test.mjs`, „the minutes of a patrol and of a gathering of another
  resource stay as they are with a toporek” (line quotes the new sentence) and „a toporek worn by a
  gathering of a manual map run stands worn…” (one assertion added);
- `tests/view/hatchet-time.test.mjs`, „„Zbierz — Jagoda”, the bare „Zbierz” and „Obchód — Patyk” read
  as today…” (line quotes the new sentence).

No expected value of an existing assertion changed.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The grown list keeps a minimum height and follows the window's lower edge | restoring the scroll after the measurement (patches the symptom, and the page still jumps in between); no new drawing at the focus a mouse gives (any other drawing, such as one after a game minute, takes the height away too) | the change of one function and its case |
| D-387: the part about the patrol and other resources in a sentence of its own | the whole sentence left quoted with a plain comment naming the part (does not do what the remark asks) | one sentence and two lines `decision:` put back |
| The new case carries a line of D-471 beside D-456 and D-458, since it reads the wear going with the piece | D-456 and D-458 alone | a line dropped |
| Minor 3: an assertion added, the one on the team's character kept | rewording D-145 | one assertion |

No adaptation of a name or path; no invariant test changed.

## Other places that state what changed

- Searched the repository outside `.the-way` for „as do „Obchód — Patyk”” and „The hatchet fits a
  pocket of the belt too”: the entries in `foundations/decisions.md` and the quotations in
  `data.test.mjs`, `gear-state.test.mjs`, `hatchet-gathering.test.mjs`, `hatchet-time.test.mjs`
  (changed) and `tests/sim/hatchet.test.mjs:57`, `:95` (named below).
- Searched `foundations/`, `guidelines/`, `.claude/` and `.agents/` for `D-387`: the heading of the
  entry alone; no entry derives from it or names it.
- Searched for „chest of the saved game” and „backpack or a chest”: nothing left saying the old claim.
- What states the growing of the list: the comment above `.rule-list-panel .rule-panel` in
  `src/browser/program-panel.css`, the rule „The window of a rule and of a rule group” of
  `guidelines/styleguide-browser-view.md` and the *Verification* of D-288 say that the list grows to
  hold the window, which stays true; unchanged. The doc comment of `useCoverBelow` changed.

## Defects left uncorrected

- `tests/sim/hatchet.test.mjs:57` and `:95`: each quotes the whole hatchet sentence of D-456 in its
  line `decision:`, while the case at `:57` holds of it only that the toporek is no weapon, and the
  case at `:95` the fit of a pocket and that no strike takes it; the part on the strike and the shield
  beside a hatchet is held by no test, as D-456 *Verification* says. The fault of Minor 2 in two
  places the remark does not name.

## Reaches beyond the dispatch

- D-288 whole: the decision of the rule window, to see that the fix goes against no sentence of it.
- D-387 (heading to *Rejected*): the sentence Minor 2 touches.
- `src/browser/view/rule-window.tsx`, `rule-panel.tsx`, parts of `program-panel.tsx`,
  `program-panel.css`, `styles.css` (the pick cell), `sim/game.ts` (`restart`);
  `tests/view/rule-window.test.mjs`; rows of `guidelines/styleguide-browser-view.md` by search.
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`, `task-cycle/skill/foundation_step.md`;
  of the decisions' element `skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`,
  `examples.md`, `common/rules.md`, `common/way_of_working.md`, WAY-03 of the-way; the docstring of
  `task-cycle/remarks_check.py`.
- Rules a hook of this computer gave before a script and a commit: a private rule file of the author,
  a private rule file of the author of the author's private notes.

## Working copies

All in or from `.runs/correction-1/` of the task's worktree, removed with the directory:

- the worktree of the base at `.runs/correction-1/base` (`.the-way` populated, `npm ci`), removed
  with `git worktree remove --force`, then `git worktree prune`;
- the clone of the screenshots repository at `.runs/correction-1/screenshots`;
- probes, logs, a copy of `rule-window.tsx` for the failing runs.
- `.playwright-cli/` at the worktree root, absent before: removed. The browser session `pnc1`:
  closed. Both local starts: stopped with `npm run local:stop`; the database of the second under
  `.runs/local-start/` is the product's own file.

Kept beside this report: `correction-1-compose.mjs` (run from the root of a built checkout, from a
directory under its `.runs/`), `correction-1-click-probe.js`, `-mechanism-probe.js`,
`-walk-programs.js`, `-walk-phone.js` (the password taken out), `-walk-run.js` (each run with
`playwright-cli run-code --filename <file>` on a signed-in page; the phone ones with
`.playwright/cli.phone.config.json`), and their outputs `correction-1-click-base.out`,
`-click-head.out`, `-mechanism-base.out`, `-walk-programs.out`, `-walk-phone.out`, `-walk-run.out`.

## Unread material

- `task.md`: not read; the correction reads the remarks.
- `review-whole-report.md`, which the handoff allows for Minor 16 and the findings outside the scope:
  read only its Minor findings 5 to 16, "Out of scope", "Declined to judge" and the start of
  "Against the task".

## Searches not found or unclear

- The decisions' template gives a line `decision:` no way to quote a part that does not open a
  sentence; for the part of D-387 that ended its sentence I made it a sentence of its own.
- `task-cycle/change/SKILL.md` section 6 says that a correction reports no walk, while the handoff
  asks for the walk where the correction fixes what a user sees; I followed the handoff.
