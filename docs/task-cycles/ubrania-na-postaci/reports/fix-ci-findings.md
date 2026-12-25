# Findings of the red CI run of the request's head db701af3 (run 51742940110, part 1)

`tests/invariants/test_cross_part_imports.py`, `test_every_import_of_the_repository_stays_within_the_part_map`, fails:

- `tests/view/worn-layers.test.mjs:4` imports `.claude/skills/loop2-scene-art/image.mjs`: the part browser-view does not list the part agent-workflow in *Depends on*.
- `tests/view/worn-layers.test.mjs:15` imports `scripts/mage-materials.mjs`: browser-view does not list build-tools.
- `tests/view/worn-layers.test.mjs:16` imports `scripts/mage-sprites.mjs`: the same.

The other parts of the run passed. The test file is new in this task, so the failure is this change's.
