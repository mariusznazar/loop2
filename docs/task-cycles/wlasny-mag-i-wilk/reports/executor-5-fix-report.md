# Report — fix of the review of slice 5

**Status:** done

**Commit:** `8853bbae` fix: :bug: keep the trousers of mage 1 in sight while it breathes (base `2f6c9cd8`). Not pushed.

## Files

| File | Lines |
|---|---|
| `assets/sprite-sources/mage-1/frames.json` | +17 −17 |
| `assets/sprite-variants/characters/elementalMage/1/idle.png` | written anew by the script |
| `assets/sprite-variants/characters/elementalMage/1-kaftan/idle.png` | written anew by the script |

The script wrote every other sheet of mage 1, and all of mage 2, with no difference.

## Findings

**1 (Important), the near leg showing 4 rows in standing frames 2 and 3: fixed.** The repair the reviewer tried is used. The torso and the legs now stand still in all four frames, base 32,56 and no shift. The breath is in the arms and the head: frame 2 lowers both arms by one row, frame 3 the arms and the head, frame 4 the head alone. No drawing changed.

| Standing frame, plain and in the kaftan alike | Near leg | Far leg |
|---|---|---|
| 1 and 4 | 5 rows, 5 trouser pixels | 6 rows, 5 trouser pixels |
| 2 and 3 | 5 rows, 4 trouser pixels | 6 rows, 5 trouser pixels |

In frames 2 and 3 the lowered near arm covers one trouser pixel. I looked at both sheets at 6 times the size as strips, not animated: the trousers stay in sight and the arms and the head still move, one row at a time. Sizes, columns, rows and hand points of the four frames are those of the first report.

The reviewer is right about the first report: its probe read standing frame 1 alone, so its line "rows seen while standing" held for that frame only. `executor-5-fix-probe.mjs` counts all four frames.

**2 and 3 (Minor):** not fixed, as the dispatch says.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node scripts/mage-sprites.mjs` | 0 | `git status --short` then listed only the three files above |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-5-fix-probe.mjs` | 0 | at least 5 rows of each leg in every standing frame, plain and in the kaftan; the other counts as before |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-5-idle-legs-probe.mjs ` | 0 | its lines "committed" give the table above and equal its lines "shifts instead" |
| `node --test --test-concurrency=3 tests/mage-sprites.test.mjs` | 0 | 31 pass, 0 fail |
| `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) console.log(v.label, v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` | 0 | `1` and `1-kaftan`: 64 × 64, idle 4, run 6, bend 4, death 6 |
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/characters/elementalMage/1/idle.png#64 assets/sprite-variants/characters/elementalMage/1-kaftan/idle.png#64` | 0 | 25 × 31, 25 × 31, 25 × 30, 25 × 30, columns 20–44, lowest row 63, in both |
| `node_modules/.bin/prettier --check assets/sprite-sources/mage-1/parts.json assets/sprite-sources/mage-1/frames.json` | 0 | formatted |

Not run: the whole test set and any browser, as the first handoff says. No test was added: the change is one of drawings, and no committed test holds the count of rows of the legs.

Pictures of the four standing frames with the hand points marked: `a picture of the frames, kept only in the working record` and `a picture of the frames, kept only in the working record`, beside this report. They replace the standing rows of `a picture of the frames, kept only in the working record` and `a picture of the frames, kept only in the working record`, which show the state before the fix.

**Defects left uncorrected:** none. Mage 2, counted the same way, shows at least 8 rows of each leg in every standing frame, so it does not share finding 1.

**Working copies:** previews stood in `.runs/executor-5/`, removed. The recipe in `.runs/drawing-code/mage-1/frames.mjs` carries the fix too.

**Other places that state what changed:** none in the repository; no file outside the recipe states the shifts of the standing frames, by the search of the first report.

**Unread material:** none

**Searches not found or unclear:** none
