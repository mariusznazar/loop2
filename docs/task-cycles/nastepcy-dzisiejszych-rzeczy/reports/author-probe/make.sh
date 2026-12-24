set -e
node .runs/author/art.mjs
O=assets/sprite-variants/things
for t in stick berry moss dust; do for n in 1 2 3; do mkdir -p $O/$t/$n; echo "$t $n"; node .claude/skills/loop2-scene-art/grid.mjs to-png .runs/author/grids/$t-$n.txt $O/$t/$n/picture.png; done; done
for n in 1 2 3; do mkdir -p $O/campfire/$n; for p in full low; do echo "fire $n $p"; node .claude/skills/loop2-scene-art/grid.mjs to-png .runs/author/grids/campfire-$n-$p.txt $O/campfire/$n/$p.png; done; printf '{ "frames": { "full": 4, "low": 4 } }\n' > $O/campfire/$n/variant.json; done
i=1; for f in 8 6 7; do printf '{ "frames": { "picture": %s } }\n' $f > $O/dust/$i/variant.json; i=$((i+1)); done
node .runs/author/look.mjs
