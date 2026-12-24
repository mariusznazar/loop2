T="python -B scripts/test.py"; I=tests/quality/test_invariant_processes.py; G=tests/quality/test_test_gate.py
verdict() { python -c "import re,sys; t=sys.stdin.read(); print(sorted(set(re.findall(r'^(?:FAIL|ERROR): (test_\w+) \(test_(?:invariant_processes|test_gate)', t, re.M))), t.strip().splitlines()[-1])"; }
for i in 1 2 3 4 5 6 7 8 9 10; do $T $I > .runs/author/out 2>&1; echo "run $i exit $? $(verdict < .runs/author/out)"; done
$T $G > .runs/author/out 2>&1; echo "test_gate exit $? $(verdict < .runs/author/out)"
cp scripts/test.py .runs/author/test.keep
sed -i 's/^INVARIANT_PROCESSES = 4/INVARIANT_PROCESSES = 3/' scripts/test.py; $T $I > .runs/author/out 2>&1; echo "default 3 exit $? $(verdict < .runs/author/out)"; cp .runs/author/test.keep scripts/test.py
sed -i 's/ThreadPoolExecutor(len(directories))/ThreadPoolExecutor(1)/' scripts/test.py; $T $G > .runs/author/out 2>&1; echo "one thread exit $? $(verdict < .runs/author/out)"; cp .runs/author/test.keep scripts/test.py
git diff --stat scripts
