import pathlib, subprocess, sys
p = pathlib.Path(".github/workflows/measure-progression.yml"); o = p.read_bytes(); s = o.decode().replace("\r\n", "\n")
B = {
 "run scp step": ("      - name: Measure\n", "      - run: scp -r dist host:/srv\n      - name: Measure\n"),
 "quoted key run": ("      - name: Measure\n", "      - \"run\": scp -r dist host:/srv\n      - name: Measure\n"),
 "flow step": ("      - name: Measure\n", "      - { run: scp -r dist host:/srv }\n      - name: Measure\n"),
 "run with space": ("      - name: Measure\n", "      - run : scp -r dist host:/srv\n      - name: Measure\n"),
 "ssh action": ("      - name: Measure\n", "      - uses: a/ssh@" + "a" * 40 + "\n      - name: Measure\n"),
 "second job": ("\njobs:\n", "\njobs:\n  ship:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: scp a b\n"),
 "reusable workflow": ("\njobs:\n", "\njobs:\n  ship:\n    uses: ./.github/workflows/x.yml\n"),
 "environment": ("    timeout-minutes: 360\n", "    timeout-minutes: 360\n    environment: production\n"),
 "os.system": ("          seconds = round", "          os.system('scp a b')\n          seconds = round"),
 "subprocess.run": ("          seconds = round", "          subprocess.run(['scp','a','b'])\n          seconds = round"),
 "import socket": ("          import os\n", "          import os\n          import socket\n"),
 "secret": ("          FLAGS: ${{ inputs.flags }}\n", "          FLAGS: ${{ inputs.flags }}\n          K: ${{ secrets.K }}\n"),
 "packages write": ("  contents: read\n", "  contents: read\n  packages: write\n"),
}
for n, (a, b) in B.items():
    assert a in s, n
    p.write_bytes(s.replace(a, b, 1).encode())
    r = subprocess.run([sys.executable, "-B", "-m", "unittest", "tests/agent_workflow/test_measure_workflow.py"], capture_output=True, text=True)
    print(n, "->", "caught" if r.returncode else "PASSES", [l.split()[1] for l in r.stderr.splitlines() if l.startswith(("FAIL:", "ERROR:"))])
p.write_bytes(o)
