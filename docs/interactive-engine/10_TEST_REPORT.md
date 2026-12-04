# V5.9 · Test & Acceptance Report

## Commands

```sh
node --check app/execution.js
node --check app/main.js
node tools/test-execution.js
node tools/test-routing.js
node tools/test-browser.js
git diff --check
```

## Automated coverage

- `test-execution.js`: nested frames, Step Into/Over/Out, route DAG, occurrence-scoped variables, early decision rewind, unknown gateway wait, replay, handoff, stop/reset.
- `test-routing.js`: existing 102 route scenarios.
- `test-browser.js`: existing browser regression covers 44 full expansions, up to 178 cards, 317 deep links, all 249 catalog records, both branch lanes, research details, desktop/393/320 viewports, `file://` and loopback HTTP. V5 adds same-canvas debugger controls, highlight, inspector tabs, and viewport checks.
- Browser harness asserts zero JavaScript exceptions, external requests and failed local loads at the final check.

## Recorded result (2026-12-03)

- `node --check app/execution.js` and `node --check app/main.js`: passed.
- `node tools/test-execution.js`: passed; nested frames, history rewind/replay, route values, unknown wait, Step Over and handoff.
- `node tools/test-routing.js`: passed all 102 route scenarios.
- `node tools/test-browser.js`: passed existing regression (44 full expansions, maximum 178 cards, 317 graph positions, 63 research-only records, 249 catalog records), deep links, desktop/mobile layouts, file and HTTP entry points, and V5 Step Into/Out, Previous/Next, highlighting and all six Inspector tabs.
- Browser harness reported zero JS exceptions, external requests and failed local resource loads.
- Play→Pause was verified to clear the timer without advancing history.
- Final syntax checks, `node tools/test-execution.js`, `node tools/test-routing.js`, and `git diff --check`: passed after the last engine changes.

## Not proven by this suite

No Oracle/BPM runtime interaction, real transaction, payload correctness, state write, Service Binding execution, or performance SLA is exercised. Full BPMN parallel/event/subprocess semantics are outside the current data contract. Inspector UNKNOWN values are expected evidence gaps, not test failures.
