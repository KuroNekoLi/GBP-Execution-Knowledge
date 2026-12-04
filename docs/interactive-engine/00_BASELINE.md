# V5 Baseline

- Source checkout: `/Users/linli/WebstormProjects/GBP-Execution-Knowledge`
- Isolated V5 worktree: `/Users/linli/WebstormProjects/GBP-Execution-Knowledge-v5`
- Base commit: `bbc2501c2a8749ccffac6aa8d974d6b43f329425`
- Source branch: `main`
- Pre-existing status entries copied: 57 (34 tracked changes, 23 untracked paths).
- Tracked snapshot patch SHA-256: `4baadf061e8e00c0dd8b860ea246619d37d8930da3f0b0f889ed29360a9952d8`.
- The source worktree and its existing changes were preserved; the V5 worktree is detached and inherits the full effective dirty snapshot. No reset, clean, checkout, stash, commit, push, deploy, or Oracle write was used.

## Existing project facts

- Project uses classic browser scripts and a custom data loader; no package manifest or framework runtime is present.
- Root execution tree is `maker-checker`; flows, `routes` DAGs, scenarios, catalog, evidence, and `lineage` are separate local data modules.
- The graph renderer consumes flow definitions and preserves route alternatives. It must remain the visual source; execution order will be derived from `steps` and `routes.edges`, never canvas DOM order or coordinates.
- Static configuration, teaching simulation, and runtime evidence are separate trust levels. This work adds local teaching simulation only.

## Re-verified current inventory

The existing worktree reindex summary is 27 flows, 317 flow positions, 249 research records, and 102 scenarios with references complete. The existing routing suite has 102 scenarios. Historical 42 gateway / 44 full-layout / 178 cards are not assumed beyond the previously documented evidence.

## Restrictions

No CodePilotMCP or Serena use, Oracle access/write, third-party upload, merge, commit, push, or deployment. Research ADR recommends keeping renderer A and not adopting ELK in this phase.
