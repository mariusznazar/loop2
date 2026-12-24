# Executor report — slice 5

**Status:** done with concerns

Concern: `tests/sim/data.test.mjs` is now red (1 of 72), and the reason is not the one the *Goal* announces. The *Goal* announces it red where it holds the fang's old words; no test holds them. It fails because the rows of the four weapons now carry `enchantable: true`, which its hand-written rows lack. The file is outside this slice's *Change*. Slice 14 changes it, but its *Goal* (read, see **Each reach beyond the dispatch**) does not name the `enchantable` mark, so its executor should be told.

## Files and commits

Commit `4dee7ef8` — feat: :sparkles: let an event be the crafting of any item of a list and a carried game prove a crafting

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/completed-understanding.ts` | 39 | 22 |
| `src/browser/sim/data/items.ts` | 15 | 2 |
| `src/browser/sim/data/revelations.ts` | 3 | 1 |
| `tests/sim/completed-understanding.test.mjs` | 62 | 1 |

`src/browser/sim/understanding.ts` is unchanged: its types ask for nothing.

## Checks

Failing run, written first: `npm test -- tests/sim/completed-understanding.test.mjs` — 18 pass, 1 fail ("a held action of a named crafting brings ...": actual `['renew']`, expected `['renew','swing','flame']`). The exit code was not captured (the output was piped). The other two new tests passed before the code: one is a negative case, one a guard on today's data.

On the final code (before the commit):

| Command | Result |
|---|---|
| `npm test -- tests/sim/completed-understanding.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/carried-combat-set.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/action-targets.test.mjs` | exit 0, 21 pass |
| `npm test -- tests/sim/understanding-order.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/descriptions.test.mjs` | exit 0, 2 pass |
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0, 51 pass (ran over 3 minutes) |
| `npm test -- tests/sim/carried-team.test.mjs` | exit 0, 28 pass |
| `npm run typecheck` | exit 0 |
| `npx prettier --check` and `npx eslint` on the four changed files | exit 0 (an earlier Prettier run found two of them unformatted; fixed) |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, "0 functions and files over a threshold in 847 files" |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | **exit 1, 27 errors**, all of them on the base too |

Foundation check: the first run gave 28 errors. One was mine (`completed-understanding.test.mjs:271`, a quotation that did not begin a sentence of D-548), now fixed. The remaining 27 are quotations of D-495, D-337 and D-306 in test files this slice does not change; on a copy of the base `18d8cb51` the same command exits 1 with 27 errors, and the lines beginning `tests` are identical.

Run before the final formatting and comment edits, not repeated:

| Command | Result |
|---|---|
| `npm test -- tests/sim/data.test.mjs` | exit 1, 71 pass, 1 fail ("the items are the seven resources, ...": `+ enchantable: true` on the club's row) |
| the same file on the base (copy of `18d8cb51`, `tsc -p tsconfig.browser.json`, `node --test`) | exit 0, 72 pass |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` | exit 0, 10 pass |
| `npm test -- tests/sim/catalog-wearables.test.mjs` | exit 0, 10 pass |

Not run: the whole `npm test` (forbidden here; CI), mutation testing (the reviewer's), and the other test files that import `ITEMS`.

## Own-work check

Requirement most likely unmet: a proven crafting brings `craftedAny` of the lists that hold the item on **today's** rows, and only those — the unit tests use made-up rows. A one-off probe added a `craftedAny` action for `enchantable` and one for `clothing` to today's data:

- held `renew` → `renew,xWeapon` (the club is in the weapons' list, not in clothing);
- held `tend` → `tend` (the bandage is in neither);
- marked `enchantable`: `club,stoneKnife,spear,fangKnife`; holding `clothing`: `fiberCap,fiberTunic,fiberLeggings,leatherTunic,furTunic`;
- trust boundary: held ids `constructor`, `__proto__`, `toString`, `nope` → returned as held, nothing thrown and nothing added. `saved-game-reader` is covered beside this by `carried-save` and `carried-versions`.

## Walk

The slice alters one thing a player sees: the fang's description. The carrying of older saves gives nothing new with today's data, since no entry uses `craftedAny` and none that a proof could bring uses `crafted` outside actions already held.

| Case | By what | Verdict |
|---|---|---|
| The card of „kieł wilka” reads „Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.”, with no number and no origin in it (D-487) | local game, Wiedza, Przedmioty, at 1280 px (page text) and in the phone layout 360 × 740 (screenshot) | passed |
| The longer text does not make the screen scroll sideways | same, `scrollWidth` against `innerWidth` at both widths | passed |
| Side observation | console errors at the end of the second run: 0 | nothing seen |

Where: Windows 11, headless Chromium of Playwright CLI 0.1.22, `npm run local` on `https://127.0.0.1:<port>`. The state was composed with a copy of `compose-state.mjs` that adds `wolfFang` to the Understanding.

Left to later slices: the enchanting actions, their targets and discovery (slices 6 and 7), and with them the walk of a carried game holding „Odnów” getting „Zaklnij płomykiem”.

Not checked: `phone-measure.js` was not run; a save from an older version was not loaded in the browser (no visible effect yet).

The screenshot was looked at and is not shown: the change is one sentence of text, and nothing was pushed (the handoff forbids a push of the branch; I did not push to the screenshots repository either).

## Each reach beyond the dispatch

- The section of slice 14 in the plan — to see whether the red `data.test.mjs` is planned for.
- `src/browser/sim/data/enchanting.ts`, `pieces.ts` (the row of a kind) and the heads of D-791 and D-792 — to check that the four marked weapons are the weapons kept piece by piece and what `into` names.
- `walkthrough.md`, `ui_check.md`, `loop2-play/SKILL.md` and `compose-state.mjs` — for the walk.
- `tests/quality/eslint-size-rules.mjs` and D-425 — `items.ts` passed 800 raw lines.

## Working copies

- `.runs/executor-5/base` — a worktree of `18d8cb51`, made twice for base measures; removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-5/` (probe script, base outputs) — removed.
- Test logs `.runs/executor-5-<file>.log`, outside my directory by mistake — removed.
- `.playwright-cli/` (state, scripts, screenshot) — removed.
- Left on purpose: `.runs/checks/executor-5-console.txt`, the saved console that `loop2-play` keeps until the end of the cycle; and the database of the local start under `.runs/local-start/`, which the product removes at its next start.

## Other places that state what changed

Searched: "materiał na nóż" (whole repository without `.the-way`); "follows from the discovery / the held", "discovery of an entry", `revealedByHeld`, `TargetProperty`, calls of `completedUnderstanding` (code, tests, balance, scripts, guidelines, skills).

- Changed: the head comment and the doc comments of `completed-understanding.ts`; the doc comment of `TargetProperty` in `items.ts`; the head comment of `tests/sim/completed-understanding.test.mjs`.
- Named only: `foundations/decisions.md`, D-548 *Verification*, "No test holds yet the crafting that a held action proves." — the tests of this slice now hold it (both directions, on made-up data); left as the handoff says. The `complies` example there, „Odnów” bringing „Zaklnij płomykiem”, holds in the data only from slice 7.
- `src/browser/sim/carried-save.ts`, the doc of `understood` ("what follows from them") still holds; unchanged.
- No code taken over.

## Unread material

- `tests/sim/carried-combat-set.test.mjs`: read in two parts (the whole file, the second part after the code).
- Everything else the handoff names was read.

## Searches not found or unclear

- The *Goal* says `tests/sim/data.test.mjs` is left red "where it does" hold the fang's old words; it does not hold them, and it is red for the `enchantable` mark, which neither this *Goal* nor slice 14's names.
- `walkthrough.md` asks for a browser walk for any visible data, while the handoff allows a browser only with 6 GB free; free memory was 5.6 GB at first and the walk waited until it passed 6 GB.

## Choices

- The mark is `enchantable?: true` on `ItemDef`, beside `binding`; for clothing the standing `clothing` property joins `TargetProperty`. `craftedAny` is typed `property: TargetProperty`. Rejected: a narrower union of `"enchantable" | "clothing"` — a later list would need a type change. Cost if wrong: one line.
- Only held **actions** prove a crafting (not conditions or items revealed by one), as the *Goal* and D-548 say.
- `entering` takes the name of the list and the source, so that the proof can read the actions and the rows of the items. Rejected: passing a precomputed set of proven items through `followingFrom` — a second parameter beside `lists` for the same thing.
- The guard on today's data names „Opatrz” by its id `tend`.

## For later slices

- `sameRevelation` in `understanding.ts` compares `item`, `creature`, `skill` and `archetype`, not `property`: two `craftedAny` events of different properties would count as the same. Nothing produces `craftedAny` yet; slice 7, which makes it happen at „Wytwórz”, has to compare the property.
