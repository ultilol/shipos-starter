import type { FeatureRequest, GateName } from "./contracts.ts";

export interface PolicyConfig {
  schemaVersion: 1;
  requiredStages: string[];
  requiredEvidence: string[];
  humanGates: GateName[];
  maxEstimatedCostUsd: number;
  failClosed: boolean;
}

const riskToGate: Array<[keyof FeatureRequest["risk"], GateName]> = [
  ["touchesProduction", "production_deploy"],
  ["destructiveMigration", "destructive_migration"],
  ["externalCommunication", "external_communication"],
  ["spendChange", "spend_change"],
];

export function unresolvedGates(request: FeatureRequest, policy: PolicyConfig): string[] {
  const blocked: string[] = [];
  for (const [risk, gate] of riskToGate) {
    if (!request.risk[risk]) continue;
    if (!policy.humanGates.includes(gate)) continue;
    const token = request.approvals[gate];
    if (!token || token.trim().length < 8) blocked.push(`approval:${gate}`);
  }
  return blocked;
}
