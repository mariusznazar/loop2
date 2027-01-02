**Status:** done with concerns

**Commit:** `c3a1bb594f89f7d13c6aff7b66d1e629e3dbe51c` (1 file: `foundations/decisions.md`, 10 added, 3 removed). The tree is clean.

**Check result:** the foundation check (0 errors, also after the commit) and the instruction files check (0 errors, 0 warnings) passed. No test ran, because no code or test changed. The full suite and CI did not run, and the target branch is not merged.

I give the report whole here and wrote no report file.

## What I corrected

Two parts of binding sentences had neither an invariant nor a test line, and *Verification* did not name them. Each is now named as unchecked, with examples.
- **D-05:** the one serving process also serves the routes of the owner panel and of the browser failure report. The invariant `loop2-one-serving-process` speaks only of the built game and of account and save requests.
- **D-439:** a judging of a character in a map run takes the counts of blows it holds outside that run. `src/browser/sim/judging.ts:152` does this, but the test at `tests/sim/weapon-wear-runs.test.mjs:476` has no map run.

## Settlements and other entries
- **Row 1** went to `guidelines/styleguide-browser-view.md`.
- **Row 2** went to `foundations/environment_facts.md`, as `cloudflare-private-response-caching`.
- I wrote no new decision, invariant, glossary term or fact. I found no new outside source, and no new choice that binds after the merge.
- The part map needed no change.

**Findings taken over:** none.

## Parts and their checks

"Line" means a test with a `decision:` line. I matched those lines by script and relied on the reviews for what the tests assert. I opened test bodies only for D-439 and D-340.

| Decision, part the change writes or alters | Held by |
|---|---|
| D-03 exception for the replacement panel | invariant `browser-view-framework`, line |
| D-04 and D-532, what the view may draw from | lines; D-532 names as unchecked "outside state and save" and "the decision names it" |
| D-05 owner panel and failure report routes | unchecked (added now) |
| D-24 map data fields | invariant `map-run-tiles`, lines; the caps, suppressed skills and figure unchecked |
| D-40 role of `text-label`; the cell's button | invariant `design-token-contrast`, lines; use of each role in its meaning unchecked |
| D-44 collapser | unchecked |
| D-128 `revealedBy` | unchecked |
| D-192 resource of a fight | unchecked |
| D-275 „Anuluj” on Siedziba | line |
| D-276 tabs | lines; "each screen's decision names its tabs" says where a rule stands, not how the game behaves |
| D-291, D-296, D-309, D-310 | lines and invariant `rule-state-from-pick` where named; remaining gaps named |
| D-317, D-320, D-322, D-337, D-349, D-367 | lines; remaining gaps named |
| D-331 first attacker's icon | unchecked for a map with several attackers |
| D-338 account of the last fight; tab „Kronika” | unchecked |
| D-340 "outside an encounter" | lines; it only narrows the sentence |
| D-344, D-414, D-446 | lines; remaining gaps named |
| D-346, D-383, D-502, D-518, the memory sentences | unchecked |
| D-407 account card, tutorial layer, catch-up notice | unchecked |
| D-421 shared stylesheet | unchecked, whole decision |
| D-439 counts outside a map run | unchecked (added now) |
| D-491 building a condition from the closed list | unchecked |
| D-507, D-526, D-528, D-529 new sentences | D-526 has a line for the map run, the journey is unchecked; the others are unchecked |
| D-600 glow of „Otulina” | line |
| What `account-client-outcomes` no longer says | D-117 lines |
| Withdrawn `action-duration-minimum` | D-374 lines |

## Other places that state what changed

I searched for both narrowed or withdrawn invariant names, "mage's head", the focus ring wording, `CarriedLoad`, `started`, `presentLabel` and `sprite-sources`. The remaining "mage's head" hits in the decision log are all in *Rationale* or *Rejected*, so they stay. No decision the change touches still holds a `tests:` description.

## Left uncorrected, for the request

None of these is altered by the change.
- `src/browser/sim/data/hints.ts:521`: the „Ruszamy” step still promises a stop "żeby można było dopisać regułę". This is player text, which the task does not allow changing.
- The new styleguide rule on no-break spaces is not yet followed in many strings of the view (64 lines in 19 files by the foundation report).
- `src/browser/account-api.ts:131`: the comment on the save mark names only the first save after a refused load, while the mark also covers a carried game, a restore and a partial reset.
- `src/browser/view/controls/tutorial-reach.ts:201`: the comment still says "came from the keyboard". It is loose wording, not wrong.
- `guidelines/styleguide-browser-view.md:1039`: the rule's reason, that a screen lives as long as the page, is out of date (from the whole review; I did not reopen it).
- The fact `openssh-authorized-keys-options` now says a `ForceCommand` supersedes the key's command. D-16 and `loop2-deploy-trigger-input` rest on that command, and no fact says the host sets no `ForceCommand`.
- The fact `cc-by-3-adaptation-credit` now requires keeping copyright notices. Nobody checked whether the sprite packs carry any.
- The task's premise that the D-273 test stays deferred is out of date. The change already follows the current state.

**Working copies:** I made `.runs/return/` for two scripts and one edit script, and removed it.

**Unread material:**
- I read the slice reports only in their concern, search and other-places passages.
- I read the foundation by entries and by diff, not whole.
- I did not read the coding guidelines or the styleguide, since I changed no product file.
- Of the decisions skill I read only `SKILL.md`.

**Searches not found or unclear:** none.
