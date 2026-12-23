# Kong Gateway Service: Code Review

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/review`*

Branching strategy and code review readiness.

## Review the implementation

Code Review brings the source branch and review context together so the implementation can be checked before delivery. Inspect the actual diff and supporting quality evidence, not only the lifecycle status.

## Complete a code review

1. Confirm the repository and source and target branches.
2. Open the available review workspace and inspect changed files.
3. Review test and analysis evidence for the implementation being considered.
4. Resolve comments and conflicts using the workflow available to your role.
5. Confirm the final review state before continuing to Complete.

## Before finalizing

- The reviewed changes belong to the intended resource version.
- Requested changes and conflicts have been resolved.
- The source-control review state supports the next delivery action.

> **Review and deployment are distinct:** A completed review does not by itself confirm that a deployment succeeded. Inspect deployment history for runtime delivery evidence.

## Continue the lifecycle

- Onboarding (`/docs/resources/kong-gateway-service/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/kong-gateway-service/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/kong-gateway-service/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/kong-gateway-service/development`): Kong services, routes, plugins, source control, and delivery.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/kong-gateway-service/analysis`): Static analysis target, run state, and findings.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.