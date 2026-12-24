# Usage: compare.sh <out dir> <base dir> <head dir>; both hold a built dist and the same game data.
set -e
for jobs in 2 1; do
  for n in base head; do
    d=$2; [ $n = head ] && d=$3
    cd "$d"; s=$(date +%s)
    node balance/cli.mjs progression --maps forest,forestDeep,forestPack,forestDeep2 --seeds 1-100 --jobs $jobs --out "$1/$n-$jobs.md"
    echo "$n jobs $jobs: $(( $(date +%s) - s )) s"
  done
  cmp "$1/base-$jobs.md" "$1/head-$jobs.md" && echo "identical, jobs $jobs"
done
cmp "$1/head-1.md" "$1/head-2.md" && echo "identical, one thread and two"
