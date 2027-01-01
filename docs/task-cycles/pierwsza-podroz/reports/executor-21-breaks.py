import subprocess, sys
V = "src/browser/view/"
M = [
 ("journey always passes", V+"clock.ts", "const onJourney = store.journey?.shows() === true;", "const onJourney = store.get().journey !== undefined;", "journey-clock"),
 ("death not settled", V+"clock.ts", "settleJourneyDeath(loops.state, moment).state", "loops.state", "journey-clock"),
 ("fight not slowed", V+"clock.ts", "const held = kept === null ? 0 : heldBackMs(kept, seen, span);", "const held = 0;", "journey-clock"),
 ("leaving does not pause", V+"journey-store.ts", "if (journey && !mapRunEnded(journey) && !journey.paused)", "if (!journey)", "journey-clock"),
 ("end not saved", V+"state-store.ts", "if (endedRun || endedJourney ||", "if (endedRun ||", "journey-saving"),
 ("rhythm reads the map run", V+"state-store.ts", "passes(outing().get())", "passes(state)", "journey-saving"),
 ("tracker reads the map run", V+"state-store.ts", "get: () => outing().get(),", "get: () => state,", "journey-clock"),
 ("pace of maps", V+"journey-store.ts", "take(setJourneyPace(game.get(), pace))", "take({ state: { ...game.get(), pace }, events: [] })", "journey-saving"),
]
for name, path, a, b, t in M:
    with open(path, encoding="utf-8", newline="") as f: s = f.read()
    assert s.count(a) == 1, (name, s.count(a))
    try:
        with open(path, "w", encoding="utf-8", newline="") as f: f.write(s.replace(a, b))
        r = subprocess.run(f"npm test -- tests/view/{t}.test.mjs", shell=True, capture_output=True, errors="replace", text=True, encoding="utf-8")
        out = (r.stdout + r.stderr).splitlines()
        print(name, "exit", r.returncode, [l.strip()[:110] for l in out if "✖" in l or "not ok" in l or "rror" in l][:5], [l.strip() for l in out if "error TS" in l][:2], flush=True)
    finally:
        with open(path, "w", encoding="utf-8", newline="") as f: f.write(s)
