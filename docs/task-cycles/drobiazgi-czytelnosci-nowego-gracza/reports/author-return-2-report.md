# Report of the return step again, after correction 1 — task `drobiazgi-czytelnosci-nowego-gracza`

**Status: done. Nothing changed; no commit.** Head `81eb1dee26ede369e8ca7813fb0a796bb8981697`, worktree clean.

## Foundation compared with the code (what correction 1 touched: `1aeee49d`, `81eb1dee`)

- **D-169, new paragraph** ("In the name field of a program, on Programy and on the screen of a map run, Enter saves the name as „Zapisz” does, and a name the rule refuses is refused by Enter as by „Zapisz”."): the code matches. `program-list.tsx` (Programy) and `program-panel.tsx` (the screen of a map run, where one block serves „Zmień nazwę” and „Zapisz jako nowy program”) handle `keydown` of Enter in the input of `program-name` with the same save act as „Zapisz”; the name rule is unchanged, so a refused name is refused. Its *Verification* `tests:` clause names exactly what the two tests hold (`tests/view/program-list.test.mjs`, `tests/view/program-panel.test.mjs`, each with the line `decision:` quoting the sentence). The *Rationale* sentence added (the field of a new character, D-52, and the name of a rule group, which also take Enter) is true of the code. Mark: `the cycle's` (the human's remark is the source; no row carries it).
- **Pair of examples:** D-169 carries none, and the tests hold the whole of the new sentence, so the rule of `return_step.md` removes nothing.
- **The styleguide rule "Every value with its source" and `src/browser/AGENTS.md`:** the rule stands once, in the styleguide's closing paragraph (an agent without a human chooses a value only where the accepted task leaves it to it and names it in the request; otherwise it names the missing value and does not choose); `AGENTS.md` points to it and repeats nothing. Neither says the other's opposite. No decision holds this rule (searched), so nothing to correct there.

## The one search of the foundation

By the names and words the correction adds: `program-name`, "Nazwa programu", "name field", "Enter" with a name or "Zapisz", "Zmień nazwę", the rule's sentences ("instead of choosing", "missing or changed value", "zostawia agentowi"), over `src`, `guidelines`, `foundations`, `AGENTS.md`, `.claude`. Every place that states what holds today agrees: the comments of `program-naming.ts`, `program-list.tsx`, `program-panel.tsx` and `program-panel.css` speak of the field and „Zapisz” and say nothing that Enter makes untrue; D-169's text is the only one about the key; D-52 and the styleguide line on the new character's field say Enter founds a character, which the code does.

## Settlements, decisions, invariants, environment facts, glossary, part map

- **Settlements/rows:** no row of *Settlements to record* touches this correction; nothing to write. **Decisions:** D-169 as above (`the cycle's`), none new. **Invariants:** none written (the task, a decision or the human sets no rule that needs one; the tests hold the sentence). **Environment facts:** the correction rests on no source outside the product. **Glossary:** "name" is no term that WAY-95 gives an entry; none written. **Part map:** no file added or removed; no change.

## Checks (command, exit code)

`python -B .the-way/elements/common/foundation_check.py` exit 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` exit 0 (0 error, 0 warn). No file changed, so no test ran.

## Own-work check

The place most likely to be out of step is the *Verification* clause of D-169 against the two tests; I read both tests: they hold a name the rule refuses (taken, empty), a name accepted, the focus returning to „Zmień nazwę”, and the copy saved under a typed name, which the clause lists.

## Unread material

None beyond what the handoff names; I did not read the review reports of the correction.

## Searches not found or unclear

None.

## Other places that state what changed

None found beyond those named above, which agree with the code.

## Defects left uncorrected

None met.

## Working copies

`.runs/author/` (made for the search) removed by its full path before returning; no other copy was made.
