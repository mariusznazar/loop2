# Slice 5 report — the forms' sentences leave D-44

**Status:** done

**Commit:** `26e18f7d` (base `75020707`). File changed: `foundations/decisions.md`, +48 −19.

## What was written

- **D-514 (new, marked `the cycle's`)**, at the end of the section "Look of the browser view: styleguide, controls, pictures and fonts", after D-508. Question: "What do the buttons of the forms, of „Wyślij ponownie” and of the pull of the previous programs read while they wait for the server?" It holds the waiting texts whole („Logowanie…”, „Zakładanie konta…”, „Wysyłanie…”, „Ustawianie…” of the four forms, „Wysyłanie…” of „Wyślij ponownie”, „Wciąganie…” of the pull, D-401). Relations: derives from D-44. *Rationale* is the moved reason (a changed label makes the wait visible; no animation keeps a long wait less conspicuous). *Rejected* is `unknown` (no way moved with the sentence; D-44 held none for it). *Verification* holds the moved tests (clause `tests:`) and, for now, a pair of examples (complies/violates), because the lines `decision:` of the tests that hold the sentence stand in later slices; the return step removes the pair's held part.
  - English: the button that sends a form, „Wyślij ponownie” and the pull of the previous programs read their waiting texts while they wait.
  - Polish: przycisk wysyłający formularz, „Wyślij ponownie” i wciąganie programów z poprzedniego zapisu pokazują swoje teksty oczekiwania, gdy czekają na serwer.
- **D-44:** paragraph 2 now reads "A control awaiting a server response is disabled with text in `text-disabled`, and the fields of the form whose button waits are disabled. A form's server refusal and loss of connection appear as one sentence below the form in `warning`." The example „Zacznij od zera” while its reset waits dropped from the binding sentences (a use that keeps the answer); the test of it stays named in the `tests:` clause. In *Verification*: waiting-text tests went to D-514, the test of the answer as a status to D-222; the complies example of the answer and of the kitchen-sink page and the violates example of the answer left (to D-222 and D-45). *Rationale*: the sentence on the changed label went to D-514 (D-44 keeps "Disabled fields and a disabled control make a pending account operation visible and prevent repeated submission."); the reasons of the answer's look went to D-222. *Rejected*: the ways for the answer's look and for the form gone after sending went to D-222 (the second repeats what D-222's *Rejected* already says).
- **D-222:** the binding sentence says the look itself ("in `text` with a bar on its left in its own colour (D-279) and never in `positive`"), no reference to D-44; added `derives from D-279` to *Relations*; *Verification* drops "as D-44 gives that answer", the tests clause says "not as the sentence of a refusal", the violates example takes the reasons of the moved example; *Rationale* took the moved reasons of the answer's look and the accepted cost "white and grey, a bar can be overlooked"; *Rejected* took the colour ways. D-222 binding sentences: about 190 words.
  - English: the answer to a request for a password-reset link stands under the form in `text` with a bar in its own colour, never in `positive`.
  - Polish: odpowiedź na prośbę o odnośnik do zmiany hasła stoi pod formularzem w `text` z belką we własnym kolorze, nigdy w `positive`.
- **D-45:** third binding sentence: the page shows the waiting and refusal states of every form and the form „Nie pamiętam hasła” with the answer (D-222); complies example added.
- **D-279:** "(D-44)" after the bar of the answer became "(D-222)". **D-157:** "(D-44)" after „Wysyłanie…” became "(D-514)". Number alone changed in both.

Only D-514 is `the cycle's` (it is the new entry the sentence moved into); the `derives from D-279` link in D-222 and the pair in D-514 are not separate marks beyond that (the pair is kept only until a test holds the sentence).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors, all of the form "the quotation stands in no binding sentence of `D-…`" in lines `decision:` of tests; no other error. The 17 lines named in the slice's Goal are all among them: `tests/view/account-screen.test.mjs:655, 701, 890, 959, 961, 1309, 1660, 6525, 6594, 6723, 6755, 6757, 6843`, `tests/view/shared-controls.test.mjs:1525`, `tests/view/program-list.test.mjs:216`, `tests/view/menu-bar.test.mjs:471`, `tests/view/previous-save.test.mjs:1041`. The other 53 are lines that quote sentences changed by earlier slices (e.g. `body-row-cells.test.mjs:276, 277, 319, 320, 382, 410, 468`, `headquarters-screen.test.mjs:1747, 2364, 2366`, `run-header.test.mjs`, `send-card.test.mjs:424`, the many `shared-controls.test.mjs` lines, `program-list.test.mjs:580`, `shared-controls.test.mjs:913`, `account-screen.test.mjs:2915`); I did not touch the paragraph or sentences they quote (D-44 paragraph 1, D-39, D-40, D-502). I did not open every earlier report to match each of the 53 line-by-line (a search of reports for the file:line pairs found only part, since reports cite lines in other forms); I checked by the quoted sentence of the ones not found (`program-list:580`, `shared-controls:913`, `account-screen:2915`, `headquarters-screen:1747`): each quotes D-44's first paragraph, the health-cell sentence or a D-39 sentence, none a sentence this slice changed.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'reads\s+„Logowanie…”'` — in `foundations/decisions.md` one match, in D-514 (line 5801), none in D-44; the other matches are lines `decision:` of tests (to be fixed in later slices).
- Same with `kitchen-sink\s+page\s+shows\s+the\s+waiting\s+and\s+refusal` — matches only lines `decision:` of tests; none in `foundations/decisions.md` (D-45's sentence reads "The page shows the waiting and refusal states…").
- Full gate / `npm test`: not run (held back).

## Own-work check

Requirement most likely missed: no sentence of the item-6 list stays in D-44 and none loses meaning. Check: grep of D-44 for "Logowanie", "Wysyłanie", "Wciąganie", "password-reset", "kitchen-sink page shows" — nothing left; the word counts of D-222's paragraph (about 190 words) and D-514 are inside the limits; the foundation check reports no limit or field error.

## Behaviour a user sees

None: the change is a decision log edit; no screen, answer or code changes.

## Other places that state what changed

Searched: the phrases above, "D-44" with the words waiting/answer, and each distinctive word (`Logowanie…`, `Zakładanie konta…`, `Ustawianie…`, `Wciąganie…`, `password-reset`, `kitchen-sink`).
- In my *Change* (`foundations/decisions.md`): D-157, D-222, D-279 changed as above; no other decision names these sentences by D-44.
- **Outside my Change, named, not changed:**
  - `guidelines/styleguide-browser-view.md:333-358` (section of states, "loading", "Odmowa serwera…", the answer to a request for a link) cites `(D-44)`, `(D-44, D-401)` and `(D-44, D-222, D-279)` for the waiting texts and the answer; these numbers should become D-514 / D-222 / D-401.
  - `src/browser/kitchen-sink/account-samples.tsx:25` and `src/browser/kitchen-sink/control-samples.tsx:57, 69, 73, 75` cite "(D-44)" for what the page shows of waiting forms (D-45 now states it); `control-samples.tsx:93` "(D-44, D-402)" for „Zacznij od zera” disabled stays as D-44 keeps the disabled-control sentence.
  - lines `decision:` of tests listed above.
- No code taken over.

## Reaches beyond the dispatch

Search for `D-514`, withdrawn numbers (log's list) and `## ` headings of the log, to pick the number and the place; D-381 (given in *Read*) was read and needs no change (it states the lock of the whole card, not the waiting texts).

## Unread material

The task's lines 35-51 and 54 were read in full as the dispatch gave (task file read from line 30 to 59, so also items 4-5 and 7-11 in part by position; the rest of the task not read). `foundations/decisions.md:5253-5267` D-45 and D-508 were read whole, D-501 read whole. `.the-way/elements/decisions/skill/` `read.md` and `decide_entry.md` read; `reaching_another_skill.md` and `projected*.md` not read (not needed). Earlier slices' reports were not read whole (searched only).

## Searches not found or unclear

- The plan's line ranges for decisions were stale, as the handoff said; found by heading.
- The orchestrator's task rows (frozen task lines 218-221) were not read; row 2 is quoted in the handoff.
- The section "Look of the browser view…" has D-513 placed in another section of the log (line ~8404, "Character skills…"), not at its end; I placed D-514 at the end of the Look section after D-508 as the Goal says. Unclear whether D-513's place is intended.

## Choices

- D-514's *Rejected* `unknown` (template: a `the cycle's` entry, no way moved) — cost if wrong: none known.
- D-222 `derives from D-279` added since the sentence now names the bar of D-279; cost if wrong: one link to drop.
- The "Zacznij od zera" test stays in D-44's `tests:` clause although the example left the binding sentences; if the reviewer wants it gone, one phrase.
- Kept D-44's retained sentence as "the fields of the form whose button waits are disabled" since "that form's" lost its antecedent.

## Working copies

None made.
