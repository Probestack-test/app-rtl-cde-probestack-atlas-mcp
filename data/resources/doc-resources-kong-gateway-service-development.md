# Kong Gateway Service: Gateway Development

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/development`*

Kong services, routes, plugins, source control, and delivery.

## Configure a Kong gateway service

Gateway Development manages Kong services, routes, plugins, source control, and delivery. The service identifies the upstream, routes describe how traffic reaches it, and plugins provide the configured gateway behavior.

| Element | Review focus |
| --- | --- |
| Service | Upstream address and connection configuration. |
| Routes | Request matching and intended entry points. |
| Plugins | Configured behavior and its scope. |
| Delivery | The selected Kong connection and deployment outcome. |

## Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/kong-gateway-service/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/kong-gateway-service/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/kong-gateway-service/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/kong-gateway-service/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/kong-gateway-service/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.