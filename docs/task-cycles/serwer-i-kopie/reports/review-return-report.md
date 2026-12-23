PASS 1bc82023794b964f7d7c439cf7858406db99ecfb

# Review of the return step: serwer-i-kopie

Range: `f6d51cf5..1bc82023`, one commit, `foundations/decisions.md` (D-660, *Based on* only) and `foundations/environment_facts.md` (+18). HEAD was the given head.

## Findings

Critical: none. Important: none.

### Minor

1. `foundations/decisions.md:15216` (D-660, *Rationale*) with `foundations/environment_facts.md:1329`: no recorded source holds the statement "`private` keeps out of shared caches, the one in front of the server included".
   - What is wrong: `cloudflare-origin-cache-control` says only that Cloudflare preserves the header `private` towards the browser. It does not say that Cloudflare's own cache does not store such an answer, which is what the rationale rests on.
   - Why it matters: a reader who checks D-660 through its *Based on* finds no support for the reason `private` was chosen. The statement itself is true, and stands on the same page at the same commit.
   - Evidence: that page, § Cacheability: "`private` — Indicates the response message is intended for a single user, such as a browser cache, and must not be stored by a shared cache like Cloudflare or a corporate proxy." A second fact quoting it would close the gap. The gap is in the rationale, not in a binding sentence, and no behaviour depends on it, hence Minor.

2. `.claude/skills/loop2-deploy/references/setup_and_secrets.md:377-379` and the copy under `.agents/skills/`: the list of limits not to trip while testing leaves out the new one.
   - What is wrong: it names the login and registration limits, not the five requests for an account message per client address in an hour (D-223). The file lies outside the range; the return step's search for places that state what changed did not list it.
   - Why it matters: a tester who asks for a sixth link gets the usual answer, no message and no log line, all by design, and may take it for a failed mail service. The sentences there are true but incomplete, and the task asks for no change of this passage, hence Minor.
   - Evidence: the lines themselves, against D-223 at `foundations/decisions.md:3743`.

### Out of scope

None.

## What was verified

- `send-file-entity-tag`: true. The three passages stand word for word in `SendStream.prototype.setHeader` at commit 096a6148, which is tag 1.2.1, the version in `package-lock.json`. Both exceptions of the sentence (`this._etag`, an `ETag` already set) are in the condition.
- `etag-file-entity-tag`: true. The three passages stand word for word in `stattag` at commit 9b1e3e41, which is tag v1.8.1, the version in `package-lock.json`. For file stats the package also puts `W/` in front; the sentence does not claim otherwise.
- `cloudflare-origin-cache-control`: true. Both passages are on the page at commit a4dce977. The table's third column is headed "Origin Cache Control enabled behavior", and its row "Browser Cache TTL is set." holds the passage. The condition the author added (enabled, on Free, Pro and Business and not to be disabled there) is what the page says, and corrects the task's quote, which showed no such condition.
- Form: one fact each, places are symbols or sections, the passages holding `"` stand in curly marks, and all three are named by D-660. No earlier fact covers the same thing.
- D-660: binding sentences untouched; they agree with `src/server/app.ts:27-31, 70, 103, 137` and with point 12 of the task. *Based on* names identifiers alone, as the template asks.
- The author's search was repeated selectively. No remaining sentence was found that the change makes untrue: D-105, D-157 and D-222 name the limit of D-223, D-661 carries `narrows D-209`, and the author's reasons for leaving D-102, D-209, D-286 and D-441 hold. No invariant or invariant test changed in the range.

## Declined to judge

- Which Cloudflare plan the zone is on: the fact's condition holds on Free, Pro and Business; the foundation names no plan, and finding out means reading a setting outside the repository. The author reports it as unchecked too.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 136 info |
| `git diff --check f6d51cf5..1bc82023` | exit 0 |
| `git -C .the-way rev-parse HEAD` against `HEAD:.the-way` | equal, 49639a42 |
| `curl` of the three cited addresses, passages compared by reading | all found |
| `git ls-remote --tags` of `pillarjs/send` and `jshttp/etag` | tags match the cited commits |

Not run: Node and Python tests, `npm test`, a browser. The range changes no code and the handoff excludes the full gate. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/environment-facts/template.md` and its `skill/` files, the *Based on* passages of `.the-way/elements/decisions/template.md`: the form of the entries.
- `package-lock.json`, `src/server/app.ts` (search): versions and what the code does.
- D-102, D-209, D-223, D-286, D-441, D-661 and the invariants `account-message-limits`, `account-attempt-tracking`, `previous-save-slot` (passages): the author's claims about entries left unchanged.
- Three public GitHub repositories: the sources.

## Working copies

None made; `.runs/review-return/` was not created.

## Unread material

None of the dispatch. Of the entries reached beyond it, D-102, D-209, D-223, D-286 and D-441 were read in part (their binding sentences, long lines cut).

## Searches not found or unclear

- The plan of the Cloudflare zone: not found in the foundation or the project's skills.
