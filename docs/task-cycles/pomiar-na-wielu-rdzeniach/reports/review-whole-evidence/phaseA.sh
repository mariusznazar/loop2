#!/usr/bin/env bash
# Identity runs on seeds 1-100: base and head at --jobs 1, four single-thread processes side by side.
set -u
rw=./.runs/review-whole
bash "$rw/timed.sh" "$rw/base" base-prog100 progression --seeds 1-100 &
bash "$rw/timed.sh" "$rw/base" base-thing100 progression --maps forestRavine --thing-program ravineClub --seeds 1-100 &
bash "$rw/timed.sh" "$rw/head" head1-prog100 progression --seeds 1-100 --jobs 1 &
bash "$rw/timed.sh" "$rw/head" head1-thing100 progression --maps forestRavine --thing-program ravineClub --seeds 1-100 --jobs 1 &
wait
echo phaseA done
