#!/usr/bin/env bash
# One after another, each alone: base check-map on one thread, then the head at its default threads:
# check-map, the progression and the wall comparison on seeds 1-100, progression --maps forest 1-100,
# and the full progression.
set -u
rw=./.runs/review-whole
bash "$rw/timed.sh" "$rw/base" base-checkmap check-map --overlay balance/overlays/example.json
bash "$rw/timed.sh" "$rw/head" head-checkmap check-map --overlay balance/overlays/example.json
bash "$rw/timed.sh" "$rw/head" head-prog100 progression --seeds 1-100
bash "$rw/timed.sh" "$rw/head" head-thing100 progression --maps forestRavine --thing-program ravineClub --seeds 1-100
bash "$rw/timed.sh" "$rw/head" head-forest100 progression --maps forest --seeds 1-100
bash "$rw/timed.sh" "$rw/head" head-full progression
echo phaseBC done
