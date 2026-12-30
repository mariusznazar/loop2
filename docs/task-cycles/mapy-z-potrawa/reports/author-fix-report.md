# Report of the fix: mapy-z-potrawa

- **Status:** done. The first of the two attempts meets every requirement; the second was not used.
- **Commit:** `4d46006e1` fix(simulation): lay nine sticks on a tile of Las — młodnik. Pushed to `task/mapy-z-potrawa` without force.
- **Changed:** `src/browser/sim/data/map-rows-orders.ts` (+1 -1), `tests/sim/map-run-tiles.test.mjs` (+1 -1, the literal of the same number). No program, goal, temperature, step time or regrowth changed.

## Attempts

| Attempt | Number changed | Without a dish (P66) | With 4 berry soups (P67) | Ratio | Commit | Run |
|---|---|---|---|---|---|---|
| before | none, stick stock 11 | 38 % | 69.4 % | 1.83 | `e85ad8c9a` | `measurement-1-compare.md` |
| 1 | stick stock 11 to **9** (the land allows 8-12) | 30.6 % | 62.6 % | **2.05** | `4d46006e1` | https://github.com/mariusznazar/loop2/actions/runs/52760978768 |

Result file: `measurement-2-compare.md`, seeds 1-500, 584 s.

| Requirement | Result |
|---|---|
| with the soup at least 2 times the best without | 62.6 / 30.6 = 2.05, met by a small margin |
| best without a dish at least 10 % | 30.6 %, met |
| can be solved | yes |
| harder than Las — polana | yes: 37.2 % against 52.4 % with the opener's character |

**How 9 was chosen.** Before the first measurement I had tried the stick stocks 8, 9 and 10 with my own probe on 300 seeds, as `author-report.md` gives, and 9 was the one that reached 2 there. So this was not a blind attempt: it is the only one measured with the instrument, and the best of three values seen in the probe. I ran no new probe for this fix.

## For the body of the request

- **The number that differs from the task:** the stock of the stick, 9 on a tile in place of 11. Everything else is as the task gives.
- The comparison:

| Program | Dish | Solved, seeds 1-500 | Median game minutes | Deaths |
|---|---|---|---|---|
| P66 | none | 30.6 % | 971 | cold 346, hunger 1 |
| P67 | berry soup, 4 portions | 62.6 % | 696 | cold 181, hunger 6 |

- The page of the map now says „po 9”, so its two screenshots are new; use these in place of those in `author-report.md` (the strip and the two of the scene stay):
  - ![The page of the map, computer](https://github.com/mariusznazar/screenshots/blob/6a91228b6ea3483c42a8281ff0e3b6566a99d7e0/loop2/mapy-z-potrawa/map-computer.png?raw=true)
  - ![The page of the map, phone](https://github.com/mariusznazar/screenshots/blob/6a91228b6ea3483c42a8281ff0e3b6566a99d7e0/loop2/mapy-z-potrawa/map-phone.png?raw=true)

## Checks

- `npm run build`: exit 0. `foundation_check.py`: 0 errors.
- `node --test`, all pass: `tests/sim/` map-run-tiles, land-bounds, data, order-data, kept-out-items, rule-faults-reference; `tests/view/` map-lines, catalog-lines, strip-lines.
- The page in the built game, computer and phone: „patyk ≈ 13 z 25 kafelków · po 9 · nie odnawia się”.
- **Not run:** the full gate and `tests/browser/`, left to CI. The short check on seeds 1-100 was not repeated: the comparison gives `Can be solved` = yes on seeds 1-500, which is the deciding run.

## Rest

- **Foundation entries:** none changed; none holds the number.
- **Other places that state what changed:** searched `src`, `tests`, the decisions and the balance skill for the stock of the sticks of this map; only the test above held it. The task still says 11.
- **Defects left uncorrected:** none. **Unread material:** none. **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` and `.runs/screenshots/` under the worktree root, both removed.
