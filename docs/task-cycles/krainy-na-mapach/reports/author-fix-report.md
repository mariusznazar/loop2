# Report of the fix: krainy-na-mapach

**Status:** done

Fix range: `7a0ef11cc..715d0a68f`, one commit, `715d0a68f`, not pushed. One file: `tests/view/region-strips.test.mjs`, +2 -2, its header comment alone.

## Findings

1. Minor, `tests/view/region-strips.test.mjs:8`: **fixed.** The header now says the expected values come "from the data of Las, Zbocze, Pustkowie and Martwa strefa and from the geometry of the decisions". No assertion changed.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/region-strips.test.mjs` | 0 | 29 pass, 0 fail; 11.8 GB of memory free before it |
| `npx prettier --check tests/view/region-strips.test.mjs` | 0 | |

Not run: the full gate, by the handoff's rule; CI on the request is the full run. No new build: no source changed since the last one. No walk: the fix alters nothing a player sees.

## Other places that state what changed

Searched all tracked files but `.the-way`, across lines: "Las, Zbocze and/or Pustkowie" and "data of Las". Found besides the corrected one: D-271 in `foundations/decisions.md` (lines 5683, 5688, 5733) and `tests/view/icons.test.mjs:1028`, which rightly name the three regions composed from the pack; the headers of `tests/view/map-catalog.test.mjs:8` and `tests/view/catalog-lines.test.mjs:2` say "the data of Las and its maps", though those files already held values of Zbocze and Pustkowie before this task. I named the two and left them, since they are outside the finding.

**Defects left uncorrected:** the two headers above, `tests/view/map-catalog.test.mjs:8` and `tests/view/catalog-lines.test.mjs:2`: they name Las alone as the source of values that come from every region.

**Reaches beyond the dispatch:** none.

**Unread material:** none.

**Searches not found or unclear:**

- none

**Choices, foundation entries, working copies:** none.
