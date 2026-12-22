# Designer's report — spotkanie-rzemieslnika

Status: `done`. Spec: `.runs/task-cycles/spotkanie-rzemieslnika/spec.md`.

## What the spec settles

1. The inputs lie in a new directory, `assets/sprite-sources/craftsman/`: four strips of the pack's
   base character, only the 24 frames the game uses, and four outfit files of the same sizes.
2. The list of `sprite-credits` names the four finished files and not the inputs; `README.md` says
   in a sentence where the inputs come from.
3. The script `scripts/craftsman-sprites.mjs` reads and writes PNG with the code of the skill
   `loop2-scene-art`; the part map lets `build-tools` depend on `agent-workflow`.
4. A Node test, `tests/craftsman-sprites.test.mjs`, compares the finished files with their inputs
   pixel by pixel.

No reserved choice was met: nothing new is installed, run or paid for.

## Questions sent

None. The two carried questions could be settled from the task, the foundation and the code.

## For the orchestrator to weigh

- **Licence.** `mariusznazar/loop2` is public (`gh repo view`, 2026-12-22). The pack's terms allow
  altering and using the arts and forbid selling them; they say nothing about passing the graphics
  on in source form. The spec accepts the four strips as the same kind of use as the sprites already
  in the repository, and has the new decision name the silence. The human should see this in the
  request. If it is not acceptable, the way back is the strips outside the repository, at the price
  of the comparing test.
- **A new decision and a change of the part map** come from this spec and are not among the entries
  the human saw in the task. The map change is one the task's second carried question names.
- `build-tools` and `agent-workflow` will depend on each other. The part map template has no rule
  against it, and `account-server` and `build-tools` already do.
- The test of the kind `node-script` must copy `.claude/skills/loop2-scene-art/` beside `scripts/`,
  or importing the new script fails there.

## Ways weighed

| Choice | Taken | Rejected, and why |
|---|---|---|
| Place of the inputs | `assets/sprite-sources/` | under `assets/sprites/`: enters the image's build stage and the wording of `sprite-credits`; under `scripts/`: copied into the build stage; outside the repository: not repeatable from a clone, no comparing test; letter grids: a second format in the script |
| List of `sprite-credits` | finished files only | inputs too: the list would call files no build copies pictures of the game |
| PNG code | import from the skill | moving it to `scripts/`: changes both copies of the skill, its scripts, its tests and the linter's reach; own code: over 200 lines twice; running the skill's commands: a dependency the import test cannot see; an npm library: a choice of technology, not needed |
| Agreement of files and inputs | a test in the gate | an option of the script: does the same outside the gate; nothing: a forgotten run passes unseen |

## What was checked, and how

- The four source sheets, with `sheet-frames.mjs measure` and a throwaway script: sizes 256, 384, 512
  and 512 × 64, only alpha 0 and 255, the figures' boxes as the spec's constraints give them.
- The twelve outfit colours of the accepted trial: each is held by a picture in `assets/sprites/`.
- `cli.mjs`, `image.mjs`, `png.mjs` and `jpeg.mjs` start nothing at import: read, not run.
- `copySpriteFiles`, `Dockerfile` and `.dockerignore`: the new directory reaches neither the build
  nor its context. Read, no image was built.
- No gate and no measurement was run, as the handoff says.

## The four checks of the spec

1. Placeholders or empty sections: none.
2. Contradictions: none found between sections, with the task or with the entries read.
3. Scope: the spec covers one choice. The task itself holds two separable changes, the craftsman and
   the two kinds of scripts (*To do* 10); the human put both in it, so this is only noted.
4. Requirements that read two ways: one, whether "holds what the join makes" means bytes or pixels.
   Settled as pixels.

## Reaches beyond the dispatch

- `D-351`, the invariant `cross-part-imports` and the head of its test; D-29: whether the import is
  allowed and what the linter covers.
- `D-76`: D-273 reads what changes a boundary by it.
- The invariants `tracked-file-private-paths` and `tracked-file-private-names`: what `README.md` may say.
- The fact `pixel-crawler-terms`, and `Terms.txt` in the pack: the licence.
- Part map entries account-server, balance-tools, test-helpers and product-foundation: mutual
  dependencies and the owners of tests.
- `.the-way/elements/part-map/template.md` and its skill; `reserved_choices.md`; the head of
  `.the-way/task-cycle/remarks_check.py`: the rules for *Depends on* and *Trust boundary*, what is
  reserved, the form of this report.
- `scripts/build.mjs`, `scripts/static-files.mjs`, `scripts/test.py` (its file patterns),
  `.dockerignore`, `eslint.config.mjs`, `.gitattributes`, the sprite parts of
  `src/browser/sim/data/scene.ts` and `tests/view/icons.test.mjs`, and the tests of the skill: what
  the build copies, and what a new file must satisfy.
- `assets/README.md` of the predecessor game's private repository: it names the pack as the free
  edition. The spec does not cite it, because no tracked file may.

## Working copies

`.runs/designer/` held two throwaway scripts, `alpha.mjs` (sizes, alpha and colours of a sheet) and
`pal.mjs` (which sprite holds each trial colour). Both and the directory were removed. Nothing
remains, and no tracked file changed.

**Unread material:** none

**Searches not found or unclear:**

- The terms of the Pixel Crawler pack, in the fact `pixel-crawler-terms` and in the pack's `Terms.txt`, do not say whether its graphics may be passed on in source form, such as in a public repository.
- The pack's `Terms.txt` and the online document the fact `pixel-crawler-terms` quotes are not the same text: the file has no point about a saxophone solo, and it adds point 2.1 on altered assets, which the fact does not quote.
- The part map template does not say whether two parts may name each other in *Depends on*; the map of loop2 already has such a pair, so the spec takes it as allowed.
