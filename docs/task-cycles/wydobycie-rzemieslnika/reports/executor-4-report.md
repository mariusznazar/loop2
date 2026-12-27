# Executor report — slice 4 (words of a tool that shortens nothing)

**Status:** done

**Commit:** `8576dadd` on `task/wydobycie-rzemieslnika` — `refactor: :recycle: read a missing shortening of a tool as 0 in the words of its piece and its base values`. Not pushed; no review run.

## Files changed

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/gear-lines.ts` | 2 | 1 |
| `src/browser/view/knowledge-facts.ts` | 4 | 3 |
| `tests/view/gear-words.test.mjs` | 13 | 0 |
| `tests/view/knowledge-facts.test.mjs` | 20 | 0 |

What changed in the code:
- `gear-lines.ts`, `kindNumbers`: the shortening of a tool piece is read as `piece.numbers.shortening ?? 0` instead of `piece.numbers.shortening!`. A tool with no shortening gives `{left} użyć`, with no minutes.
- `knowledge-facts.ts`, `itemBaseValues` tool branch: `const shortening = row.tool.shortening ?? 0;` is used for the check and for the minutes. A tool whose row leaves the shortening out gives no served-action part and no minutes.

## Tests (first failing test)

Test-first was applied, but the new tests did not fail on the base commit. The old code already read a missing shortening as 0 at runtime, because `undefined > 0` is false in JavaScript and nothing throws. So both new tests are characterization tests: they pass on base and after the change. The `?? 0` is a precondition for slice 5, which makes the field optional at the type level; that is what the change prepares.

- `tests/view/gear-words.test.mjs`, new test "the words of a piece whose numbers leave the shortening out give its uses left and no minutes": piece of `stoneHatchet` kind with numbers `{ uses: 27 }`, wear 3, expects `24/27 użyć` and `Toporek — 24/27 użyć`.
- `tests/view/knowledge-facts.test.mjs`, new test "a made-up tool whose data leave the shortening out gives its uses and its making, with no minutes": a made-up row `ITEMS.madeUpTool` copied from `stoneHatchet` with `tool: { uses: 27 }`, removed in `finally`; expects `wytrzymuje 27 użyć · Naostrz oddaje 10 użyć · wytwarzanie 15 min`.
- The `// decision:` lines in both new tests quote the same sentences of D-467 and D-416 that the neighbouring tests already quote, verbatim.

## Checks run

Each command ran through `python .runs/heavy/heavy.py -- …`; free memory at start was 15.3 GB.

| Check | Result |
| --- | --- |
| `npm test -- tests/view/gear-words.test.mjs` on base with the new test | exit 0, 12 pass, 0 fail |
| `npm test -- tests/view/knowledge-facts.test.mjs` on base with the new test | exit 0, 8 pass, 0 fail |
| `npm test -- tests/view/gear-words.test.mjs` after the change (slice check) | exit 0, 12 pass, 0 fail |
| `npm test -- tests/view/knowledge-facts.test.mjs` after the change (slice check) | exit 0, 8 pass, 0 fail |
| `npm test -- tests/view/gear-lines.test.mjs` | exit 0, 4 pass |
| `npm test -- tests/view/hand-piece-words.test.mjs` | exit 0, 3 pass |
| `npm test -- tests/view/item-badges.test.mjs` | exit 0, 22 pass |
| `npm test -- tests/view/knowledge-card-facts.test.mjs` | exit 0, 14 pass |
| `npm test -- tests/view/over-limit-lines.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/view/wearable-words.test.mjs` | exit 0, 10 pass |
| `npm run typecheck` | exit 0 |
| `npx prettier --check` on the four files | exit 0 |
| `npx eslint` on the four files | exit 0 |

Not run:
- The full `npm test` and the one command's foundation check and instruction check: not in this slice's checks, and the full suite is the cycle's run. Nothing outside the four files was touched.
- `foundation_check.py`: the slice's *Checks* do not name it, so it was not required here. The quoted decision sentences are unchanged copies.

Logs of these runs are in `.runs/executor-4/`.

## Own-work check

- Requirement: no item of the game changes its words; a tool whose data leave the shortening out reads its uses alone, with no minutes and no served action.
- Check: the existing item tests for the flint, the stone hatchet and the club in `knowledge-facts.test.mjs`, and the flint and hatchet piece words in `gear-words.test.mjs`, pass unchanged. The two new tests pass.
- Mutation thought: removing `?? 0` would not be caught by any test today, because with current data the missing value never reaches a string. This is the gap slice 5 has to close through the type check (`npm run typecheck`), not through a runtime assertion.

## Choices made

- Used `?? 0` in both readers, matching the existing pattern in `pieces.ts` (`(row.tool?.shortening ?? 0) > 0`), instead of making `ItemDef.tool.shortening` optional. Making the type optional is slice 5 and is not in this slice's *Change*. Rejected: changing `items.ts` here, which would have touched data types outside the slice.
- Made the made-up tool by copying `stoneHatchet` with `tool: { uses: 27 }` and removing it after the test, rather than adding a new item to the data. Cost if wrong: none for the data; the test relies on the mutable exported `ITEMS` object, as the existing neighbour tests do.

## Reaches beyond the dispatch

- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`: read whole.
- `guidelines/coding-browser-module.md`: its headings and the "Rules" section (lines 139–166) read; the rest, the examples and the file table, not read.
- `guidelines/coding.md`: its headings and the section "Size of a function and a file" (lines 291–330) read; the rest not read.
- `foundations/part_map.md`: read only in its first lines through a preview; the browser-view entry is in the handoff's range, and its *Files* and *Trust boundary* do not list `gear-lines.ts` or `knowledge-facts.ts`.
- `foundations/decisions.md`: D-467 read whole at its current range 15480–15499, as the handoff's "current ranges" give. The handoff's older range 15601–15654 is not D-467 at that place; I did not read it.
- `spec.md` lines 119–127 (section 8 "The pickaxe and the whetstone as data") read.

## Other places that state what changed

Search: `shortening` across `src`, `tests` and `guidelines`, with the bash `rg` over the tracked files, and a read of the matches.

- Changed: `src/browser/view/gear-lines.ts` (reads), `src/browser/view/knowledge-facts.ts` (reads), the two test files.
- Named, not changed (outside this slice's *Change*):
  - `src/browser/sim/tools.ts:93` and `:95` read `numbers.shortening!`. The sim layer is not in my *Change*; slice 5 or a later slice should give it the same `?? 0` treatment.
  - `src/browser/sim/data/items.ts:148` types `shortening: number` as required. Slice 5 makes it optional.
- No place that states a count, name, list or path changed, so no other place needed a text change.

## Searches not found or unclear

- The handoff's "current range" for D-467 is `foundations/decisions.md:15480-15499`; its read-list range `15601-15654` points to other text. I used the current range.
- `.runs/executor-25-expected.txt` exists in the main checkout's `.runs/`; it is not mine and I did not touch it.

## Working copies and mistakes

- I made no working copy (no worktree, clone or prepared input); `.runs/executor-4/` holds only the logs and the commit-message file listed above. Nothing to remove.
- Two of my log files were written by mistake into the main checkout's `.runs/`. I moved them into `.runs/executor-4/` in this worktree. No other file there was touched.
- Two Bash calls were blocked by the `rules-on-demand` hook, which showed a rules file once per session; I re-ran each call unchanged after reading the file.

## Constraints of the record

- Trust boundary: none of the four files is in the browser-view *Trust boundary* list. Risk: none, as the handoff says.
- No foundation entry was written; the slice's section names none.
