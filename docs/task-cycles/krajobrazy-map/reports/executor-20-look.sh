cd the task's worktree || exit 1
npm run build > .runs/executor-20/build.log 2>&1 || { tail -20 .runs/executor-20/build.log; exit 1; }
D=.runs/executor-20; mkdir -p $D/still $D/one
for k in ${KEYS:-slope1 slope2 slope3 ridge1 ridge2 ridge3}; do
 node scripts/scene-stills.mjs --layout $k $D/one >/dev/null && cp $D/one/${k%?}-scene.png $D/still/p-$k.png
 node scripts/scene-stills.mjs --layout $k --equal $D/one >/dev/null && cp $D/one/${k%?}-scene.png $D/still/e-$k.png
done
node $D/faults.mjs; python $D/over.py
