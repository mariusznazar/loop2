# The second set of the timings with the control around it, run from the root of the built copy measured.
# bash second-set.sh <root of a built copy of 8a481df6> <directory of the running heavy commands>
# The spans of one character (run-away.py with the mode `one`) and one control more were run right after it.
set -e
here=$(dirname "$0")
control() { for root in "$1" .; do for m in "forest forestBest" "forestDeep forestDeepBest"; do
  echo "control $(date +%T), code of $([ "$root" = . ] && echo 060e67a25 || echo 8a481df6)"
  node "$here/measure-280.mjs" "$root" $m endless; done; done; }
control "$1"
python -B "$here/run-away.py" . "$2" loops camp half mortal
control "$1"
