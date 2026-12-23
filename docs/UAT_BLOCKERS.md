# UAT blockers

- UAT entry gate not met: `docs/ALL_DONE.flag` and `docs/ACCOUNTANT_DONE.flag` do not exist; master lifecycle and accountant work trackers still contain incomplete/blocked tasks.
- Product scope does not match the assumed context in the prompt. Sidebar contains 25 navigable routes. It has no visible Reports menu (disabled Soon), and current Inventory nav only exposes Packages and Shipments. User/role management and login flows are not identified in the app shell; role UAT cannot be honestly executed without real authorization support.
- Prompt asks for exactly five UI-created records for every entity, all role/device overlays, full field/button kits, broad accounting reports and two full runs plus randomized 50-per-entity. No UAT harness/data sheet/seed script currently exists. This is not covered by the existing API workflow tests.
- No UAT records created yet. Existing UI app running on port 5000 is the normal local environment and must not be used for UAT mutations. Isolated DB runner is available for tests; a separate persistent demo DB seed/cleanup flow needs implementation.

These are open requirements, not reasons to claim completion. Continue with isolated Step 0 evidence and mark tasks blocked only when a specific feature is absent or cannot safely be tested.
