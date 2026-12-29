# Report of the merge of the target branch — wybor-rzeczy-w-regule

**Status:** done

## Conflicts

One: `tests/view/icons.test.mjs`, in the case of the archetypes' credits. This branch had renamed the credit of the magnifying glass to „szukanie mapy, zasobu albo rzeczy”; the target branch had moved the line one place down, after the new credit of the cook. Resolved with both: the target branch's place (`at + 3`) and this branch's words. Resolving it changed nothing a user sees: it is a test, and `credits.ts` merged with no conflict.

## Kinds of the new items

The merged data hold one new item, the lantern: `group: "tools"` („Narzędzia”). It stands in that kind in the order of the data, between „Krzesiwo” and „Kilof”. The type check passes, so no row lacks a kind.

## The size rule

After the merge and the lantern's kind, `src/browser/sim/data/items.ts` counted 810 lines of 800. The six contiguous rows of clothing and the shield (`fiberCap` to `hideShield`) moved to `src/browser/sim/data/item-rows-clothing.ts`, spread into `ITEM_ROWS` at the same place, so the order of the data did not change (the keys of `ITEMS` were printed before and after and are equal). `coding-content-data.md` holds no rule of its own for a split; the way follows the files `map-rows-*.ts`. The new file imports nothing, so neither file uses the other's definitions beyond the one import of the rows.

One cost of this way: the type check no longer refuses an unknown field in a row of the moved six, since TypeScript checks excess fields only in rows written in the literal itself. A missing required field, `group` included, is still refused, and `tests/sim/data.test.mjs` compares whole rows. Rejected: a type annotation in the new file, which would need `ItemRow` from `items.ts` and make the two files use each other.

## Commits (nothing pushed)

- `a7b1ec2e1` merge of `origin/main` (a763c3742, pull request 287) into the branch; holds the resolution, the lantern's kind and the lantern in the table of `data.test.mjs`. Its message was amended once, before anything followed it, to add the attribution line.
- `2953d96ce` refactor: move the rows of the clothes and the shield to a file of their own (`item-rows-clothing.ts` +140, `items.ts` +2 -133)
- `fc5e83248` test: put the lantern under the tools in the pick of a thing (`data.test.mjs` +5 -1, `thing-pick.test.mjs` +4 -1)

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck`, `npm run build` | 0, 0 | on the split |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` on `2953d96ce` | 1 | 7857 of 7858; the one failure: the case of `thing-pick.test.mjs` that lists the tools did not name „Latarenka” |
| `thing-pick.test.mjs` after the correction of that list | 0 | 12 of 12 |
| `tests/sim/data.test.mjs` after its last edit | 0 | 87 of 87 |
| `heavy.py -- python -B -m unittest discover -s tests/quality` on `fc5e83248` | 0 | 127 tests OK |
| `npx eslint src tests balance scripts`, `npx prettier --check src tests balance scripts` | 0, 0 | Prettier warned once on `data.test.mjs` before its correction |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 810 lines of `items.ts` reported before the split (the script exits 0), 0 over after it |
| `foundation_check.py`, `check_instructions.py` | 0, 0 | 0 errors |

The full run of the view and sim tests took 1306 s (over 15 minutes), in 2 processes by the handoff's limit; it used no more, so more processes would shorten it. The full suite was not repeated after the last commit, which changes two tests that were run alone.

Not run: `npm test`, `tests/browser/`, `tests/invariants/`, `tests/balance/` and the other tests outside `tests/view/` and `tests/sim/`.

## Walk

Where: Windows 11, `npm run local` at https://127.0.0.1:57088, Playwright CLI with its headless Chromium, a composed state with everything known and one cook. Computer layout 1280 x 720, phone layout 360 x 740.

The rules of a cook that take a thing: the conditions „Zapas” (every item) and „Tu leży”, and the actions „Zjedz”, „Opatrz”, „Załóż”, „Uderz”, „Wyrzuć”, „Wytwórz”, „Zapal” and „Idź”; „Rozpal latarenką — ognisko” takes no target.

| Case | Screen | Verdict |
|---|---|---|
| „Zapas”: six kinds, „Latarenka” under „Narzędzia” | map run | pass |
| Search „latar” finds „Latarenka”; after a pick and deleted text „Narzędzia” is shown | map run | pass |
| „Zapas” of the lantern (on no map), then „Idź” | map run | „idź — Patyk”, no stop of the game |
| „Wytwórz”: kinds; „Latarenka” greyed with „robi to mag”, the craftsman's things with „robi to rzemieślnik” | map run | pass |
| „Wyrzuć”: all kinds, „Latarenka” under „Narzędzia” | map run | pass |
| „Załóż”: kinds with the things that fit a place | map run | pass |
| „Zjedz”, „Opatrz”, „Uderz”: short picks with no field | map run | pass |
| „Rozpal latarenką — ognisko”: no pick of a thing | map run | pass |
| „Zapas” of the lantern's kind | map run, phone | pass |
| „Zapas” in the chest and „Wytwórz” | camp program | pass, „Latarenka” under „Narzędzia” and open |
| Side observation | | nothing |

Page errors and console errors: none.

**What I did not check:** „Zapal” (the walk script did not find its cell; it was not looked into), „Tu leży” (its targets are resources, which the merge did not change), a real phone, Firefox, Safari. The other failing attempts of the walk were the script's own: a panel left hidden from the map run made its locators match twice.

## Working copies

`.runs/author/` (scripts, logs) and `.playwright-cli/`: removed. Kept until the end of the cycle, as `loop2-play` gives: `.runs/checks/wybor-merge-console.txt`. The local start is stopped and the browser closed.

## Reaches beyond the dispatch

`tests/view/lantern-pick.test.mjs` and `archetypes.ts` (which things a cook's rules take).

## Other places that state what changed

Searched for `D-1016` to `D-1018` in `src`, `tests` and `guidelines`: every D-1016 left speaks of the lantern (the target branch's decision), every mention of the pick names D-1018. Searched for readers of the source text of `items.ts`: the balance instrument and the invariant fixture import the built module, so the split does not reach them. The tables „Files of this kind” take no row for a file added after their audit.

## Defects left uncorrected

none

## Unread material

none

## Searches not found or unclear

none
