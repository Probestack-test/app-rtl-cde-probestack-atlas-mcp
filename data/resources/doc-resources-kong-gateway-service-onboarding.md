# Kong Gateway Service: Onboarding

*ForgeSphere documentation · Proxy · `/docs/resources/kong-gateway-service/onboarding`*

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

## Start from a development template

In Step 1, Creation mode offers Standard or Template. Standard follows the application workflow from the beginning. Template starts from a published template of the selected application and goes straight to a first DEV deployment.

- Create a resource from a template (`/docs/lifecycle/create-from-template`)

## Continue the lifecycle

- Requirement (`/docs/resources/kong-gateway-service/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/kong-gateway-service/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/kong-gateway-service/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/kong-gateway-service/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/kong-gateway-service/contract`): Architect and consumer contract approvals.
- Gateway Development (`/docs/resources/kong-gateway-service/development`): Kong services, routes, plugins, source control, and delivery.
- Test Cases (`/docs/resources/kong-gateway-service/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/kong-gateway-service/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/kong-gateway-service/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/kong-gateway-service/completion`): Final delivery summary across the lifecycle.