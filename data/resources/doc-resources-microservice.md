# Microservice

*ForgeSphere documentation · Microservice · `/docs/resources/microservice`*

Design, validate, develop, and review a microservice through a guided lifecycle, with application ownership and delivery evidence kept in context.

## Working with microservice

Design, validate, develop, and review a microservice through a guided lifecycle, with application ownership and delivery evidence kept in context.

Start in the catalog to review existing resources before creating new work. A resource is associated with an application, so verify the organizational context and your access before onboarding.

## Before you start

- An application accessible to your account with the correct ownership and consumers.
- A clear resource identity and, where the workflow includes design, an API contract.
- The connectors, source-control access, and runtime configuration required for development and delivery.

- Prepare an application (`/docs/onboard`)

## Use the resource catalog

1. Open the Microservice catalog and review existing resources.
2. Search and use the available filters to find the resource you need.
3. Open an existing resource to inspect its context, or start onboarding to create one.
4. Use the available actions to edit, clone, version, or inspect deployment history.

> **Actions depend on context:** The available actions depend on the resource state and your access. Opening a documentation page does not change a resource or bypass its permissions.

## Explore the lifecycle

Select a stage to read its guide. The sequence below follows this resource’s workflow; the application determines which stages are available for a particular resource.

- Onboarding (`/docs/resources/microservice/onboarding`): Application context, consumers, and connector readiness.
- Requirement (`/docs/resources/microservice/requirements`): Business behavior, quality targets, and access controls.
- API Design (`/docs/resources/microservice/design`): Selected API contract and protocol settings.
- API Design Validation (`/docs/resources/microservice/validation`): Specification readiness and linting outcome.
- Mock Service (`/docs/resources/microservice/mock`): Mock service identity and generation state.
- Contract Testing & Approval (`/docs/resources/microservice/contract`): Architect and consumer contract approvals.
- API Development (`/docs/resources/microservice/development`): Framework, source control, infrastructure, and pipeline setup.
- Test Cases (`/docs/resources/microservice/testing`): Generated test assets and execution readiness.
- Code Analysis (`/docs/resources/microservice/analysis`): Static analysis target, run state, and findings.
- Code Review (`/docs/resources/microservice/review`): Branching strategy and code review readiness.
- Complete (`/docs/resources/microservice/completion`): Final delivery summary across the lifecycle.

## Manage an existing resource

- Resource details (`/docs/resources/microservice/view`): Inspect the saved resource context and lifecycle information before choosing your next action.
- Clone a resource (`/docs/resources/microservice/clone`): Create a separate resource using an existing resource as the starting point.
- Create a version (`/docs/resources/microservice/version`): Start a versioning operation from an existing resource while retaining its source relationship.
- Deployment history (`/docs/resources/microservice/deployments`): Inspect deployment records and event details to understand what was delivered and where.
- Code workspace (`/docs/resources/microservice/editor`): Inspect and edit resource source files in the code workspace supported by this resource type.
- Resource activity (`/docs/resources/microservice/activity`): Inspect resource activity to trace the work performed on an existing resource.

## Troubleshooting

| Issue | Recommended check |
| --- | --- |
| Resource missing | Check catalog filters, application context, and your permissions. |
| Step unavailable | Inspect prerequisite work and the resource’s recorded workflow state. |
| Connector error | Verify the selected connection and its access to the target service. |
| Delivery failed | Inspect deployment history and the latest execution details. |