# ForgeSphere Gateway API: Gateway Development

*ForgeSphere documentation · Proxy · `/docs/resources/forgesphere-proxy/development`*

Gateway manifests, policies, source control, and delivery.

## Develop a ForgeSphere gateway API

Gateway Development prepares gateway manifests and policies for the ForgeSphere runtime, with source-control and delivery configuration. Review the generated API representation against the selected contract.

- Verify the gateway manifest and resource identity.
- Review policy behavior and upstream configuration.
- Confirm the source-control and delivery destination.

## Review generated output and delivery

1. Confirm the application and gateway context.
2. Review the resource-specific configuration before generation or submission.
3. Inspect the generated bundle or manifest and its source-control destination.
4. Review the delivery status and any reported error.
5. Continue through the available review steps and inspect deployment history for the runtime outcome.

> **Gateway configuration is environment-specific:** Verify the selected organization, environment, profile, or runtime before a delivery action. A successful generation is not proof that the target gateway accepted the deployment.

## Continue the lifecycle

- Onboarding (`/docs/resources/forgesphere-proxy/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/forgesphere-proxy/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/forgesphere-proxy/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/forgesphere-proxy/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/forgesphere-proxy/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/forgesphere-proxy/contract`): Architect and consumer contract approvals.
- Test Cases (`/docs/resources/forgesphere-proxy/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/forgesphere-proxy/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/forgesphere-proxy/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/forgesphere-proxy/completion`): Final delivery summary across the lifecycle.