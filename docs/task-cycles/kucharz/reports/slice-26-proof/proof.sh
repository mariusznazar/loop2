cd "$(dirname "$0")/../.." || exit 1
(cd .runs/executor-26/base && npm ci --no-audit --no-fund && node scripts/build.mjs) || exit 1
date
node .runs/executor-26/proof.mjs .runs/executor-26/base .runs/executor-26/out/base
echo "base exit $?"
date
node scripts/build.mjs || exit 1
node .runs/executor-26/proof.mjs . .runs/executor-26/out/new
echo "new exit $?"
date
