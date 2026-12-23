# Kong Gateway Service: Code Analysis

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/analysis`*

Static analysis target, run state, and findings.

## Inspect code quality findings

Code Analysis records the static-analysis target, run state, and findings. Use it to identify implementation concerns before completing code review.

## Run a targeted analysis

1. Confirm the source repository, branch, and generated or updated code.
2. Review the analysis configuration available for the resource.
3. Start the analysis and monitor its status.
4. Inspect findings in the relevant files and resolve issues or follow your team’s exception process.
5. Run analysis again when the source changes and review the latest result.

## When analysis cannot complete

| Problem | What to verify |
| --- | --- |
| Source unavailable | Repository access, selected branch, and connector configuration. |
| Run fails | The returned error and any available execution details. |
| Unexpected findings | The scanned revision and configured analysis scope. |
| No result | Whether the run is still in progress or the service request failed. |

## Continue the lifecycle

- Onboarding (`/docs/resources/kong-gateway-service/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/kong-gateway-service/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/kong-gateway-service/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/kong-gateway-service/development`): Kong services, routes, plugins, source control, and delivery.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Review (`/docs/resources/kong-gateway-service/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.