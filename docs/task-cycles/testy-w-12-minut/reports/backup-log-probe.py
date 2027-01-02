"""Runs of the failing case of test_account_save_backup_failure_notice.py, with its own fixture and
its own assertion, against the unchanged deploy/loop2-backup.

usage: python -B backup-log-probe.py <root> <plant> <signal> <runs> [<processes>]
plant: none      the stand-ins as they are
       <n>       the stand-in of age waits n seconds after it has read its input
       after-end it waits until the log holds the line "end:", and the log is read a second later
"""
import collections, concurrent.futures, sys, time
from pathlib import Path

root, plant, signal, runs = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
sys.path[:0] = [str(Path(root, "tests", "invariants")), str(Path(root, "tests", "deploy"))]
import backup_script_support as support
import test_account_save_backup_failure_notice as case

WAIT = {"none": "", "after-end": 'until grep -q "end: " "$stubs/../var/log/loop2-backup.log"; do sleep 0.05; done'}
support.BEFORE["age"] += "\n" + WAIT.get(plant, f"sleep {plant}")
if plant == "after-end":
    read = support.BackupFixture.log_text
    support.BackupFixture.log_text = lambda self: (time.sleep(1), read(self))[1]


def once(_):
    fixture = support.BackupFixture()
    try:
        fixture.answer("docker", action=signal)
        result = fixture.run()
        try:
            case.EveryFailedEndCallsPusher().assert_log_says_failed(result)
            return "pass", result.code, None
        except AssertionError:
            return "FAIL", result.code, result.log
    finally:
        fixture.remove()


if __name__ == "__main__":
    with concurrent.futures.ThreadPoolExecutor(int(sys.argv[5]) if len(sys.argv) > 5 else 1) as pool:
        got = list(pool.map(once, range(runs)))
    print(plant, signal, dict(collections.Counter((g[0], g[1]) for g in got)))
    print(next((g[2] for g in got if g[2]), ""))
