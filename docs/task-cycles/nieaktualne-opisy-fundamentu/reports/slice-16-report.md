# Slice 16 report: the sentence of a limit and the events of the account

**Status:** done

Worktree: `the task's worktree`, branch `task/nieaktualne-opisy-fundamentu`.
Base: `2796eee5b607cf8dcc9985d7688712914eff9c40`.

## Files changed and commits

| File | Added | Removed |
| --- | --- | --- |
| `foundations/decisions.md` | 4 | 15 |
| `tests/http.test.mjs` | 1 | 0 |
| `tests/view/menu-bar.test.mjs` | 1 | 0 |

Commit: `358c2d28e` (`docs: :memo: quote the limit sentence of D-157 in the server and view tests that hold it, and take the tests clause out of the Verification of D-157 and D-252`).

What changed:

- `foundations/decisions.md`, D-157: the binding sentences are unchanged. The Verification field's `tests:` clause is removed and the field reads `none`.
- `foundations/decisions.md`, D-252: the binding sentences are unchanged. The Verification field's `tests:` clause is removed. The field now reads "No invariant and no test checks the rules' text in `guidelines/coding.md`, the readiness line of the server, the Bash scripts' own text, or the sentences of `account-database-check` and `measure-passwords` on a failure. An agent compares a change with that part:", and its complies/violates pair is kept.
- `tests/http.test.mjs`, the test "„Wyślij ponownie” shares the limit of its client address with requests for a link…" (around line 3410): added `// decision: D-157 "The sentence of a limit of D-105 also stands after a „Wyślij ponownie” that the limit of D-223 refuses."` (server half; the test asserts `confirmationMessage: "limited"`).
- `tests/view/menu-bar.test.mjs`, the test "an answer that comes while the menu is closed…" (line 632): added the same `decision: D-157` line (view half; it shows the limit sentence after a `limited` answer).

## Clause matching (To do 2)

D-157, clause parts matched to tests with a `decision:` line:

- Menu sentence and button for an unconfirmed address, and their disappearance once confirmed: `tests/view/menu-bar.test.mjs` lines 445, 596, 618.
- A request without a valid session, with a field naming an address or account, and sent only to the session's own address: `tests/http.test.mjs` line 2472 (test at 2465). The same test covers the field refusal, so I counted that part as held by that line. This is a judgement call; see the choices below.
- The sentence of each outcome after registration and after each sending, the failed sending, the client's sentence for other failures, and the `warning` role: `tests/view/menu-bar.test.mjs` lines 464–488, 528–553, 580–587.
- The limit half, server and view: the two new lines above.

Result: no part unchecked, so Verification is `none`.

D-252, clause parts matched:

- Rules kept, failures written once with kind, code and place, no text, stack or address in a line: `tests/http.test.mjs` lines 5449 and following (quotes "Loop2 adopts all six rules…"); `tests/account-storage.test.mjs` lines 3548–3550.
- One JSON line through `console` with fixed field names: lines quoting "A log line of its Node.js code…" in `tests/http.test.mjs` and `tests/account-storage.test.mjs`.
- `measure-passwords` keeping the error's text in its report: `tests/password-measurement.test.mjs` lines 176 and 190, which quote the sentence about the report.
- A line for each business event with the account's number: `tests/http.test.mjs` line 5295–5297 (quotes "The product logs changes…"); `tests/account-storage.test.mjs` lines 3498–3501 and 3914–3917.
- No line for a refusal or an unsent message: `tests/http.test.mjs` line 5367.
- No line for a save of a game or a command that changed nothing: same quote as the business-event line ("…and no progress of a game").
- Owner-panel lines after a change only, with the target's number: `tests/owner-routes.test.mjs` lines 712 and 791; `tests/account-owner.test.mjs` line 805.

Unchecked part kept: the rules' text in `guidelines/coding.md`, the readiness line, the Bash scripts' own text, and the two commands' failure sentences, with its pair of examples.

## Checks run

| Check | Command | Exit | Result |
| --- | --- | --- | --- |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors`; run after the lines were written |
| Browser-view test | `npm test -- tests/view/menu-bar.test.mjs` (with `LOOP2_INVARIANT_PROCESSES=2`) | 0 | 33 pass, 0 fail |
| HTTP test | `npm test -- tests/http.test.mjs` (same env) | 0 | 101 pass, 0 fail, 50.1 s |
| Quality | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests, OK, 54.6 s |

Disk had about 159 GB free on C:, above the 5 GB limit. Outputs are in `.runs/slice-16/`: `foundation_check.out`, `menu-bar.out`, `http.out`, `quality.out`.

Not run: the full gate (not required by my slice). `check_instructions.py` was not run; it is not among this slice's checks.

No invariant test was changed or seen failing. The changes are comments and decision text; the test-first rule does not apply.

## Own-work check

Requirement: each `decision: D-157` line quotes a binding sentence exactly and sits at the test that holds the half of the sentence. Check: the foundation check compares every quotation with the binding sentences. It reported 0 errors, so the two new quotations match exactly.

Behaviour check: the two tests still pass (menu-bar 33/33, http 101/101). The change adds comment lines only.

## Walk

None. The change alters no behaviour a user sees; it adds one comment line to each of two tests and edits decision text.

## Reaches beyond the dispatch

- `tests/view/menu-bar.test.mjs` is in the browser-view part, so I read `guidelines/styleguide-browser-view.md` whole before editing it. No colour, role or layout rule applies to a comment line.
- I read the whole of `tests/view/menu-bar.test.mjs` (871 lines) and `guidelines/testing.md`, `guidelines/coding.md`, the decision template and the record-decision SKILL.md whole. These were in the handoff's reading list.
- I read `foundations/decisions.md` and `tests/http.test.mjs` by the ranges the handoff gives.

## Working copies

None made. No worktree, clone or script was created. The `.runs/slice-16/` directory holds check outputs only.

## Other places that state what changed

Search: `git grep` over the tracked files outside `.the-way`, for "previous save put aside", "a previous save put", and the old Verification opening "tests: the rules on failures" and "tests: „Adres e-mail". Result: no other place. The one hit for "tests: „Adres e-mail" is an unrelated entry at `foundations/decisions.md` line 5109, and I did not change it.

Other repeats of code: none (comment-only change).

## Defects left uncorrected

None noticed.

## Unread material

- `.the-way/elements/decisions/read.md`, `decide_entry.md` and `projected.md` (the steps of the record-decision skill): not read, because I did not run that skill (see the deviation below).
- `tests/http.test.mjs` and `foundations/decisions.md` were read by their ranges only, as the handoff gives.

## Searches not found or unclear

- The ready-word phrase "a previous save put aside" → "a saved game state put aside as the previous save by a reset": not used. The clause that held the phrase leaves, and no unchecked part needs it. Orchestrator to confirm this reading of the ready wording.

## Choices and deviations

1. **Deviation, foundation entries written by hand.** `AGENTS.md` says foundation entries are written only through the project skill `the-way-record-decision`. I have no skill tool, so I edited the two entries directly, following `elements/decisions/template.md` and the record-decision SKILL.md rules (the Verification field shape, the `none` rule and the pair of examples). `foundation_check` reports 0 errors. Orchestrator to decide whether the entries must be re-run through `the-way-record-decision`.
2. **Matching scope for D-252.** The `measure-passwords` part is matched by `tests/password-measurement.test.mjs`, which is outside the two files the handoff names. The handoff says "the lines of D-252 in `tests/http.test.mjs` and `tests/account-storage.test.mjs` are the ones to match", and I read that as a pointer, not a limit. If the orchestrator wants the limit applied strictly, that part moves to the unchecked part.
3. **Field refusal in D-157.** The field-refusal part is held by the same line (`Only a signed-in player asks…`) as the session and own-address parts. No binding sentence states the field refusal, so if the orchestrator wants it as a separate part, it goes to the unchecked part.
4. **Ready wording.** Described above: the phrase leaves with its clause.
