cd .runs/executor-20 || exit 1
rm -rf grids; python -B slope.py && python -B ridge.py || exit 1
cd ../..
for g in .runs/executor-20/grids/*.txt; do node .claude/skills/loop2-scene-art/grid.mjs to-png "$g" "assets/sprites/$(basename "$g" .txt).png" >> .runs/executor-20/png.log 2>&1 || { tail -3 .runs/executor-20/png.log; exit 1; }; done
node .runs/executor-20/layout.mjs && npx prettier --write src/browser/sim/data/landscape-{slope,ridge}.ts >/dev/null
