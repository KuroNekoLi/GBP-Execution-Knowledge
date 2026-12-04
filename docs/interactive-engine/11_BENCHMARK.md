# V5 · Benchmark

## Method and evidence

Research benchmark conclusions are design guidance only; the V5 implementation keeps the native canvas and imports no benchmark dependency. Existing browser regression records a maximum 178 simultaneous cards over 44 full expansions as a layout correctness workload, not a latency/FPS measurement.

## Smoke comparison (2026-12-03)

`node tools/benchmark-browser.js` served the preserved original V3 worktree and V5 through loopback HTTP, in one Google Chrome for Testing process, at 1440×900. It sampled five scenario switches, expand/collapse, pan-state updates and zoom-state updates per version. Raw results and caveats are saved in `/Users/linli/Documents/Codex/2026-12-03/files-pasted-by-the-user-gbp/outputs/v5-performance-comparison.json`.

| Measure | V3 median | V5 median | Read |
|---|---:|---:|---|
| Initial render, one cold observation | 96.32 ms | 48.14 ms | Order/cache-sensitive; not a reliable improvement claim |
| Scenario switch, 5 samples | 22.70 ms | 17.68 ms | Small sample; observed median only |
| Expand/collapse, 5 samples | 5.98 ms | 6.61 ms | First sample includes lazy load; no clear comparison |
| Pan state update, 5 samples | 0.47 ms | 0.44 ms | Event-to-render-state; not FPS |
| Zoom state update, 5 samples | 0.54 ms | 0.43 ms | Event-to-render-state; not FPS |
| Step transition, 5 samples | n/a | 13.24 ms | V5-only, median |

The final DOM count and heap (V3: 317 / 3.78 MB; V5: 798 / 7.84 MB) were collected after V5 opened nested paths and ran the debugger, so they are not comparable states. Heap is Chrome's `performance.memory` sample. No frame-rate or long-session retention measurement was made. Treat all figures as a smoke snapshot, not an SLA or controlled regression result.

## Next reproducible benchmark

For a release-grade comparison, repeat at least 10 runs per version with randomized order, equal expanded paths and identical cache state; collect median/p95 and heap snapshots across a long replay. Do not claim FPS without frame sampling or memory without a supported heap metric.
