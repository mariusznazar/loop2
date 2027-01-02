# Setup, secrets and rotation

All changes here are the human's. Access values and key material live in the operator's private
note, never in repository files, request text, shell history or shared logs.

## Initial host provisioning

These prerequisites are separate from the tunnel transition's H1–H5 below; an already
provisioned host keeps its existing keys and checkout.

The run account owns `/srv/loop2`, has Docker/Compose access, can write
`/var/log/loop2-deploy.log` and can create `/run/loop2-deploy.lock`. For a non-root account,
create the log with that owner and configure `tmpfiles.d` to recreate the owned lock at boot;
otherwise the cleared `/run` directory causes exit 4.

Generate a repository key under this account, add its public half as a read-only GitHub Deploy
key and configure an SSH alias for GitHub using that identity. Clone to `/srv/loop2` with
`origin` using the alias. Install the exact target commit's script as described below.

Create the separate automation key and append its public line to the account's
`authorized_keys`, preserving other entries:
`restrict,command="/usr/local/bin/loop2-deploy" ssh-... <public key>`.
Verify that exact restriction prefix. Set the five GitHub secrets below, then remove the
automation private key from the server. The installed script stays root-owned, mode 0755,
outside the checkout; deployment never updates it.

| Input path | Recognition | Accepted commits |
|---|---|---|
| Automation forced command | `SSH_ORIGINAL_COMMAND` set, no argument | `main` only |
| Human run | `SSH_ORIGINAL_COMMAND` unset, one argument | any branch of the repository |

Both accept exactly one lowercase 40-hex commit name; all other input exits 2 before Git or Docker.

## H1–H5: switching from the published port to the tunnel

Perform these at the blocked draft request before merging. H1 and H2 leave public traffic
unchanged. **From H3 until completion and merge, merge nothing else to `main`.** Every merge
deploys automatically with the installed script, so this window includes corrections. Keep the
pre-transition running application SHA and previous script in the private operational record.

1. **H1 — Cloudflare:** create a remotely managed loop2 tunnel and receive its token. Leave it
   without a published application hostname. No old-game route or zone-wide setting changes.
2. **H2 — token:** create `/etc/loop2` with the deployment account as owner, numeric group 65532,
   mode 0750. Put the token into `/etc/loop2/cloudflared-token`, same owner/group, mode 0640,
   using a private editor or secure input; never paste a token into command arguments or a
   logged shell command. Keep its second copy in the operator's private note. Root and the owner
   can read it; group 65532 can read the file and traverse the directory; other users cannot.
   The pinned image runs as 65532:65532. Compose mounts the file read-only for the connector
   at `/run/secrets/cloudflare_tunnel_token`; it grants nothing to `app`. File-backed Compose
   secret `uid`/`gid`/`mode` settings do not remap host permissions, so do not substitute them
   for these host permissions or make the file world-readable.
3. **H3 — exact script:** fetch the request branch as the run account and extract the script
   from the request's exact full SHA, not the checkout's current file. Validate it and preserve
   the pre-transition installed copy once as `/usr/local/bin/loop2-deploy.previous`, then
   install root-owned 0755. Use the procedure below. During corrections retain that same
   pre-transition `.previous`; reinstall from the corrected request head without overwriting it.
4. **H4 — deploy:** the human runs `loop2-deploy <request head sha>` with
   `SSH_ORIGINAL_COMMAND` unset. Both services must pass health and the internal HTTP probe.
   The old public route stops working now because there is no published application port;
   an outage until H5 is expected. Read the applied and enforced limits by the narrow commands
   in `SKILL.md`: application 512 MiB and connector 256 MiB. These are chosen bounds, not
   measured demand; a failing limit or restart loop is resolved before acceptance.
5. **H5 — route and acceptance:** remove the proxied AAAA record `loop2`, its hostname-scoped
   Origin Rule (port 18080), and its hostname-scoped Configuration Rule (Flexible). Publish
   `loop2.mariusznazar.com` on the tunnel with service `http://app:3000`, producing its proxied
   CNAME to `<tunnel UUID>.cfargotunnel.com`. AAAA and CNAME cannot coexist at the same name.
   Check the public game page and an unknown `/api/` path (JSON 404, not HTML); from outside
   the host, request the former game port 18080 at the host IPv6 from the private note and
   confirm the connection is refused or times out while the public page works. Confirm
   `https://kantarion.bieda.it/` works and `loop` and `foundryvtt` remain untouched. Report
   these observations and both memory limits before acceptance and merge.

After merge, inspect the automated deployment of the merge commit. H4 proves connection
readiness and internal HTTP; only H5 proves the public route. A missing real token or remote
observation is unchecked, never a passing local test. Abandonment and rollback are in
`troubleshooting.md`; do not merge an unrelated change to end the transition window.

## Installing a script from an exact commit

Fetch the target branch as the run account so its full target SHA exists locally. A fetch
changes the host and is the human's. Set `target_sha` to that exact SHA, and extract safely:

```sh
script_tmp=$(mktemp)
git -C /srv/loop2 show "${target_sha}:deploy/loop2-deploy" > "$script_tmp" &&
  bash -n "$script_tmp"
```

Continue only if both commands succeeded. Review the difference against the installed script.
On the first H3 only, preserve it with
`cp -p /usr/local/bin/loop2-deploy /usr/local/bin/loop2-deploy.previous`; if that backup already
exists, first establish which copy is the pre-transition one and preserve it. Do not overwrite
the recovery copy during corrections. With root privileges, install the checked temporary file:

```sh
install -o root -g root -m 0755 "$script_tmp" /usr/local/bin/loop2-deploy
rm -- "$script_tmp"
```

Run Git as the account owning the checkout and the install/copy with the required privileges;
the role labels here are not server usernames. Keep the target SHA for the subsequent human
deployment. The installed-script comparison merely warns, so selecting the correct script is
part of this procedure, especially across a route change.

## Session signing keys

The application signs its session cookie with keys from `/etc/loop2/session-secrets`. In
`compose.yaml` the secret `loop2_session_secrets` has this host file as its source and is
granted to `app` alone, which sets `LOOP2_SESSION_SECRET_FILE` to
`/run/secrets/loop2_session_secrets`; the connector does not receive it. Compose ignores
`uid`/`gid`/`mode` for a file-backed secret, so inside the container the host file's owner and
mode apply. The process runs as `node`, uid and gid 1000, hence owner root, group **1000**,
mode **0440**: readable by root and by group 1000, by no one else.

The file is UTF-8 JSON on one line: an array of distinct base64url strings, each the encoding
of exactly 32 random bytes (43 characters), the **newest first**, in at most 16 KiB. The
application signs with the first key and accepts a cookie signed by any key in the file. A
missing, unreadable, empty, malformed or duplicated file stops the application before it
listens; its log names the setting `LOOP2_SESSION_SECRET_FILE`, never the contents.

Leave `/etc/loop2` itself as it is (deployment account as owner, group 65532, mode 0750; see
H2). Run the sequences below in bash as root on the server, from a private terminal. They put
no key into a command argument and no key into shell history. Never print the file in a
logged or shared session.

**Creating the file** (once, before the first deployment of a commit with accounts; without
it that deployment ends with exit 8). The sequence does nothing if the file already exists,
since replacing it signs every player out. Each block below runs in a subshell, so the
`umask` does not stay set in your shell, and each step depends on the one before it, so the
block can be pasted whole: when a check fails, nothing after it runs and the file is not
changed.

```sh
f=/etc/loop2/session-secrets
( umask 077
  test ! -e "$f" &&
  key=$(head -c 32 /dev/urandom | base64 -w0 | tr '+/' '-_' | tr -d '=') &&
  test "${#key}" -eq 43 &&
  tmp=$(mktemp /etc/loop2/.session-secrets.XXXXXX) &&
  trap 'rm -f -- "$tmp"' EXIT &&
  printf '["%s"]\n' "$key" > "$tmp" &&
  chown root:1000 -- "$tmp" && chmod 0440 -- "$tmp" &&
  mv -T -- "$tmp" "$f" )
stat -c '%U %g %a' "$f"
wc -c < "$f"
```

Expected: `root 1000 440`, then `48` (two quotes, two brackets, 43 characters, a newline).
Then copy the file's whole content into the operator's private note: read it with `cat` in a
private terminal and paste it there. Do this before the deployment.

**Rotating: a new key first, the old one kept.**

1. Set the file from the current one with a new key prepended. The block stops, with the file
   unchanged, if the file is not in the one-line form this procedure writes (`["<key>"]` or
   `["<key>","<key>"]`; an empty or pretty-printed file is refused). Its guard prints STOP and
   then fails, and every later step depends on it:

   ```sh
   f=/etc/loop2/session-secrets
   ( umask 077
     current=$(cat "$f") &&
     case $current in '["'*'"]') ;; *) echo "STOP: not in the one-line form"; false ;; esac &&
     key=$(head -c 32 /dev/urandom | base64 -w0 | tr '+/' '-_' | tr -d '=') &&
     test "${#key}" -eq 43 &&
     tmp=$(mktemp /etc/loop2/.session-secrets.XXXXXX) &&
     trap 'rm -f -- "$tmp"' EXIT &&
     printf '["%s",%s\n' "$key" "${current#\[}" > "$tmp" &&
     chown root:1000 -- "$tmp" && chmod 0440 -- "$tmp" && mv -T -- "$tmp" "$f" )
   stat -c '%U %g %a' "$f"
   ```

   After STOP the file is as it was; bring it into the one-line form from the private note
   first, then run the block again.
2. Replace the private note's copy with the file's new content.
3. Read the running application commit from its label (not the checkout's HEAD) and deploy
   exactly that commit with the installed script, as for the tunnel token. Deployment
   force-recreates the application, which reads the file again; players stay signed in. The
   server log's line `deployed <sha>, previously <sha>` gives the moment the old key stopped
   signing; write it into the private note next to the old key.
4. Check, as in the persistence step of "Deploying a request head and accepting it", that a
   player who was signed in before is still signed in.

**Retiring an old key.** Remove a key no earlier than **30 days after the last deployment
that could sign with it**: that is the moment recorded in step 3, since a session lasts 30
days from its last request and every response is signed again with the first key. Removing it
earlier signs out the players whose cookies were last signed with it. With at least two keys
in the file, this drops the oldest one (the last):

```sh
f=/etc/loop2/session-secrets
( umask 077
  current=$(cat "$f") &&
  case $current in '["'*'","'*'"]') ;; *) echo "STOP: fewer than two keys, or not the one-line form"; false ;; esac &&
  tmp=$(mktemp /etc/loop2/.session-secrets.XXXXXX) &&
  trap 'rm -f -- "$tmp"' EXIT &&
  printf '%s]\n' "${current%,\"*}" > "$tmp" &&
  chown root:1000 -- "$tmp" && chmod 0440 -- "$tmp" && mv -T -- "$tmp" "$f" )
stat -c '%U %g %a' "$f"
```

After STOP the file is as it was. Otherwise update the private note, then redeploy
the running application commit as in step 3. A key that leaked is removed at once, accepting
that the players with cookies signed by it must log in again.

**Putting an old key first again** (restoring an earlier private copy, or any file whose first
key is an older one): that key signs again, so its 30 days start only at the deployment that
next makes another key first; keep every key that signed meanwhile until then. Never delete
the file to "reset" the keys: the application refuses to start without it.

## The SMTP password

The application sends account mail through Outsider's SMTP server with a login and a password
that belong to the mailbox `loop2@mariusznazar.com`. In `compose.yaml` the secret
`loop2_smtp_password` has the host file `/etc/loop2/smtp-password` as its source and is granted
to `app` alone, which sets `LOOP2_SMTP_PASSWORD_FILE` to `/run/secrets/loop2_smtp_password`;
the connector does not receive it. The password is never an environment value. The sender
address, the SMTP server, port 587 and the login are plain values in `compose.yaml`. As with
the session keys, the host file's owner and mode apply inside the container: owner root, group
**1000**, mode **0440**.

The file holds the password and nothing else: UTF-8, at most 1 KiB, **no trailing newline** and
no control character. A newline is refused at startup, not trimmed. A missing, unreadable,
empty or malformed file stops the application before it listens; its log names the setting
`LOOP2_SMTP_PASSWORD_FILE`, never the contents.

**Before the first deployment of this change** (the merge deploys by itself, and without the
file the game does not start), the human does outside the repository. The steps of the mail are
named M1 to M4, so that they are not mistaken for the tunnel's H1–H5 above:

- M1, in Outsider's panel: the domain `mariusznazar.com`, the mailbox `loop2@mariusznazar.com`
  and DKIM switched on.
- M2, in the domain's DNS at Cloudflare: an MX record to Outsider; an SPF TXT record and a
  DMARC TXT record at `_dmarc` with `p=none` and reports to the sender mailbox, both as
  Outsider's documentation gives them; the DKIM TXT record at `x._domainkey` with the value from
  the panel (selector `x`). The records of the website (A, CNAME) are left alone.
- M3, on the server: the file `/etc/loop2/smtp-password` as below, and a copy of the password
  in the operator's private note.

**Creating or replacing the file.** Run in bash as root on the server, from a private terminal.
The password is typed at the prompt without echo, so it appears in no command argument, no
shell history and no log; the file is replaced atomically. Each step depends on the one
before it, so the block can be pasted whole. Paste the block alone: the command that reads
the password reads the terminal's input, so a line pasted after the block, already waiting in
that input, would be taken as the password. The check below is a second paste, made after the
password has been typed and the prompt has returned.

```sh
f=/etc/loop2/smtp-password
( umask 077
  IFS= read -r -s -p 'SMTP password: ' pw &&
  echo &&
  test -n "$pw" &&
  tmp=$(mktemp /etc/loop2/.smtp-password.XXXXXX) &&
  trap 'rm -f -- "$tmp"' EXIT &&
  printf '%s' "$pw" > "$tmp" &&
  chown root:1000 -- "$tmp" && chmod 0440 -- "$tmp" &&
  mv -T -- "$tmp" "$f" )
```

When the prompt has returned, check the file's owner, group and mode (a second paste):

```sh
stat -c '%U %g %a' "$f"
```

Expected: `root 1000 440`. Put the same value into the private note's copy and nowhere else.

**Rotating the password** (a new mailbox password in Outsider's panel):

1. Set the new password in Outsider's panel.
2. Replace the file with the block above, and replace the private note's copy.
3. Recreate the application container: read the running application commit from its label
   (not the checkout's HEAD) and deploy exactly that commit with the installed script, as for
   the tunnel token. The application reads the file only at startup, so until it is recreated
   it keeps sending with the old password, which Outsider may already refuse.
4. Check that the application is healthy. A later send shows in the bounded service logs
   either nothing or a JSON failure line with `"failure":"mail"`; the `code` `EAUTH` means the login
   or password is refused. The agent only reads that line.

**A different login.** If Outsider wants a login other than the full sender address, the
human changes the plain value `LOOP2_SMTP_USER` in `compose.yaml` through a request; no
credential moves.

**Trying delivery (M4)** belongs to the request that brings this change: the human deploys the
request's head with `loop2-deploy <sha>`, creates an account with an address on an external
mailbox, receives the message and opens its link; the address is then confirmed. If the
message does not come, the agent reads the failure line and reports its code (`EAUTH`, a connection
code, `EENVELOPE`, `EMESSAGE` or a reason such as `DEADLINE`; see "Account mail" in `SKILL.md`). This deployment moves the database to schema version 3; if the request
is not merged, the code on `main` refuses that database and only the human repairs it (see
"Rollback and the accounts" in `troubleshooting.md`).

## The account database

The database is the file `/app/data/accounts.sqlite` in the named Docker volume
`loop2_accounts`, which only `app` mounts at `/app/data`. The deployment's own `compose up`
creates the volume; nothing is prepared on the host. The image creates `/app/data` owned by
`node`, so a new volume starts writable for the application. The environment variable
`LOOP2_DATABASE_PATH` carries that path, and the application opens the database before it
listens. It keeps recent writes in companion files next to `accounts.sqlite` (write-ahead
log), so copying the one file while the application runs does not copy the database.

- Replacing the container, redeploying the same commit and rolling back code keep the volume.
  What removes it, by Docker's documentation (read 2026-11-09 at the tags `docker/cli` `v27.3.1`
  and `docker/compose` `v2.29.7`; the Docker Engine version on the test server is recorded
  nowhere in this repository, so read the documentation of that version, `docker version`
  gives it, before trusting the lines below on the server):
  - `docker compose down -v` (or `--volumes`) removes the named volumes declared in the
    Compose file, and `loop2_accounts` is one of them and is not external. `docker compose down`
    without it removes the containers and the network and leaves the volume.
  - `docker volume prune --all` (or `-a`) removes the unused named volumes too, so it removes
    `loop2_accounts` when no loop2 container references it. The page of `docker volume prune`
    says that without `--all` it removes anonymous volumes only, and `loop2_accounts` is a
    named one; but the example output on the same page lists a named volume among those it
    deleted, so do not count on plain `docker volume prune` to spare `loop2_accounts`.
  - `docker system prune --volumes` prunes anonymous volumes only, so it leaves
    `loop2_accounts`; `-a` of that command is about images. Another version of Docker may
    document it otherwise.

  None of these is part of any loop2 procedure; naming what each removes does not allow an
  agent to run any of them.
- Docker keeps the volume in its own data directory on the server; the human finds it with
  `docker volume inspect loop2_accounts` and opens it only as root or through Docker.
- The database holds e-mail addresses and password hashes. No agent reads or copies it. A
  nightly encrypted backup leaves the server for Strych (`backup_and_restore.md`): losing the
  volume loses the accounts made after the latest backup, and the human's restore brings back
  the rest.

## Deploying a request head and accepting it

The request stays a blocked draft until the password measurement and the public journey have
been done on its head commit. The human does everything here (D-12).

**When the request brings saved game states, from the first deployment of its branch (S1) until
its merge, merge nothing else to `main`.** That deployment moves the database of the test server
to schema version 4, and `main` before this change knows only version 3: every merge deploys
automatically, so the older code refuses the database and fails health (exit 8) with no way
back by rollback. The window includes review and corrections; the human who merges keeps it.
The two deployments that matter for saved game states are named S1 (the first deployment of
the branch) and S2 (the redeployment of the same commit below), so that they are not mistaken
for the tunnel's H1–H5.

1. **Script.** The installed script is reinstalled only when the head changes
   `deploy/loop2-deploy`: compare it with the installed copy as `troubleshooting.md` describes
   and, if they differ in behaviour, install from the exact head as above before deploying.
   The commands in this skill work with the script as it is.
2. **Session keys and SMTP password.** Both files exist with the expected owner, group and
   mode (see above).
3. **Deployment.** Run `loop2-deploy <request head sha>` with `SSH_ORIGINAL_COMMAND` unset.
   The server log must end with `deployed <sha>, previously <sha>`. Check both services'
   health, the internal probe and both limits with the narrow commands in `SKILL.md`.
4. **Measurement.** Run the next section on this commit.
5. **Public journey,** in a browser at `https://loop2.mariusznazar.com/`, with a test account:
   the address `<test account address from the private note>` and a password of 12 to 128
   characters from the same note.
   - Signed out, the page shows the login card alone, on „Zaloguj się”, and no game or Program panel.
   - Create the account: the headquarters appears at once, and the logout button „Wyloguj” stands
     in the menu „Konto”.
   - Reload at the address with no fragment: the headquarters appears straight away; when the
     saved game holds a manual map run, the page lands on it, paused while the run goes on and on
     its screen after the run has ended.
   - Persistence: run step 3 again for the same commit, then reload; the same session still
     reaches the headquarters. Log out, log in with the same address and password; it works.
     This shows that accounts and sessions survive container replacement.
   - Saved game state: the game saves its state itself after each change the player makes
     (D-207); there is no button that saves the game state. The buttons „Zapisz w programie”,
     „Zapisz jako nowy program” and „Zapisz” of the program panel keep a program, not the game
     state. A new account starts with an empty team, so first make a change you can recognise
     (for example create a character, or edit and keep a program) and wait a moment for the
     automatic save. Then run step 3 again for the same commit (S2), reload, and check that
     exact change is
     back, not an empty team; an empty team means the save was lost. This is the check that
     saved game states survive container replacement.
   - A wrong password shows the single message `Nieprawidłowy adres e-mail lub hasło.`
   - Logout shows the login card again and no game.
   - An unknown `/api/` path still answers JSON 404, not HTML.
   - The limits are 5 failed logins per address in 15 minutes, 20 failed logins per client
     address in 15 minutes, 5 new accounts per client address in an hour and 5 requests for an
     account message per client address in an hour (D-223), a request for a password-reset link
     and „Wyślij ponownie” counted together; do not trip them
     while testing. A restart or deployment resets the counters.

   The test account stays in the database afterwards. Report the observations before merge.

## Measuring the password work of the deployed image

The human runs this after `loop2-deploy` has deployed the request's head commit, to check
`player-argon2-deployment-check` on the test server. Agents do not run it: it starts a
container on the server.

**What it needs**

- A shell on the server as root, the shell the deployment is run from. The commands below are
  bash.
- The host's Node.js, version 20 or later (`node --version`). The launcher uses only Node's
  built-in modules; the measurement itself runs on the image's own Node.js 24.
- The checkout `/srv/loop2`, which the deployment leaves at the deployed commit.

**Steps**

1. Check that the server has room for a temporary container of 409 MiB:

   ```bash
   grep MemAvailable /proc/meminfo
   ```

   The value should be at least `1048576 kB`, the deployment's own build threshold. If it is
   lower, wait and check again.
2. Measure:

   ```bash
   sha=<the 40-character request head>
   cd /srv/loop2
   git rev-parse HEAD
   docker inspect --type container --format '{{ index .Config.Labels "org.opencontainers.image.revision" }}' loop2
   node --version
   image=$(docker inspect --type container --format '{{.Image}}' loop2)
   node scripts/measure-passwords.mjs --image "$image" --commit "$sha" --memory 512m > "/tmp/measure-$sha.txt"
   echo $?
   tail -n 1 "/tmp/measure-$sha.txt"
   ```

   - `git rev-parse HEAD` and the label must both print the value of `$sha`. If the label
     differs, the running container is not the request head: stop and report. If git refuses
     the checkout as root with `dubious ownership`, `cat /srv/loop2/.git/HEAD` prints the same
     commit, because the deployment leaves the checkout detached at it.
   - `--memory 512m` is the container's memory limit. The launcher runs the measurement under
     80% of it, rounded down to whole MiB: 409 MiB, 428867584 bytes.
3. Read the result. The number `echo $?` printed is the measurement's exit code, and the last
   line of the file is its verdict.
   - **0, last line `PASS`:** the deployed image passed. In a container limited to 409 MiB with
     no swap, the kernel counted no hit of that limit and no OOM kill, so its memory stayed
     below 80% of 512 MiB. Keep the file. It holds the JSON report: Node and argon2 versions,
     profile, gate, operation counts, times, cgroup version, limit, the counts of limit hits
     and OOM kills, current memory and, where the kernel records one, peak memory; kernel 5.15
     records none, so the peak reads `null`. It holds no password, hash, cookie or secret.
     `/tmp` does not keep the file for long: copy its content into the report on the request.
   - **1, last line `FAIL: ...`:** the deployed image did not pass, or its environment could
     not be measured. Report the file.
     - `the container's memory reached its limit of 428867584 bytes`, `a process of the
       container was killed for lack of memory` or `the container was killed for lack of
       memory` means the password work does not fit in 80% of 512 MiB. The password profile or
       the gate has to change in code; then rebuild, redeploy and measure again. Never measure
       an older image instead.
     - `cgroup memory accounting is unavailable`, or another line naming a `cgroup file`, means
       Docker on the server does not show the memory counts the verdict needs. The result
       cannot be judged and goes back to the task's cycle.
     - `the image cannot be inspected: docker image inspect exited with status 1` names the
       Docker step that failed and its exit status. `docker run` (the measurement container
       did not start) and `docker wait` (the measurement could not be waited for) name their
       steps the same way; `gave no exit status` takes the place of the status when Docker did
       not finish. Docker's own error text for that step is in the terminal, not in the file,
       and usually shows one of three causes: the SSH login to the Docker host was refused, the
       user has no permission on the Docker socket, or the daemon does not hold the image. A
       human fixes the cause on the server (D-12), then the measurement runs again. Do not copy
       that terminal text into a request: over SSH it can name the server (D-13).
   - **2, the file is empty:** the arguments were wrong. The reason and the usage line went to
     the terminal, not to the file, because `>` keeps only standard output.

**What it changes on the server.** The launcher starts one container from the deployed image:
no network, no volume, no secret and no environment of the application; limited to 409 MiB
with no swap, with no restarts; named `loop2-password-measure-<random>`. It removes the
container afterwards, also after a failure. The running `loop2` container, its database volume
and its secrets are not touched. The extra load is two password operations at a time for a
dozen or so seconds on the server; locally, the 40 measured operations took 3.4 s.

**A measurement that was interrupted.** The launcher removes its container only in its final
step, so a launcher that was ended from outside, a closed terminal or a lost connection can
leave a container `loop2-password-measure-<random>` behind, running or stopped. The human finds
it on the server and removes it; an agent runs neither command:

```bash
docker ps --all --filter name=loop2-password-measure --format '{{.Names}} {{.Status}}'
docker rm --force <the name printed>
```

Remove a container only when no other shell is waiting for its measurement: a running one may
still be measuring for another shell, while a running one that a lost connection left behind is
to be removed. Remove none of the other containers of the host.

## The failure record and alerts

The human installs the record of the game's log and the watcher, and sets up the alert of
GitHub; no agent installs anything (D-12). What each is and how an agent reads it: "The failure
record and alerts" in `SKILL.md`. Do the steps in this order, from the exact commit the code
was reviewed at (`target_sha`). Extract each file with `git show "${target_sha}:<path>"` into a
temporary file, as in "Installing a script from an exact commit"; run Git as the account that owns
the checkout and the `install` and file changes with the privileges they need. `<run account>`
is the deployment account and its group from the operator's private note, never from this file.

1. **The dump file.** Create it owned by the run account, mode 0640, if it does not exist:

   ```sh
   test ! -e /var/log/loop2-app.log &&
     install -o <run account> -g <run account's group> -m 0640 /dev/null /var/log/loop2-app.log
   stat -c '%U %G %a' /var/log/loop2-app.log
   ```

   Check: `stat` shows the run account, its group and `640`.
2. **The rotation.** Install `deploy/loop2-app.logrotate` as `/etc/logrotate.d/loop2-app`, root,
   mode 0644, and dry-run it:

   ```sh
   rotate_tmp=$(mktemp)
   git -C /srv/loop2 show "${target_sha}:deploy/loop2-app.logrotate" > "$rotate_tmp" &&
     install -o root -g root -m 0644 "$rotate_tmp" /etc/logrotate.d/loop2-app
   rm -- "$rotate_tmp"
   logrotate -d /etc/logrotate.d/loop2-app
   ```

   Then rotate once by force. An empty file is skipped (`notifempty`), so first put one line in it,
   which stays in the first rotated copy:

   ```sh
   printf 'logrotate trial\n' >> /var/log/loop2-app.log
   logrotate -f /etc/logrotate.d/loop2-app
   ls -l /var/log/loop2-app.log*
   stat -c '%U %G %a' /var/log/loop2-app.log
   ```

   Check: `/var/log/loop2-app.log.1` holds the trial line, the main file is empty with the same
   owner, group and mode, and the run account can still append to it. Also check that `logrotate`
   runs daily on this host: a `logrotate` timer in `systemctl list-timers`, or
   `/etc/cron.daily/logrotate`. If neither exists, report it as unchecked: the size cap does not
   hold.
3. **The deploy script, before the merge.** Reinstall `/usr/local/bin/loop2-deploy` from
   `target_sha` as in "Installing a script from an exact commit", **before** the change merges,
   so the deployment of the merge already dumps. Without it that deployment runs the old script
   and the log of the old containers is lost. Check:

   ```sh
   git -C /srv/loop2 show "${target_sha}:deploy/loop2-deploy" | cmp - /usr/local/bin/loop2-deploy && echo same
   ```

   Until step 4 the deployment warns about the watcher's installed copies (see "Installed-script
   warning" in `troubleshooting.md`); that is expected.
4. **The watcher.** Install `deploy/loop2-watch` as `/usr/local/bin/loop2-watch`, root, mode
   0755, after `bash -n` on the extracted file. Run it once by hand as root; with no state yet it
   records the containers and reports nothing:

   ```sh
   /usr/local/bin/loop2-watch; echo "exit $?"
   stat -c '%y' /var/lib/loop2-watch/state
   ```

   Then install `deploy/loop2-watch.cron` as `/etc/cron.d/loop2-watch`, root, mode 0644 (the name
   has no dot, or cron skips it), and check both files with `cmp` against `git show` of
   `target_sha`. A quiet healthy run writes no line in `/var/log/loop2-watch.log`; the proof of a
   run is the state file's modification time moving on by about five minutes. A deliberate
   trial: restart the game container once with `docker restart loop2` and wait for the next one
   or two runs. The `restarted` message (subject `loop2_ponowny_start`) arrives in the operator's
   Mikrus mail, and a run that falls while the container is still starting may send a `down`
   message too. This is the only check that delivery by `pusher` works. Do not repeat it within
   six hours: the message of a kind is held for that long.
5. **A deployment.** Deploy the commit (the human's `loop2-deploy <target_sha>`, or the
   merge's automatic deployment). The deploy log shows the line `dump: the size of
   /var/log/loop2-app.log went from <N> to <M> bytes`; `tail -n 20 /var/log/loop2-app.log` shows
   the header with the previous and the new commit and the lines of the previous containers; and
   `docker inspect --type container --format '{{.HostConfig.LogConfig.Type}}' loop2` prints
   `local`.
6. **The alert of GitHub.** Find the GitHub account that last changed the cron line of
   `.github/workflows/check-address.yml` (for example the author of
   `git log -1 -- .github/workflows/check-address.yml`; a squash merge, or a commit under another
   identity, can make it a different account from the one that clicks). Set e-mail notifications
   for failed Actions runs on that account, start the workflow by hand from that account with the
   failure input set, and see the e-mail arrive. If the "Run workflow" button is not offered before
   the merge, do this step after it. If the trial cannot be run from that account, the
   scheduled path is reported as unchecked, never as passed.
7. **The next morning.** Read the tail of `/var/log/loop2-watch.log` and the age of
   `/var/lib/loop2-watch/state`: a state file touched in the last few minutes is the proof that
   cron runs the file. Left out, it is reported as unchecked.

If the change is abandoned after step 4, the human removes `/etc/cron.d/loop2-watch`, or the
watcher goes on sending its messages.

**What stays with the human.** No automated test proves Docker's log driver and its `inspect`
fields, the `--since` and `--until` windowing of `docker logs`, `logrotate`, delivery by `pusher`,
cron or the GitHub e-mail; steps 1 to 7 are the only checks of the first five and of the e-mail,
and the windowing has none until the first real failure line is counted. Anything not done is
reported as unchecked.

## The five GitHub secrets

| Secret | Holds |
|---|---|
| `DEPLOY_HOST` | server name reachable over IPv4 by Actions, with its mapped SSH port |
| `DEPLOY_PORT` | SSH port for that name |
| `DEPLOY_USER` | run account login |
| `DEPLOY_SSH_KEY` | automation private key, base64 in one line |
| `DEPLOY_KNOWN_HOSTS` | pinned host-key lines, `[host]:port` for the configured non-default port |

Obtain host-key lines from the server and compare an IPv4 `ssh-keyscan` result to its own key
files, never accept a first connection's prompt blindly. Workflow variables `LOOP2_PUBLIC_URL`
and `OLD_GAME_URL` are public URLs, not secrets. The tunnel token is a runtime server file,
not an additional GitHub secret; the existing automation key transports only a commit name.

## Rotation — human sequences

- **Tunnel token:** read the currently running application revision label (not checkout HEAD),
  refresh the token in Cloudflare, replace the server file with owner/group/mode as in H2 and
  update the private copy. Deploy that running application SHA using the installed script.
  Deployment force-recreates both services even for the same SHA, remounting an atomically
  replaced file and establishing a new connector connection. Verify readiness and the public
  page/API. This rebuild/recreate causes the normal short outage. A plain Compose restart is
  not this rotation procedure; an existing connection may remain active after token refresh.
- **Session signing keys:** a new key first, the old one kept 30 days; see "Session signing keys"
  above. A rotation redeploys the running application commit and signs no player out.
- **SMTP password:** replace the file and the private copy, then deploy the running application
  commit to recreate the container; see "The SMTP password" above.
- **Automation key:** append the new restricted public key, replace `DEPLOY_SSH_KEY`, verify a
  deployment, then remove the old authorized line and server copy of the private key.
- **Repository Deploy key:** add a new read-only key, update the SSH alias, verify a fetch,
  then remove the old key from GitHub and the server.
- **Pinned host key:** verify the new host key from the server and replace
  `DEPLOY_KNOWN_HOSTS`; SSH fails until the pinned key matches.

## Sources

- Token-file and connection parameters: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/run-parameters/
- File-backed secret permissions: https://docs.docker.com/reference/compose-file/services/#secrets
- Token refresh: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/remote-tunnel-permissions/
- Tunnel DNS: https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/routing-to-tunnel/dns/
- Same-name DNS records: https://developers.cloudflare.com/dns/manage-dns-records/troubleshooting/records-with-same-name/
