# Database backups and restore

The account database (accounts, sessions, saved game states, players' previous saves) is backed up every night from the
game server to Mikrus Strych, encrypted. Everything here that changes the server, the keys or
Strych is the human's. An agent only reads what "What an agent may read" lists. Use `SKILL.md`
for the other read commands.

## Where things lie

| What | Where |
|---|---|
| Backups | Strych, in the home directory of the login: seven files `loop2-accounts-1.sqlite.age` to `loop2-accounts-7.sqlite.age`. The number is the day of the week of the run by the UTC date (1 Monday to 7 Sunday). Each night replaces the file of its day, so the oldest backup is seven days old. Nothing is deleted by a command and nothing lists Strych. |
| Backup script / its source | `/usr/local/bin/loop2-backup` (root, 0755) / `deploy/loop2-backup` |
| Schedule / its source | `/etc/cron.d/loop2-backup` (root, 0644; the installed name has no dot, because cron skips a file with a dot) / `deploy/loop2-backup.cron`. 03:17 daily by the server's clock, as root |
| Log | `/var/log/loop2-backup.log` |
| Encryption key | `/etc/loop2/backup-encryption-key`, root:root, mode 0400, made by `age-keygen`, a copy in the operator's private note. Outside the checkout, in no Compose secret and in no container |
| Host-key file for Strych | `/etc/loop2/strych-known-hosts` (root, 0644): one line, the host key of Strych with the fingerprint given in step 6 of "Installing and reinstalling" |
| Strych key | `/backup_key` on the game server, a copy in the operator's private note |
| Strych login | in root's SSH configuration on the server (`~/.ssh/config`, an entry for Strych's host naming the login and `IdentityFile /backup_key`), a copy in the private note. Never in the repository |
| Strych's host | the constants block of `deploy/loop2-backup` (`STRYCH_HOST`). This skill names no Mikrus host or address; Mikrus's pages are the Strych page of its wiki and the Strych option in its panel |
| Lock | `/run/loop2-deploy.lock`, shared with the deployment |

The key is a secret (D-13); the known-hosts file holds none. Strych holds 200 MB per user. The
backup of a day is the database file plus `age`'s small overhead, not compressed.

## What the script does

At 03:17 the script, in order: checks that the key can be read; takes the deployment's lock (waits
up to 900 seconds, so a backup and a deployment never overlap); runs
`node dist/server/account-backup.js --to-standard-output` in the `loop2` container and pipes its
output through `age` into one file in a private temporary directory of the host, so the plain
database exists on this host only inside the pipe (in the container it lies in `/tmp` for the
seconds of the run, and a killed run can leave it there until the container is replaced); releases
the lock; logs the weekday file and the size; sends the file with `rsync` over `ssh` (batch mode,
host key checked against `/etc/loop2/strych-known-hosts`); removes the temporary directory. Any
non-zero end calls `pusher` once, with the subject `kopia_bazy_loop2_nieudana` (`pusher` takes
underscores as spaces, so the mail's subject reads "kopia bazy loop2 nieudana") and the text
`Kopia bazy loop2 nie udała się.` and nothing of what failed.

The command's fixed word `--to-standard-output` sends every address and password hash to wherever
standard output points. It is used only as the script uses it: never run it by hand, never with
`docker exec -t`, never into a file or a terminal.

## The log

Lines look like `<UTC time> loop2-backup: <text>`. A run holds `start`, then on success
`made: loop2-accounts-<day>.sqlite.age, <bytes> bytes`, then `end: sent loop2-accounts-<day>.sqlite.age`.
A failure holds `stage <name>: <text> (exit N)`, then `notice: pusher exit N` and
`end: failed (exit N)`. The `made` line comes before the send, so a night that fails at the send
holds its size beside the exit code. The log holds no player data and no access value.

| Exit | Stage | Meaning |
|---|---|---|
| 0 | | sent |
| 1 | | no stage of the script sets this code. The log says `end: failed (exit 1)` for a run ended by a signal that no trap of the script names (the last row lists the signals it does name); the header of `deploy/loop2-backup` says bash then ends with that signal's own status, so the status the process gave can differ from the 1 in the log |
| 2 | input | an argument was given; the script takes none |
| 3 | key | the key file is missing, empty or unreadable; nothing was made |
| 4 | lock | the lock file cannot be opened, the lock was not free within 900 seconds (a deployment was running), or could not be released |
| 5 | temporary | no private temporary directory on the host (disk or permissions) |
| 6 | stream | `docker` or `age` did not exit 0; the line gives both statuses. `docker` 1: no running container `loop2` (missing or stopped), no backup command in the running commit, or a failed backup (the database busy longer than the wait, a newer schema, a damaged file or any other failure of the database; the command's sentence advises to run it again only for the busy one); Docker's own error text stands in the log just above the `stage stream` line, in lines with no time in front, and says which; 2: wrong arguments; 3: no database file at the container's path, or a file in which the server set up no tables (an empty file, a file that is no SQLite database or one with no schema version), which the command refuses without writing in it, with a sentence that says the file exists but holds no account database set up by the server (the sentence for a missing file reads differently); 4: the output could not be written out; 124 or 137: the 300 second limit; 125 to 127: Docker itself failed or could not start the command. A commit from before the backup command gives a failure here too, with `docker` 1 |
| 7 | file | the encrypted file is missing or empty |
| 8 | send | `rsync` exit N, see below |
| 9 | weekday | the UTC day of the week could not be read |
| 129, 130, 138, 140 to 143 | | the run was ended by a signal |

`rsync` exit values at the send: 11 file I/O, 12 protocol stream, 23 partial transfer, 30 input
timeout; 124 and 137 come from `timeout` (the 1800 second limit). The manual lists no 255, but a
run gave `rsync exit 255` when `ssh` exited 255: a refused login, a changed host key of Strych or
a lost key reads as 255. The script discards the error text of `ssh` and `rsync`, because a
refused login prints the login. For the reason, the human makes the hand run below.

Reading a log:

- **A size near 200 bytes is an empty backup.** `age` makes a valid file of about that size from no
  input, and the script does not stop it: its checks stop a failed `docker` or `age` (exit 6) and
  an encrypted file that is missing or zero bytes (exit 7), and this file is neither. It is sent,
  replaces that weekday's file and the log shows `end: sent`. Read the size on each `made` line:
  the database measures far more.
- **The limit per backup is about 25 MB.** `rsync` writes the new file beside the old one before
  replacing it, so eight files stand on Strych for the length of a transfer. 7 times the size must
  stay within 200 MB, and with the extra file the real limit is 25 MB per backup (about 190
  accounts at the full limit of each current and previous save, 128 KiB together). The log records
  each night's size; a size approaching 25 MB means the backups will stop fitting.
- **A failed send with a logged size near 25 MB** and a passing hand run of the send means Strych
  has no room for the eighth file.
- **A failed night keeps the older backup** in its weekday file, so seven backups still stand,
  one of them then 14 days old. "Which is the newest" is answered by the file's time on Strych
  (step 1 of "Restoring over the server's database" reads it), or by the log while one exists.
- **A cron that did not start writes nothing.** Silence in the log at 03:17 (the log records UTC, so the entry has 02:17 in winter and 01:17 in summer) is not a success. The
  notice comes only from a run that started. The watcher reports a night without a successful send
  after 26 hours, which covers the case where no run started. Whether the host's cron starts the
  file is shown only by finding a run at 03:17 in the log the next morning (the log records UTC, so the entry has 02:17 in winter and 01:17 in summer).
- **After a rollback to a commit from before the backup command**, the nightly run fails at the
  stream stage and a notice comes each night. That is a true alarm: no backup is made until a
  commit with the command is deployed again. The deployment's warnings about the installed
  backup script and schedule are expected too (see "Installed-script warning" in
  `troubleshooting.md`).

## Installing and reinstalling

The human does these steps, in this order, from the exact branch head the code was reviewed at.
Extract each file from the commit with `git show <sha>:<path>` into a temporary file, check a
script with `bash -n`, then `install` (see "Installing a script from an exact commit" in
`setup_and_secrets.md`).

1. Reinstall `/usr/local/bin/loop2-deploy` if the commit changes `deploy/loop2-deploy`, root
   0755. Check with `cmp`.
2. Deploy the commit with `loop2-deploy <sha>` (`SSH_ORIGINAL_COMMAND` unset). The log ends with
   `deployed`. The build output of the first build of a commit shows the Node.js release the image
   was checked on; that line stands in `/var/log/loop2-deploy.log`, not on the terminal of a human
   run, and a repeat of the same commit prints none. The deployment's warnings about the two
   absent installed copies are expected until steps 7 and 11. **While the commit just deployed
   holds a change of the backup command that `main` does not hold yet, merge nothing else to
   `main` and deploy nothing else to the server.** That is the case for a first installation from
   an unmerged branch and for a later change of the command on a branch. Any other deployment
   then replaces the image with one that lacks the change: the nightly run fails or runs the old
   command, and the later steps (the hand runs, the restore trial) would run on the wrong code.
   When the commit is on `main` already, this step holds nothing else back; only a commit from
   before the backup command must never be deployed (see "After a rollback" in "The log").
3. `apt install age` on the server (`age --version` shows it works). The package holds
   `age-keygen` too.
4. Make the key: `age-keygen -o /etc/loop2/backup-encryption-key` as root, then set owner root,
   group root, mode 0400. Copy the file into the operator's private note. Check with `stat`.
5. Write root's SSH configuration entry for Strych's host (host from the constants block, login
   and `IdentityFile /backup_key` from the private note). Write nothing else into root's SSH
   configuration or the system-wide one. Above all never set `KnownHostsCommand` or
   `VerifyHostKeyDNS` there: each adds a source of host keys beside the one file of step 6, and
   the check of Strych's key would no longer rest on the line a human compared (D-238).
6. Fill `/etc/loop2/strych-known-hosts` (root, 0644) from `ssh-keyscan` for that host, keeping
   the one line whose fingerprint is `SHA256:3WieS14O9NRnaiL5imCQfMugcVExGOoPqZEMhUD/LZk` (not a
   secret; compared at the first access to Strych). `ssh-keygen -lf /etc/loop2/strych-known-hosts`
   shows the fingerprint. A key showing another fingerprint is not used until the operator has found
   out why.
7. Install `/usr/local/bin/loop2-backup` from `deploy/loop2-backup` at the commit, root 0755.
   Check with `cmp`.
8. In the test account on the public game, give a character or a program a name to recognise,
   wait for the automatic save, then reload the page: the name is back. Write the name down with
   the day and hour it was saved; it is the marker of the restore trial and of step 7 of
   "Restoring over the server's database". Do this before any run whose backup the trial may use.
9. Run `/usr/local/bin/loop2-backup` by hand as root, then again. The log shows success twice
   with the same weekday file; the second run shows that Strych accepts a file over an older
   one.
10. One deliberate failure: move the key file aside, run the script, move the key back. The
    notice arrives (with `ł` and `ę` whole), the log shows stage `key`, and the weekday file on Strych is unchanged.
11. Install `/etc/cron.d/loop2-backup` from `deploy/loop2-backup.cron`, root 0644. Check with `cmp`.
12. The next morning read the log for a run at 03:17 (the log records UTC, so the entry has 02:17 in winter and 01:17 in summer). It is the only proof that the host's cron
    runs the file. Left out, it is reported as unchecked, never as passed.

If the change is abandoned after step 11, the human removes `/etc/cron.d/loop2-backup`, or a
notice comes every night.

## The hand run of the send

For the reason of a failed send, the human runs the script's `rsync` options by hand on the
server, as root, in a private terminal, on a small file that is not a backup:

```sh
printf 'test
' > /tmp/loop2-send-trial.txt
rsync --whole-file --times --timeout=120   --rsh="ssh -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/etc/loop2/strych-known-hosts -o GlobalKnownHostsFile=/dev/null -o ConnectTimeout=30"   /tmp/loop2-send-trial.txt <host from the constants block>:loop2-send-trial.txt
echo "rsync exit $?"; rm -f /tmp/loop2-send-trial.txt
```

The text may show the login: it stays on that screen and out of notes, requests, logs and chat.
Every hand run replaces the one fixed file name `loop2-send-trial.txt` on Strych and nothing
else. **A passing hand run proves access only.** A small file fits where the eighth backup does
not. An agent never makes this run.

## Changing the encryption key

Older backups need the key they were made with, so the old key stays until no backup needs it.

1. Make the new key in a file of its own beside the old one, with `age-keygen -o` and mode 0400,
   root. Do not touch the old key yet.
2. Add the new key to the operator's private note as the current one. Keep the old key in the note
   too, marked old.
3. Move the new file over `/etc/loop2/backup-encryption-key`. Check with `stat`.
4. Run the script by hand once; the log shows `end: sent`.
5. Keep the old key in the note until all seven weekday files have been replaced since the
   change. Seven nights are not enough where a night failed: the log shows which files were
   replaced. Count a weekday file as replaced only for a `made` line of that file after the
   change that is followed by `end: sent`.
6. Only then remove the old key from the note.

If the key is lost, every backup is lost with it. If the key is replaced without the old one
kept, the older backups cannot be opened.

No source says whether the Strych key `/backup_key` can be replaced. Do not plan on it. It has a
copy in the private note, and that copy is what reaches the backups after the game server is lost.

## What an agent may read

Allowed (through the `mikrus` MCP, as in `SKILL.md`):

- a bounded tail of `/var/log/loop2-backup.log`, for example `tail -n 60`
- `stat -c '%U %g %a' /etc/loop2/backup-encryption-key` (expects `root 0 400`) and
  `stat -c '%U %g %a' /etc/loop2/strych-known-hosts` (expects `root 0 644`)
- `cmp` of the installed `/usr/local/bin/loop2-backup` and `/etc/cron.d/loop2-backup` with
  `deploy/loop2-backup` and `deploy/loop2-backup.cron` in `/srv/loop2`
- the number of lines that set `KnownHostsCommand` or `VerifyHostKeyDNS` in root's SSH
  configuration and in the system-wide one (D-238), by the command below. It expects `0`, and it
  prints that number and nothing else.

```sh
bash -c '
shopt -s nullglob
home=/root
n=0
scan() {
  local file=$1 base=$2 depth=$3 word path f
  [ -r "$file" ] || return 0
  if [ "$depth" -gt 16 ]; then n=$((n + 1)); return 0; fi
  n=$((n + $(grep -v -E "^[[:space:]]*#" "$file" | grep -c -i -E "^[[:space:]]*(\"|(KnownHostsCommand|VerifyHostKeyDNS)([[:space:]=]|$))")))
  while IFS= read -r word; do
    [ -n "$word" ] || continue
    if ! [[ $word =~ ^[A-Za-z0-9_./*?~+-]+$ ]]; then n=$((n + 1)); continue; fi
    case $word in
      /*) path=$word ;;
      \~/*) path=$home/${word#\~/} ;;
      \~*) n=$((n + 1)); continue ;;
      *) path=$base/$word ;;
    esac
    for f in $path; do
      [ -f "$f" ] && scan "$f" "$base" $((depth + 1))
    done
  done < <(grep -v -E "^[[:space:]]*#" "$file" | sed -n -E "s/^[[:space:]]*include[[:space:]=]+(.*)$/\1/Ip" | tr -s " \t=" "\n")
}
scan /root/.ssh/config /root/.ssh 1
scan /etc/ssh/ssh_config /etc/ssh 1
echo "$n"
'
```

The count covers `/root/.ssh/config`, `/etc/ssh/ssh_config` and every file their `Include`
lines name, to any depth up to 16, with wildcards expanded and a relative path taken from
`/root/.ssh` or `/etc/ssh` as `ssh_config(5)` gives it; a path that begins with `~/` is taken
from `/root`. It counts a line whose first word is either option in any letter case, with a
space or `=` after it, and skips lines whose first character after spaces is `#`; a line that
sets the option to `no` still counts. Four cases the command cannot follow each count as one,
so the number is not 0 for any of them: a line whose first character after spaces is a double
quote (`ssh` reads a quoted keyword as the option); a word of an `Include` line with a character
outside letters, digits and `_ . / * ? ~ + -` (a variable, a `%` token, a quote, a trailing
comment); a word of an `Include` line that begins with `~` but not with `~/` (a `~user/` path);
and a nesting deeper than 16. A number above 0 is a finding for the human, not a line to read:
the agent reports the number and does not open the files. Root's SSH configuration holds the login
to Strych, an access value kept outside the repository, and a number shows none of it, while the
count lets an agent that looks for the reason of a failed backup confirm the condition D-238 rests
on.

Never: reading the content of the key, the known-hosts file or root's SSH configuration (the count
above is the only reading of the configuration); running
the backup script or the command; making the hand run of the send; fetching or opening a backup;
listing Strych with the operator's key; installing, changing a key or the schedule.

## Restoring

A restore undoes everything after the backup: accounts, saves, blocks, password changes and
logouts made since are gone. A browser with the game open then has a save number higher than the
server's, so its save is refused and it loads the saved game state from the backup with the
sentence "Gra została zapisana w innej przeglądarce. Wczytano ten zapis." (D-209). A backup newer
than the running code's schema is refused until a commit that knows it is deployed. A restore is
not a rollback (D-15): code and data are separate paths.

What the undoing does to access:

- A restore from before a password reset brings back the old password, and the sessions the reset
  ended (D-138) are valid again. Whoever knows the old password can sign in, and a reset made to
  cut someone off from an account no longer does. Step 8 of "Restoring over the server's
  database" finds such resets in the game's log and has the holder of each account reset it again.
- A restore from before a block brings back the account unblocked, together with the sessions
  the block deleted (D-137). Step 8 blocks it again.
- A restore from before an unblock brings back the account blocked, and its holder cannot sign in
  until it is unblocked again. Step 8 unblocks it again.
- A restore from before a change of the owner role (D-410) or of the previous-save privilege
  (D-400) brings back the role or the privilege as the backup had it: an account that lost it has
  it again, and one that was given it since is without it. Step 8 gives or takes it again.
- A restore signs nobody out of what the backup holds. No step ends all sessions, because the old
  password would let the person sign in again.

The schema version of the database is not the only version a backup carries. Each saved game
state has the version of the saved game. The game carries a save of version 24 or newer
(`FIRST_CARRIED_VERSION` in `src/browser/sim/carried-save.ts`) to the `SAVED_GAME_VERSION` of the
deployed code (`src/browser/sim/saved-game.ts`): the characters, the chest and the programs stay,
and the game shows above them the notice „Gra ma nową wersję. Twoje postacie, skrzynka i programy
zostały.” (D-206). A save older than version 24 is discarded instead: the game replaces it with a
new game and shows „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.”
above it (D-96). A backup of such states passes the schema check and the restore trial, which only
looks for the marker in the saved game state. Nothing in the restore checks the version either: a
backup made before the commit that changed `SAVED_GAME_VERSION` brings back saves of the earlier
version, which the game carries when they are 24 or newer and discards when they are older.

### Trying a backup on the operator's computer

This proves a backup restores in the built image without touching the server. The operator repeats
it every month and after each change of the database's schema version; a trial made before such a
change does not cover it. Run on the
operator's computer in PowerShell, with the Docker engine on and `age` installed. `winget` hung on
the operator's computer; the Windows zip of `age`'s releases page serves too. A newer `age` than the
server's opened the backup. The zip only unpacks `age.exe` into a folder, which is not on the
path: in each PowerShell window of the trial, run `$env:PATH += ';<folder holding age.exe>'`
once, and `age` then runs by name in step 3 (without it PowerShell says that the term `age` is
not recognized).

A change of `SAVED_GAME_VERSION` keeps the marker in the test account's saved game state when the
old version is 24 or newer, because the game carries that save (see "Restoring"). It erases the
marker when the old version is older than 24: the game discards that saved game state and starts a
new game (D-96). Before the next trial, after such a change, give a new marker as in step 8 of
"Installing and reinstalling", let the game save it, write it down with its day and hour, and take
the backup for the trial from a night after that.

1. Make a private folder and enter it, and work in it to the end:

   ```powershell
   New-Item -ItemType Directory <the private folder>
   Set-Location <the private folder>
   ```

   Paste the Strych key from the private note into a file there, `strych-key`, with a final line
   break and no `.txt`. Take the file's rights away from everyone but you, or `ssh` refuses the
   key:

   ```powershell
   icacls .\strych-key /inheritance:r /grant:r "${env:USERNAME}:R"
   scp -p -i .\strych-key <login>@<host from the constants block>:loop2-accounts-<day>.sqlite.age .
   ```

   `scp -p` keeps the files' times; fetch each weekday file you need, with the login from the
   note. On a first connection, compare the ED25519 fingerprint `ssh` shows with the one of
   step 6 of "Installing and reinstalling" before you answer yes. A prompt for another key type
   is no match to accept.
2. Take the newest file by time and write down its size in bytes: the capacity sum is
   7 x size, within 200 000 000, and the limit above is 25 MB.
3. Decrypt it with the key from the note, saved to a temporary file of its own with the same
   `icacls` as in step 1 (its name in place of `strych-key`; the backup key is a second key):
   `age --decrypt -i <key file> -o accounts.sqlite loop2-accounts-<day>.sqlite.age`.
   Check the first 15 bytes of the result in Windows PowerShell; they show `SQLite format 3`:

   ```powershell
   $b = Get-Content .\accounts.sqlite -Encoding Byte -TotalCount 15
   -join ($b | ForEach-Object { [char]$_ })
   ```
4. Build the image from a clean checkout of the commit step 2 of "Installing and reinstalling"
   deployed, with that commit's sha:
   `docker build --build-arg LOOP2_COMMIT=<sha> -t <image> <path of the clean checkout>`
   Stay in the private folder: the build names the checkout by its path. The launcher's report
   must read `image revision: <sha>`. `unknown` or another value shows no same commit, and the
   trial does not count until a build gives that sha.
5. Read the test account's password without placing it in the shell history. Keep that
   password ASCII: the console code page may alter another character on its way to the launcher.
   This form needs no special console: the launcher drops a byte-order mark that a UTF-8 console
   puts before the piped text.

   Enter the first block alone and answer its prompt. A pasted block would read its next line as
   the password.

   ```powershell
   $secure = Read-Host -AsSecureString 'Test account password'
   ```

   Then the second block. The path of the launcher may be given whole.

   ```powershell
   $credential = New-Object System.Net.NetworkCredential('', $secure)
   $credential.Password | node <path to the checkout>\scripts\restore-trial.mjs --image <image> --database .\accounts.sqlite --marker '<the marker name written down last, as in the install step 8>' --email <test account address>
   ```
6. Read the result. Exit 0 is PASS; 1 the trial ran and judged the backup (FAIL), for example the
   test account could not log in; 2 refused,
   nothing was started (arguments, or a terminal as standard input); 3 could not run to a verdict;
   4 a container or volume could not be removed or shown to be gone, and is named; 130
   interrupted. The launcher prints the image revision, the Node.js release, the login status, the
   save's revision and whether the marker stands in the saved game state. A trial that stopped
   with exit 3 is not a PASS. After exit 4 the named volume may still hold the plain database, so
   check it and remove it by hand.
7. Write the capacity sum and the launcher's report into the request's record.
8. Remove the fetched files, the decrypted file and both temporary keys, in this order. Read-only
   keys stopped `Remove-Item`, so give the rights back first, one row for each of the two key
   files (the Strych key of step 1 and the backup key of step 3):

   ```powershell
   icacls .\strych-key /grant:r "${env:USERNAME}:F"
   icacls .\<key file of step 3> /grant:r "${env:USERNAME}:F"
   Set-Location ..
   Remove-Item -Recurse -Force <the private folder>
   Test-Path <the private folder>
   ```

   `Set-Location ..` leaves the folder, which PowerShell will not remove while you stand in it.
   `Test-Path` shows `False`. A `True` means the folder still holds the plain database and the
   keys: read the error, leave the folder, and remove it again before going on. Then
   `Remove-Variable secure, credential` and close the window.

Not proven by this trial: building a new server, restoring over a live volume, backups of later
schema versions, and the version of the saved game. The launcher only looks for the marker in the
saved game state, so a backup whose saved game states are of another version than the built
commit's passes, although the game discards those older than version 24 and starts a new game,
and carries the others (see "Restoring").

### Restoring over the server's database

Eight steps, all the human's. Tried once, on 2026-11-11, by the operator on the real test server,
steps 1 to 8 in order, from the newest nightly backup chosen by its time (the weekday file 3).
Each step that was run worked as written except three places, which this text now corrects: the
host in step 1, the mode of the decrypted file in step 2 and the marker in step 7. Two branches
inside steps were never reached: in step 4 no `-wal` and no `-shm` stood in the volume after the
clean stop of `app`, so moving them was not tried, and in step 8 the operator had reset no password
and blocked no account since the backup, so nothing was redone. In step 7 the operator reported the
public page, the login of the test account and the saved game as in order, and said no more.
Not tried: the way back, a second attempt after a failed one, the old key of step 2, the move of
`-wal` and `-shm` in step 4, a password reset or a block redone in step 8, `rsync` exit 23, a
backup of a newer schema than the running code, the `( umask 077; … )` subshells of step 2, of
step 2 for the old key, and of the secrets file in step 3 of "With no server", and the path "With
no server". Also never run on the server: the search of the game's log and the command that reads
the addresses in step 8, and the two cases of step 7 about the marker. These paths stay untried as
an accepted cost (D-234).

The private directory of step 1 is `/root/loop2-restore`. It lies outside `/srv/loop2` on purpose:
the deployment of step 6 runs `git clean -ffdx` in `/srv/loop2` and would erase anything left
there. It is not `/tmp`, a shared directory. It holds the plain database (addresses and password
hashes), so step 7 removes it.

**While the procedure runs, from step 3 until step 7 has passed (or the way back below is
finished), merge nothing to `main`, push nothing to `main` and run no deployment but the one of
step 6.** A push to `main` starts the automated deployment by itself. It would build and start
`app` on whatever the volume holds at that moment (nothing between steps 4 and 5, a half-restored
or a failed database afterwards) and on the commit of `main`, which may not be the commit step 6
deploys. If a deployment started anyway, wait for its `deployed` or failure line in
`/var/log/loop2-deploy.log` (it holds the lock), then take the run as a failed attempt and follow
"A second attempt after a failed one" below.

1. Choose the backup. Make the directory and the one inside it:
   `mkdir -m 0700 /root/loop2-restore /root/loop2-restore/previous`. Then, as root, fetch the
   seven weekday files into `/root/loop2-restore`, in bash. The command uses the options of the
   script's own send, so the host key is checked against `/etc/loop2/strych-known-hosts` alone,
   the login and `/backup_key` come from root's SSH configuration, and `--times` keeps each
   file's time. It names the seven fixed file names and lists nothing on Strych (D-230). The host
   is the one in the constants block of the installed script; load it into `STRYCH_HOST` without
   printing it, and check that it loaded. Load it once in a shell: a second load in the same shell
   says `STRYCH_HOST: readonly variable` and leaves the first value in place:

   ```sh
   eval "$(grep -m1 '^readonly STRYCH_HOST=' /usr/local/bin/loop2-backup)"
   echo "${STRYCH_HOST:+host loaded}"
   ```

   On a host where the script is not installed yet (the path "With no server"), read the same
   line from `/srv/loop2/deploy/loop2-backup` instead, which the deployment of that path's step 8
   put there.

   ```sh
   rsync --whole-file --times --timeout=120 \
     --rsh="ssh -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/etc/loop2/strych-known-hosts -o GlobalKnownHostsFile=/dev/null -o ConnectTimeout=30" \
     "$STRYCH_HOST":loop2-accounts-{1..7}.sqlite.age /root/loop2-restore/
   echo "rsync exit $?"
   ```

   Exit 0 is all seven. The exits of the send in the table under "The log" read the same here
   (255: a refused login, a changed host key of Strych or a lost key). Exit 23 means at least one
   file was not fetched; `ls` below shows which, and a week not yet gone by since the first
   backup leaves weekday files that no night has filled. Then read which file is the newest: the
   first row of this listing, the one with the latest time:

   ```sh
   ls -l -t --time-style=long-iso /root/loop2-restore/loop2-accounts-*.sqlite.age
   ```

   Take the newest unless another is wanted. A size near 200 bytes is an empty backup (see "The
   log"): take the next newest. While the log of the backup exists, its last `end: sent` line
   names the weekday file of the newest night and should agree; a disagreement is for the operator
   to understand before going on. Then enter the directory and stay in it for step 2:
   `cd /root/loop2-restore`.
2. Decrypt it there, from `/root/loop2-restore`, so that the plain database is written inside
   the private directory that step 7 removes and nowhere else. The file is the plain database
   (addresses and password hashes), and `age` creates it with the permissions the umask leaves,
   which gave `-rw-r--r--` under root's usual umask, so make it owner-only with `umask 077` for
   this command, in a subshell:
   `( umask 077; age --decrypt -i /etc/loop2/backup-encryption-key -o accounts.sqlite <file> )`.
   `ls -l accounts.sqlite` shows `-rw-------`, and `head -c 15 accounts.sqlite` shows
   `SQLite format 3`. A backup made before the last change of
   the key ("Changing the encryption key") is refused by `age` with the current key. Open it with
   the old key from the private note, the one marked old: put it into a file of its own in the
   private directory, pasting it so that it passes no command argument and no shell history, end
   with Enter and Ctrl-D, and decrypt with the same command as above, giving
   `-i /root/loop2-restore/old-key` in place of `-i /etc/loop2/backup-encryption-key` (the
   `umask 077` and `-o accounts.sqlite` stay); step 7 removes the key with the directory:

   ```sh
   ( umask 077; cat > /root/loop2-restore/old-key )
   ```
3. Stop the application: from `/srv/loop2`, `docker compose -p loop2 stop app`.
4. Find the volume's directory with
   `docker volume inspect --format '{{ .Mountpoint }}' loop2_accounts`. Move all three files,
   `accounts.sqlite`, `accounts.sqlite-wal` and `accounts.sqlite-shm` (those that exist),
   together into `/root/loop2-restore/previous` (made in step 1). The recent writes lie in the
   two companions, so the one file is not the database; after a crash they were never merged.
   The volume is left with none of the three. For a second attempt this step differs: see below.
5. Install the decrypted file there as `accounts.sqlite`, owner uid 1000, group 1000, mode 0600,
   where `<volume directory>` is the one of step 4 (the decrypted file in
   `/root/loop2-restore` stays until step 7):

   ```sh
   install -o 1000 -g 1000 -m 0600 /root/loop2-restore/accounts.sqlite <volume directory>/accounts.sqlite
   ```
6. Start by deploying the commit that was running (`loop2-deploy <sha>`, `SSH_ORIGINAL_COMMAND`
   unset); take the sha from the running container's label (`SKILL.md`). If the backup is from a
   newer schema than that commit knows, deploy a commit that knows it instead; until then health
   fails with exit 8.
7. Check: the deployment ends with `deployed`, the public page loads, the test account logs in
   and its marker is there. The marker is the name given to a character or a program in the test
   account in step 8 of "Installing and reinstalling" and written down last before the time of the
   backup being restored, not the one written down last: a marker saved after that time is not in
   the backup. If none was written down before that time, log in and check that the test account
   holds the characters, the chest and the programs the operator recognises from before the
   backup's time. The check passes when, after the login, those are there: the characters, the
   chest and the programs of the restored save, with the marker among them. Where the backup's save
   is of an older version than the deployed commit's (see "Restoring"), the game shows above it the
   notice „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”; that notice is then
   the expected result, not a reason to go the way back. A new game in place of such a save is a
   failure. The one case that passes with a new game is a backup whose save is older than version
   24: the game discards it and shows its own warning „Zapis pochodził z innej wersji gry i nie dał
   się wczytać. Zaczynasz od nowa.” above the new game, and the missing marker is then no reason to
   go the way back. Only when the check passes, remove the whole directory:
   `rm -r /root/loop2-restore`, the same day. If the check fails, do not remove it; go the way
   back below.
8. Write down what was lost: everything after the backup's time. Then undo what the restore
   gave back to people, in two parts. The first needs the game's log of this server and has no
   place after a restore on a new one ("With no server" says so); the second is made in every case.
   - **The accounts the log names (D-360).** The game writes a line with the number of the
     account, never its address, for each password reset (`"event":"password-set"`), block
     (`"event":"account-blocked"`), unblock (`"event":"account-unblocked"`), owner role given
     (`"event":"account-owner-granted"`) or taken (`"event":"account-owner-revoked"`) and
     previous-save privilege granted (`"event":"account-previous-save-granted"`) or revoked
     (`"event":"account-previous-save-revoked"`), and the log of the containers a deployment
     replaced lies in `/var/log/loop2-app.log` and its generations (D-355). The log of the running
     container holds nothing from before the restore, so it is not searched. Read the log after
     step 6, whose deployment appended the log of the stopped container to the file just before it
     replaced that container. Run these in bash. Every search below keeps the newest lines: a
     count that cuts the output cuts it at the old end, never at the end near the restore. First
     look for the deployments since the backup, and among them those whose dump failed, by a
     fixed-string search of the deploy log:

     ```sh
     grep -F -e 'loop2-deploy: start: commit' -e 'loop2-deploy: dump:' -e 'warning: the dump of the log of both loop2 services' /var/log/loop2-deploy.log | tail -n 100
     ```

     Each line printed begins with its UTC time. If the first line printed is later than the
     time of the backup (below) and the printout has as many lines as the number after `tail -n`,
     the output was cut inside the period: run it again with a larger number after `tail -n`. A `warning:` line later than the time of the backup belongs to a
     deployment, step 6's included, that went on after a failed dump and so kept nothing of the log
     of the container it replaced. The period of that container is unknown, and the log names none
     of the accounts changed then. It begins at the start of the previous deployment that replaced
     the containers: the `start:` line above the previous `dump:` or `warning:` line in the same
     printout (a `start:` line with neither of the two after it belongs to a run that stopped
     before replacing anything and does not count), or the previous header
     `loop2-deploy | previous commit` in the dump, found with
     `grep -F -- 'loop2-deploy |' /var/log/loop2-app.log.1 /var/log/loop2-app.log | tail -n 20`.
     It ends at that warning's deployment. Write each such period down and treat it as the second
     part does. Then search the file and its generations by fixed strings, oldest generation first
     so that the output ends with the newest lines, and keep the last 500 of them (a name that
     does not exist gives `No such file`, which is no failure):

     ```sh
     events=(-e '"event":"password-set"' -e '"event":"account-blocked"' -e '"event":"account-unblocked"' -e '"event":"account-owner-granted"' -e '"event":"account-owner-revoked"' -e '"event":"account-previous-save-granted"' -e '"event":"account-previous-save-revoked"')
     { zgrep -F "${events[@]}" /var/log/loop2-app.log.4.gz /var/log/loop2-app.log.3.gz /var/log/loop2-app.log.2.gz; grep -F "${events[@]}" /var/log/loop2-app.log.1 /var/log/loop2-app.log; } | tail -n 500
     ```

     The same rule holds here: if the first line printed is later than the time of the backup and
     the printout has as many lines as the number after `tail -n`, run it again with a larger
     number after `tail -n`. A line of the game has Docker's time in front
     of its JSON, and a line the human's `account-block`, `account-previous-save` or
     `account-role` run appended has its UTC time first. Take the lines whose time is later than
     the time of the backup and earlier than step 6 (the application was stopped from step 3, so
     nothing newer than that stands under the header of the deployment of step 6). The time of the
     backup is the time of the `start` line, in `/var/log/loop2-backup.log` (UTC like the other
     logs), of the run whose `made:` line names the weekday file, is followed by `end: sent` and
     whose time agrees with the file's time of step 1 (the `made:` line itself stands after the
     copy was taken, and a night whose send failed has one for a file that Strych does not hold);
     where the log holds none, the file's time of step 1, read against the server's clock
     (`date`). When in doubt take the earlier time: a line repeated for nothing costs a repeated
     reset or change, a line missed leaves an account as the backup had it. For each account take
     its `password-set` lines as one reset, and, of each of its three pairs, the block and unblock
     lines, the role lines and the privilege lines, only the latest by its time, not by its place
     in the output: the file is printed after its older copy `.1`, but a line of the human's
     `account-block` run is written when the command runs, before the lines of the container for
     the same period, which come with the next deployment.

     Read the addresses of those accounts from the restored database with one command that only
     reads, run in the game container. It opens the database read-only and prints each number
     with its address, or `no account` when the account was made after the backup and went with it
     (nothing is repeated for it):

     ```sh
     timeout 15 docker exec loop2 node -e 'const { DatabaseSync } = require("node:sqlite"); const db = new DatabaseSync(process.env.LOOP2_DATABASE_PATH, { readOnly: true }); const find = db.prepare("SELECT email FROM accounts WHERE id = ?"); for (const id of process.argv.slice(1)) { const row = find.get(id); console.log(id + " " + (row ? row.email : "no account")); } db.close();' -- <number> <number>
     ```

     Put the numbers in place of `<number>`. The addresses stay on that screen and out of notes,
     requests, logs and chat. Then, for each account: with a `password-set` line, tell its holder
     to reset the password again with „Nie pamiętam hasła” on the login card, because the old
     password works again; where the latest block line is `account-blocked`, block it again, and
     where it is `account-unblocked`, unblock it again (the commands in "Blocking a player
     account"); where the latest role line is `account-owner-granted`, give it the owner role
     again, and where it is `account-owner-revoked`, take the role again (the command in "The
     owner role", with `owner` or `player`); where the latest privilege line is
     `account-previous-save-granted`, grant the privilege again, and where it is
     `account-previous-save-revoked`, revoke it again (the commands in "The previous-save
     privilege", which the owner panel does as well). A change made with the plain command, with
     no line written to the file, is not in the log: the second part covers it.
   - **What the human knows.** Whoever is known to have reset a password since the backup, and is
     not among those the log named, resets it again with „Nie pamiętam hasła” on the login card,
     because the old password works again; on a new server, with no log, that is the operator's own
     account and whoever the operator knows of. Block again each account that is known to have been
     blocked since the backup (the command in "Blocking a player account" in `SKILL.md`), because the
     restore brought it back unblocked, and unblock again each account known to have been unblocked
     since, because the restore brought it back blocked. Likewise give or take again the owner role
     of each account known to have been given or deprived of it since, and grant or revoke again
     the previous-save privilege of each account known to have been given or deprived of it since
     ("The owner role" and "The previous-save privilege" in `SKILL.md`), because the restore
     brought each back as the backup had it.

The way back, when step 7 fails and the database from before the restore is wanted: stop `app`
(`docker compose -p loop2 stop app` from `/srv/loop2`), remove the restored `accounts.sqlite` and
any `-wal` and `-shm` beside it in the volume's directory, move the three files back from
`/root/loop2-restore/previous` (owner uid 1000, group 1000), and deploy the running commit
(`loop2-deploy <sha>`). Then remove `/root/loop2-restore`.

A second attempt after a failed one. `/root/loop2-restore` stays after a failed step 7, and once
step 4 has run, `previous` in it holds the database from before the restore. Do not start again
from step 1: its `mkdir` refuses a directory that exists, and step 4 run again would move the
restored files over the ones in `previous` and lose the way back. Instead, leave the directory
as it is and: choose and fetch the backup (step 1 without the `mkdir`, and without loading
`STRYCH_HOST` again in the same shell), decrypt it (step 2, from `/root/loop2-restore`; the new
`accounts.sqlite` replaces the earlier decrypted one, never anything in `previous`), stop
`app` if it runs (step 3), and in step 4 remove the restored `accounts.sqlite` and any `-wal`
and `-shm` from the volume's directory instead of moving them. Then go on with step 5. When
`previous` is empty, the first attempt stopped before step 4, and step 4 stands as written.

### With no server

This path has never been tried; this text is all there is. Every step is the human's, ten in all,
in this order:

1. Provision a new host ("Initial host provisioning" in `setup_and_secrets.md`), which includes
   the installed `loop2-deploy`.
2. Create `/etc/loop2` as in H2 of "H1-H5" in `setup_and_secrets.md` (deployment account as
   owner, numeric group 65532, mode 0750).
3. Put the SMTP password and the tunnel token in place, each by its section of
   `setup_and_secrets.md`, from the operator's private note. Put the session keys in place as the
   keys the players' sessions were signed with, not as new ones: write `/etc/loop2/session-secrets`
   from the private note's copy of the file, whole, in a private terminal (paste it, end with
   Enter and Ctrl-D), then give it owner root, group 1000 and mode 0440:

   ```sh
   ( umask 077; cat > /etc/loop2/session-secrets )
   chown root:1000 /etc/loop2/session-secrets && chmod 0440 /etc/loop2/session-secrets
   stat -c '%U %g %a' /etc/loop2/session-secrets
   ```

   The last row expects `root 1000 440`. Do not make a new key here. "Creating the file" in
   "Session signing keys" of `setup_and_secrets.md` writes a file with one new key, which signs
   every player out, because the restored sessions were signed with the keys of the note.
   "Rotating" there needs the file in place first, and it only prepends a new key to it; the
   file is already the note's.
4. `apt install age`. Check that `rsync` exists (`rsync --version`; install it with `apt` if not)
   and that `pusher` exists (`command -v pusher`). Send a test message with
   `echo test | pusher test_kopii` and check that it arrives. On a host where it does not arrive
   the script's notice reaches no one either. With no `pusher`, a failed night leaves only
   `notice: pusher exit 127` in the log; with a `pusher` that runs but whose message never comes,
   the log shows a `notice: pusher exit` line whose status tells little, because `pusher` reports
   no connection and not a refused message. Then do not leave the schedule unwatched: read
   `/var/log/loop2-backup.log` every morning, or take the missing notice to the operator as a
   decision before step 10.
5. Write `/etc/loop2/backup-encryption-key` from the private note, root:root, mode 0400.
6. Write `/backup_key` from the private note, root:root, mode 0600 (`ssh` refuses a private key
   that others can read).
7. Fill root's SSH configuration entry and the known-hosts file (steps 5 and 6 of "Installing and
   reinstalling").
8. Deploy a commit that knows the backup's schema (`loop2-deploy <sha>`), so the volume exists.
9. Restore: steps 1 to 8 of "Restoring over the server's database", except the first part of
   step 8, the search of the game's log, which has no place here: the new host holds no log of
   the game before the restore. Only the second part of step 8, what the human knows, is made.
10. Install the backup script and schedule again: steps 7 to 12 of "Installing and reinstalling".
