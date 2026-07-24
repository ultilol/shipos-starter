import type { FeatureRequest } from "./contracts.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid feature request: ${message}`);
}

export function parseFeatureRequest(input: unknown): FeatureRequest {
  assert(typeof input === "object" && input !== null, "root must be an object");
  const value = input as Record<string, unknown>;
  assert(value.schemaVersion === 1, "schemaVersion must be 1");
  assert(typeof value.repository === "object" && value.repository !== null, "repository is required");
  assert(typeof value.feature === "object" && value.feature !== null, "feature is required");
  assert(typeof value.risk === "object" && value.risk !== null, "risk is required");
  assert(typeof value.requestedBy === "string" && value.requestedBy.length > 0, "requestedBy is required");

  const repository = value.repository as Record<string, unknown>;
  const feature = value.feature as Record<string, unknown>;
  const risk = value.risk as Record<string, unknown>;

  for (const key of ["name", "path", "baseBranch"]) {
    assert(typeof repository[key] === "string" && String(repository[key]).length > 0, `repository.${key} is required`);
  }
  for (const key of ["title", "outcome", "user", "successMetric"]) {
    assert(typeof feature[key] === "string" && String(feature[key]).length > 0, `feature.${key} is required`);
  }
  for (const key of ["constraints", "nonGoals", "acceptanceCriteria"]) {
    assert(Array.isArray(feature[key]), `feature.${key} must be an array`);
  }
  assert((feature.acceptanceCriteria as unknown[]).length > 0, "at least one acceptance criterion is required");
  for (const key of ["touchesProduction", "destructiveMigration", "externalCommunication", "spendChange"]) {
    assert(typeof risk[key] === "boolean", `risk.${key} must be boolean`);
  }

  return value as unknown as FeatureRequest;
}
