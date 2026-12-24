set -e
cd .runs/executor-18
S=../../assets/sprites; python lair.py $S >/dev/null; python dead.py $S >/dev/null
node data.mjs; cd ../..; npx prettier --write src/browser/sim/data/landscape-lair.ts src/browser/sim/data/landscape-dead-zone.ts >/dev/null
ls $PWD/assets/sprites/lair-scene.png >/dev/null 2>&1 || { cp assets/sprites/pack-scene.png assets/sprites/lair-scene.png; cp assets/sprites/pack-scene.png assets/sprites/dead-zone-scene.png; }
npm run build > .runs/executor-18/build.txt 2>&1 || { tail -20 .runs/executor-18/build.txt; exit 1; }
node scripts/scene-stills.mjs | grep -E "lair|dead"
cd .runs/executor-18
for m in p e; do for l in lair1 deadZone1 deadZone2 deadZone3; do mkdir -p st/$m-$l; (cd ../..; node scripts/scene-stills.mjs --layout $l $([ $m = e ] && echo --equal) .runs/executor-18/st/$m-$l >/dev/null); cp st/$m-$l/*.png st/$m-$l.png; done; done
