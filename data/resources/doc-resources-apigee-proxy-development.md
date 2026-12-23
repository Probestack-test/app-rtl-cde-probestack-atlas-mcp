# Apigee Proxy: Proxy Development

*ForgeSphere documentation · Proxy · `/docs/resources/apigee-proxy/development`*

Proxy bundle, policies, targets, source control, and delivery.

## Build an Apigee proxy

Proxy Development brings together the proxy bundle, policies, target configuration, source control, and delivery. Review how the selected API contract is represented in the proxy before deploying it.

| Area | Review focus |
| --- | --- |
| Proxy bundle | Proxy identity and generated artifacts. |
| Policies | Request and response processing and the intended security behavior. |
| Targets | The upstream endpoint and target configuration. |
| Source control | Repository and branch for the proxy artifacts. |
| Delivery | The intended Apigee runtime and deployment result. |

## Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/apigee-proxy/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/apigee-proxy/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/apigee-proxy/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/apigee-proxy/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/apigee-proxy/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/apigee-proxy/contract`): Architect and consumer contract approvals.
- Test Cases (`/docs/resources/apigee-proxy/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/apigee-proxy/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/apigee-proxy/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/apigee-proxy/completion`): Final delivery summary across the lifecycle.