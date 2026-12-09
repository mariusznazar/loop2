PASS 81eb1dee26ede369e8ca7813fb0a796bb8981697

# Review of correction 1 — the human's remarks

Range `21b2ba7ad2c1fff174bee42fc9738b90f2d7a77d..81eb1dee26ede369e8ca7813fb0a796bb8981697` (`1aeee49d`,
`81eb1dee`); `git rev-parse HEAD` in the reviewed worktree is `81eb1dee26ede369e8ca7813fb0a796bb8981697`.
Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md` (review of a correction). Read: the remarks
`reports/correction-1-remarks.md`, `reports/author-correction-report.md`, the diff of the range, D-167,
D-168 and D-169 whole, the styleguide rules „Every value with its source” and „Hints of the tutorial”
(read whole in the first review; the changed paragraph again), `src/browser/AGENTS.md` whole.

Only item 2 of the remarks asks for work; the rest is „let through” or „accepted” and is not judged.

New findings: none Critical, none Important, one Minor.

## The remarks

1. **Item 2, first bullet — Enter in the field „Nazwa programu”: made.**
   `src/browser/view/program-list.tsx:305-315` (Programy, „Zmień nazwę”) and
   `src/browser/view/program-panel.tsx:635-645` (the screen of a map run, one block for „Zmień nazwę” and
   „Zapisz jako nowy program”) handle `keydown` on the block `program-name`: Enter whose target is the
   input calls the same act as „Zapisz” (`save()` / `onSaveName()`) after `preventDefault`; Enter on the
   „Zapisz” button is left to the browser's own click, so one press gives one save.
   - A name the rule refuses (taken, in any letter case; empty after trimming) is refused by Enter as by
     „Zapisz”, because both call the one act; an unchanged name or one changed in letter case alone takes
     the same path as „Zapisz” (D-169). The new tests hold refused, empty, trimmed and accepted names on
     both screens and the focus back on „Zmień nazwę” after the save on both.
   - The new tests fail without the fix: in a worktree of the head with the two view files taken from
     `21b2ba7a`, `node --test tests/view/program-list.test.mjs tests/view/program-panel.test.mjs` gave
     exit 1, 85 pass, 2 fail — exactly the two new tests; on the head, exit 0, 87 pass.
   - The other name fields: my own search of `src/browser` for `ReactTextField`, `<input` and Enter
     handlers finds the same list as the author's table — the character's name on Siedziba
     (`team-cards.tsx:215`, Enter founds, D-52), the name of a rule group (`rule-panel.tsx:349`, Enter
     commits), the login card's fields (a form, no names), the number fields and the search of the map
     catalogue (no names). No name field is left where Enter does nothing.
   - D-169's new paragraph says what the code does (Enter saves as „Zapisz”, refuses as „Zapisz”, on
     Programy and on the screen of a map run); its *Verification* names the new tests, which quote it by
     `decision:`; its *Rationale* sentence matches D-52 and the rule-group field; its *Rejected* is
     unaffected. No entry or styleguide rule speaks of how the program's name field is confirmed
     (search of `foundations/` and `guidelines/` for „Nazwa programu”, „pole nazwy”, „Zmień nazwę”,
     „Zapisz jako nowy”), so nothing is contradicted. Mark `the cycle's`: right, the human's remark is
     its source and no row of the task carries it.
   - Judged and set aside: a held Enter, whose repeat lands on the focused „Zmień nazwę” and opens the
     field again, as a held Enter on the „Zapisz” button did before; the phone layout, where the
     virtual keyboard's Enter key sends `keydown` „Enter” to the input — not checked in a browser by me.
2. **Item 2, second bullet — the rule on a value left to the agent: made.** The rule stands in one place,
   `guidelines/styleguide-browser-view.md:569-574`, with the sentence „Agent bez człowieka wybiera
   wartość tylko tam, gdzie przyjęty tekst zadania zostawia mu tę wartość, i nazywa ją w prośbie o
   scalenie; w każdym innym przypadku nazywa brakującą albo zmienianą wartość w prośbie i jej nie
   wybiera.”, which says what the remark asks, word for word in meaning. `src/browser/AGENTS.md:9` now
   points to that rule and no longer states it. A search of every tracked file outside `.the-way` for
   „instead of choosing”, „missing or changed value”, „without a human”, „bez człowieka”, „zostawia
   agentowi” and „zostawia mu” finds only the styleguide's paragraph, its list of kinds of source
   (`:541-552`, which says which values a task may leave, not what an agent does), the pointer in
   `src/browser/AGENTS.md` and two unrelated sentences of D-29 and D-270 („without a human-accepted
   change”). No second statement of the rule is left.

## Findings

### Critical

none

### Important

none

### Minor

1. **Within the correction.** `src/browser/view/program-list.tsx:310` and
   `src/browser/view/program-panel.tsx:640`. The handler acts on `event.key === "Enter"` with no check of
   `event.nativeEvent.isComposing` (or key code 229). Where a browser reports the Enter that ends a
   composition of an input method as „Enter”, that Enter would save the name before the player has
   finished it; in Chrome, Edge and Firefox on Windows (D-396) such a key mostly comes as „Process”, and
   the game's other Enter handlers (`team-cards.tsx:215`, `rule-panel.tsx:349`) carry no such check
   either, so the new code follows the product's own pattern and a player typing Polish with AltGr meets
   no composition at all. A guard in all three places would be one condition each.

## Declined to judge

none

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 |
| Types | `npm run typecheck` | exit 0 |
| Changed test files on the head | `node --test tests/view/program-list.test.mjs tests/view/program-panel.test.mjs` | exit 0, 87 pass |
| The new tests without the fix | the same command in a worktree of the head with `program-list.tsx` and `program-panel.tsx` from `21b2ba7a`, after `npm ci` and `npm run build` there | exit 1, 85 pass, 2 fail (the two new tests) |
| ESLint | `npx eslint` on the four changed code and test files | exit 0 |
| Prettier | `npx prettier --check` on the same | exit 0 |
| Size rule | `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold in 472 files |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |

Not run: the full `npm test` (left to CI on the request), the test files the correction does not touch,
and any check in a real browser (the author's walk in Chromium is the only evidence of real keys;
jsdom does not prove Enter, D-88). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/team-cards.tsx` and `src/browser/view/rule-panel.tsx`: the Enter handlers of the other
  name fields, to judge the list of fields and the input-method case.

## Working copies

`.runs/review-correction/`:
the diff of the range, an extract of D-167–D-169, and the worktree `wt` of the head with the two view
files of `21b2ba7a` (its own `npm ci` and build). The worktree was removed with `git worktree remove
--force` and `git worktree prune`, the directory afterwards; nothing kept in `reports/`, since the probe
shows no finding and its command stands above.

## Unread material

none

## Searches not found or unclear

none
