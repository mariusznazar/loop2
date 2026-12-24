PASS cc7d8fc906602b9eef05a753286ecebf9ebfc390

The verdict above is that of the review of the fix, the last section. The first review, which follows, ended with FAIL 5cd6e968601724116ae8eca342ae098abe770f55.

Range: 5002e816..5cd6e968 (one commit; `git rev-parse HEAD` is the head given).

## Critical

None.

## Important (blocking)

**1. In clear weather the dark wall of spruces hangs over a band of plain sky, and so does the low forest of the edge.**

- Place: `src/browser/sim/data/landscape-deep.ts`, `deepForest1` (strip at `y: 80`, `groundEnd: null`); the same in `src/browser/sim/data/landscape-edge.ts`, `forestEdge1`.
- What is wrong: the wall ends with a sharp, snowy foot at line 80. From there to about line 98 the ground is wholly hidden by the fog, whose colour is the sky's, and only then does snow show. On „Las — głębiej” (afternoon, clear) the player sees a flat sand-coloured slab, some 18 of the 152 lines and 36 px high at the larger size, between the wall and the snow, in the same colour as the sky above the wall. The wall does not stand on the ground, and the snow does not reach it. On „Skraj lasu” (morning, clear) the open meadow ends in a sky-coloured band under a sharp dark line, so the far forest reads as the far shore of a lake.
- Why it matters: these are the first map of the game and the first of the deeper forest. The task asks for the wall behind the trunks on snow and for an open meadow with a forest far away; here the picture looks broken in its middle. The product's code names this very fault: the comment of `hazeAtFoot` in `src/browser/view/stage-landscape.ts` says that a strip with a sharp foot "would hang over a band of plain sky". That function returns early at haze 0, which clear weather has, so it helps the maps II, III and IV and not these two. The still picture has no fog and shows the ground up to the strip, so the fault comes with the scene.
- Evidence: the author's own shot, `.runs/show/three-landscapes.png`, read by `reports/review-slice-16-band.mjs` (run from the worktree's root). Deeper forest, column 1572: lines 81 to 96 are all `#cbb59c`, the value of `--scene-afternoon-sky`. Edge, column 1100: lines 81 to 93 are all `#b4bfd4`, the value of `--scene-morning-sky`, above the strip and below it alike. `task.md:228` foresaw that the fog covers everything above about line 96. The author's report does not mention the band; its case "the place is recognised" passed over it.
- Ways out, for the author to choose: end the ground nearer (`groundEnd` about line 98 to 100, with the strip's lower edge there, as the layout's data allow; the marks of the edge that begin at 92 and 95 then move), or give the foot of a strip its fade in clear weather too. The second touches code outside this slice's *Change* list.
- Contradiction: no

## Minor

**2. Pictures drawn with the light from the right are mirrored, so some things are lit from the left.** `landscape-edge.ts`: the tall birch at 90 and 144, the oak at 120 and 74, the sapling at 130; `landscape-deep.ts`: the spruces with `mirrored: true` in I, II and III. Mean luminance of the left and right halves: tall birch 90 and 108, wide spruce 62 and 71. The scene's sun stands on the right (`SUN` in `stage-light.ts`), and the comment in `landscape-deep.ts` gives this as the reason why trunks are not mirrored. The plan asks for light from the same side as the scene's. The effect is small at this size, and the forest mirrors its trees too.

**3. A comment says what the data do not do.** `landscape-edge.ts`, over `forestEdge1`: "snow lies under the fire, the sticks and the bush". No mark covers line 122, the foot of the berry bush (columns 252 to 280): the marks near it lie on lines 101 to 111 and 126 to 139. In the shot the bush stands on grass. The author's report repeats the claim. Correct the comment or move a patch.

## Out of scope

None.

## Declined to judge

- Whether the oak with its dry leaves and the colours of the drawings please: taste, the maker's by D-415.
- `tests/view/drawings-page.test.mjs` failing: the author reports it fails on the base too and the plan leaves it to slice 25a; not run by me.
- The frost against these new grounds: slice 23 measures it.

## Trust boundary, `assets/sprites/**`

All 18 files parsed with a reader of my own: valid signature, chunks IHDR, IDAT and IEND alone, sound checksums, no byte after IEND, no extra byte in the decompressed data, 8-bit RGBA, alpha only 0 or 255, no colour hidden under transparent pixels, 3 to 15 colours in a drawing (25 and 26 in the two composed still pictures). Sizes agree with the data. `tests/invariants/test_sprite_file_content.py`, which feeds crafted files to the build, passes. No hostile content found.

## Checks

Each `npm test -- <file>`, exit 0: `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/map-landscape.test.mjs`, `tests/invariants/test_sprite_file_content.py`. A first pass of the first seven ended with exit 1 because my output directory did not exist yet; no test ran in it.

By eye:
- All five layouts drawn with `scripts/scene-stills.mjs --layout`, in perspective and with `--equal`: whole at both scales, every trunk reaches the upper edge, the four deep layouts differ at a glance.
- The author's two composed screenshots of the running game: the places are recognised, props, character and wolf are seen, nothing looks like a prop to gather; finding 1.

README names all 18 files as own drawings; `main.ts` imports both still pictures; no test was changed. No branch made for a test, no reserved choice.

Not run by me, so unverified beyond the author's report: the running game in a browser (I judged the author's shots and the values in the code), the plaques in motion, the change from the still picture to the scene, the phone width; ESLint, Prettier and the foundation check.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/stage-landscape.ts`, `stage-light.ts`, `scene-look.ts`, `src/browser/tokens.css`: how fog and strips are drawn, for finding 1.
- `src/browser/sim/data/maps.ts`: hour, weather and resources of the maps. `landscape-ravine.ts`: the form of a kind.
- `guidelines/coding-content-data.md`, whole: the change edits it.
- `spec.md:127-132` and `task.md:228`, found by a search for fog. The author's composed screenshot, from the address in its report.

## Working copies

`.runs/review-slice-16/` in the worktree (scripts, test output, drawn layouts, the fetched screenshot), removed. Kept: `reports/review-slice-16-band.mjs`. The tests rebuilt the ignored `dist/`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read its headings and the start of "The style of the mage and of the wolf" alone; the change touches no style, control or text.
- `.claude/skills/loop2-play/SKILL.md`: not read, as I ran no browser.
- D-271: read its statement up to the paragraph on landscapes, not its verification and rationale.
- The plan's table *Foundation entries*: not opened; the entries it names were read by identifier.

## Searches not found or unclear

None.

# Review of the fix

Range 5cd6e968..cc7d8fc9 (36c29613, cc7d8fc9); HEAD is cc7d8fc9. No blocking finding, no new Minor finding.

1. **Important, the band of plain sky: fixed.** The ground and its marks now take at most the share of sky that the foot of the strip takes (`footHazeOf` in `stage-landscape.ts`), 0.35 in clear weather. My probe, run again on the author's renewed shot: deeper forest, column 1572, lines 81 to 96 are `#c7b7b6` in place of the sky `#cbb59c`; edge, column 1100, lines 81 to 96 are grass and snow in place of `#b4bfd4`. By eye the snow and the meadow reach the strip. The shot is the author's; I ran no browser.
2. **Minor, mirrored pictures: fixed.** No tree, spruce or wall of the two kinds is mirrored. Three flat patches of snow still are, which shows no side of light.
3. **Minor, the comment on the snow: fixed.**

**What the fix could have broken.**
- The new shader text follows three.js's `fog_fragment`, whose `fogFactor` and `fogColor` it uses, and stands after the same colour conversion, so its blend equals the library's below the limit. The scene always has a fog.
- At a haze of 0.25 or more the limit is 1, so light and thick snow, mist, blizzard, dust and heat look as before. Only clear and overcast weather change. A layout with no strip, the forest, is unchanged.
- Each stage makes its own renderer and draws one landscape, so no program made for another weather is taken over.
- The new tests read the shader's text and value, since Node draws nothing. The author reports the first one red before the fix; I did not repeat that.
- No code exists only for a test.

**Changed tests.** `tests/view/scene-stage-weather.test.mjs`: the old last assertion, that in clear air no strip changes, held the fault itself. Its replacement keeps the mist part and still holds that what stands on the ground has no such haze; the clear case of the strip and the ground is held by the new test in `scene-stage-landscape.test.mjs`. Justified, and no invariant's test. In "every upright picture takes the light of the ground under it" only the input grew.

**Places that state what changed.** Searched for "far strip", "fog hides", "plain sky" and the foot of a strip in guidelines, skills, foundations, `src/browser`, tests and README: nothing left false.

**Checks**, exit 0: `npm test --` with `tests/view/scene-stage-landscape` (19 passed), `scene-stage-weather` (21), `scene-stage-shader` (1), `scene-landscape` (26), `icons` (53) and `tests/scene-stills` (12), all `.test.mjs`. Not run: a browser, ESLint, Prettier, the foundation check, mutation tests.

**Declined to judge:** the look of overcast weather, whose far ground now shows a fifth of its colour; no drawn map of these kinds has it.

**Working copies:** `.runs/review-slice-16/` made again for test output, removed. **Unread material:** none. **Searches not found or unclear:** none.
