"""Runs measure-away.mjs once for each map and mode, one process after another, and notes what ran beside.

usage: python run-away.py <root of a built copy> <directory of the heavy queue's running entries> [mode...]
Started through the heavy queue, so one entry there is its own. Before each run it waits until no other entry
stands there and the processor is under 15 %; a run beside which a heavy command started is repeated.
"""
import json, os, subprocess, sys, time

ROOT, RUNNING = sys.argv[1:3]
MODES = sys.argv[3:] or ["loops", "camp", "half", "mortal", "one"]
MAPS = [("forest", "forestBest"), ("forestDeep", "forestDeepBest")]
HERE = os.path.dirname(os.path.abspath(__file__))
PS = ("Get-Process | Where-Object { $_.CPU -ne $null } | "
      "ForEach-Object { '{0}|{1}|{2}' -f $_.Id, $_.ProcessName, $_.CPU.ToString([Globalization.CultureInfo]::InvariantCulture) }")


def cpu():
    out = subprocess.run(["powershell", "-NoProfile", "-Command", PS], capture_output=True, encoding="utf-8").stdout
    rows = (line.split("|") for line in out.splitlines() if line.count("|") == 2)
    return {(pid, name): float(used) for pid, name, used in rows}


def beside(before, after, seconds):
    """The share of the whole computer taken, and the processes that took the most, in processors."""
    used = {k: v - before.get(k, 0) for k, v in after.items()}
    total = sum(used.values()) / seconds / os.cpu_count() * 100
    names = {}
    for (_, name), v in used.items():
        names[name] = names.get(name, 0) + v / seconds
    top = sorted(names.items(), key=lambda e: -e[1])[:5]
    return total, ", ".join(f"{n} {v:.2f}" for n, v in top if v >= 0.02) or "nothing over 0.02"


def quiet():
    said = 0
    while True:
        t, a = time.time(), cpu()
        time.sleep(3)
        b = cpu()
        load, top = beside(a, b, time.time() - t)
        others = len(os.listdir(RUNNING)) - 1
        if others <= 0 and load < 15:
            return load, top
        if time.time() - said > 60:
            said = time.time()
            print(f"waiting: {others} other heavy, load {load:.0f} %, {top}", flush=True)


for mode in MODES:
    for map_id, program in MAPS:
        while True:
            load, top = quiet()
            t, a = time.time(), cpu()
            out = subprocess.run(["node", os.path.join(HERE, "measure-away.mjs"), ROOT, map_id, program, mode],
                                 capture_output=True, encoding="utf-8")
            others = len(os.listdir(RUNNING)) - 1
            _, during = beside(a, cpu(), time.time() - t)
            if out.returncode:
                sys.exit(out.stderr)
            print(out.stdout.rstrip())
            print(f"  {time.strftime('%Y-%m-%d %H:%M:%S')}; before: load {load:.0f} % ({top}); beside, in processors, "
                  f"the run's own ended process left out: {during}; other heavy commands at the end: {others}", flush=True)
            if others <= 0:
                break
            print("  repeated, since a heavy command ran beside", flush=True)
