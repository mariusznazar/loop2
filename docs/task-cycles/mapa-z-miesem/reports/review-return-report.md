FAIL f02166c6fef2562523eef7ae87313c469741e283

Review of the return step, range 35a2a7c4b..f02166c6f (b0c9a3fc9, fb663a5bc, f02166c6f). Blocking 1, Minor 2, out of scope 0.

## Critical

none

## Important

1. **D-1331: the step stopped naming as unchecked a part that no test holds: that the card shows this warning, and in `warning`** — `foundations/decisions.md:13684`, *Verification* (commit b0c9a3fc9). Blocking, within the task (item 8, row 8 of *Settlements to record*).
   - The binding sentence says: "The card „Wyślij na wyprawę” (D-327) warns in `warning` where those fed on the map eat only things that come from a carcass …". Before the step *Verification* said that no test checks any part. It now names only two unchecked parts: that the warning follows ability and not the archetype's name, and that sending stays allowed.
   - The one test with a line for D-1331, `tests/view/send-lines.test.mjs:239`, calls the pure function `cannotMakeSentence` and compares its text. It draws no card and reads no role. The author's table gives it as holding "D-1331 warning on the card", which it does not.
   - Evidence: with `src/browser/view/send-card.tsx:246` made to give no sentence on `forestUprooted` (in the built file of a copy), 176 of 176 tests pass in 11 files of the card, the page and the words, and 172 of 172 in every `tests/view` file that names the map plus five more card files. Input and commands: `reports/review-return-probe.sh`, probe 1. `order-maker-warning.test.mjs` draws the card for orders of made pieces alone, quotes D-327, and reads the class and not the colour. D-327 itself names the roles of the marks as unchecked.
   - Why it matters: this is the only place where the player learns of the warning before sending, and it can vanish with every test green, while the entry tells a reviewer that only the two other parts need the eye. WAY-419 (a part neither held nor named) makes it Important.
   - Ways to fix: a case that draws the card of „Las — wykrot” for a mage and reads the sentence in `.send-card .trip-warning`, with the line `decision:` of D-1331 and the role named as unchecked; or both parts named in *Verification*, with the pair covering them.

## Minor

2. **No test holds that the wanderers eat „gulasz”** — `tests/sim/feed.test.mjs:169-172` and the rows above it. D-1091 says "the wanderers eat everything a character eats", item 3 of the task names dried meat and the stew, and the step took "what those fed eat" out of the unchecked part. The rule is held by the berry, three dishes and dried meat, so the part has a check; but with the wanderers made to refuse the stew, 128 of 128 tests pass (probe 2). The case of dried meat (line 169) also carries no line `decision:` of D-1091. The code is right today (`asTheCharacter` reads the food of the item). A stew case for the wanderers beside the one added for the lynxes would close it.
3. **`loop2-balance/SKILL.md` calls one of two maps of the cook "the cook's map"** — line 78 of both copies, at `forestUprooted`. The step made Las — rozstaje "the first map of the cook" and left this one; "the cook's second map", as in D-1090 and D-1330, would match.

## What holds

- Each changed line was read with its continuation: no cut sentence, no dangling clause; the ends of the pairs keep a full sense in D-19, D-144, D-466, D-1023, D-1028, D-1091, D-1093, D-1290.
- Removed unchecked parts, each compared with an opened test: D-19 (`fed-group-words`, `fed-terrain`), D-144 and D-1023 (`dish-effect`, `dishes-data`), D-302 (`fed-group-words`, panel drawn), D-380 (`feed`), D-466 (`data`), D-1027 (`stew-dish`), D-1028 (`dish-effect`), D-1091 (`feed`, with finding 2), D-1094 (`fed-map-lines`), D-1330 (`uprooted-map`, whole row of the map). Only D-1331 fails.
- New lines `decision:` of D-290, D-380, D-1093 and D-1330 stand at tests that hold the quoted sentence; the part of D-1093 that its test does not hold is named as unchecked.
- D-1290, the example: true, since the lynxes do eat raw meat. Comments in `stage-light.ts`, `stage-things.ts`, `layout-rules.mjs` agree with the code. Both copies of the balance skill are identical.
- No binding sentence, no invariant and no invariant test changes in the range; no reserved choice, no trust boundary and no operation that cannot be undone is touched; no screenshot is among the files.
- No behaviour a user sees changes in the range, so no walk is due.
- The author's own-work check: it compares sentences with lines `decision:`, which shows a sentence with no line, not a line whose test holds only part of its sentence. That is how finding 1 passed.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | f02166c6f, as given |
| 11 files of `tests/view` named in the probe, unbroken copy | exit 0, 176 pass |
| `feed`, `uprooted-map`, `fed-goal`, `dishes-data`, `dish-effect`, `chronicle-fed`, `rule-picks` tests, unbroken copy | exit 0, 100 pass |
| Probe 1, the card with no warning on Las — wykrot | nothing fails: finding 1 |
| Probe 2, the wanderers refuse the stew | nothing fails: finding 2 |
| `stew: 50` added to the lynxes' food | `feed.test.mjs` exit 1, "the lynxes do not eat stew": the added case works |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `git diff --check` on the range | clean |
| `cmp` of the two copies of the balance skill | identical |

The tests ran on the `dist/` that stood in the worktree; it was not rebuilt. The range changes only comments under `src/`.

Not run: the full set, `tests/quality`, ESLint and Prettier, left to CI by the rules of the handoff. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, parts on *Verification*: what may be named as unchecked and when a pair stands.
- D-327 in `foundations/decisions.md`: whether its tests hold the card's warning for D-1331 too.
- `reports/foundation-report.md`, the lines on D-1331: what the entry was written to hold.
- The user's rules for scripts, shown by a hook.

## Working copies

`.runs/review-return/` (a copy of `dist`, `tests`, `src`, `assets`, `package.json`, and scripts): removed.

## Unread material

The binding sentences and *Verification* of the entries the task's change altered were read from a comparison with 396d8ab68, unchanged paragraphs and *Rationale* of the longer ones not whole. `guidelines/` files were not read: the handoff names none.

## Searches not found or unclear

none
