PASS c9bf98bb3b51348a3a874ab025b67948e5e1ffce

# Review of slice 19 (`bd601ace..c9bf98bb`)

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `tests/view/item-at-least-editor.test.mjs:211-213`, `tests/view/program-editor.test.mjs:847-850`, `tests/view/rule-picks.test.mjs:~62-65` — the filter `!== "itemAtLeast"` now passes over nothing. The comments of the first two, "The data still hold the old condition of the stock from a number up", became false with this commit. The three filters would also hide the old kind if it came back into the data, in the very case that says "„Zapas” stands in the pick once". Today's behaviour is guarded elsewhere (`former-names.test.mjs` fails for a row whose identifier is still in the data), so nothing is unprotected. The author's report names the filters, not that the comments turned false. Remedy: drop the filters and the comments, in a later slice or the return step. Evidence: the lines; `itemAtLeast` stands in no data of `src/`.
2. `src/browser/view/rule-picks.ts:362-364` — the comment still names „Mam co najmniej” (with „Zapas poniżej”, „Tu leży mniej niż” and „Puste”) as conditions of today. It misleads a reader of the code only. The file is outside the slice's *Change*; the author names the place too. Evidence: `git grep -n "Mam co" -- src`.

**Out of scope:** none besides Declined to judge.

The five test files outside the *Change*: judged justified. Each held the literal of a kind the requirement removes; the new expectations follow from D-376 and task point 1 ("Zapas co najmniej"). No check was weakened: the refused document now names plain `itemAtLeast`, which is what the *Goal* asks to be refused, and the two covering cases merged into one because both sides are now one kind.

## Declined to judge

- A malformed direction beside the old kind (`opposite: false` or `"x"`) is carried as a gone part whose name reads „Zapas poniżej 5 szt.”: only a crafted document has it, it is not run as a condition, and the wording comes from the reader of Slice 11 (`carried-programs.ts`), outside this range.
- „Zdrowie” is revealed by an attack and not yet by the first moss (task point 5): not this slice's requirement.

## What was checked against the requirement

- Trust boundary, `program-check.ts`: a probe over `loadSavedGame` and `carriedSave`, 12 conditions each at versions 34, 33 and 24, in a rule and in a group's condition; control document loads. A version 34 document naming `itemAtLeast` is refused with `shape`, versions 33 and 24 with `version`. The reader gives `{"kind":"itemBelow","item":"stick","value":5,"opposite":true}`, in nested lists too. Missing or bad item (`__proto__`), text or null number, `__proto__` and `constructor` as the kind, and a wrong direction become gone parts; an extra key is dropped; no exception; every carried state saves and loads again. An editor's condition of the old kind is refused.
- Understanding: `[always, itemAtLeast]`, `[always, itemBelow, itemAtLeast]` and `[always, itemAtLeast, itemBelow]` each become `[always, itemBelow]`, with the seen count 2.
- Meaning kept: old `count >= N`; new is the negation of `count < N`, the same for every number. `isOpposite` merged into `conditionHolds` is the same expression; its new import joins a circle of imports that stood before the range (`program.ts` → `understanding.ts` → `skills.ts` → `fault-marks.ts` → `rule-faults.ts` → `program.ts`). It is harmless: `isOpposite` is a function declaration called only at run time, and the tests load the modules from several entry points.
- Revelation: `itemBelow` comes with `explored` in the data, one row for both directions; `ingredientCollected` now reveals only „Wytwórz”, as D-121 says.
- `rule-conditions.ts`, `rule-faults.ts`, `understanding.ts`: every branch of the old kind was covered by the general one for `opposite`.
- Invariant tests changed: `program-closed-lists` (the kind left out) and one `save-version` case in `condition-direction-check.test.mjs`. The case in `former-names.test.mjs` has its expected value by hand and, by the author's report, was seen failing first.
- No code made for a test, no reserved choice, no screenshot in the commits.
- The author's own-work check fits the weakest requirement; my probe repeats it independently with the same result. The walk's cases follow from the task and agree with the change.

## Checks

Run in the reviewed worktree at the head, through `heavy.py`, each file alone with `npm test -- <file>`:

- `npm run typecheck`: exit 0.
- Exit 0: tests/sim/ former-names, program-closed-lists, saved-game, rule-conditions, rule-faults, condition-contradictions, condition-direction-check, carried-fields; tests/view/ program-editor, rule-pick-view, item-at-least-editor, rule-fault, rule-fault-both, rule-fault-words, rule-picks; tests/balance/agreement.
- Exit 1, left failing by the plan: tests/sim/carried-versions (9 fail) and tests/sim/discovery (5 fail). Read in the output: every difference is the missing `itemAtLeast`.
- `git grep -n itemAtLeast -- src balance`: one match, `former-names.ts:30`.
- `git diff --check` of the range: clean.
- The probe above (`node`): exit 0.

Not run:

- The walk in a browser: I did not repeat it, so the pick on both layouts rests on the author's walk and on the view tests; unverified by me.
- The other tests the plan leaves failing (craft-and-tend, summon, item-at-least, extraction-discovery, data, rule-pick-data), `tests/quality`, `foundation_check.py` and the full suite: the cycle's and CI's run.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `carried-programs.ts`, `carried-save.ts`, `former-names-lookup.ts`, `completed-understanding.ts`, `revealing-events.ts` (parts): how an old kind, its direction and the known conditions are carried and revealed.
- D-121 in `foundations/decisions.md` (its binding text, not the entry to its end): what the first ingredient reveals.
- `rule-picks.ts`, `reference-programs.mjs` and the view tests (parts): other places that name the old kind.

## Working copies

`.runs/review-slice-19/` (probe, logs): removed. No worktree was made.

**Unread material:** of `guidelines/testing.md` only the last lines of its closing list of paths; the rest was read. The passages of `.claude/skills/loop2-play/SKILL.md` were not read, as I made no walk.

**Searches not found or unclear:** the plan lists `carried-fields.test.mjs` as left failing for Slice 22; it passes at this head.
