import type { BrowserVerifier, StageContext, StageResult } from "../core/contracts.ts";

export class MockBrowserVerifier implements BrowserVerifier {
  readonly name = "mock-browser";
  readonly version = "1.0.0";

  async verify({ request }: StageContext): Promise<StageResult> {
    const scenarios = request.feature.acceptanceCriteria.map((criterion, index) => ({
      id: `AC-${index + 1}`,
      criterion,
      status: "pass",
      screenshot: `qa/screenshots/ac-${index + 1}.png`,
      trace: `qa/traces/ac-${index + 1}.zip`,
      simulated: true,
    }));

    return {
      summary: `${scenarios.length} acceptance scenarios verified by the deterministic mock browser.`,
      artifacts: {
        "browser-report.json": {
          baseUrl: "http://127.0.0.1:3000",
          scenarios,
          consoleErrors: [],
          failedRequests: [],
          accessibility: { status: "planned", standard: "WCAG 2.2 AA" },
          disclaimer: "Replace MockBrowserVerifier with Playwright for real screenshots and traces.",
        },
      },
      evidence: [
        {
          kind: "browser",
          status: "pass",
          path: "qa/browser-report.json",
          summary: `${scenarios.length} simulated browser scenarios passed.`,
        },
      ],
    };
  }
}
