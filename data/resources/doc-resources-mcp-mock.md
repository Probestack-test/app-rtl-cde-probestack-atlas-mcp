# MCP Server: Mock Service

*ForgeSphere documentation · MCP · `/docs/resources/mcp/mock`*

Mock provider identity and generation state.

## Make the contract testable

The Mock Service step prepares a mock provider from the selected contract. This gives reviewers and consumers a way to explore the API before the production implementation is ready. For MCP resources, inspect the tool information made available by the mock workflow.

## Generate and inspect a mock

1. Confirm the current design and validation outcome.
2. Review the mock identity and configuration shown for the resource.
3. Start mock generation and wait for a terminal result.
4. Inspect the returned service details and any available endpoint or tool information.
5. Use the mock for contract testing and share the appropriate review context with consumers.

## Check the mock before sharing

- The mock was generated from the intended contract revision.
- The generated service is reachable in the environment used by reviewers.
- Representative requests and failure scenarios behave as expected.

> **Mock behavior is not production behavior:** A mock validates expectations around a contract. Continue to test the generated or implemented resource before deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.