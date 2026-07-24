# ShipOS

**An opinionated shipping control plane for one founder plus agents.**

Give ShipOS a repository and a feature request. It turns the request into a reviewed plan, an execution work order, QA evidence, release gates, documentation updates, and a post-release observation plan.

This repository is a production-shaped starter, not a claim that autonomous deployment is already safe. The included engine is deterministic and local-first. It demonstrates contracts, run artifacts, gates, reports, evals, and adapter boundaries. Connect your own coding agent, browser runner, CI provider, and deployment platform behind those boundaries.

## The promise

```text
feature request
  -> product framing
  -> engineering plan
  -> implementation work order
  -> review
  -> browser/headless QA evidence
  -> release manifest
  -> docs update
  -> observe and learn
```

Every run is inspectable under `.shipos/runs/<run-id>/`. No invisible magic. No “trust me, it passed.”

## Start here

Requirements: Bun 1.1+ preferred, or Node.js 22.6+.

```bash
npm run verify
npm run demo
```

Run your own request:

```bash
cp examples/feature-request.json my-feature.json
# edit my-feature.json
npm run shipos -- run my-feature.json
```

Show the latest report:

```bash
npm run shipos -- report .shipos/runs/<run-id>
```

Initialize ShipOS metadata in another repository:

```bash
npm run shipos -- init ../your-product
```

## What is implemented

- Contract-first run model and stage state machine
- Local JSON artifact store
- Human approval gates and policy checks
- Deterministic mock executor and browser verifier
- Release-readiness report with evidence links
- Reproducible eval fixture and regression test
- Slash-command-style workflow recipes
- Example feature request and generated run
- Deployment, security, operations, API, and roadmap documentation

## What remains adapter work

- LLM or coding-agent execution
- Real Git worktrees and pull requests
- Playwright browser control
- CI provider integration
- Production deployment and rollback execution
- Analytics ingestion
- Secrets manager integration

See [STATUS.md](STATUS.md) for the honest boundary.

## Opinionated workflow

| Phase | Command recipe | Output |
|---|---|---|
| Think | `/office-hours` | problem statement, non-goals, success metric |
| Plan | `/plan` | reviewed product and engineering plan |
| Build | `/build` | bounded work order and patch evidence |
| Verify | `/qa` | browser/headless evidence and failure report |
| Release | `/ship` | signed release manifest and rollback plan |
| Learn | `/retro` | outcome review and next action |

Recipes live in [`skills/`](skills/). They are specific enough for an agent to implement natively instead of hiding behavior in a giant framework.

## Repository map

```text
src/core/           contracts, policy, state machine, artifact store
src/adapters/       replaceable executor and browser verifier
src/cli.ts          one command surface
evals/              reproducible benchmark fixtures
skills/             opinionated workflow recipes
docs/               product, architecture, security, operations, API
examples/           runnable requests and expected artifacts
```

## Design principles

1. **Outcome over activity.** A run ends with evidence, not a transcript.
2. **One contract, many surfaces.** CLI, UI, agents, and CI should share the same run schema.
3. **Human gates at irreversible edges.** Spending, production deploys, data deletion, and external communication require explicit approval.
4. **Dev mirrors production.** The mock adapters share the same interfaces and artifacts as real adapters.
5. **Reproducible from a commit.** Pin inputs, policies, adapter versions, and evidence hashes.
6. **Fail closed.** Missing evidence blocks release; it does not become a warning by default.

## License

MIT. See [LICENSE](LICENSE).

## Attribution

This independent starter is inspired by publicly documented patterns in Garry Tan's `gstack`, `gbrain`, `gbrain-evals`, and `resend_robot`. It is not affiliated with Garry Tan or Y Combinator and contains no copied source code. See [docs/REFERENCES.md](docs/REFERENCES.md).
