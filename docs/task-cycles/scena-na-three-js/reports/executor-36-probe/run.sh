# run.sh <session> <tag> <mode> <chunk> names...
s=$1; tag=$2; mode=$3; chunk=$4; shift 4
mkdir -p .runs/executor-36/shots/$tag .runs/executor-36/res
i=0
while [ $# -gt 0 ]; do
  batch=(); while [ $# -gt 0 ] && [ ${#batch[@]} -lt $chunk ]; do batch+=("$1"); shift; done
  node .runs/executor-36/gen.mjs .runs/executor-36/res/$tag-$i.js .runs/executor-36/shots/$tag $mode "${batch[@]}"
  playwright-cli -s=$s --raw run-code --filename .runs/executor-36/res/$tag-$i.js > .runs/executor-36/res/$tag-$i.json
  echo "batch $i done $(head -c 100 .runs/executor-36/res/$tag-$i.json)"
  rm .runs/executor-36/res/$tag-$i.js; i=$((i+1))
done
