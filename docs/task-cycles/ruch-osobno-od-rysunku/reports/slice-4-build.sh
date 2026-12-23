set -e
node .runs/executor-4/make.mjs
for f in bodies arms; do node .claude/skills/loop2-scene-art/grid.mjs to-png .runs/executor-4/$f.grid.txt assets/sprites/craftsman-$f.png; done
node .runs/executor-4/look.mjs .runs/executor-4/look-arms.png 7 arms
node .runs/executor-4/look.mjs .runs/executor-4/look-bodies.png 7 bodies
node .runs/executor-4/look.mjs .runs/executor-4/look-walk.png 7 walk
