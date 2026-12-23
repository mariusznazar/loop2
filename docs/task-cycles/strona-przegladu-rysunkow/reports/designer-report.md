# Designer report — strona-przegladu-rysunkow

Status: done. Spec: `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`. No product file was changed; no test, build or browser was run.

## Questions sent and answers

None sent. The task, its answers and the foundation settle what a question would ask. Three readings were picked and stand in the spec with their cost:

- "ten sam ruch zaczyna się we wszystkich w tej samej chwili, także przy każdym powtórzeniu": literal, so a variant with a shorter loop waits on its last frame for the longest one of its row.
- A misspelt or unknown file name in a variant stops the command; it is not taken for a gap.
- A landscape variant with one tree missing is a gap as a whole, not a forest with holes.

## Ways weighed

| Choice | Taken | Lost, and why |
|---|---|---|
| Many drawings at once | One stage per size off the page, each drawing copied to its own 2D canvas; three contexts at most | A context per drawing: over 16. One large canvas in windows: needs a crop in the stage and slips while scrolling. Keeping all frames: hundreds of MB on a phone |
| Crop | Copied from the finished whole frame | A crop in the camera: blur and shadows count in the whole frame, and the game would carry the code |
| Other forest | The stage is given its landscape; the data has a list of landscapes | A switch by a map's identifier in the stage |
| Other campfire or dust | An optional mark on the thing, set by the timeline | Lists of addresses handed to the stage: the meaning in two places |
| Dust | 160 ms a frame, as in a fight | 300 ms: the game plays it once at that tempo |
| Script and server | Own, under a subdirectory on 127.0.0.1 | Sharing with the kitchen-sink: its script works at import, and its invariant and D-76 would change |
| Fonts | Not taken; `@font-face` left out of the page's copy of the tokens | Taking them: a new recipient, so the font refusal test of D-76 falls due |
| Variants | A directory per variant with a small description of frames | A list in code; frame counts in file names; every size written out |
| PNG check | A small module in `scripts/` | The skill's reader: not in the server image and passes over additional chunks. A library: too much for one closed format |
| Out of the game | The build refuses page code the compiler wrote and a variant in the bundle, and a test | A search of the output alone: empty while no variant stands in the repository |

## Reasons quoted for the code that changes

- Landscape read from data: commit `810400e5`, quoted in the spec, decision 3.
- Campfire and dust recognised by address: the messages of `92ffb59b`, `435e07cc` and `1f4838f6` give no reason. The record of that cycle (commit `6c6b35e6`, `docs/task-cycles/scena-na-three-js/reports/executor-29-report.md`, line 108) gives one for the sibling case in the same file, the character's address: a mark in the timeline "is outside the *Change*". The spec says it is the sibling's. For the flames and the dust themselves no reason was found.
- Sprites with one recipient: commit `688e133a`, "never into the kitchen-sink page".

## Four checks

1. Placeholders: none.
2. Contradictions: none found between sections, with the task or with the entries read. D-539's refusal of "a second reader of PNG files" speaks of the craftsman's script; the spec says why the new check is another case.
3. Scope: one change. Decisions 3, 4 and 10 could stand alone, but only the page needs them.
4. Two readings: the three above, picked and written down.

## Checked in documentation

- 16 WebGL canvases in Chrome and Safari: https://developer.chrome.com/docs/web-platform/webgpu/from-webgl-to-webgpu.
- The oldest context is lost by force over the limit: Chromium, `webgl_rendering_context_base.cc`, main branch.
- Giving a context back early: MDN, WebGL best practices.

## Risks the planner and the reviewers should know

- The speed of drawing whole frames for all drawings in sight is not measured, on a computer or a phone. The design drops frames there and keeps variants in step.
- A variant of the campfire whose embers are not strongly red does not glow, on the page as in the game.
- `krajobrazy-map` will shape the list of landscapes its own way; the later merge joins the two.

## Reaches beyond the dispatch

- D-73, read whole, since position 10 changes its list.
- `scripts/{kitchen-sink,static-files,build,forest-scene}.mjs`, `test_application_build_kitchen_sink.py`, `package.json`, the TypeScript configurations, `Dockerfile`, `.dockerignore`, the skill's `png.mjs`: to weigh the script, the output and the check.
- `scene-*.ts`, `stage-*.ts`, `credits.ts`, `credit-lines.ts`, `credits-section.tsx`, the kitchen-sink's entry: to see what the page can reuse.
- The record of the cycle `scena-na-three-js` in commit `6c6b35e6` (by search) and merged request 237 (by search): for reasons of the present code.
- The chunks of the 40 files of `assets/sprites/`, by a one-time script: all hold only IHDR, IDAT and IEND, as the task says.

**Unread material:** none

**Searches not found or unclear:**

- The limit of WebGL contexts in Chrome on Android was not found in documentation; a secondary page that search results quote with "eight" refused the request (HTTP 403). The design holds three contexts.
- No commit gives the reason why the stage recognises the campfire and the dust by the address of their file.

## Working copies

`.runs/designer/` in the worktree held a small extraction script and text extracts. It was removed before the first return. The revision made no copy.

## Revision after the review of the spec

All five findings of `reports/spec-findings.md` were checked against the repository and hold; none is contested.

| Finding | What was seen | Changed in `spec.md` |
|---|---|---|
| 1. The guard | `scripts/build.mjs` bundles from `dist/browser/main.js`, and the docstring of `test_application_build_kitchen_sink.py` says an import brings the page in "despite `tsconfig.browser.json` excluding its directory" | Decision 11: the build stops at anything in `dist/browser/drawings/` after the compiler, and at a variant among the bundle's inputs; a stopped build removes its output. The tests get three probes, one with an import of a type alone |
| 2. The dust | `scuffleCloud` puts the middle on the gap beside the mage, not on the mage; its lower edge is `cloudUp` above the ground line | Decision 2 alone gives the place: column 176, 3 scene pixels above the ground line, the same for variants. Decision 6 points there. `sink` is for creatures alone, counted from the ground line down, 0 when left out |
| 3. A missing picture of the game | Decision 10 read only the files present | Decision 10: `npm run drawings` stops with the name of a picture the data names and the directory lacks; a test |
| 4. D-76 and D-273 | The rationale of D-76 and the relations of D-273 read as the finding says | D-76 loses the end of one sentence. D-273 loses both relations and the reading of the boundary, which nothing needs any more, and names the two builds that take the files; one test comment that cites the reading changes |
| 5. Interlaced PNG | None of the 40 files is interlaced; the refusal was the spec's own | Decision 10 accepts it, so the invariant's sentence stays as planned |

The four checks were made again on the revised text: no placeholder; the place of the dust stands in one decision only; still one change; no new sentence with two readings found.

A choice made in the revision: the dust stands on the clearing's middle column and not on the gap's, because the page shows it with no creature beside it, and the crop is centred on it either way. Cost if wrong: one number.
