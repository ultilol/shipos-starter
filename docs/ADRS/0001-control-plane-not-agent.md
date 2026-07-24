# ADR 0001: ShipOS is a control plane, not an agent

Status: accepted

A single giant agent would entangle policy, provider calls, reasoning, state, and evidence. ShipOS instead owns contracts, state transitions, gates, and audit. Executors remain replaceable. This makes failures attributable and enables deterministic tests even when model behavior changes.
