# Company Compiler integration

Company Compiler decides what to build. ShipOS proves and ships the selected product slice.

## Handoff

Company Compiler writes `compile/shipos-work-order.json`. Before execution:

1. create or select the real repository;
2. replace `PIN_BEFORE_EXECUTION` with the exact commit;
3. validate risks and requested approvals;
4. copy the object into a ShipOS feature-request file;
5. run ShipOS and store its run ID and request hash back in the Company Compiler decision graph.

## Return path

ShipOS returns release readiness, evidence, rollout status, incidents, costs, and observed product metrics. Company Compiler ingests those as sources for `/measure` and `/iterate`.

Never let Company Compiler rewrite ShipOS evidence. It may cite and interpret evidence, while the original run remains immutable.
