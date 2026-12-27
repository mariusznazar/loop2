# dispatch.sh N class model-name : write handoff and record base
R=.runs/task-cycles/wydobycie-rzemieslnika
PYTHONIOENCODING=utf-8 python -B $R/make_handoff.py $1 || exit 1
base=$(git rev-parse --short=8 HEAD)
cd $R
python rec.py row $1 $base "$2, the-way-stage, $3 (asked)" "see plan" "" "" "" 2>/dev/null
python rec.py ev "slice $1" "the-way-stage, $3 (asked)" reports/executor-$1-handoff.md reports/executor-$1-report.md dispatched 2>/dev/null
echo base $base
