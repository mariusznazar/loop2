# Findings — the red CI run on the head dd4accbb

Run https://github.com/mariusznazar/loop2/actions/runs/52565084758, job part (4):

- `tests/browser/credits-window.test.mjs`, "the ✕ of „Autorzy grafiki” lies on no text of the list at its start, middle and end", computer and phone layouts: `locator.evaluate: TypeError: Cannot read properties of undefined (reading 'scrollHeight')`.

Orchestrator's reading, to be verified: the change left three credits, so no element of the window scrolls. The test guards „✕” over a scrolled list; keep that guard as far as the product can still show it (for example in a window low enough that the list scrolls), and do not loosen an assertion without a reason on the side of the requirement.
