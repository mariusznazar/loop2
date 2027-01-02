# Part map

## browser-view

The part draws the game's screens in the browser, sends the browser's requests to the account and save server, reports to that server each distinct line its last-resort handling writes, for an error nothing handled and for the first refused packed save, keeps in the browser's lasting storage the lasting state it holds, the last judging of each character, program and map of a game, for a map whose data name a creature for it, the record of the most health that creature lost in one fight of a judging, and the setting of the switch „Objaśnienia” in the header of the program, and holds the kitchen-sink page that shows the shared controls, roles and tiles in every state and the drawings page that shows the drawings of the game's scene beside their variants.

- **Files:** src/browser/*.ts
  src/browser/*.css
  src/browser/index.html
  src/browser/view/**
  src/browser/kitchen-sink/**
  src/browser/drawings/**
  assets/icons/**
  assets/fonts/**
  assets/sprites/**
  assets/sprite-sources/**
  assets/sprite-variants/**
  tests/view/**
  tests/account-api.test.mjs
  tests/invariants/test_browser_view_framework.py
  tests/invariants/test_icon_file_content.py
  tests/invariants/test_browser_view_token_values.py
  tests/invariants/test_browser_view_focus_outline.py
  tests/invariants/test_design_token_contrast.py
  tests/invariants/test_design_token_sources.py
- **Depends on:** simulation · account-server
- **Trust boundary:** assets/icons/**
  assets/fonts/**
  assets/sprites/**
  assets/sprite-sources/**
  assets/sprite-variants/**
  src/browser/view/screen-address.ts
  src/browser/view/email-confirmation.ts
  src/browser/view/password-reset.ts
  src/browser/view/judging-cache.ts
  src/browser/view/descriptions-setting.ts

## simulation

The part computes the game: the game state, the map run, the journey and its world, the character's program and the passing of game time, from the game's data, and holds the game's data, the pictures of its scene and the words that name the game included.

- **Files:** src/browser/sim/**
  tests/sim/**
  tests/invariants/program_fixture.py
  tests/invariants/test_simulation_isolation.py
  tests/invariants/test_new_mechanic_entries.py
- **Depends on:** none
- **Trust boundary:** src/browser/sim/saved-game.ts
  src/browser/sim/carried-closing.ts
  src/browser/sim/carried-elements.ts
  src/browser/sim/carried-numbers.ts
  src/browser/sim/carried-outings.ts
  src/browser/sim/carried-programs.ts
  src/browser/sim/carried-save.ts
  src/browser/sim/carried-team.ts
  src/browser/sim/document-checks.ts
  src/browser/sim/program-check.ts
  src/browser/sim/variable-check.ts

## account-server

The part is the account and save server: it serves the built game, handles the HTTP requests sent to it, owns the persistence of accounts, sessions and each player's saved game state and previous save, sends account email through the mail service, accepts the report of a failure that the browser sends and writes it as one line of its log, gives the operator a command that blocks and unblocks a player account, a command that grants and revokes the previous-save privilege of a player account, a command that gives and takes the owner role of an account and a command that writes one consistent backup of the database to its standard output, answers the routes of the owner panel — the list of accounts and the blocking, unblocking, granting and revoking of the privilege of another account — only to a session of an account with the owner role, checks the database's read, write and backup operations on the Node.js release of the image it is built into, and measures its own password work in the image it runs in.

- **Files:** src/server/**
  tests/http.test.mjs
  tests/startup.test.mjs
  tests/transport.test.mjs
  tests/passwords.test.mjs
  tests/account-storage.test.mjs
  tests/account-owner.test.mjs
  tests/owner-routes.test.mjs
  tests/account-backup.test.mjs
  tests/account-database-check.test.mjs
  tests/account-database-check-standin.mjs
  tests/account-mail.test.mjs
  tests/invariants/test_account_server_express_http.py
  tests/invariants/test_loop2_api_error_route.py
  tests/invariants/test_loop2_one_serving_process.py
  tests/invariants/test_account_server_occupied_address.py
  tests/invariants/test_account_server_default_address.py
- **Depends on:** browser-view · build-tools
- **Trust boundary:** src/server/**

## build-tools

The part installs dependencies, runs the test gate and mutation analysis, checks code quality and types, checks the simulation's types under a configuration of their own, audits introduced dependency versions, builds and launches the application, launches the password measurement of a built application image and judges it, launches the restore trial of a decrypted database backup on the operator's computer, runs the balance instrument over a build of the game, starts the game on the developer's machine over HTTPS with a database made for that start, builds and serves the browser view's kitchen-sink page on the developer's machine, builds the browser view's drawings page and serves it on the developer's machine under `/rysunki/`, and starts Docker Desktop, where it is installed, for a test the gate runs that needs a Docker daemon when none answers. It drives the built game with its server in a real browser for the browser tests, with the measure of the layout of the skill `loop2-play`. It also joins the parts of the craftsman and those of the cook into the sprite files the game takes, with the picture code of the skill `loop2-scene-art`; for both it may depend on `agent-workflow`. It draws the still picture of each kind of place in `assets/sprites/`, from the built game and the colour of the sky of the token file, with the same picture code. It joins the parts of the mage into the sprite files the game takes, with that picture code too.

- **Files:** /package.json
  /package-lock.json
  tsconfig.browser.json
  tsconfig.server.json
  tsconfig.kitchen-sink.json
  tsconfig.drawings.json
  tsconfig.sim.json
  scripts/**
  tests/quality/**
  tests/browser/**
  eslint.config.mjs
  prettier.config.mjs
  .prettierignore
  ruff.toml
  stryker.config.json
  requirements-quality.in
  requirements-quality.txt
  .gitignore
  .gitattributes
  .git-blame-ignore-revs
  /README.md
  tests/invariants/test_account_server_runtime.py
  tests/invariants/test_account_server_typecheck.py
  tests/invariants/test_application_build_output.py
  tests/invariants/test_application_package_layout.py
  tests/invariants/test_application_build_kitchen_sink.py
  tests/invariants/test_application_build_drawings.py
  tests/invariants/test_simulation_type_check.py
  tests/invariants/test_cross_part_imports.py
  tests/invariants/test_local_start_access.py
  tests/invariants/script_rules_support.py
  tests/invariants/test_node_script_rules.py
  tests/invariants/test_python_script_rules.py
  tests/password-measurement.test.mjs
  tests/craftsman-sprites.test.mjs
  tests/cook-sprites.test.mjs
  tests/scene-stills.test.mjs
  tests/mage-sprites.test.mjs
  tests/ready-hands.test.mjs
  tests/node-script-support.mjs
  tests/png-check.test.mjs
  tests/mutation-test-runner.test.mjs
  tests/drawing-variants.test.mjs
  tests/drawings-server.test.mjs
  tests/open-in-browser.test.mjs
  tests/invariants/test_sprite_file_content.py
- **Depends on:** browser-view · simulation · account-server · balance-tools · product-foundation · agent-workflow · deployment
- **Trust boundary:** /package-lock.json
  scripts/audit_dependencies.py
  scripts/drawings.mjs
  scripts/kitchen-sink.mjs
  scripts/local-start.mjs

## balance-tools

The part measures the balance of the game outside the browser: it runs the game's built simulation, from one map run to sweeps of many seeds, earning loops and the campaign of a player, with the reference programs of the tests of the simulation and with overlays that change the game's data in memory, and it holds the player descriptions a campaign follows and the tests that keep its instrument in agreement with the game, from writing a file outside its command line and from reading the clock or drawing outside the seed of a measurement.

- **Files:** balance/**
  tests/balance/**
  tests/invariants/balance_source_scan.py
  tests/invariants/test_balance_instrument_file_writes.py
  tests/invariants/test_balance_instrument_repeatability.py
- **Depends on:** simulation
- **Trust boundary:** none

## agent-workflow

The part directs and records the work performed on this repository, and holds the workflows of GitHub Actions that run the one command of tests, on every pull request into `main` and where it is ordered by hand, on Linux, and that count the progression measurement of the balance instrument when it is ordered by hand. It also holds the skill to play the game, which composes the game state it plays from functions of the simulation; that is why it may depend on the simulation. It holds as well the skill to measure the balance of the game, which reads the reference programs of the tests of the simulation and runs the balance instrument; because it runs the instrument, it may depend on `balance-tools`.

- **Files:** AGENTS.md
  CLAUDE.md
  .agents/**
  .claude/**
  .playwright/**
  .gitmodules
  .the-way
  tests/agent_workflow/**
  tests/flaky-tests.md
  guidelines/**
  src/browser/AGENTS.md
  .github/workflows/tests.yml
  .github/workflows/measure-progression.yml
- **Depends on:** product-foundation · deployment · build-tools · simulation · balance-tools · browser-view
- **Trust boundary:** .github/workflows/tests.yml
  .github/workflows/measure-progression.yml

## product-foundation

The part holds the product's foundation.

- **Files:** foundations/**
- **Depends on:** none
- **Trust boundary:** none

## deployment

The part builds the application into the loop2 container and the image of the Cloudflare tunnel in front of it, deploys a commit of the repository to the
test server, appending the log of the containers it replaces to a file on the host, and holds the
nightly backup script and its schedule, which a human installs on the host and which encrypt the
database backup and send it off the server; it also holds the logrotate file of that log file, the
failure watcher with its schedule, and the scheduled check of the public address, the watcher and
the check both telling the operator when the running game fails and the watcher also telling the operator
when the log of the nightly backup shows no recent successful send of a backup.

- **Files:** Dockerfile
  .dockerignore
  compose.yaml
  .github/workflows/deploy.yml
  .github/workflows/check-address.yml
  deploy/**
  tests/deploy/**
  tests/invariants/account_container_support.py
  tests/invariants/test_loop2_container_isolation.py
  tests/invariants/test_loop2_distinct_address.py
  tests/invariants/test_loop2_one_serving_process_container.py
  tests/invariants/test_loop2_container_icons.py
  tests/invariants/test_loop2_container_sprites.py
  tests/invariants/test_loop2_deploy_trigger_input.py
  tests/invariants/test_loop2_deploy_keeps_running.py
  tests/invariants/test_loop2_host_sharing.py
  tests/invariants/test_loop2_application_port.py
  tests/invariants/test_account_save_sqlite_upgrade.py
  tests/invariants/test_account_save_backup_encrypted.py
  tests/invariants/test_account_save_backup_failure_notice.py
- **Depends on:** browser-view · account-server · build-tools
- **Trust boundary:** deploy/**
  compose.yaml
  .github/workflows/deploy.yml
  Dockerfile
  deploy/cloudflared.Dockerfile

## test-helpers

The part holds the helpers that serve the tests of several parts — running the product's commands in
a copy of the working tree, reading the repository's files, giving each file its part of the part
map and cutting the source text of TypeScript and JavaScript into code, comments, strings, template
text and regular expressions — which the tests of every part may import and code that is no test
may not.

- **Files:** tests/invariants/loop2_invariant_support.py
  tests/invariants/source_lexer.py
- **Depends on:** product-foundation
- **Trust boundary:** none

## External context

| Partner | Direction | What comes in |
|---|---|---|
| HTTP clients | both | untrusted |
| npm registry | both | untrusted |
| Python Package Index | them → us | untrusted |
| the browser downloads of Playwright | them → us | untrusted |
| GitHub Actions | both | untrusted |
| Cloudflare | both | untrusted |
| the Mikrus host | both | trusted |
| the container image registry | them → us | untrusted |
| the GitHub repository the server fetches over its read-only key | them → us | trusted |
| the GitHub repository `github.com/mariusznazar/screenshots` | us → them | — |
| game-icons.net | them → us | untrusted |
| github.com/vercel/geist-font | them → us | untrusted |
| the Pixel Crawler pack of Anokolisa | them → us | untrusted |
| Mikrus Outsider | both | untrusted |
| Mikrus Strych | both | untrusted |
| the `pusher` service of Mikrus | both | untrusted |

## Files left out on purpose

| File | Why |
|---|---|

## Withdrawn identifiers

| Identifier | Why | Successors |
|---|---|---|
