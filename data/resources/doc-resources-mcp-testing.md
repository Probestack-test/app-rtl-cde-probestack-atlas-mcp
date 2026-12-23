# MCP Server: Testing

*ForgeSphere documentation · MCP · `/docs/resources/mcp/testing`*

MCP readiness, generated executable tests, execution results, and test coverage.

## Inspect test readiness

Run a readiness scan for the current resource and inspect the findings. Resolve blocking issues and confirm the latest scan state before continuing.

1. Confirm the resource and its current development output.
2. Run the readiness scan and resolve blocking findings.
3. Start coverage execution when ready and inspect its terminal result.
4. Continue only when the workspace readiness and applicable coverage requirements are satisfied.

> **Test coverage:** Use the coverage action to queue an actual test execution. Inspect the completed run, failures, and available coverage evidence. Generated tests alone do not establish passing coverage.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.