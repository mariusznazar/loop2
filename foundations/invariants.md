# Invariants

An invariant whose method is `test` is checked by a test of this repository; in a fresh checkout run `npm ci` from the repository root before the tests.

## account-server-runtime

The account and save server's TypeScript source and its container image use Node.js major version 24.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-01
- **Part:** every
- **Violated:** no

## account-server-typecheck

The account and save server's TypeScript types are checked before deployment.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-01
- **Part:** every
- **Violated:** no

## account-server-express-http

The account and save server handles its HTTP routes and responses through Express 5.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-02
- **Part:** every
- **Violated:** no

## browser-view-framework

The browser view renders its screens with React and browser APIs, with no other UI framework in its code or runtime dependencies.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-03 · D-270
- **Part:** every
- **Violated:** no

## loop2-api-error-route

An unmatched `/api/` request receives an API error response, never the built game's HTML page.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-05
- **Part:** every
- **Violated:** no

## loop2-one-serving-process

One Express 5 process in the loop2 container serves both the built game and `/api/` account and save requests.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-05
- **Part:** every
- **Violated:** no

## application-build-output

Building the application compiles both the browser and the server TypeScript configurations and bundles the browser's code into the file the page loads.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-06
- **Part:** build-tools · browser-view · simulation · account-server
- **Violated:** no

## application-package-layout

The browser and server use a single shared npm package and lockfile, with no separate application package for either side.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-06
- **Part:** build-tools · browser-view · simulation · account-server
- **Violated:** no

## application-build-layout

The browser and server have distinct TypeScript compilation configurations and output directories.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-06
- **Part:** build-tools · browser-view · simulation · account-server
- **Violated:** no

## account-server-occupied-address

When the account and save server's listening address is already in use, the server process exits with a non-zero code without printing its readiness line `Loop: <address>`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-111
- **Part:** account-server · build-tools
- **Violated:** no

## loop2-container-isolation

The Compose file of loop2 names its own project and containers, mounts only the account volume of loop2, includes or extends no other file and shares no namespace, link, device, external network or external volume with another container, and neither that file nor the Dockerfile mounts the Docker socket or names the old loop instance.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-08
- **Part:** every
- **Violated:** no

## loop2-distinct-address

The deployment workflow declares the public address of loop2 exactly once, as the value of a variable named with LOOP2, and its host name is not `kantarion.bieda.it`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-08
- **Part:** every
- **Violated:** no

## loop2-deploy-trigger-input

The deployment command the automation's key runs refuses every input but one commit name of 40 lowercase hexadecimal characters before it fetches, builds or changes a container, and deploys only a commit that belongs to `main` as just fetched.

- **Method:** test
- **Rests on:** openssh-authorized-keys-options
- **Derives from:** D-09 · D-11
- **Part:** deployment
- **Violated:** no

## loop2-deploy-keeps-running

A deployment that stops before it starts the new containers — at its input, the commit, the lock, the reading of memory and disk, the fetch, the checkout, the type check or the build — leaves the running loop2 containers in service.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-15
- **Part:** deployment
- **Violated:** no

## loop2-application-port

The Compose file of loop2 publishes no port of any of its services and declares no network, network mode, link, inclusion or extension that would put a service on a network other than the one Compose creates for the project.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-10
- **Part:** deployment
- **Violated:** no

## loop2-host-sharing

A deployment of loop2 stops, removes, replaces or reconfigures no container, image, network or volume on the host other than loop2's own, and neither loop2 Compose service asks the host for a privilege a default container lacks apart from the connector's read-only tunnel-token grant and the application's read-only session-key and SMTP-password grants under D-13 and its own named account-database volume under D-17.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-17
- **Part:** deployment
- **Violated:** no

## map-run-repeatability

Two simulations of one program from one starting game state with one seed give the same map run,
game minute by game minute, when they receive the same real-time inputs.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-22
- **Part:** every
- **Violated:** no

## simulation-randomness

No file of the simulation draws a random number from any source other than a generator seeded from
the map run's state or from the camp seed the game state keeps for a character.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-22
- **Part:** every
- **Violated:** no

## action-in-progress

The character's action in progress lasts its full duration unless its map run ends first or an attack interrupts it, even where
the program changes or the condition of another program rule comes to hold before it ends.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-20 · D-23 · D-140
- **Part:** simulation
- **Violated:** no

## player-map-run-pace

Real time passed to the simulation for a map run the player starts moves the map run on, until it
ends, by one game minute for each whole 1/pace of a real second passed while it is not paused, at
the pace in force when that real time is passed — at 16×, for each whole sixteenth of a second — an
incomplete rest carrying over to the next real time passed, and by no game minute for real time
passed while it is paused, and a game minute in which something is discovered leaves the map run
paused unless the map run ends in it, the real time passed in the same call beyond that game minute
moving it on by no game minute.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-21 · D-118 · D-122
- **Part:** simulation
- **Violated:** no

## simulation-isolation

No file of the simulation outside `tests/` imports a file, a package or a module from outside the
simulation, or uses the page, a timer, the system time or a global object that the browser or
Node.js adds to those of the JavaScript language.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-04 · D-393
- **Part:** simulation
- **Violated:** no

## simulation-inputs

No function that a file of the simulation exports changes a value passed to it.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-04
- **Part:** simulation
- **Violated:** no

## content-identifiers

No TypeScript file under `src/browser/` outside `src/browser/sim/data/` names a game map, a
resource, an item, a creature or an archetype, outside its comments, by the identifier or the name that the files of `src/browser/sim/data/` give it, or an archetype by the word they give it for the game's sentences, also with a capital first letter.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-18
- **Part:** simulation · browser-view
- **Violated:** no

## program-rule-pick

In each free game minute of a map run and immediately before the character's action in each combat turn, the character starts to carry out the first program rule
whose condition and action, with the target of each, lie in the character's repertoire, whose
condition holds and whose action the character can carry out then, taking rule groups in order and
the program rules within each in order, passing over a group whose condition or its target lies
outside the character's repertoire, whose condition does not hold or which holds no such program
rule, carries out no program rule where no group offers one, and leaves every program rule and group
it passes over in the program.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-23 · D-126 · D-127 · D-491
- **Part:** simulation
- **Violated:** no

## exploring-reveal

A program rule that explores reveals the tile the character stands on when the exploring ends, and
the character cannot carry it out on a revealed tile.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-25
- **Part:** simulation
- **Violated:** no

## move-reach

Every move of the character ends with the character on a tile neighbouring the tile the move
started from.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-25
- **Part:** simulation
- **Violated:** no

## walk-target

A program rule that goes to a resource takes the character one move toward one of the revealed
tiles holding some of that resource that lie nearest in game minutes of walking.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-26
- **Part:** simulation
- **Violated:** no

## map-run-tiles

When a map run starts, each tile holds, of each resource on its game map's list of resources,
either none or the stock per tile that the game map's data gives, and holds no resource missing
from that list.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-24
- **Part:** simulation
- **Violated:** no

## restart-seed

A map run restart has the seed of the map run it replaces.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-22
- **Part:** simulation
- **Violated:** no

## icon-file-content

No SVG file directly in `assets/icons/` holds a `script` or `foreignObject` SVG element, an attribute whose
name begins with `on`, or a reference to anything outside the file other than the SVG and XLink
namespace declarations.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-27
- **Part:** browser-view
- **Violated:** no

## icon-credits

For each SVG icon file directly in `assets/icons/` other than the product's own drawings
`split-rock.svg` and `whetstone.svg`, the game's section of credits holds a credit that names the
icon's title as its page on game-icons.net gives it, the icon's author, that page and the licence CC
BY 3.0, and says how the icon file differs from its source.

- **Method:** test
- **Rests on:** game-icons-licence · game-icons-wood-stick-title · game-icons-berry-bush-title · game-icons-fern-title · game-icons-flax-title · game-icons-campfire-title · game-icons-binoculars-title · game-icons-hiking-title · game-icons-direction-sign-title · game-icons-grab-title · game-icons-claw-hammer-title · game-icons-match-tip-title · game-icons-logging-title · game-icons-meal-title · game-icons-deadly-strike-title · game-icons-boot-kick-title · game-icons-dodge-title · game-icons-wood-pile-title · game-icons-wolf-head-title · game-icons-bear-head-title · game-icons-bandage-roll-title · game-icons-first-aid-kit-title · game-icons-cultist-title · game-icons-magnifying-glass-title · game-icons-gloves-title · game-icons-rock-title · game-icons-rope-coil-title · game-icons-wood-club-title · game-icons-fox-head-title · game-icons-auto-repair-title · game-icons-heat-haze-title · game-icons-spark-spirit-title · game-icons-wind-slap-title · game-icons-whirlwind-title · game-icons-radar-sweep-title · game-icons-glowing-hands-title · game-icons-berries-bowl-title · game-icons-mushrooms-title · game-icons-log-title · game-icons-primitive-torch-title · game-icons-herbs-bundle-title · game-icons-arm-bandage-title · game-icons-animal-hide-title · game-icons-saber-tooth-title · game-icons-plain-dagger-title · game-icons-stone-spear-title · game-icons-bone-knife-title · game-icons-winter-hat-title · game-icons-poncho-title · game-icons-leather-vest-title · game-icons-fur-shirt-title · game-icons-trousers-title · game-icons-tribal-shield-title · game-icons-paw-title · game-icons-hatchet-title · game-icons-trash-can-title · game-icons-knapsack-title · game-icons-padlock-title · game-icons-anvil-title · game-icons-flint-spark-title · game-icons-sparkles-title · game-icons-stone-wheel-title · game-icons-sewing-needle-title · game-icons-burning-embers-title · game-icons-frozen-orb-title · game-icons-crowbar-title · game-icons-foot-trip-title · game-icons-anvil-impact-title · game-icons-thrown-knife-title · game-icons-magnet-title · game-icons-candle-flame-title · game-icons-flaming-arrow-title · game-icons-ice-spear-title · game-icons-sun-title · game-icons-ore-title · game-icons-mining-title · game-icons-edge-crack-title · game-icons-character-title · game-icons-furnace-title · game-icons-broadsword-title · game-icons-breastplate-title · game-icons-war-pick-title · game-icons-chef-toque-title · game-icons-lantern-flame-title · game-icons-camp-cooking-pot-title · game-icons-cauldron-title · game-icons-teapot-leaves-title
- **Derives from:** D-27
- **Part:** browser-view · simulation
- **Violated:** no

## loop2-container-icons

The loop2 container built from the repository serves each SVG icon file directly in
`assets/icons/` at the path `/icons/<file name>`, with the same bytes as that icon file.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-27
- **Part:** browser-view · build-tools · account-server · deployment
- **Violated:** no

## terrain-drawing-numbers

The drawing of the game map (the terrain drawing, not the scene) shows no number of the stock a tile holds.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-19
- **Part:** browser-view
- **Violated:** no

## program-closed-lists

The simulation refuses a program holding a condition or an action of the character whose kind the
data files of `src/browser/sim/data/` do not list.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-23 · D-491
- **Part:** simulation
- **Violated:** no

## walk-feasibility

The character can carry out a program rule that goes to a resource where some revealed tile holds
some of that resource and the character does not stand on one that does, and nowhere else.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-26
- **Part:** simulation
- **Violated:** no

## program-world-reference

A program the simulation holds names a thing of the world only by its kind, never by a number or a
position of its own.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-26
- **Part:** simulation
- **Violated:** no

## map-run-layout

Two map runs of one game map on one seed have the same kinds of resource present on each tile,
whatever their amounts, at every game minute, whatever programs they run under.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-22
- **Part:** simulation
- **Violated:** no

## eslint-source-rules

Every TypeScript and JavaScript file of browser-view, simulation, account-server, build-tools, balance-tools and deployment, according to the part map, and every JavaScript file under `.claude/hooks/`, `.claude/skills/loop2-play/` and `.agents/skills/loop2-play/`, receives from `eslint.config.mjs` the rules of the sets @eslint/js and typescript-eslint publish and neither breaks a rule that configuration applies nor carries an inline configuration comment, as ESLint 10.12.0 reports them at error or warning, whatever bulk-suppressions file stands in the repository.

- **Method:** test
- **Rests on:** eslint-recommended-rules · typescript-eslint-typechecked-rules
- **Derives from:** D-29
- **Part:** browser-view · simulation · account-server · build-tools · balance-tools · deployment · agent-workflow
- **Violated:** no

## ruff-source-rules

No `.py` or `.pyi` file Ruff 0.17.1 finds under `ruff.toml` breaks a rule that file selects, whatever suppression comment it carries.

- **Method:** test
- **Rests on:** ruff-default-rules
- **Derives from:** D-30
- **Part:** browser-view · simulation · account-server · build-tools · deployment · agent-workflow · test-helpers
- **Violated:** no

## shellcheck-source-rules

No Bash script the test of this invariant names gets a ShellCheck 0.11.0 report at any severity, with rc files ignored, Bash as its shell and extended analysis on.

- **Method:** test
- **Rests on:** shellcheck-default-bash-checks
- **Derives from:** D-31
- **Part:** browser-view · simulation · account-server · build-tools · deployment · agent-workflow
- **Violated:** no

## prettier-source-format

Every TypeScript and JavaScript file of browser-view, simulation, account-server, build-tools, balance-tools and deployment, according to the part map, is matched by the patterns of this invariant's test and kept at LF line endings by `.gitattributes`, and every file those patterns match stands as Prettier 3.9.10 leaves it with its default options, LF line endings included.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-32
- **Part:** browser-view · simulation · account-server · build-tools · balance-tools · deployment
- **Violated:** no

## ruff-source-format

Every `.py` and `.pyi` file Ruff 0.17.1 finds under `ruff.toml` stands as `ruff format` with that configuration leaves it and carries no comment `fmt: off`, `fmt: on`, `fmt: skip`, `yapf: disable` or `yapf: enable`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-433
- **Part:** browser-view · simulation · account-server · build-tools · deployment · agent-workflow · test-helpers
- **Violated:** no

## shfmt-source-format

Every Bash script the test of this invariant names stands as shfmt 3.14.1 leaves it with the flags `-i 2 -bn -ci -ln bash`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-434
- **Part:** browser-view · simulation · account-server · build-tools · deployment · agent-workflow
- **Violated:** no

## introduced-npm-vulnerabilities

The npm audit of `package-lock.json` reports no advisory of low, moderate, high or critical severity that the audit of its version at {fork-point} does not report, as the npm/GitHub Advisory Database stands when the check runs.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-33
- **Part:** build-tools
- **Violated:** no

## browser-view-token-values

No file of the part browser-view other than `src/browser/tokens.css` holds in its text a value written in place of a design token, as D-43 defines it.

- **Method:** test
- **Rests on:** css-colour-values · css-font-family-names · css-wide-keywords
- **Derives from:** D-43
- **Part:** browser-view
- **Violated:** no

## browser-view-focus-outline

In the stylesheets of the part browser-view, `outline` and the `outline-*` properties are declared only in rules whose selector is `:focus-visible` or, in `src/browser/kitchen-sink/kitchen-sink.css` alone, `:focus-visible` and one more selector, that of the page's sample of the focused state, each such rule drawing the outline from the role `focus`, and `src/browser/styles.css` holds such a rule whose selector is `:focus-visible` alone.

- **Method:** test
- **Rests on:** wcag-focus-visible
- **Derives from:** D-42 · D-47
- **Part:** browser-view
- **Violated:** no

## design-token-contrast

In `src/browser/tokens.css`, each of `text-strong`, `text`, `text-secondary`, `text-label`, `positive`, `warning`, `danger`, `discovery`, `player-change` and `running` has a contrast ratio of at least 4.5:1 against each of `page`, `panel`, `highlight`, `rule-winning` and `rule-running` and against the background of a bracket of a condition, the role of that background D-40 gives, `accent` has at least 4.5:1 against each of `page`, `panel` and `highlight`, `on-accent` has at least 4.5:1 against `accent` and against `selected`, `control-border` has at least 3:1 against each of `page`, `panel`, `highlight`, `rule-winning` and `rule-running`, `focus` has at least 3:1 against each of those five backgrounds and against the background of a bracket of a condition, the frame of a bracket of a condition, the role of the frames in a bracket D-40 gives, has at least 3:1 against the background of a bracket of a condition, against `highlight` and against `panel`, `character` has at least 3:1 against `tile-revealed` and against `tile-hidden`, `tile-revealed` has at least 3:1 against `tile-hidden`, `text-disabled`, the track of the bar of practice of a tree on the screen Postać, has at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, `text-secondary`, the knob of a switch of a setting that is off, has at least 3:1 against `text-disabled`, its track, `positive`, `satiety-fill` and `text-strong`, the fills of the bars of the body row, have at least 3:1 against `highlight`, their track, each of `chill-zone`, `safe-zone` and `danger`, the zones of the scale of temperature, and `warming-frame` has at least 3:1 against `panel`, and `scale-marker` has at least 3:1 against each of `chill-zone`, `safe-zone` and `danger`, and `accent`, `positive` and `text-secondary`, each mixed with `panel` at the share that file gives the frame and the icon of the circle of a map the search of the screen Mapy does not find, each sRGB channel of the mix being that share of the channel of the role and the rest of the channel of `panel` with no rounding, have at least 4.5:1 against `panel`, each ratio computed from the values of those roles as WCAG 2.2 defines the contrast ratio.

- **Method:** test
- **Rests on:** wcag-text-contrast · wcag-non-text-contrast · wcag-contrast-ratio
- **Derives from:** D-39 · D-40 · D-41 · D-42 · D-499 · D-325 · D-509 · D-331 · D-320 · D-133 · D-322 · D-513 · D-334 · D-1014
- **Part:** browser-view
- **Violated:** no

## design-token-sources

The text of `src/browser/tokens.css` holds no rule but one `:root` rule of custom properties and `@font-face` rules, and each of their declarations is followed on the line of the `;` that ends it, with nothing but spaces or tabs between, by a comment opening with `Source:` and some further text.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-38
- **Part:** browser-view
- **Violated:** no

## application-build-kitchen-sink

Nothing `npm run build` writes holds the kitchen-sink page of the browser view or code compiled from `src/browser/kitchen-sink/`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-45
- **Part:** build-tools · browser-view
- **Violated:** no

## application-build-drawings

Nothing `npm run build` writes holds the drawings page, code compiled from `src/browser/drawings/`, any file of `src/browser/drawings/`, a picture there included, or a file of `assets/sprite-variants/`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-600 · D-601
- **Part:** build-tools · browser-view · simulation
- **Violated:** no

## account-server-default-address

After startup configuration and required resources validate under D-111, including wholly unconfigured non-production and fully configured valid startup, the account and save server started with neither `LOOP2_LISTEN_HOST` nor `LOOP2_LISTEN_PORT` set either prints its readiness line `Loop: http://127.0.0.1:3000` or exits with a non-zero code and a message naming `127.0.0.1:3000` as an address already in use.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-111
- **Part:** account-server · build-tools
- **Violated:** no

## character-team

Every character belongs to exactly one team.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-50
- **Part:** every
- **Violated:** no

## minute-span-split

A map run advanced by a span of game minutes reaches the same game state, with the same events in the same order, at every game minute, however the span is split into calls of the simulation, up to and including the game minute in which the map run ends or something is discovered.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-04 · D-71 · D-118
- **Part:** simulation
- **Violated:** no

## public-file-access

A request for a file outside the public directory, using a raw or encoded path, receives 400, 403 or 404 with neither that file's content nor the game's page.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-86
- **Part:** account-server
- **Violated:** no

## dependency-audit-refusal

The dependency audit fails when its request fails, its report is unreadable, or it reports a blocking advisory absent from the lockfile at "{fork-point}".

- **Method:** test
- **Rests on:** none
- **Derives from:** D-33
- **Part:** build-tools
- **Violated:** no

## font-file-provenance

Font files in `assets/fonts/` come only from a release of github.com/vercel/geist-font.

- **Method:** review
- **Rests on:** none
- **Derives from:** D-46
- **Part:** browser-view
- **Violated:** no

## preview-server-access

The interface preview server serves only files from `dist/kitchen-sink/` and only on the developer's machine.

- **Method:** review
- **Rests on:** none
- **Derives from:** D-45
- **Part:** build-tools
- **Violated:** no

## drawings-server-access

The server of the drawings page listens on 127.0.0.1 alone and serves only files of `dist/drawings/`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-600
- **Part:** build-tools
- **Violated:** no

## gate-parts

Every test file that `npm test` without arguments runs, the foundation check and the check of the instruction files belong to a part of `npm test`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-77
- **Part:** build-tools
- **Violated:** no

## node-test-selection

Every `*.test.mjs` file under `tests/` is selected for execution by `npm test`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-83
- **Part:** browser-view · simulation · account-server · build-tools · balance-tools · deployment · agent-workflow
- **Violated:** no

## focused-test-execution

A focused gate run fails if it executes no test or receives a file that is not a test file.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-77
- **Part:** build-tools
- **Violated:** no

## mutation-test-selection

The StrykerJS configuration selects its test files by the one pattern `tests/sim/!(rules).test.mjs`, which takes in every `tests/sim/*.test.mjs` file except `rules.test.mjs`.

- **Method:** test
- **Rests on:** stryker-test-file-patterns · glob-pattern-negation
- **Derives from:** D-94
- **Part:** build-tools
- **Violated:** no

## player-self-registration

Anyone can create a player account and begin playing without operator approval.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-96 · D-202
- **Part:** account-server · browser-view
- **Violated:** no

## player-password-login

Player accounts sign in with an email address and password.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-96 · D-152
- **Part:** account-server · browser-view
- **Violated:** no

## email-verification-nonblocking

A player can start playing after registration before confirming their email address.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-96 · D-152
- **Part:** account-server · browser-view
- **Violated:** no

## player-argon2-password-hash

The account server stores an encoded Argon2id hash made by the `argon2` package for each player password and verifies login passwords through that package.

- **Method:** test
- **Rests on:** argon2-password-api
- **Derives from:** D-106
- **Part:** account-server · build-tools
- **Violated:** no

## player-argon2-deployment-check

The deployed loop2 container image has passed, after warmup, at least 20 hashes and 20 verifications with the configured Argon2id cost settings two at a time, a correct and a wrong password check and the refusal of a third concurrent operation in a container limited, without swap, to at most 80% of the 512 MiB memory limit `compose.yaml` gives the application container, which did not restart and whose cgroup counted no hit of that limit and no out-of-memory kill.

- **Method:** review
- **Rests on:** cgroup-memory-accounting
- **Derives from:** D-106 · D-113
- **Part:** account-server · build-tools · deployment
- **Violated:** no

## password-operation-gate

Password hashing and verification share a gate that admits at most two active native operations, refuses excess work without waiting, and releases each slot after success or failure.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-103 · D-113
- **Part:** account-server · build-tools
- **Violated:** no

## player-opaque-session-cookie

The browser carries a random session identifier in a loop2 host-scoped, Secure and HttpOnly cookie whose name starts with the `__Host-` prefix.

- **Method:** test
- **Rests on:** express-session-cookie-lifecycle · session-secret-rotation · session-proxy-security · express-session-id-generator · uid-safe-sync-id · random-bytes-sync-source
- **Derives from:** D-101 · D-138
- **Part:** account-server · browser-view · deployment
- **Violated:** no

## player-express-session-sqlite-store

The deployed account server uses `express-session` with a project-owned Store backed by `node:sqlite` for player sessions, not its default `MemoryStore`.

- **Method:** test
- **Rests on:** express-session-store-contract · node-sqlite-database
- **Derives from:** D-107
- **Part:** account-server · build-tools · deployment
- **Violated:** no

## account-save-durable-storage

Replacing the application container preserves the SQLite database of player accounts and saved game states.

- **Method:** test
- **Rests on:** docker-volume-lifecycle · docker-compose-down-volumes · docker-volume-prune-scope · docker-system-prune-volumes
- **Derives from:** D-17 · D-205
- **Part:** account-server · deployment
- **Violated:** no

## account-save-sqlite-access

The account and save server accesses its SQLite database through Node.js's built-in `node:sqlite` module rather than an external SQLite driver.

- **Method:** review
- **Rests on:** node-sqlite-database
- **Derives from:** D-229
- **Part:** account-server · build-tools · deployment
- **Violated:** no

## loop2-shared-public-origin

The browser loads the built game and sends account and save requests to relative `/api/` paths at the same public HTTPS origin.

- **Method:** test
- **Rests on:** fetch-same-origin-credentials
- **Derives from:** D-108
- **Part:** browser-view · account-server · deployment
- **Violated:** no

## account-session-authorization

The account API returns JSON 401 for `GET /api/account`, `GET /api/saved-game` and `GET /api/previous-saved-game`, and for `PUT /api/saved-game`, `POST /api/saved-game-reset`, `POST /api/email-confirmation-message` and `POST /api/logout` that meet the Origin, media-type and body requirements, without a valid server-side session; an account identifier or email address supplied by the caller cannot authorize reading or changing another account or session or direct a message to another address, the address of a `POST /api/password-reset-message` naming only the account to whose own confirmed address a link may go; and a password-reset link sent to `POST /api/password-reset`, with or without a session, authorizes setting a new password of its own account and nothing else.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-109
- **Part:** account-server
- **Violated:** no

## owner-panel-authorization

Each of the five routes of the owner panel answers JSON 401 to a request without a valid server-side session and JSON 403 to a valid session of an account without the owner role, each doing so for a request that meets the transport check of the account routes and, on a `POST` route, the Origin, media-type and body requirements, that role read from the database at the request and never from the session, and the block route answers JSON 409 to a block of an account with the owner role, the caller's own included, and each route changes nothing of any account, session or link when it refuses.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-109 · D-137 · D-400 · D-410
- **Part:** account-server
- **Violated:** no

## account-mutation-request-guards

Every state-changing account route, the save route `PUT /api/saved-game` and the reset route `POST /api/saved-game-reset` included, refuses a missing, duplicate, malformed or nonmatching Origin and a non-JSON, compressed or structurally invalid body or one over that route's body limit of D-104 before password work or mutation.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-104
- **Part:** account-server
- **Violated:** no

## account-request-transport

An account request in cloudflare-tunnel mode with missing, duplicate, list or malformed forwarded protocol or canonical client-IP metadata is refused before session authorization or password work, and an attacker-selected forwarded chain cannot replace the canonical limiter identity.

- **Method:** test
- **Rests on:** express-forwarded-protocol · session-proxy-security · cloudflare-client-address · cloudflare-forwarded-protocol
- **Derives from:** D-110
- **Part:** account-server · deployment
- **Violated:** no

## account-startup-configuration

Production startup without all valid account settings and every startup with partial or invalid explicit account settings exits nonzero before listening or printing readiness.

- **Method:** test
- **Rests on:** session-secret-rotation
- **Derives from:** D-111
- **Part:** account-server · deployment · build-tools
- **Violated:** no

## account-database-schema

Opening an account database initializes the current schema version atomically, moves an existing older known version to it atomically with every account, the previous-save privilege of each included, session, emailed link, saved game state and previous save and their values kept, preserves them on reopen, and refuses an unknown newer schema before readiness, leaving the file as it was, its version, records and journal mode included.

- **Method:** test
- **Rests on:** node-sqlite-database
- **Derives from:** D-112
- **Part:** account-server
- **Violated:** no

## account-session-storage

The SQLite session Store returns only valid stored account identity and cookie data for unexpired records, stores no session for a blocked account and none named with a password hash its account no longer holds, and renewal preserves identity and the later expiry without recreating removed or expired sessions.

- **Method:** test
- **Rests on:** express-session-store-contract · node-sqlite-database · express-session-cookie-lifecycle · cookie-serialization-validation · sqlite-wal-concurrency
- **Derives from:** D-435 · D-115
- **Part:** account-server
- **Violated:** no

## account-attempt-limits

The account server refuses before password work a login for an email address with five failed or unsettled logins in the last 15 minutes since its last successful login or successful password reset, or within 15 minutes of its fifth failure unless a password reset has succeeded since, a login from a client address with twenty failed or unsettled logins in the last 15 minutes, whether or not a password reset has succeeded since, and a registration from a client address with five created or unsettled accounts in the last hour, and settles each admitted attempt only after the password work it started has completed, whether or not its client is still connected.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-102 · D-103 · D-116
- **Part:** account-server
- **Violated:** no

## account-attempt-tracking

When the account server's table of tracked email or client-address keys is full of live entries, an attempt that needs a new key is refused without evicting a live entry, and entries whose histories, locks and reservations have all ended release their place.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-103 · D-116
- **Part:** account-server
- **Violated:** no

## account-client-requests

The browser account client sends each account request to one of the relative `/api/` account paths with the method and JSON body that route takes, and follows no redirect.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-108 · D-117
- **Part:** browser-view
- **Violated:** no

## account-client-outcomes

The browser account client returns an account only for the success status of its request with a body holding a non-empty string `id` and `email` and the booleans `emailConfirmed` and `previousSaveAllowed`, and returns every other answer, a failed connection and an answer not complete within its time limit as a failure.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-117 · D-400
- **Part:** browser-view
- **Violated:** no

## streak-program-change

A change, in a map run that has not ended, of the program rules or rule groups of the copy it carries out, and every switch of the character to another program during that map run, to one holding the same rules included, sets the streak of that map run to zero, on every map.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-131 · D-136
- **Part:** every
- **Violated:** no

## saved-program-edit

An edit of a saved program during a map run leaves the copy the map run carries out, the map run's streak and the firing counts of the copy's program rules as they were.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-164 · D-131 · D-93
- **Part:** simulation · browser-view
- **Violated:** no

## copy-save

„Zapisz w programie” and „Zapisz jako nowy program” leave the content of the copy a map run carries out and the map run's streak as they were, and „Zapisz jako nowy program” is no switch of the character to another program.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-164 · D-171 · D-131
- **Part:** simulation · browser-view
- **Violated:** no

## blocked-account-access

A blocked account cannot sign in or use authenticated game endpoints.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-137 · D-139 · D-202
- **Part:** account-server
- **Violated:** no

## player-server-session

The account server validates authenticated requests against a server-side SQLite session record and invalidates that record on logout, on account blocking or at a password reset of its account.

- **Method:** test
- **Rests on:** node-sqlite-database · sqlite-wal-concurrency
- **Derives from:** D-138 · D-137
- **Part:** account-server
- **Violated:** no

## unblock-restores-no-session

A session removed when its account was blocked authorizes no request after the account is unblocked.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-137
- **Part:** account-server
- **Violated:** no

## email-confirmation-link

An emailed confirmation link confirms its account's address only once, only before its expiry, only until a later confirmation link of its account has been recorded, and only while its account is not blocked, and a link it refuses changes nothing.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-155 · D-156 · D-160
- **Part:** account-server
- **Violated:** no

## unblock-restores-no-link

An emailed link stopped when its account was blocked confirms nothing and sets no password after the account is unblocked.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-137 · D-160
- **Part:** account-server
- **Violated:** no

## account-message-limits

The account server hands no account message to the mail service once 30 account messages in total, or three for the same account, have been sent or attempted within the last hour, also across a restart of the server.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-105 · D-161
- **Part:** account-server
- **Violated:** no

## account-email-via-outsider

The Compose file of loop2 gives the `app` service, for the messages it sends to players, a sender address under `mariusznazar.com` (`LOOP2_MAIL_FROM`) and the SMTP server `outsider.mikr.us` (`LOOP2_SMTP_HOST`).

- **Method:** review
- **Rests on:** mikrus-outsider-mail
- **Derives from:** D-153
- **Part:** account-server · deployment
- **Violated:** no

## account-email-nodemailer-starttls

The account server submits player email confirmation and password-reset messages to Mikrus Outsider only when the SMTP connection has upgraded to TLS.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-154
- **Part:** account-server · build-tools
- **Violated:** no

## nature-energy-range

At every game minute of a map run, the mage's nature energy lies at 0 or above, and no game minute leaves it higher than both the cap the data files of `src/browser/sim/data/` give it and the energy it held when the minute began.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-63 · D-71 · D-177 · D-377 · D-386
- **Part:** simulation
- **Violated:** no

## action-duration-minimum

An action shortened by bought branches or by a tool lasts at least one game minute.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-374
- **Part:** simulation
- **Violated:** no

## trip-transfer

At each map-run start equipment is removed from the chest in take-list order, passing over each item the map's list keeps out (D-187), up to stock, the backpack's height (D-64) and entry cap, and at completion items are deposited once from the entry-bound bring snapshot in its order up to backpack stock, the backpack's height, exit cap and free chest room.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-50 · D-179 · D-187 · D-189 · D-214
- **Part:** simulation
- **Violated:** no

## trip-run-end

Death, the player's ending or restarting of an unfinished map run, or the player's stopping of the earning loop it belongs to, returns none of its carried items to the chest, while completion deposits the frozen bring list's clipped contents and leaves the remaining items unavailable to subsequent runs.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-179 · D-183 · D-189 · D-190 · D-214 · D-245 · D-546
- **Part:** simulation
- **Violated:** no

## trip-plan-progress

Editing or discarding changes to the copy's trip plan alone leaves the run's streak, count of beaten attacks, count of pieces made or extracted on the map (D-136) and program-rule firing counts as they stood.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-93 · D-131 · D-136
- **Part:** simulation
- **Violated:** no

## player-save-isolation

A signed-in player can read and change only the saved game states, the previous save included, belonging to their own account.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-109 · D-202 · D-399
- **Part:** account-server
- **Violated:** no

## expired-session-unsaved-progress

An expired session leaves unsaved progress in the browser, and the game retries saving it only after the player signs in again to the same account.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-203 · D-211
- **Part:** browser-view
- **Violated:** no

## account-save-sqlite-store

The account and save server persists player accounts and complete saved game states in a SQLite database.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-205
- **Part:** account-server
- **Violated:** no

## saved-state-http-exchange

The browser loads and sends saved game states as JSON through `fetch()` requests.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-204
- **Part:** browser-view
- **Violated:** no

## save-version

The load takes into the game only a well-formed saved game state of the game's current version of the saved game state's shape and refuses every other document whole, so that data of a refused document enter the game only through the reader of saved game states, from one of version 24 up to the current version.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-206 · D-213
- **Part:** simulation · browser-view
- **Violated:** no

## solved-map-manual-run

A manual map run of a map its character has already completed when the map run starts adds no practice to any character skill.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-214 · D-489
- **Part:** every
- **Violated:** no

## resurrection-renewal

The account's resurrection holds a number of uses, the death of a character with practice uses up one while any is left, the death that uses up a use of a full stock sets the moment of the next return at its own real moment plus the renewal time in the balance data, a death that uses up a use at any other time leaves that moment as it stood, at that moment one use returns and, while the stock is then not full, the moment moves on by the renewal time, the first completion of a map the account has not solved, and no later completion of it, returns one use at the real moment of its settling while the stock is not full and leaves that moment as it stood unless the stock is then full, a death with no use left or of a character with no practice leaves the uses and that moment as they stood, and a moment equal to the moment of the next return counts as returned.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-190 · D-219
- **Part:** simulation · browser-view
- **Violated:** no

## death-settled-once

One death of a character is settled once: a further settling of that death and a load of a saved game state on the screen after it leave the character and the map run as they stood.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-190 · D-212 · D-221
- **Part:** simulation
- **Violated:** no

## password-reset-verified-email

A password reset link is sent only to the account's previously confirmed email address.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-152 · D-155
- **Part:** account-server
- **Violated:** no

## password-reset-link

A password-reset link sets a new password only once, only before its expiry, only until a later password-reset link of its account has been recorded, only while its account is not blocked and only if no block stopped it, also after the account is unblocked; a refusal changes nothing, and a password the server does not accept and a full password gate leave the link working.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-435 · D-155 · D-160 · D-226
- **Part:** account-server
- **Violated:** no

## password-reset-ends-sessions

No session its account held when a password reset committed authorizes a request that starts after the reset, and no login or registration in progress at the reset leaves a session.

- **Method:** test
- **Rests on:** express-session-end-of-request · express-session-regenerated-session-saved-again
- **Derives from:** D-435 · D-138
- **Part:** account-server
- **Violated:** no

## account-save-sqlite-upgrade

A deployed Node.js release has passed a check of the account and save server's database read, write and backup operations on that release.

- **Method:** test
- **Rests on:** node-sqlite-database · docker-build-cache-invalidation
- **Derives from:** D-229
- **Part:** account-server · deployment
- **Violated:** no

## account-save-backup-encrypted

A backup of the account and save server's database does not leave the game server host unencrypted.

- **Method:** test
- **Rests on:** age-file-encryption
- **Derives from:** D-232
- **Part:** deployment
- **Violated:** no

## account-save-backup-failure-notice

Every failed step of the backup script — the command in the container, a container that is not running included, the encryption, and the send, which also replaces the oldest backup — ends in a call of `pusher`.

- **Method:** test
- **Rests on:** mikrus-pusher-mail
- **Derives from:** D-233
- **Part:** deployment
- **Violated:** no

## catch-up-state

For the same starting game state and real-time inputs, every character, the chest, the campfire of the camp and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes with no manual map run going on.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-190 · D-240
- **Part:** every
- **Violated:** no

## catch-up-minutes

The catch-up passes an earning loop, until it stops, by one game minute for each whole real minute from the save time to the reading of the browser's clock, the rest shorter than a real minute waiting for the earning loop's next game minute, and a reading before the save time passes zero game minutes, takes nothing and starts the loop clock from that reading.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-242 · D-247
- **Part:** simulation · browser-view
- **Violated:** no

## catch-up-death-moment

A character's death in the k-th game minute of the catch-up is settled at the real moment k real minutes after the save time.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-190 · D-242
- **Part:** simulation · browser-view
- **Violated:** no

## loop-run-knowledge

A map run of an earning loop leaves the Understanding and the player's programs as it found them.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-249
- **Part:** simulation
- **Violated:** no

## understanding-order

Each of the six lists of the Understanding — character skill trees, actions, conditions, items, creatures and archetypes — changes during a game only by a discovery, which adds things after the last thing of its kind, by the carrying of the saved game state, which leaves out things the data no longer hold and adds things after the last one kept, and by a reset, which brings the list back to that of a new game.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-531 · D-548
- **Part:** simulation
- **Violated:** no

## local-start-access

`npm run local` listens on 127.0.0.1 alone, at its HTTPS port and at its server's port, and of the headers `Forwarded`, `X-Real-IP`, `CF-Connecting-IP` and those whose name begins `X-Forwarded` that a browser sends none reaches the server, which gets only the proxy's own `X-Forwarded-Proto: https`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-255 · D-110
- **Part:** build-tools · account-server
- **Violated:** no

## document-test-memory-limit

Under `tests/` only `tests/view/page-document.mjs` loads jsdom or happy-dom, a test file that imports it imports no assertion module of Node, and a process of such a file whose memory, read every 100 ms as `process.memoryUsage.rss()` gives it, stands above 2 GiB is killed, which fails the run with a sentence saying so.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-268
- **Part:** browser-view · simulation · account-server · build-tools · deployment · agent-workflow
- **Violated:** no

## sprite-file-content

`npm run build` and `npm run drawings` each stop, naming the file, at a file of `assets/sprites/` whose name ends in `.png` in any case of letters and that is no PNG image or carries anything but pixels, and `npm run drawings` stops the same way at such a picture under `assets/sprite-variants/` or `src/browser/drawings/`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-271 · D-273
- **Part:** browser-view · build-tools
- **Violated:** no

## loop2-container-sprites

The loop2 container built from the repository serves, at the path `/sprites/<file name>` and with the same bytes as that file in `assets/sprites/`, every file the scene's drawing, the picture band's drawing, the picture behind the login card or another picture of the game D-272 places asks for.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-271 · D-272 · D-316 · D-389
- **Part:** browser-view · simulation · build-tools · account-server · deployment
- **Violated:** no

## rule-state-from-pick

The background, the bar and the reason a program rule or rule group shows, the mark ✓ or ✗ beside each condition of a rule or rule group (D-300), the state of each condition, rule group and rule that the animation „Jak Ala wybiera” shows, and what „Teraz” and „Potem” name and the rows that carry the plaques „teraz” and „potem”, come from the function of the simulation that picks the rule a character carries out, except that, as D-147 gives, „Teraz” reads „Walczy z” and the name of the attacking creature in the minutes of an attack and names the cause of the death after a character's death and the map's completion text after a completion, and, as D-334 gives, reads „Czeka — pauza” in a map run paused at its first game minute before the character has begun an action and a rule of its program would win.

- **Method:** review
- **Rests on:** none
- **Derives from:** D-308 · D-309 · D-310 · D-147 · D-334 · D-335 · D-300 · D-518
- **Part:** simulation · browser-view
- **Violated:** no

## uncaught-failure-game-state

After an error that no code of the game handled, the game state held in the page changes no more until the page is reloaded, and every save the page sends carries the game state as it stood before the error.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-323
- **Part:** browser-view
- **Violated:** no

## cross-part-imports

No file of a part imports a file of another part, unless the *Depends on* of the importing file's part names the other part, the importing file stands under `tests/` and the imported file belongs to the part `test-helpers`, or an invariant "the part `<X>` does not depend on `<Y>`" reading `Violated: yes` says that the part `<X>` of the importing file depends on the part `<Y>` of the imported file today.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-351
- **Part:** every
- **Violated:** no

## loop2-deploy-log-dump

A deployment through `loop2-deploy` appends the log of the containers it replaces to `/var/log/loop2-app.log` before it starts the new ones, and when that append fails it says so in the deploy log and goes on.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-355
- **Part:** deployment
- **Violated:** no

## failure-watcher-message

Every message the failure watcher sends through `pusher` has a fixed subject and a fixed text that say only which kind of trouble it found, with nothing of a player and nothing of a tool's output.

- **Method:** test
- **Rests on:** mikrus-pusher-mail
- **Derives from:** D-356
- **Part:** deployment
- **Violated:** no

## browser-failure-report

The server writes a failure report of the browser only as a kind, a code and a place of the allowed form, with an `accountId` taken from the session and never from the body of the request.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-356
- **Part:** account-server
- **Violated:** no

## tracked-file-private-paths

No file git tracks contains an absolute path on a disk or, in a Markdown file, a link to a note, as the check of tracked files in the pinned the-way reads them.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-362 · .the-way/installation/README.md § A product whose repository is public adds a second check — "that no file git tracks holds an absolute path on the author's disk or, in a Markdown file, a link to a private note"; read 2026-11-11
- **Part:** every
- **Violated:** no

## tracked-file-private-names

A file git tracks points to a place the author keeps outside the repository only by naming the key `projects`, `tasks` or `task-rules` under `loop2` in the locations file `~/.the-way/locations.json` or by referring to the operator's private note of secrets (D-13) without that note's name and path, and names no note, no folder of notes, no path on the author's disk and no file of the private repository of the old loop game.

- **Method:** review
- **Rests on:** none
- **Derives from:** D-362 · D-13
- **Part:** every
- **Violated:** no

## sprite-credits

The game's credits hold, for every pack of pictures under `assets/sprites/` whose licence asks for a credit, a line that names what the pack is for, its title, its author, its page with a link, its licence with a link and how the files of the game differ from its source, the pack of a file that is of a pack being the one the list of the sprite files in `README.md` names.

- **Method:** test
- **Rests on:** pixel-crawler-terms · cc-by-3-adaptation-credit · cc-by-3-licence-copy
- **Derives from:** D-271
- **Part:** browser-view
- **Violated:** no

## scene-picture-coverage

Every resource that the game's data hold names in those data a picture for the scene that no other of them names, and a movement of gathering. Every action other than the actions of a fight, „Zbierz” and „Obchód” that those data hold names in them a movement. Every action of a fight that those data hold, „Załóż” included, names in them a movement that no other action names, one that strikes or heals with an item has for each such item a picture in the hand that no other item has, and every creature that those data hold names in them a movement for each thing it does or meets in a fight. Every item that those data hold and that is worn on the head, the torso, the legs, in the second hand or on the back names in them for each archetype a picture for the scene that no other of them names, and every weapon that those data hold a picture in the hand that no other item has.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-720
- **Part:** browser-view · simulation
- **Violated:** no

## gate-docker-start-waits-once

In one run of the gate, a start of Docker Desktop that has not finished in its time limit is waited for once: every later test of that run that needs a Docker daemon is skipped at once, with no new start.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-390
- **Part:** build-tools · deployment
- **Violated:** no

## loop-practice-payment

The practice an earning loop gathers is never added to its character's skills twice, whichever of „Odbierz” and the stop of the earning loop pays it and whether the completion of the map run it was gathered in came between.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-189 · D-241 · D-245 · D-246
- **Part:** simulation
- **Violated:** no

## simulation-type-check

The simulation's TypeScript files are type-checked under a configuration of their own that covers every file under `src/browser/sim/`, holds the library of the JavaScript language alone and no ambient types, and that `npm run typecheck` and `npm run build` both run.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-393
- **Part:** simulation · build-tools
- **Violated:** no

## first-map-stock

Every tile of the map Skraj lasu holds sticks and berries, whatever the seed of its map run.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-397
- **Part:** simulation
- **Violated:** no

## first-map-balance

On the map Skraj lasu, from a game whose Understanding holds every action and condition, a decent program of twelve rules solves the map in at least 95 % of several hundred map runs that its test names, and a naive program of six rules in at most 50 % of them.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-397 · D-398
- **Part:** simulation
- **Violated:** no

## previous-save-slot

The account server moves a stored saved game state into the previous save only at an accepted save of a higher version, at an accepted save marked as one that replaces the stored game by another game and at the reset of the whole game, refuses the reset to an account without the previous-save privilege with nothing moved, and answers the route of the previous save with 403 to such an account whatever its previous save holds.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-210 · D-399 · D-400 · D-402
- **Part:** account-server
- **Violated:** no

## saved-game-reader

For every value a document can hold, the reader of saved game states gives, throwing nothing, either a refusal or a game state whose saved document the load accepts.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-206 · D-213
- **Part:** simulation
- **Violated:** no

## former-identifiers

Every identifier that a catalogue of the game's data named in D-549 has held since version 24 of the saved game state stands in that catalogue today or has an entry of its former name.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-549
- **Part:** simulation
- **Violated:** no

## first-exploration-discovery

A character of a new game whose program holds „Zawsze → Eksploruj” from the entrance of a map finishes its first exploration and makes its first discovery by the twentieth game minute, on every map of the game.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-121
- **Part:** simulation
- **Violated:** no

## new-account-first-pass

On the map Skraj lasu, a program of 21 rules in 5 groups that its test names, written from the entrance of a game of an account with nothing discovered, solves the map on at least 289 of 300 seeds that its test names.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-121 · D-404
- **Part:** simulation
- **Violated:** no

## page-address-fragment

The fragment of the page's address opens only a screen that D-281 names or the nearest existing one, and the token of an emailed link in that fragment goes unchanged into the body of the request of its own link and nowhere else, the server being the one that judges it.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-281 · D-156 · D-224
- **Part:** browser-view
- **Violated:** no

## deploy-workflow-input

The deployment workflow gives the script of its deployment step every value from outside the repository only as an environment variable, and the script's one SSH call sets strict host-key checking on its command line.

- **Method:** test
- **Rests on:** none
- **Derives from:** recovered from code — `.github/workflows/deploy.yml`, the step "Deploy the commit on the server": its `env:` mapping is the one place where the secrets and `github.sha` stand, and its one `ssh` call carries `StrictHostKeyChecking=yes` on its command line
- **Part:** deployment
- **Violated:** no

## function-and-file-size

No function and no file of the code the rule of size covers is longer than the threshold that rule gives, other than the exceptions it names, as ESLint reports them with its two size rules alone, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-425
- **Part:** browser-view · simulation · account-server · build-tools · balance-tools · deployment · agent-workflow
- **Violated:** no

## instrument-game-agreement

A map run of one seed, from one starting game state with one program and the equipment its trip plan takes from the chest, ends in the same game minute, with the same outcome, the same cause of that outcome and the same practice gained, whether it is run through the game's own functions or through the balance instrument of the part `balance-tools`.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-22
- **Part:** simulation · balance-tools
- **Violated:** no

## balance-instrument-file-writes

No file of code in `balance/` other than `balance/cli.mjs` writes a file or creates a directory.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-429
- **Part:** balance-tools
- **Violated:** no

## balance-instrument-repeatability

No file of code in `balance/` reads the system clock or draws a random number from any source other than the seed of its measurement.

- **Method:** test
- **Rests on:** none
- **Derives from:** recovered from code — `balance/engine.mjs`, in which a map run takes its seed as an input and no line reads the system clock or a random source, as no other file of code in `balance/` does
- **Part:** balance-tools
- **Violated:** no

## balance-instrument-threads

The result that the modes `progression` and `check-map` of the balance instrument give on standard output and in the file of `--out`, for the same flags, overlays and seeds, is the same to the character whatever number of threads they count on.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-483
- **Part:** simulation · balance-tools
- **Violated:** no

## judging-cache-reading

A value the judging cache of the browser view reads from the browser's lasting storage gives a judging or a record only where it has the form the cache writes and stands under a key of the version the cache writes that names the account and the game the cache was opened for, and no value read from that storage, nor an exception of the storage, throws out of the cache.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-441
- **Part:** browser-view
- **Violated:** no

## descriptions-setting-reading

The setting of the switch „Objaśnienia” that the browser view reads from the browser's lasting storage reads off only where the value under its key is the one the view writes for off, every other value, no value and a storage that refuses or throws reading as on, and no value read from that storage, nor an exception of the storage, throws out of the reading or the writing of the setting.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-486
- **Part:** browser-view
- **Violated:** no

## over-limit-game-state

The simulation, on a game state in which every counter and every number that the balance data bound stands above its limit, throws no exception and computes no `NaN` and no negative number from those numbers through the next steps of play.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-386
- **Part:** simulation
- **Violated:** no

## node-script-rules

Each `.mjs` file directly in `scripts/`, in a copy of the repository's files it needs that holds no `node_modules`, when imported ends with code 0 within 60 seconds and writes nothing to its output, and when run directly with an unknown argument ends, as a command, with code 2 and a line starting with `usage:` on its error output or, as a module that only offers functions, with code 0 and no output, and in both cases leaves every file of the copy unchanged.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-537
- **Part:** build-tools
- **Violated:** yes

## python-script-rules

Each Python script in `scripts/`, run with `-B` in a copy of the repository's files it needs, when imported ends with code 0 within 60 seconds and writes nothing to its output, and when run directly with an unknown argument ends, as a command, with code 2 and a message on its error output or, as a module that only offers functions, with code 0 and no output, and in both cases leaves every file of the copy unchanged.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-538
- **Part:** build-tools
- **Violated:** yes

## craftsman-first-maps

On at least one of the twelve seeds of the judging (D-439), a craftsman whose trip plan takes 1 stone solves Skraj lasu, and on at least one of them Las, by the mage's skills of survival, lighting every fire only with „Skrzesaj” and a flint it made in that map run and carrying out no action that takes nature energy.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-560
- **Part:** simulation
- **Violated:** no

## measurement-workflow-input

The workflow that counts the progression measurement on GitHub gives the text typed into its field to the balance instrument only as arguments of its mode `progression`, read from an environment variable and pasted into no script of the workflow, so that no part of it runs as a command, and refuses a text that names the flag `--out` or `--saved` before the instrument starts.

- **Method:** test
- **Rests on:** npm-run-script-argument-quoting
- **Derives from:** D-1030
- **Part:** agent-workflow · build-tools
- **Violated:** no

## simulation-import-cycles

No files of the simulation outside `tests/`, the files of game data among them, depend on each other in a circle through imports that stay in the running code.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-1040
- **Part:** simulation · build-tools
- **Violated:** no

## new-mechanic-entries

A new kind of action or of program condition without its case fails the type check of the simulation at each place that concerns it among those that the rule „Gdzie dochodzi nowa mechanika” of `guidelines/coding-simulation-module.md` lists.

- **Method:** test
- **Rests on:** none
- **Derives from:** D-1070
- **Part:** simulation · agent-workflow · build-tools
- **Violated:** no

## Withdrawn identifiers

| Identifier | Why | Successors |
|---|---|---|
| guidelines-form | withdrawn: the-way no longer holds a script that checks the form of a product's guidelines; the review of a change compares them with the templates, and `.the-way/elements/common/foundation_check.py` reports a decision, an invariant or a part they name that the foundation does not hold | none |
| guidelines-reference-current | withdrawn: the-way no longer holds a script that checks the form of a product's guidelines; the review of a change compares them with the templates, and `.the-way/elements/common/foundation_check.py` reports a decision, an invariant or a part they name that the foundation does not hold | none |
| eslint-configuration-rules | withdrawn: no cheap test checks that `eslint.config.mjs` keeps to D-29, so the linter's rule names no invariant for it; the review of each change to that configuration compares it with D-29 | none |
| account-save-backup | withdrawn: the sentence is about the state of the backups on the server, which no commit of the product makes true or false and no review of a change compares with a file; that state stands as the environment fact `loop2-backup-log-nightly-sends`, read with its command and date, and D-228 rests on that fact | none |
| account-schema-lifecycle | withdrawn: merged into `account-database-schema`, which took in its clauses (a new schema initialized in a transaction, an older known one moved to the current version in one transaction keeping its rows and values, an unknown newer one refused before readiness) after the two sentences had come to say the same about one rule of D-112 | account-database-schema |
| previous-save-programs-reader | withdrawn: the reader it was about took the programs alone from a previous save and is gone, since one reader now carries the whole saved game state, its programs included | saved-game-reader |
