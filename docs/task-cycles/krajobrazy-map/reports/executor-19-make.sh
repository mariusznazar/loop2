cd .runs/executor-19 || exit 1
python waste.py && python den.py || exit 1
cd ../..
for g in .runs/executor-19/grids/*.txt; do node .claude/skills/loop2-scene-art/grid.mjs to-png "$g" "assets/sprites/$(basename "$g" .txt).png" || exit 1; done
node .runs/executor-19/layout.mjs && npx prettier --write src/browser/sim/data/landscape-{wasteland,den}.ts >/dev/null
