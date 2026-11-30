# correction-1a — report (correction 1, part 1: the Polish plural of a unit after a number, remark 2(a))

**Status:** done

Worktree `the task's worktree`, branch `task/czary-maga`, base `1a21bc9aaad7f34541f1293502fb78ae4f8cb15d` (confirmed by `git rev-parse HEAD` at the start).

## Commits

- `59443b20b2f4dd7d838650aecd22b3399d962284` — `fix: :pencil2: a unit after a number in the preview of a branch takes its Polish form by the value …` (author address `mariusznn@gmail.com`, as the repo's account rule gives).

## The remark, as made, and how it was met

Remark 2(a): „teraz 4 ciosów” — fix at its source: the display of the unit after a number for every branch (1 cios, 2–4 ciosy, 5+ ciosów, and the same for the other units), with a test.

How: the unit of a branch preview is no longer one constant for every number. It is either one string (a unit that does not inflect) or its three Polish forms `{ one, few, many }`, and the view picks the form by the value shown, with the game's existing rule of the forms of a count (`countedName` of `src/browser/view/counted-name.ts`, D-363: 1 → one; 2–4 except 12–14, and 22–24, 32–34… → few; the rest, 0 included → many). Both screens write the value through the one function `rankValue`, so Postać („teraz → po kupnie”) and Wiedza (the line of steps) both change at the source.

### Every unit of the data, and what became of it

| Branch(es) | Unit before | Unit now | Why |
|---|---|---|---|
| Wprawne oko | `%` | `%` | does not inflect |
| Pełna garść, Szersze wyczucie | `szt.` | `szt.` | abbreviation |
| Oszczędne dorzucanie, Zgrabna konstrukcja, Szybka ręka, Wprawny krok, Długi krok, Szybki posiłek, Wprawna dłoń, Dłuższa otulina | `min` | `min` | abbreviation |
| Mocniejszy zwój | `zdrowia` | `zdrowia` | genitive of a mass noun („25 zdrowia”), the same at every number |
| Szybkie gojenie | `zdrowia na minutę` | same | genitive, and its values are fractions (0,05) |
| Sprawne ręce | `min skrócenia` | same | abbreviation plus a genitive |
| Tańsza otulina | `energii natury` | same | genitive; the data and the player read „25 energii natury” as „energy of nature” |
| Mocniejszy cios, Mocniejsza iskra, Cięższy kop, Zwinny odskok | `obrażeń` | `{ obrażenie, obrażenia, obrażeń }` (one constant `DAMAGE_UNIT`) | inflects: Cięższy kop shows 3 and 4 (**3 obrażenia**, **4 obrażenia**, 5 obrażeń) |
| Mocne wiązanie | `dodatkowych ciosów` | `{ dodatkowy cios, dodatkowe ciosy, dodatkowych ciosów }` | inflects; today's values 0, 5, 10, 15 all take the many form, so the screen text does not change |
| Dalsze wyczucie | `kroki` | `{ krok, kroki, kroków }` | inflects; today 2, 3, 4 take the few form (the text does not change), a fifth step would read „5 kroków” |
| Głębsza odnowa | `ciosów` | `{ cios, ciosy, ciosów }` (one constant `BLOW_UNIT`) | inflects: **4 ciosy**, 6 ciosów, 8 ciosów, 10 ciosów |

What changes on a screen today (the only values that reach the few form among the many-form units): „Cięższy kop” „teraz 4 obrażeń” → „teraz 4 obrażenia” and „3 obrażeń” → „3 obrażenia” (rank 0, both screens); „Głębsza odnowa” „4 ciosów” → „4 ciosy” (both screens). Every other text is unchanged.

## Files changed

| File | Added / removed | What |
|---|---|---|
| `src/browser/sim/data/skills.ts` | +46 / −11 (57 lines changed) | type `UnitForms`; `BranchDef.preview.unit: string \| UnitForms`; constants `DAMAGE_UNIT`, `BLOW_UNIT`; the forms of the six inflecting units |
| `src/browser/view/character-skills.ts` | +11 / −3 | `rankValue` picks the form by the value after the floor (`countedName`), keeps a one-string unit as it is |
| `tests/view/character-skills.test.mjs` | +75 / −1 | two new tests (the helper by the rule; Postać text) and the changed expectation „teraz 4 obrażenia” |
| `tests/view/character-screen.test.mjs` | +38 / 0 | a case on the rendered screen Postać |
| `tests/view/knowledge-screen.test.mjs` | +27 / 0 | a case on the rendered screen Wiedza (prettier-formatted) |
| `tests/view/knowledge-lines.test.mjs` | +8 / 0 | „Cięższy kop” in the line of steps |
| `tests/view/spell-trees.test.mjs` | +2 / −2 | „Głębsza odnowa” „4 ciosów” → „4 ciosy” in the Postać text and the line of steps |
| `tests/sim/spells-data.test.mjs` | +31 / −3 | the expected previews of the new branches in forms; a data test that a unit with forms has whole numbers and three non-empty forms (7 such branches) |

No new test file, so `tap.testFiles` of `stryker.config.json` is untouched.

## Choices, with the way rejected and the cost if wrong

1. **Shape of the data:** a union `string | UnitForms` — the forms stay in the data file (D-18, `coding-content-data.md`: content stands in the data files), and a unit that does not inflect stays one string, as it was. Rejected: (a) always three forms, identical strings for `min`, `szt.`, `%` — 3× the text and the risk of three forms drifting apart; (b) a table in the view keyed by the unit string — breaks D-18 (the game's content in view code); (c) a `unit` of a function — data stay plain. Cost if wrong: the type of `unit` widens by one case; a later branch whose unit inflects only needs its forms in the data.
2. **Shape of the helper:** no new helper. `rankValue` already is the one place both screens write a value with its unit, and `countedName` already is the game's one rule of the Polish forms (D-363, shared by the counters of Wiedza, the prices and the weapon words of `gear-lines.ts`, which already writes „obrażenie / obrażenia / obrażeń” inline). Rejected: a second rule in `character-skills.ts`; moving the rule into the sim (the sim does not write sentences for the screens). Cost if wrong: none known.
3. **Fractions:** the forms hold for whole values only (Polish takes the genitive singular for a fraction: „0,5 cios**u**”). The one fractional preview, „Szybkie gojenie”, keeps a one-string genitive unit, and the data test fails a unit with forms beside a fractional base or step. A future branch of a fractional value with an inflecting unit needs its own decision of the wording.
4. **Order:** the data change came first (the tests then fail at the view with `[object Object]`, not at the old text), the view second. See the red run below.
5. **The decision lines of the new tests:** the new tests carry no `decision:` line: no decision records the rule of the unit yet (the return step writes it; see below), and a line that quotes a sentence of another decision would claim a sentence the test does not hold. The expected values are written out by hand from the Polish rule, not computed.

## Checks

| Check | Command | Exit |
|---|---|---|
| Red run, before the view change (view file stashed, built) | `npm run build`, then `node scripts/test-node-file.mjs tests/view/character-skills.test.mjs` | build 0; test **1** — failing at the assertions, e.g. `actual: '0 [object Object]'`, `expected: '0 ciosów'` and `teraz 3 [object Object]`, `expected 'teraz 3 obrażenia'` (log `.runs/corr-1a/red.log`, kept) |
| Build with the change | `npm run build` | 0 |
| The tests of the touched code, each | `node scripts/test-node-file.mjs <file>` for `tests/view/character-skills.test.mjs`, `spell-trees.test.mjs`, `knowledge-lines.test.mjs`, `knowledge-screen.test.mjs`, `character-screen.test.mjs`, `tests/sim/spells-data.test.mjs`, `tests/sim/tending.test.mjs`, `tests/view/counted-name.test.mjs` | all 0 (`knowledge-screen` rerun after prettier: 0) |
| ESLint of the changed files | `npx eslint <the changed source and test files>` | 0 |
| Prettier of the changed files | `npx prettier --check …` | clean after `--write` of `knowledge-screen.test.mjs` |
| Foundation check (after `git add`) | `python -B .the-way/elements/common/foundation_check.py` | 0 |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 — `0 error, 0 warn, 118 info` |
| Rule of size | `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 (2 tests OK) |
| Full gate | not run, as the handoff and `SKILL.md` say |
| `test_mutation_test_selection.py` | not run: no new test file under `tests/sim/` |

## Own-work check

- Requirement most likely missed: a branch whose unit still reads in one form at a number where the Polish rule asks another — in particular `Szybkie gojenie`/`Mocniejszy zwój` (the units left as strings) and the units that reach 2–4 only on one screen. Check: every unit of `BRANCHES` was listed (table above) and the two screens' output of every branch read in the running game, below.
- Mutations thought through: `countedName` always `many` (caught by the edges 1, 2, 4, 22 in the helper test and by „4 ciosy”, „3 obrażenia” on both screens); the form picked from the rank, not the value (caught by the case `base 0, step 1, rank 22`); the form picked before the floor (caught by the two floor cases); a string unit passed through `countedName` (caught by the „min”/„energii natury” cases); the few-form rule applied to 12–14 (caught by 12, 14); a unit with forms beside a fractional value (caught by the data test).
- **Screen check in the running game** (`ui_check.md`, `loop2-play`): `npm run local` at `https://127.0.0.1:51048`, an account `agent@example.test` made through the login card, a state composed with the simulation's own functions (trees Kopanie, Rzucanie czaru Odnowa, Wyczucie, Walka bronią jednoręczną, Wytwarzanie prostych narzędzi known, practice paid) and sent by the ordinary save request, Chromium by Playwright CLI at 1280 × 720. Read from the page: Postać — „Cięższy kop 0/2 … teraz 3 obrażenia → po kupnie 4 obrażenia”, „Mocniejszy cios 0/4 … teraz 6 obrażeń → po kupnie 8 obrażeń”, „Mocne wiązanie … teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów”, „Dalsze wyczucie … teraz 2 kroki → po kupnie 3 kroki”, „Szersze wyczucie … teraz 1 szt. → po kupnie 2 szt.”, „Głębsza odnowa … teraz 4 ciosy → po kupnie 6 ciosów”; Wiedza — „bez gałęzi 3 obrażenia ; I 4 obrażenia ; II 5 obrażeń” (Cięższy kop), „bez gałęzi 4 ciosy ; I 6 ciosów ; II 8 ciosów ; III 10 ciosów” (Głębsza odnowa), „2 kroki ; 3 kroki ; 4 kroki”. A screenshot of Wiedza was looked at (the line of steps is laid out as before, the longer words of „obrażenia” cross no frame). Console: no line beginning `uncaught` or `saved-game-load`. Not checked: the phone layout (a text of the same length class, no layout rule changed), Postać by a screenshot (read by the page text). **No screenshot is shown to the human**: the change is one word form, the text read above is the evidence; none was pushed to `mariusznazar/screenshots`.
- The report is of a correction: no walk of `walkthrough.md` (SKILL.md section 6).

## Sentences of decisions that this change makes untrue or incomplete (for the return step; I wrote no decision)

None is made untrue. Incomplete, each of the same kind: nothing yet says that a unit after a number inflects.

1. **D-416**, `foundations/decisions.md:4849` — the sentence „The counters of the screen decline by the number, as in loop: „1 poznana rzecz”, … „1 stopień”, „3 stopnie”.” names only the counters. The values of the line of steps now decline too („3 obrażenia”, „5 obrażeń”, „4 ciosy”); the paragraph of the line of steps („the value with no step … and each step in turn with the value it gives”) and the Verification clause „the counters declining by their number” do not say it.
2. **D-199**, `foundations/decisions.md:7653` — „a numerical branch also gives „teraz {wartość} → po kupnie {wartość} · cena {cena}””: `{wartość}` is now the number with its unit in the form the number takes (Polish forms: one, 2–4 except 12–14, the rest); the sentence and the Verification clause „„teraz → po kupnie · cena” for a numerical branch” leave this unsaid.
3. **D-379**, `foundations/decisions.md:7775` — „the nine branches of the spell trees with their names, prices, descriptions, units and previews … standing in the data”: still true, but „units” is now one string or three forms in the data for a unit that inflects; `Verification` could name the test `a preview whose unit has the forms of a count holds whole numbers …` (`tests/sim/spells-data.test.mjs`).
4. **D-363** (where the player reads what an action costs, `foundations/decisions.md:10651`) names the rule of the forms of a count for prices; the same rule now also writes the units of the branches. Not made untrue; the return step may widen the sentence or give the unit its own decision.
5. The task's Q8 point 3 (`.runs/task-cycles/czary-maga/task.md` ~line 137, „jedna stała na gałąź, jak dziś”) and its weak-point note about „4 ciosów” are the task's text, not a decision; they are superseded by this correction (remark 2(a)).

`guidelines/styleguide-browser-view.md` (Wiedza, Postać) holds no sentence about the unit, so it needs no change; the mention of `rankValue` in `guidelines/coding-browser-module.md` is not made (it names `branchText`, which is unchanged).

## Reaches beyond the dispatch

- `src/browser/view/counted-name.ts` and `tests/view/counted-name.test.mjs` (to see the one rule of the forms and its existing edges), `src/browser/view/gear-lines.ts` via grep (precedent of the inline forms of „obrażenie”), `src/browser/sim/data/actions.ts` via grep (`NATURE_ENERGY_NAME`): to choose the shape.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs` (for the screen check) — the handoff pointed to `ui_check.md`; the skill is named by the repository's own AGENTS.md.
- `foundations/decisions.md` D-363 header only, via grep, for the list above.

## Working copies

- `.runs/corr-1a/` (my directory): `compose.mjs` (the state of the screen check), `red.log`, `build-before.log`, `build.log`, per-test logs, `foundation.log`, `instr.log`, `size.log`, `local.log`. Kept in `.runs/corr-1a/` as evidence (ignored by git); the screenshots and `state.json` there were removed.
- `.playwright-cli/` in the worktree (the CLI's working files and `send-state.js`, `read-postac.js`, `read-wiedza.js`): removed with `rm -rf`. The browser session was closed (`playwright-cli close`) and the start stopped (`npm run local:stop`, „Local starts stopped: 1”).
- No git worktree and no clone made.

## Unread material

- `guidelines/coding.md`: read whole up to the line 400 of 416 (the rest is the `Where in code` list); `guidelines/testing.md`: **not read** (509 lines) — the tests added follow the neighbours in each file, and no rule of it was needed (the handoff names it; I read its decisions' effect through the neighbouring tests only); `guidelines/styleguide-browser-view.md`: read the sections „The screen Wiedza” and „The screen Postać” whole (lines 1127–1336), not the other sections; D-199, D-416, D-379 read whole; D-363 not read (only its heading and the use of its rule); `task.md` lines 125–145 read, not exactly 133–141 alone.

## Searches not found or unclear

- None found missing. Unclear: the handoff says `tests/view/spell-trees.test.mjs` „follow” — it held two expectations („4 ciosów”) that changed and no other; no test of another file pinned a changed text except `tests/view/character-skills.test.mjs` (Cięższy kop).
