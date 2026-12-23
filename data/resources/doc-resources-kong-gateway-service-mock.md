# Kong Gateway Service: Mock Service

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/mock`*

Mock service identity and generation state.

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

- Onboarding (`/docs/resources/kong-gateway-service/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/kong-gateway-service/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/kong-gateway-service/development`): Kong services, routes, plugins, source control, and delivery.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/kong-gateway-service/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/kong-gateway-service/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.