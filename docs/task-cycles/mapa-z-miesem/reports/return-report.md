# Return step

**Status:** done

## Commits (from 35a2a7c4b, not pushed)

- b0c9a3fc9 docs(foundation): name as unchecked only what no test of the second map of the cook holds
- fb663a5bc docs: give the log to the wanderers alone and name the first map of the cook
- f02166c6f test(rule-picks): hold the place of the walk to the camp after the walk to those fed

10 files, +44 -47: `foundations/decisions.md`; both copies of `loop2-balance/SKILL.md`; `src/browser/view/stage-light.ts`, `stage-things.ts` (comments only); `tests/sim/feed.test.mjs`, `uprooted-map.test.mjs`; `tests/view/fed-map-lines.test.mjs`, `layout-rules.mjs`, `rule-picks.test.mjs`.

## What was corrected

- *Verification* of D-19, D-144, D-466, D-1023, D-1028 and D-1091 is back to the text of the base: the parts this change had named as unchecked are held by tests, and their parts of the pairs are gone.
- *Verification* of D-302, D-380, D-1027, D-1094 and D-1330 is `none`.
- D-1331 and D-1093 name only what stays unchecked (pairs below).
- D-1290, *Verification*, violating example: "because nobody eats it" is now "because no character eats it", since the lynxes eat raw meat. No binding sentence changed.
- New lines `decision:`: D-1330 (both sentences, `uprooted-map.test.mjs`), D-1093 second sentence (`fed-map-lines.test.mjs`), D-380 (the case away from the lynxes), D-290 "„Idź — obóz” stands right after…" (`rule-picks.test.mjs`).
- One case added: the lynxes refuse `stew` (`feed.test.mjs`). It was seen failing with `stew: 50` added to the lynxes' food in the built `fed-people.js` (`node --test tests/sim/feed.test.mjs`, exit 1, "the lynxes do not eat stew"); the file was restored and rebuilt, and the batch below passes.

## Settlements, facts, terms, choices

- All ten rows of *Settlements to record* were already written by the foundation step; none is missing and this step writes none.
- No new environment fact, glossary entry or part of the map: the change rests on no outside source, and the foundation check has 0 errors.
- Choices of the plan: none written. The refusal of a map whose fed are of two groups is the lack of a feature (question 4 of the decisions template), held by a case of `feed.test.mjs`. The others are choices of code, or already stated (D-443, D-1331).

## For the description of the request

- D-1093 and D-1331 keep a pair for good, so each is now `the cycle's` (D-1331 was `row 8`, D-1093 `row 5`). Word for word:
  - D-1093: complies "„Las — wykrot” reading „Idź — podopieczni” as „Las — rozstaje” does"; violates "an action „Idź — rysie” of its own".
  - D-1331: complies "a warning worked out from whether the character could ever dress a carcass, the mage still sent to „Las — wykrot”"; violates "the code of the card naming the mage as the one to warn; a send to „Las — wykrot” refused to a mage".
- The other pairs that `foundation-report.md` lists as added are gone, except that D-1090 still names its unchecked part (no new pair).

## Parts and their checks

| Decision, part | Held by |
|---|---|
| D-133 bar and row named after those on the map | `fed-map-lines`, `fed-header`, `fed-goal`, `catalog-lines`, `map-catalog` tests |
| D-136 people or animals | `fed-goal.test.mjs` |
| D-466 order with Las — wykrot, both sentences | `data.test.mjs` |
| D-1090 walk to those fed | `fed-condition.test.mjs` |
| D-1090 people or animals, one set of rules | `uprooted-map.test.mjs` |
| D-1090 no creature attacks those fed | unchecked |
| D-1330 opener; goal with no number of wolves | `uprooted-map.test.mjs` |
| D-1023 stew's ingredients, satiety, time; its effect | `dishes-data`, `dish-effect`, `stew-dish` tests |
| D-144 what the stew adds and does not add | `dish-effect.test.mjs` |
| D-1091 whom and what „Nakarm” feeds; what each group eats; refusal | `feed.test.mjs`, `rule-picks.test.mjs` |
| D-1028 stew at the camp gives satiety alone | `dish-effect.test.mjs` |
| D-1006 recipe of the stew | `uprooted-map`, `dishes-data` tests |
| D-1093 action and condition brought on entry | `feed.test.mjs` |
| D-1093 words of one map name those on it | `fed-map-lines.test.mjs` |
| D-1093 one word, the same on every map | unchecked |
| D-1095 what the condition reads and takes | `fed-condition`, `rule-picks` tests |
| D-1095 one name for all | unchecked |
| D-376 pointer to D-1095 | no content of its own; what it points at is held as D-1095 |
| D-380 order of the reasons | `feed.test.mjs` |
| D-443 „Idź — podopieczni” and „Nakarm” | `saved-game-fed.test.mjs` |
| D-290 places of the walk, „Nakarm”, the condition, „Idź — obóz” | `rule-picks`, `program-editor`, `dressing` tests |
| D-302 sentences of the copy | `fed-group-words`, `rule-editing` and others |
| D-318 „Nakarm” goes to those fed | `scene-fed.test.mjs` |
| D-318 where „Idź — podopieczni” goes | unchecked |
| D-988 suggestion of the condition | `action-suggestion.test.mjs` |
| D-368 „W drodze” | `fed-end-window`, `end-window` tests |
| D-720 „Idź — podopieczni” shown as „Idź — ognisko” | `doing-movements.test.mjs` |
| D-1094 page of the map | `fed-map-lines`, `map-lines` tests |
| D-1331 warning on the card | `send-lines.test.mjs` |
| D-1331 follows ability not name; sending stays allowed | unchecked |
| D-19 icon and name of those fed | `fed-group-words`, `fed-terrain` tests |
| D-1027 stew under health and its explanation | `stew-dish.test.mjs` |

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the last edit) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 148 info |
| `heavy.py -- node --test --test-concurrency=2 <81 files: the .mjs tests that quote a changed entry, and the tests that name the stage files or layout-rules>` | exit 0 (dot reporter, no count taken) |
| `node --test tests/view/rule-picks.test.mjs`, after its new line | passes |
| `heavy.py -- npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 3 tests, OK |
| `prettier --check` on the changed `.ts` and `.mjs` (before the line added to `rule-picks.test.mjs`) | pass |
| `npm run build` | built |

Not run: the full set, `tests/quality` and ESLint; CI on the new head has to give them, as the green run on c59f9109f does not cover these commits.

**Own-work check:** the requirement most likely missed is that every sentence the change writes or alters has a test line or is named as unchecked. A script compared each added binding sentence with the lines `decision:` and the *Verification* fields; it showed the D-290 sentence about „Idź — obóz” with neither, fixed by f02166c6f. The others without a line are D-376 (a pointer) and the parts named as unchecked above.

## Other places that state what changed

- Searched the tracked files without `.the-way`, whitespace including line breaks, for: "their log", "with the log", "a log and", "three dishes", "third dish", "50 maps", "24 maps", "the map of the cook", "slows or hastens", `wanderer|wędrow`, raw meat and „Nakarm”; the decision log for the same words in entries the change did not edit.
- Changed: the log in `stage-things.ts`, `stage-light.ts`, `layout-rules.mjs`; "the first map of the cook" in both copies of `loop2-balance`; the D-1290 example.
- Left, still true: "those fed and their log" in `fed-pictures.test.mjs` and `scene-pictures.test.mjs` (what the scene loads for any map); "third dish" in the mushroom tests.
- Named only, not altered by this change: `tests/sim/saved-game.test.mjs`, the edge case of the gear, where the comment says the run holds 8 places beside its sticks and the fixture holds 9 (named by executor 16, stale since the lantern; not verified here).

## Rest

- **Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md` and `skill/SKILL.md`; the git and script rules of the author, shown by a hook.
- **Working copies:** `.runs/return-step/` (scripts and logs), removed.
- **Unread material:** `plan.md` read in part (the head, *Foundation entries*, Slices 1 to 10, *Choices*); of the executors' reports the sections "Other places", and whole those of 17, 18, the two merges, both reviews, the fix and the foundation step.
- **Searches not found or unclear:** none.
