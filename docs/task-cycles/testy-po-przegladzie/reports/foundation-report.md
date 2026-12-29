# Report: Foundation entries (rows 1, 2, 4, 5, 8 to 14)

**Status:** done with concerns

## Commits and files

- `8678f942d` docs: :memo: record the foundation entries of the test gaps after the review
- `386ba0e7e` docs: :memo: keep the cost of the rejected Windows run as the task gives it
- `ecce0ee51` docs: :memo: say in the README what checks the Windows paths
- Against `e78eadf3c`: `foundations/decisions.md` +17 -17, `foundations/invariants.md` +7 -7, `README.md` +2 -2 (changed outside my Change, sent back by the orchestrator). Not pushed.

## Entries

### D-29, mark `row 1` (Foundation entries, row 1)
- EN: ESLint also checks the JavaScript of the skill `loop2-scene-art` in both copies.
- PL: ESLint sprawdza też skrypty JavaScript skilla `loop2-scene-art` w obu kopiach.
- *Rationale* gains the reason for these scripts; *Rejected* no longer gives them as a reason against widening and gains the way not chosen of *Questions to settle* 1.

### D-425, mark `row 2` (Foundation entries, row 2)
- EN: The size limits cover the five agent-workflow directories D-29 names.
- PL: Limit rozmiaru obejmuje pięć katalogów agent-workflow, które nazywa D-29.
- *Rejected* gains the way not chosen of *Questions to settle* 1.

### D-413, mark `row 4` (Foundation entries, row 4)
- EN: GitHub on Linux is the final check, a full run on Windows is not required and may be absent for many changes, and Windows paths are checked only by single local tests and the work itself.
- PL: Końcowym sprawdzeniem jest GitHub na Linuksie, pełny przebieg na Windowsie nie jest wymagany i może go nie być przez wiele zmian, a ścieżki Windowsa sprawdzają tylko pojedyncze testy uruchamiane lokalnie i sama praca na tym komputerze.
- Binding sentences unchanged; the change is in *Rationale* and *Rejected*.

### D-422, mark `row 5` (Foundation entries, row 5)
- EN: The test checks the call of `destroy` because that check works the same on both systems the tests run on, while the cut of an answer cannot be seen on Windows.
- PL: Test sprawdza wywołanie `destroy`, bo to sprawdzenie działa tak samo na obu systemach, na których biegną testy, a uciętej odpowiedzi na Windowsie nie widać.
- *Rejected* gains the way not chosen of row 5.

### D-30, mark `the cycle's` (Foundation entries, row 8)
- EN: The Python rules block in `balance-tools` too.
- PL: Reguły Pythona blokują zmianę także w `balance-tools`.

### D-433, mark `the cycle's` (Foundation entries, row 8)
- EN: The Python formatting holds in `balance-tools` too.
- PL: Formatowanie Pythona obowiązuje także w `balance-tools`.

### D-268, mark `the cycle's` (Foundation entries, row 9)
- EN: The memory limit of tests on a document imitation has `balance-tools` in its scope.
- PL: Zakres decyzji o limicie pamięci testów na imitacji dokumentu obejmuje `balance-tools`.

### D-74, mark `the cycle's` (Foundation entries, row 9)
- EN: The rule on tests on generated inputs has `balance-tools` in its scope.
- PL: Zakres reguły o testach na generowanych danych obejmuje `balance-tools`.

### D-89, mark `the cycle's` (Foundation entries, row 9)
- EN: The duty to revisit a deliberate testing exclusion has `balance-tools` in its scope.
- PL: Zakres obowiązku powrotu do świadomego wyłączenia z testów obejmuje `balance-tools`.

### ruff-source-rules, mark `the cycle's` (Foundation entries, row 10)
- EN: A change in `balance-tools` can break the Ruff rules invariant.
- PL: Zmiana w `balance-tools` może złamać niezmiennik reguł Ruffa.

### ruff-source-format, mark `the cycle's` (Foundation entries, row 10)
- EN: A change in `balance-tools` can break the Ruff format invariant.
- PL: Zmiana w `balance-tools` może złamać niezmiennik formatowania Ruffem.

### document-test-memory-limit, mark `the cycle's` (Foundation entries, row 10)
- EN: A change in `balance-tools` can break the memory limit of document tests.
- PL: Zmiana w `balance-tools` może złamać limit pamięci testów na imitacji dokumentu.

### account-email-via-outsider, mark `the cycle's` (Foundation entries, row 11)
- EN: A test, not a review, checks the sender and the SMTP server of the account messages.
- PL: Nadawcę i serwer SMTP wiadomości o koncie sprawdza test, a nie przegląd.
- Reads `test` with no citation until slice 12 writes the line `invariant:` at `test_production_account_configuration_is_fixed`.

### node-script-rules, mark `the cycle's` (Foundation entries, row 12)
- EN: The product meets the rules of the Node.js scripts.
- PL: Produkt spełnia reguły skryptów Node.js.
- True only after slice 4.

### python-script-rules, mark `the cycle's` (Foundation entries, row 13)
- EN: The product meets the rules of the Python scripts.
- PL: Produkt spełnia reguły skryptów Pythona.
- True only after slice 5.

### eslint-source-rules, mark `the cycle's` (Foundation entries, row 14)
- EN: The invariant of the ESLint rules also covers the two `loop2-scene-art` directories.
- PL: Niezmiennik reguł ESLinta obejmuje także oba katalogi `loop2-scene-art`.
- The sentence now names `.claude/skills/loop2-scene-art/` and `.agents/skills/loop2-scene-art/`; the request names it (the foundation check lists it).

The mark `the cycle's` on rows 8 to 14 follows the letter of `task-cycle/skill/foundation_step.md`: no row of *Settlements to record* and no projected entry carries them; they come from points of the task's *To do*.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on the base, before any edit: exit 0, `0 errors`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after all three commits: 1 error, expected until slice 12: `tests/quality/test_quality_invariants.py:118: the quotation stands in no binding sentence of D-433`. One listed line, `eslint-source-rules` (see above).
- Not run: any test or the full suite (no code or test changed); the queue and the memory check were therefore not needed.

## Own-work check

- Requirement most at risk: "every sentence of D-413 and D-422 that says the gate or the final check runs on Windows goes".
- Check: `rg -U` for `gate run`, `Windows`, `three agent` over `foundations/`, and reading each hit. In D-413 and D-422 no such sentence remains.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, the decision and invariant templates and `rules.md`, the invariants' `write.md`, the decisions' `decide_entry.md`: the element skills name them.
- `tests/invariants/test_loop2_host_sharing.py` (the test named by row 11) and `test_node_script_rules.py`: to see what the invariants say is held.
- D-77, D-950 read for D-413: D-413 leans on D-950, and D-77 speaks of the gate before a request.
- `README.md` lines 105 to 109: hit of the search for other places.

## Working copies

- No worktree or clone. `.runs/foundation/` was not used.
- A one-off edit script stood in the session's scratch directory, against the paragraph on working copies: `a temporary directory`, removed. The output of the base foundation check stood in `.runs/foundation-base.txt` of the worktree, removed. A second edit ran from a heredoc with no file.

## Other places that state what changed

Searched with `rg -U` over tracked files outside `.the-way` and `foundations/`: the lists of parts (`build-tools, deployment`, `deployment, agent-workflow`, `balance-tools`), `gate runs`, `local gate`, `full npm test`, `Windows paths`, `bramka` near `Windows`, `three directories` and `trzech katalogów`, `expected failure` and `nie zatrzyma`. Outside `foundations/` only `README.md` was changed, outside my Change, because the orchestrator sent me back to it.

Changed outside my Change (`README.md`):
- Line 109: "the Windows paths are checked by the local gate" now says what D-413 says: GitHub on Linux is the final check, a full run on Windows is not required, and the Windows paths are checked only by single tests run locally and by the work itself.
- Line 107: "Before a request, a full `npm test` with no arguments is required" read as a local full run, since GitHub runs only once the request exists. It now reads "A one-file run is not enough for a request: a full `npm test` with no arguments is required, and the run on GitHub below is one." This keeps what D-77 says (only the full gate suffices) and drops the timing word "Before".

Left as they are, on the orchestrator's instruction:
- D-77 ("only the full gate suffices before a request", and its `complies:` example "the full gate run before a request") and `AGENTS.md`, last paragraph ("Before a merge, run every test of this repository with its one command"). Neither names Windows, but a reader may take them to ask for a local full run before the request; D-77 keeps the word "before", which the README no longer uses.

Named for later slices:
- `tests/quality/test_quality_invariants.py:118`: the old D-433 sentence (slice 12).
- `guidelines/testing.md:511`: "Windowsie, na którym biegnie bramka" (the reason of D-422).
- `guidelines/coding.md:41-42`: "trzech katalogów agent-workflow" (slice 3).
- `tests/quality/test_source_tool_scope.py:4`, `:8` and `ESLINT_DIRECTORIES` at line 40: three directories (slice 3).
- `eslint.config.mjs`, about line 21: the comment on the agent-workflow script files and the patterns (slice 3).
- `guidelines/coding-node-script.md:39` and `guidelines/coding-python-script.md:26`: the test "nie zatrzyma" a new breaking file (slices 4 and 5).
- `tests/invariants/test_node_script_rules.py:6` and `test_python_script_rules.py:6`: docstrings on the expected failure (slices 4 and 5).

## Unread material

- `.runs/task-cycles/testy-po-przegladzie/plan.md`: not opened; the handoff copies the rows.

## Searches not found or unclear

none

## Choices

- D-425 *Rejected* takes the way not chosen of *Questions to settle* 1, since row 2 names it as source. Rejected way: leave *Rejected* as it was. Cost if wrong: one clause to delete.
- D-413 *Rejected* gives the 17 to 26 minutes of row 4 without calling it a measurement, since the source does not say how it was obtained.
