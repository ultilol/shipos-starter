# ADR 0002: Local JSON first, Postgres next

Status: accepted

Stable JSON keeps the starter inspectable, diffable, dependency-light, and easy to evaluate. Production should move metadata and events to Postgres while preserving artifact schemas and content hashes. Local and production stores must implement the same logical contract.
