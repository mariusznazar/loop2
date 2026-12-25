# Handoff: designer of the spec (write-spec)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/spec/SKILL.md, variant: write the spec.

Open choice: how to lay out the layers and depths of worn things in files (assets/sprites/) and in the game's data, and how to lay them over one another in the scene, in Siedziba and on the screen Postać, where CSS alone moves the figure (D-389, D-445) — point 3 of *To do* and both pixel-equality criteria; also whether the shield and the carrier have one drawing for both figures. Settle too how the drawings of the six new things are made (by the pipeline of the-scene-art of this repository) as far as the design depends on it.

Spec path: .runs/task-cycles/ubrania-na-postaci/spec.md
Report path: .runs/task-cycles/ubrania-na-postaci/reports/designer-report.md (the report file is the input of the cycle's scripts, e.g. task-cycle/remarks_check.py; write it).
Working copies: .runs/designer/

Foundation entries to read, each whole, from foundations/: decisions D-539, D-540, D-389, D-445, D-550, D-271, D-720, D-710, D-711, D-640, D-600, D-554, D-415, D-272, D-452; invariants sprite-file-content, sprite-credits, loop2-container-sprites, content-identifiers, scene-picture-coverage; the parts browser-view, build-tools and simulation of part_map.md.
Guidelines, each whole: guidelines/coding.md, coding-content-data.md, coding-browser-module.md, coding-node-script.md, testing.md, styleguide-browser-view.md. Skill of the scene's pictures: .claude/skills/loop2-scene-art/SKILL.md.

Code to start from: scripts/mage-materials.mjs, mage-sprites.mjs, craftsman-sprites.mjs, assets/sprite-sources/*, src/browser/sim/data/figures.ts, src/browser/view/scene-figure.ts, scene-picture.ts, scene-pictures.ts, scene-timeline.ts, scene-fight-frame.ts, scene-thing.ts, camp-picture.ts, character-figure.tsx, character-portrait.tsx, src/browser/drawings/.

Boundary: return the spec; no plan and no code. Questions go to the orchestrator.
