"""Shows whether lines are lost when processes append to one file at the same moment, as the made-up
tests COUNTS of tests/quality/test_invariant_processes.py do. Usage: python review-probe-append.py"""

import multiprocessing
import os
import tempfile
import time


def append(path, at):
    while time.time() < at:
        pass
    with open(path, "a") as counts:
        counts.write("4\n")


if __name__ == "__main__":
    lost = 0
    with tempfile.TemporaryDirectory() as folder, multiprocessing.Pool(4) as pool:
        for number in range(200):
            path = os.path.join(folder, str(number))
            at = time.time() + 0.02
            pool.starmap(append, [(path, at)] * 4, chunksize=1)
            with open(path) as counts:
                lost += len(counts.read().split()) != 4
    print("rounds of 200 with a lost line:", lost)
