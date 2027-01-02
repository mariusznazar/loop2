# Foundation entries — report

**Status:** done with concerns (one: the code does not yet follow row 1 in most places; see *Concern*)

## Files and commits

| Commit | File | Added | Removed |
|---|---|---|---|
| `2714a7607a9da203212b08cecec99eb840082998` | `guidelines/styleguide-browser-view.md` | 11 | 0 |
| `cbe328163fb3693a47c8ed97754b1aaf1680ca58` | `foundations/environment_facts.md` | 6 | 0 |

## Entries

1. Rule "A number stays with its unit or noun" of `guidelines/styleguide-browser-view.md`, after "A
   name typed by the player breaks in its row". Mark: `row 1`. *Foundation entries, row 1*.
   - English: in every text of the browser view a no-break space joins a number to its unit or noun.
   - Polish: w każdym napisie widoku liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca.
2. Environment fact `cloudflare-private-response-caching` of `foundations/environment_facts.md`, after
   `cloudflare-origin-cache-control`. Mark: `row 2`. *Foundation entries, row 2*.
   - English: Cloudflare does not cache a resource whose `Cache-Control` is set to `private`, unless a cache
     rule that sets an Edge Cache TTL overrides the origin's cache headers.
   - Polish: Cloudflare nie zachowuje w swojej pamięci podręcznej pliku, którego `Cache-Control` ma `private`,
     dopóki reguła pamięci podręcznej z ustawieniem Edge Cache TTL nie nadpisuje nagłówków serwera.

No decision was needed, so no number from D-1675 is used.

## Concern

Row 1 covers the whole view, as the row and the handoff say, and much of the view does not follow it yet.
A search of `src/browser/view/` for a template value followed by an ordinary space and one of a dozen units or
nouns gives 64 lines in 19 files, among them `body-row.ts` (19), `gear-lines.ts` (9), `map-lines.ts` (8),
`catalog-lines.ts` (4) and `end-window-lines.ts` (4). Example: `body-row.ts:95`, `` `${tenths(body.temperature)} °C` ``.
The count is a lower bound for some forms and holds lines that CSS keeps on one line (`white-space: nowrap`)
or that a function joins later, such as the line of `knowledge-card-facts.ts`; I did not check each line.

I read this as code that does not follow the rule yet, not as an exception that stops the row: the row's last
column names the narrower reading ("tylko karty Wiedzy, których kod dziś jej używa") and the settlement does
not take it. I changed no code, since the task's acceptance criterion lets the player see no change but
that of point 7. The sentence "Kod tak robi" of *To do* 8 is true of the cards of Wiedza, the lines of
`knowledge-facts.ts` and the minutes of a dish (`camp-lines.ts`), not of the whole view. Recommended: name
these places in the request under the findings outside the task's scope.

Command: `grep -rnP '\$\{[^}]*\} (min|%|godz|pkt|kafel|ciosów|użyć|°C|obrażeń|zdrowia|stopni|gałęzi|map\b|miejsc)' src/browser/view --include=*.ts --include=*.tsx`

## Checks

| Command | Exit code | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` before the change | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after `git add` | 0 | 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` after `git add` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `python -B -m unittest tests/quality/test_styleguide_length.py` | 0 | 2 tests; the file had 159 707 characters before the rule, limit 170 000 (D-931) |
| a script comparing the four quoted passages with the two fetched pages, markup dropped and whitespace collapsed | 0 | all four stand word for word |
| `npx prettier --check` on both files | 1 | only `foundations/environment_facts.md`; its base version fails the same way |

Not run: the whole test gate, as the handoff says. No check ran longer than 15 minutes, no long measurement is left.

## Own-work check

Most likely unmet: that the quotations stand word for word in the sources at the commit the task names. Both
pages were fetched at commit `210b0049` on 2027-01-02, and the script above found each passage. The
passages are quoted without markup (backticks, asterisks, link targets), as the element's template asks, so
they differ from *To do* 6 in that alone; the first is quoted as the whole sentence, of which *To do* 6 gives the end.

No walk: the change alters no behaviour a user sees, only two texts for agents.

## Choices

- *Good* and *Bad* of the rule read `none`: the row gives no examples, and a pair I added would make the entry
  `the cycle's`. Rejected: a pair of my own. Cost if wrong: one line each.
- The rule's reason (a narrow column does not split the number from its unit) is not mine: it stands in the
  comments of `knowledge-card-facts.ts` and `knowledge-facts.ts` and in request #207.
- *Decision* reads `none`: the row names no decision, and the search found none that carries the choice.
- The rule names no file of the code, since "What a general rule holds" keeps the state of the code out.
- The fact says "does not cache", as the source does, and not "shared cache", the row's word; Cloudflare's
  cache is the shared one meant. Cost if wrong: one word.
- The read date is 2027-01-02, the day I read the sources, not 2027-01-01 of the task.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-660 and D-931, whole: the fact's future dependant, and the limit of the styleguide's length.
- `tests/quality/test_styleguide_length.py`, whole: the check of that limit.
- `.the-way/product-guidelines/template.md` whole and `styleguide/template.md` in part: the form of a rule.
- Request #207, its passages on the no-break space: the source of the rule's reason.
- `src/browser/view/knowledge-facts.ts` and `camp-lines.ts`, the passages on the no-break space.

## Other places that state what changed

- Row 1, searched by `nierozdziel`, `niełamliw`, `no-break`, `nbsp`, `\u00a0`, `jednost(ka|ki|ką)` and by the
  words for breaking and spaces in the foundation and the guidelines: no other text states the rule. Comments
  in `src/browser/view/knowledge-card-facts.ts:31`, `knowledge-facts.ts:43` and `camp-lines.ts:58`, and in four tests of the
  facts of Wiedza, describe the same joining and agree with it.
- Row 2, searched by `cloudflare`, `private`, `shared cache`, `Edge Cache TTL`, `pamięci podręcznej`: D-660's *Rationale*
  (`foundations/decisions.md:18249`) and `src/server/app.ts:27` say that `private` keeps files out of shared caches.
  They agree and name no condition; I changed neither.
- To do by the later slice: D-660's *Based on* (`foundations/decisions.md:18244`) takes
  `cloudflare-private-response-caching`. Until then nothing names the fact, and a fact stands only while something does.

## Unread material

- `foundations/environment_facts.md`: read whole up to line 590 and from line 1026 on; of lines 591–1025 only the headings
  and the entries that name Cloudflare.
- The handoff's method asks for the `SKILL.md` of an element: read for the environment fact, with its step files save
  `projected.md`, which does not apply.

## Searches not found or unclear

none

## Working copies

`.runs/foundation/` of the worktree held the two fetched pages, a base copy of the facts file and two
scripts (one that inserted the entries, one that checked the quotations). Removed, nothing left.
