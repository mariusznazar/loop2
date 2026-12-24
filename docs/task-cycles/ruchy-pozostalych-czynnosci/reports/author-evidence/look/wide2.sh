npm run build > .runs/author/w-build.txt 2>&1; echo "build $?"
node --test --test-concurrency=2 "tests/view/*.test.mjs" tests/forest-scene.test.mjs tests/drawings-server.test.mjs tests/mage-sprites.test.mjs tests/craftsman-sprites.test.mjs tests/png-check.test.mjs > .runs/author/w-node.txt 2>&1; echo "node $?"
for t in sprite_file_content cross_part_imports simulation_isolation simulation_type_check node_script_rules application_build_drawings application_build_output loop2_container_sprites; do python -B scripts/test.py tests/invariants/test_$t.py > .runs/author/w-$t.txt 2>&1; echo "$t $?"; done
python -B .the-way/gate/run_tests.py tests/quality > .runs/author/w-quality.txt 2>&1; echo "quality $?"
