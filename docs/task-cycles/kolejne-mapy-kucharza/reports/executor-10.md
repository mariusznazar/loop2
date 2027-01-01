# Report: executor of slice 10

**Status:** DONE

## Files and commits

One commit on `task/kolejne-mapy-kucharza-s10`, not pushed: `0b084cf5ddf54feb635cf5164903cadf37ad9094`

| File | + | - |
|---|---|---|
| tests/view/map-catalog.test.mjs | 18 | 17 |
| tests/view/map-lines.test.mjs | 36 | 4 |
| tests/view/maps-screen.test.mjs | 2 | 2 |
| tests/view/scene-frost-contrast.test.mjs | 4 | 1 |

## Measured grounds

Order: streak 0, the full streak, completion, after a death of cold. Lowest contrast of the better of the frost's outline and fill:

| Map | Colours | Contrast |
|---|---|---|
| slopeHut | #9d8d75 #aa896b #b18938 #6b91c7 | 3.085, 3.085, 3.087, 3.085 |
| wastelandWreck | #d2765e #d37657 #c3812e #858bc6 | 3.088, 3.086, 3.085, 3.088 |

Built game in headless Chromium on the graphics card (ANGLE, NVIDIA, D3D11), 4 screenshots of each state, both sizes, without and with a campfire, on the tile of those fed and on another, body at 38 °C, badge hidden, every resource that may lie on the tile lying there. Two runs gave the same eight colours. All are near the lowest contrast any colour can have between the two tokens, as for the other maps.

Control on forestUprooted, whose colours are in the test: #82919f (the test holds #86909f), #9e8b88, #ba8538, #7a8dcb. Three of four are equal; the first differs by a few steps of a channel, both near the minimum. I left the row of forestUprooted as it is.

Script and result: `executor-10-measure.mjs`, `executor-10-measure-result.json` beside this report. The head of the script says where it must stand and how it is run.

## Checks

In wt-10; the four files one at a time, after a wait for 5 GB of memory and disk.

| Command | Before the edit | After |
|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | non-zero, 2 failed of 27 | exit 0, 27 passed |
| `npm test -- tests/view/map-catalog.test.mjs` | non-zero, 4 failed of 16 | exit 0, 16 passed |
| `npm test -- tests/view/maps-screen.test.mjs` | non-zero, 1 failed of 5 | exit 0, 5 passed |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | non-zero, 1 failed of 4 | exit 0, 4 passed |

- `npx prettier --check` and `npx eslint` on the four files: clean.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- `heavy.py -- npm ci`: exit 0.

**Not run:** the whole suite, `tests/view` whole, `tests/quality` beyond the size rules (the handoff leaves them to CI). No code was broken on purpose.

**Long checks:** none waiting.

## Own-work check

Requirement most likely unmet: the contrast of 3:1 on the real scene of the new maps, because a wrong scene would still give colours. I looked at shots of both: the hut with its three people at night, with and without the campfire; the wagon with its two traders at dawn and in the gold of completion; the dead figure. They are the right scenes. Second: that no assertion got weaker. Every list keeps its form and its exact comparison; only entries and counts were added. The case of map-lines gained two comparisons: what Las — rozstaje opens, and what Zbocze — chata opens.

**Walk:** none; the slice changes tests only, so nothing a user sees changed.

## Reaches beyond the dispatch

`.claude/skills/loop2-play/SKILL.md`; `tests/browser/` local-game, known-game, screens; `tests/sim/understanding-fixture.mjs`; the view files of the scene and `run-screen.css` in parts; `saved-game.ts`, `game.ts` and `fed.ts` in parts; commit 8c3a30818; `tests/quality/eslint-size-rules.mjs`; the whole list of slices of plan.md, in first lines.

## Working copies

`.runs/executor-10/` held the scripts, logs and shots; removed. No browser or local game of mine is left running.

**Other places that state what changed:**

- `tests/view/catalog-lines.test.mjs` 70-71, 126, 145-153, 478, 488, 537, 546 and `tests/view/region-strips.test.mjs` 183-196: "z 17", "z 6". They belong to slice 11.
- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` 488 and 990: "51 maps". They belong to slice 16.
- `foundations/decisions.md`, D-1351, Verification: "No invariant and no test checks any part of this decision." Tests now quote it here and in `tests/sim/hut-and-wreck-maps.test.mjs`. In no slice I know of; for the orchestrator.

**Unread material:** none of the dispatch.

**Searches not found or unclear:** none.

## Choices

- Both sentences of D-1351, the places and the openings, are quoted in the case of map-lines that checks them.
- The sentence of what may not be brought to Las — rozstaje gained „pemikan” and „polewka ziołowa”, in the order of the data, because the map lets no food in.

## Problems

- The first commit command was stopped whole by a hook that asks to read the git rules first. The next command had already removed executor-10 with the measuring script and its result, so I wrote the script again and measured both maps and the control again. The numbers above come from the second run and equal the first.
