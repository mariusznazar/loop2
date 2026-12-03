# Findings of the red CI run (the final gate)

CI run https://github.com/mariusznazar/loop2/actions/runs/47168650744, check `tests` FAILED after 3 minutes 17 seconds on the head 9f0f3aa0: the node stage of `npm test` ran 4002 tests, 2 failed; the stages after it (the Python test directories, the foundation check, the instruction-files check) did not run on that head. Blocking: both failures. From its log, word for word (paths made relative):

```
✖ failing tests:

test at tests/view/end-window-lines.test.mjs:429:1
✖ the way-on buttons after a completion of Las name the map it opens, and none after a death or a completion of a map that opens none (1.191093ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
    [
      {
        mapId: 'forestDeep',
        text: 'Otwarte: Las — głębiej →'
      },
  +   {
  +     mapId: 'wasteland',
  +     text: 'Otwarte: Pustkowie →'
  +   }
    ]
  
      at TestContext.<anonymous> (tests/view/end-window-lines.test.mjs:434:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [ { mapId: 'forestDeep', text: 'Otwarte: Las — głębiej →' }, { mapId: 'wasteland', text: 'Otwarte: Pustkowie →' } ],
    expected: [ { mapId: 'forestDeep', text: 'Otwarte: Las — głębiej →' } ],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }

test at tests/view/end-window.test.mjs:570:1
✖ the buttons stand after the scrolling part, outside it: „Restart” and „Zakończ” as shared destructive buttons, and „Otwarte: …” plain, only after a completion of a map that opens another (31.160275ms)
  Error: expected ["Restart","Zakończ","Otwarte: Las — głębiej →"], got ["Restart","Zakończ","Otwarte: Las — głębiej →","Otwarte: Pustkowie →"]
      at refuse (tests/view/page-document.mjs:192:9)
      at Object.deepEqual (tests/view/page-document.mjs:242:5)
      at tests/view/end-window.test.mjs:602:12
      at async withPage (tests/view/page-document.mjs:100:5)
      at async TestContext.<anonymous> (tests/view/end-window.test.mjs:575:3)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7)

```
