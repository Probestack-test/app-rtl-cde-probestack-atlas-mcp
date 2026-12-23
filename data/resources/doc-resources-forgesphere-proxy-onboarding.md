# ForgeSphere Gateway API: Onboarding

*ForgeSphere documentation · Proxy · `/docs/resources/forgesphere-proxy/onboarding`*

Application context, consumers, and connector readiness.

## Before you start

Identify the application that will own the resource and confirm that you can access it. Have the resource name, intended consumers, and required connector context ready.

- Application onboarding guide (`/docs/onboard`)

## Establish the resource context

1. Start onboarding from the resource catalog.
2. Choose the appropriate action: create a resource, edit existing work, clone, or create a version.
3. Select the existing application or follow the available onboarding path.
4. Review the application hierarchy, ownership, consumers, and connector readiness.
5. Save the resource context and continue to the next available lifecycle step.

> **Choose the right operation:** Editing continues existing work. Cloning creates a separate resource. Versioning creates a new version associated with the source resource. Review the selected operation before saving.

## Verify the result

- The resource belongs to the intended application.
- The selected consumers and ownership information match the delivery scope.
- The resource appears in the correct catalog and can be reopened.

## Continue the lifecycle

- Requirement (`/docs/resources/forgesphere-proxy/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/forgesphere-proxy/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/forgesphere-proxy/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/forgesphere-proxy/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/forgesphere-proxy/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/forgesphere-proxy/development`): Gateway manifests, policies, source control, and delivery.
- Test Cases (`/docs/resources/forgesphere-proxy/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/forgesphere-proxy/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/forgesphere-proxy/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/forgesphere-proxy/completion`): Final delivery summary across the lifecycle.