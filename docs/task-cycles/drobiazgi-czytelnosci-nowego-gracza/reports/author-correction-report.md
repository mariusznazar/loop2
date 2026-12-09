# Report of correction 1 — task `drobiazgi-czytelnosci-nowego-gracza`

**Status: done.** Head corrected from `21b2ba7a`; commits `1aeee49d` (Enter in the name field) and `81eb1dee` (the rule for a value left to the agent). Nothing pushed, nothing uncommitted. Item 1 of the remarks and the findings "let through" ask for no work; "You accept by merging 3–7: accepted" asks for none.

## Remark 2, first bullet: Enter in the name field

**Done.**
- Code: `src/browser/view/program-list.tsx` (Programy) and `src/browser/view/program-panel.tsx` (the screen of a map run; one block serves "Zmień nazwę" and "Zapisz jako nowy program") — the block `program-name` handles `keydown`: Enter in the input does what "Zapisz" does (`preventDefault`, then the same save act, so the name rule refuses what it refuses for "Zapisz"); Enter on the button is left to the browser's own click.
- Tests (by the requirement "a player who types a name and presses Enter must not see nothing happen"): `tests/view/program-list.test.mjs` "Enter in the name field hands the name to the page as Zapisz does, and hands nothing on for a name the rule refuses"; `tests/view/program-panel.test.mjs` "Enter in the name field saves the name as Zapisz does, for „Zmień nazwę” and for „Zapisz jako nowy program”, and saves no name the rule refuses". **Failing run before the code:** `node --test tests/view/program-list.test.mjs tests/view/program-panel.test.mjs` exit 1, the two tests failing; after the code exit 0 (87 pass).
- Foundation: no entry or styleguide rule said what Enter does in a name field of a program (searched, see below), so nothing is contradicted and no question arises. I wrote the rule as a new paragraph of D-169 ("In the name field of a program, on Programy and on the screen of a map run, Enter saves the name as „Zapisz” does, and a name the rule refuses is refused by Enter as by „Zapisz”."), its *Verification* clause `tests:` and one sentence of its *Rationale*. Mark: `the cycle's` (the human's remark is the source; no row of the task carries it); its *Rejected* is left as it stood. Both tests carry the line `decision:` quoting it.

**Every name field checked, and the result:**

| Field | Where | Enter before | Now |
|---|---|---|---|
| "Nazwa programu" | the screen of a map run, after "Zmień nazwę" and after "Zapisz jako nowy program" (one component, `program-naming.ts` + `RunHead`) | did nothing | saves, as "Zapisz"; refused names refused (fixed, test) |
| "Nazwa programu" | Programy, after "Zmień nazwę" (`program-list.tsx`) | did nothing | saves, as "Zapisz" (fixed, test) |
| "Imię nowej postaci" | Siedziba, `team-cards.tsx` | `keydown` Enter submits (D-52, styleguide) | unchanged |
| "Nazwa grupy" | the window of a rule group, `rule-panel.tsx` | Enter commits the name and moves to the condition | unchanged |
| the forms of the login card (address, passwords) | `account-card.tsx` | `<form onSubmit>` | unchanged; not names |
| number fields (rule, trip plan) | `react-number-field.tsx` | Enter confirms | unchanged; not names |
| the search field of the catalogue of maps | `map-catalog.tsx` | no commit; it filters as typed | unchanged; not a name |

No other field of the game takes a name (`rg` over `src/browser/view` for `ReactTextField`, `<input`, `<form`, `onKeyDown`).

**Walk (Chromium, `playwright-cli` 0.1.22, `npm run local`, computer layout):** on Programy "Zmień nazwę", an empty name plus Enter stays open (refused), "Obóz" plus Enter closes the field and renames; on the screen of a map run, with an edited copy, "Zapisz jako nowy program", "Z Enterem" plus Enter closes the field and the list shows "Z Enterem" and "Obóz". Real keys, not jsdom (which does not prove Enter, D-88). No screenshot was made for the request; the browser was closed and the start stopped (`npm run local:stop`, "Local starts stopped: 1").

## Remark 2, second bullet: the rule for a value left to the agent

**Done.** The rule stands in one place, the closing paragraph of "Every value with its source" in `guidelines/styleguide-browser-view.md`, with one added sentence: "Agent bez człowieka wybiera wartość tylko tam, gdzie przyjęty tekst zadania zostawia mu tę wartość, i nazywa ją w prośbie o scalenie; w każdym innym przypadku nazywa brakującą albo zmienianą wartość w prośbie i jej nie wybiera." `src/browser/AGENTS.md` (last paragraph) now says that a value the token file does not hold yet, or a changed one, enters only with its source settled as that rule gives, "and that rule also says what an agent without a human does", and no longer repeats the instruction "name … in your report instead of choosing one". The rest of the rule (the sources, the list of kinds) is untouched; I read both files whole. The remark names the request, where the cycle's earlier text said report: the rule now says request.

## Checks (command, exit code)

`npm run typecheck` 0; `npx eslint` on the four changed code and test files 0; `npx prettier --check` on them 0; `node tests/quality/eslint-size-rules.mjs` 0; `node --test tests/view/*.test.mjs` 0 (2215 pass); `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` 0 (0 error, 0 warn; the file is checked: 263 words, 9 lines). Not run: `npm test`, the sim and Python tests (no change of theirs).

## Own-work check

The requirement most likely unmet: "Enter must not double-fire or move focus oddly". The handler acts only when the target is the input, so Enter on the "Zapisz" button gives one click, not two; the tests hold the three outcomes (refused, accepted, focus back to "Zmień nazwę"), and the walk read the field closing after one Enter on both screens.

## Unread material

None named by the handoff left unread; I did not read the review reports or other records.

## Searches not found or unclear

None: the search for an entry saying how a name field is confirmed ("Zapisz", "Zmień nazwę", "Enter", "Nazwa programu", "name field") found D-52 and the styleguide line on the new character's field (Enter founds a character), the Enter sentences of the rule's fields (D-306, number) and nothing about the program name field.

## Other places that state what changed

Searched `foundations`, `guidelines`, `AGENTS.md`, `src/browser/AGENTS.md`, `.claude` for "instead of choosing", "missing or changed value", "zostawia agentowi", "Enter" with a name or "Zapisz", and the name fields; the only other place of the first rule is the styleguide's list of kinds (it says what the task may leave to the agent, not what an agent does without a human; left as it is). The decision records and the comments of the changed files state nothing of Enter that the change made untrue.

## Defects left uncorrected

None met.

## Working copies

`.runs/author/` and `.playwright-cli/` (the logs, a script for the walk, commit messages) removed by their full paths before returning.
