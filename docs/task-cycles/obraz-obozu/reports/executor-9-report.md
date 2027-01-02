# executor-9 — obraz-obozu, Slice 9

## Status

done with concerns

No requirement of the task failed in the walk. The concerns are observations of the look that the author should judge (section "For the author"), and my own breaches of the reading boundary (section "Reaches beyond the dispatch").

## Commits and files

- `f5eb4766c` test: :white_check_mark: list the figures of the camp picture apart in the layout measure (base `277c047e7`)

| File | + | - |
|---|---|---|
| `.claude/skills/loop2-play/phone-measure.js` | 7 | 0 |
| `.agents/skills/loop2-play/phone-measure.js` | 7 | 0 |
| `.claude/skills/loop2-play/SKILL.md` | 4 | 0 |
| `.agents/skills/loop2-play/SKILL.md` | 4 | 0 |

The measure now puts every `.camp-view-figure` button in a new list `campPictureFigures` and does not size it. Every other control is measured as before.

## Checks

- Measure on the composed camp of 12 at 360 x 740, **before** the change (`playwright-cli --raw run-code --filename .claude/skills/loop2-play/phone-measure.js`): `scrollsToTheSide: false`; `touchAreasSmallerThan48` named all 12 figure buttons (two "takes no touch at its middle", the others from 3 x 34 to 32 x 34 px).
- The same **after**: `touchAreasSmallerThan48: []`, `textOverItsFrame: []`, `framesThatScrollToTheSide: []`, no scroll to the side, 12 names in `campPictureFigures`. Same with the close-up open.
- `python -B -m pytest -q tests/agent_workflow/test_loop2_play_skill.py` — 8 passed (run before the commit, after the change).
- `python .runs/heavy/heavy.py -- npm test -- tests/browser/screen-layout.test.mjs` — exit 0, 36 of 36.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, 142 info.
- `cmp` of the two copies of `SKILL.md` and of `phone-measure.js` — equal.
- `npx eslint` on both copies of `phone-measure.js` — exit 0. `npx prettier --check` on them warns; the file at the slice's base fails the same check, and the repository's Prettier test does not take the skills' directories.
- Browser closed, both local starts stopped.
- Not run: the full suite and `tests/quality` (CI's run). No run longer than 15 minutes, no long measurement left over.

## Own-work check

Requirement most at risk: 12 characters on a 360 px page, each chosen by touch alone, on the picture or by the arrows. Touch run: a tap at the middle of each of the 12 buttons chose that character for 9; for Bruno, Darek and Ewa it chose the character in front (nearest-figure rule). A sweep of clicks over the whole stage chose all 12 names, so each has points of its own on the picture; "›" tapped 12 times went through all 12 and "‹" went back. The arrows and "✕" are 48 x 48 px, "Postać →" 97 x 48. Passed.

## Walk

Windows 11, Chromium of Playwright CLI 0.1.22, headless, local start over HTTPS on 127.0.0.1. Computer 1280 x 720 without touch, phone 360 x 740 with touch. States composed by `reports/executor-9-compose.mjs` (made-up names) and sent by the ordinary save request; the actions under way were set in the camp's entries directly, not picked by a program.

| Case | By what | Verdict |
|---|---|---|
| 16 places filled, 17 characters | computer, "›" 17 times | passed: all 17 chosen, page as expected; picture very crowded at the left of the fire. A direct press on the 17th: not tried |
| 12 on 360 px, each chosen by touch | phone, taps and arrows | passed (above); page 360 px wide |
| Single size under 688 px of page, double from 688 | `resize` 800, 688, 686, 360 | passed: 672, 672, 336, 336 px, no side scroll |
| Each of the 9 camp actions at the fire | one character at a time, two frames of the close-up | passed: each moves and reads as its action (eat, three lightings, feeding, making, two cookings with the pot in hand, dressing) |
| Idle sits without a mark; stopped sits with one | same | passed, see "For the author" on the pose |
| Fire at 61, 60, 0 minutes and with embers | picture, two frames | passed: full moving flame, small moving flame, grey and still, embers same as out |
| New game: fire out until lit | new account | passed |
| Walk to the chest at a newly started action | frames at about 57 s after load | passed: walk, stop at the chest, walk back; the arrow follows |
| Entering during an action: no walk | screen entered mid-action | passed |
| Return after 5 h of absence (fire of 200 min) | reload of a back-dated save | passed: fire out, lines of the close-up and cards agree, nothing replayed |
| Reduced motion | emulated media, two frames | passed: still; moves again otherwise |
| Mouse: within 24 px takes, further keeps; fire, chest, log | computer and phone | passed: 20 px takes, 30 px and a corner keep; on a phone with one character, taps on chest, log end and corner open nothing. In a full camp a click on the chest, log or fire takes the figure within 24 px of it |
| Keyboard | Tab, Enter, Space | passed: figures in team order before the close-up's controls, 2 px outline, Enter and Space choose |
| Reader | accessibility snapshot | passed: each button reads name and line, the canvases are under `aria-hidden`. No real screen reader |
| Choice kept over a tab, new on re-entering; "Postać →"; "✕" | computer and phone | passed; after "✕" the focus is on the figure's button |
| One character at camp, three away | computer, phone | passed: no "‹" "›"; log, chest and fire still read as a camp |
| Nobody at the camp | computer, phone | passed: "W obozie nie ma nikogo." on the computer, nothing on the phone |
| Save of the same state before and after using the screen | `GET /api/saved-game` | passed: version 57 both, same keys and value types. That the shape equals the base's rests on the diff (no file of the save changed), not on a run of the base |
| Tutorial window with the band | window of the first skills; window of a new archetype | passed: band 96 px with a burning fire; the archetype window shows its single figure |
| Side observation | | see "For the author" |

**What I did not check:** a character leaving the camp, or arriving in an empty one, while Siedziba stands open (either layout); a place kept after another character leaves, in the browser; the hidden page by a really hidden tab (emulated by overriding `visibilityState` and sending `visibilitychange`, since minimizing the headless window left it visible); Firefox, Edge, a real phone, a real screen reader. The console was read once (0 messages) and was not saved under `.runs/checks/`.

## Cost (ready for the request)

> Twelve characters at work, campfire burning, phone layout (360 x 740 px page), headless Chromium drawing on an NVIDIA RTX 3070 Ti Laptop GPU; 62 s per row. "Main thread" is the change of Chrome's `TaskDuration` divided by the time; a painting is one drawing of the whole picture's canvas; the longest painting is the longest painter wake that painted (JavaScript side, GPU raster not included).
>
> | State | Main thread | Paintings per second | Longest painting |
> |---|---|---|---|
> | Picture shown | 1.70 % | 13.05 | 1.8 ms |
> | Same state, screen Mapy | 0.66 % | 0 | — |
> | Reduced motion | 0.17 % | 0 | — |
> | Page hidden (emulated) | 0.09 % | 0 | — |
> | Picture shown, CPU slowed 4 times | 4.91 % | 4.97 | 19.0 ms |
> | Screen Mapy, CPU slowed 4 times | 2.46 % | 0 | — |

The drop from 13 to 5 paintings a second under the slowed CPU is observed; I did not look for its cause. The instrument and the reading are `reports/executor-9-cost-instrument.js` and `reports/executor-9-cost-measure.js` (`RATE` is the slowdown).

## For the author

1. **A new game at 1280 x 720 scrolls the camp picture's top away.** The first tutorial step ("Samouczek · 1 z 3", "Drużyna") scrolls the page by 154 px, so the picture starts at -98 px. On the base the same step does not scroll (band at 56..152 px). Probe: `reports/executor-9-new-game-probe.js` (`ORIGIN` and `TAG` to fill in); picture `a picture of the check (not kept in the record), executor 9 tutorial scroll`. The task states no requirement on this.
2. **The sitting pose reads as standing.** It is only a few pixels lower.
3. **Stop marks.** The box is large and floats high: close to the mage's hat, about 8 drawing pixels over the craftsman's head. With a character near the log or chest, the mark can read as the log's or chest's.
4. **A neighbour's mark shows inside another's close-up** in a crowd, where it reads as the chosen one's (seen with Filip cooking and Janek's mark at his waist).
5. **The chosen arrow is easy to lose** in a crowd, where it lies on the hat of the character behind. Over a crouching figure it floats at standing height.
6. **A character walking to the chest crosses over the campfire.**
7. **The clearing is snow-covered**, as the game's own forest picture is.

## Screenshots

Branch `loop2/obraz-obozu` of `mariusznazar/screenshots`, commit `562443cf9cc0ee52755e1e5839a913fddcd26192`; made-up names alone.

- `![Camp with a burning fire and several actions](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/camp-burning-fire.png?raw=true)`
- `![Camp with the fire out and stopped work](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/camp-fire-out.png?raw=true)`
- `![Twelve characters on a phone](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/twelve-phone.png?raw=true)`
- `![Closer view on a computer](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/closeup-computer.png?raw=true)`
- `![Closer view on a phone](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/closeup-phone.png?raw=true)`
- `![One character at work, the rest on maps](https://github.com/mariusznazar/screenshots/blob/562443cf9cc0ee52755e1e5839a913fddcd26192/loop2/obraz-obozu/one-at-camp.png?raw=true)`

## Choices (way rejected, cost if wrong)

- `campPictureFigures` lists every figure button by name and measures none. Rejected: listing only those under 48 px. Cost if wrong: the list does not say which figures are small.
- The figures are matched by the class `camp-view-figure`, as the section says.
- Screenshots of the camp itself are the picture element alone at double size; the closer views and the one-character view are the whole window.

## Reaches beyond the dispatch

- **I read `reports/executor-8-report.md` whole and listed the `reports/` directory**, against the handoff's boundary on the record directory. One `cat` at the start. I relied on nothing from it for a verdict.
- **I read `task.md` whole**, not only the named ranges, against `slice.md`.
- Product code for composing states and reading verdicts: `camp-view.tsx`, `camp-canvas.ts`, `camp-figures.ts`, `camp-choice.ts`, `camp-scene.ts` (data and view), `camp-lines.ts`, the camp modules of the simulation, parts of `saved-game.ts`, `game.ts`, `items.ts`, the movement data, `tests/sim/understanding-fixture.mjs`.
- A worktree of the cycle base, to compare the first tutorial step.

## Working copies

All stood in `.runs/executor-9/` (probe scripts, states, images, the base worktree with a `node_modules` junction, a clone of the screenshots repository) and `.playwright-cli/` of the worktree. The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`), then both directories. `.runs/local-start/` holds what the start script makes itself. Kept in `reports/`: the five `executor-9-*` probe files and picture.

## Other places that state what changed

Searched in the files git lists, without `.the-way`: `linksInsideSentences`, `phone-measure`, `touchAreasSmallerThan48`. Found the two copies of the skill (changed), `guidelines/testing.md:669` (a path), `guidelines/styleguide-browser-view.md:696` (names the list of small touch areas, still true), `tests/browser/screens.mjs` and `screen-layout.test.mjs` (read the one file, unchanged), `tests/agent_workflow/test_loop2_play_skill.py`. None outside my files to change. Code taken over: none.

## Unread material

none

## Searches not found or unclear

- `playwright-cli run-code` on a state with a manual map run opens on that run's screen, so Siedziba has to be entered by its link; the skill does not say so.
- A run-code longer than 180 s is moved to the background by the harness; a second command started meanwhile shares the page and spoiled one measurement, which I repeated.
