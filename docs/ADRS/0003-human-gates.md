# ADR 0003: Human approval at irreversible edges

Status: accepted

Agents may prepare plans and evidence autonomously. Production deployment, destructive migration, external communication, and spend changes require explicit approval scoped to the exact manifest hash. This keeps routine work fast while preserving accountability where rollback is incomplete or impossible.
