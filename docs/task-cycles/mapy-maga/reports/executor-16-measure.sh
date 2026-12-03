#!/usr/bin/env bash
# The six measuring commands of the slice, five lanes side by side, then the chain of the club check.
cd the task's worktree || exit 1
r=.runs/executor-16/run.sh
(
  bash $r group-a --maps forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone
  bash $r group-b --maps forestDeep2,forestDeep3,forestDeep4
) &
bash $r group-c --maps slope,forestLair,wasteland &
bash $r cmp-deadzone --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages &
bash $r cmp-ravine --maps forestRavine --thing-program ravineClub --holder-programs deadZoneClubAndBandages &
(
  bash $r cmp-wasteland --maps wasteland --thing-program forestSettledWrap
  node .runs/executor-16/chain.mjs .runs/executor-16/chain.json >.runs/executor-16/out/chain.log 2>&1
  echo "chain exit: $?" >>.runs/executor-16/out/chain.log
) &
wait
echo "all measurements ended"
