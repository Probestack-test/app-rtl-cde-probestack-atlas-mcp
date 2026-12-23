# Apigee Shared Flow

*ForgeSphere documentation · Proxy · `/docs/resources/apigee-shared-flow`*

Build reusable Apigee policies through a focused shared-flow development and review workflow.

## Working with apigee shared flow

Build reusable Apigee policies through a focused shared-flow development and review workflow.

Start in the catalog to review existing resources before creating new work. A resource is associated with an application, so verify the organizational context and your access before onboarding.

## Before you start

- An application accessible to your account with the correct ownership and consumers.
- A clear resource identity and, where the workflow includes design, an API contract.
- The connectors, source-control access, and runtime configuration required for development and delivery.

- Prepare an application (`/docs/onboard`)

## Use the resource catalog

1. Open the Apigee Shared Flow catalog and review existing resources.
2. Search and use the available filters to find the resource you need.
3. Open an existing resource to inspect its context, or start onboarding to create one.
4. Use the available actions to edit, clone, version, or inspect deployment history.

> **Actions depend on context:** The available actions depend on the resource state and your access. Opening a documentation page does not change a resource or bypass its permissions.

## Explore the lifecycle

Select a stage to read its guide. The sequence below follows this resource’s workflow; the application determines which stages are available for a particular resource.

Apigee Shared Flow has a shorter workflow than the contract-based resources: it goes from onboarding straight to development, review and completion, with no requirement, design, mock or contract steps.

- Onboarding (`/docs/resources/apigee-shared-flow/onboarding`): Application context, consumers, and connector readiness.
- Shared Flow Development (`/docs/resources/apigee-shared-flow/development`): Reusable policies, Apigee runtime, source control, and delivery.
- Code Review (`/docs/resources/apigee-shared-flow/review`): Branching strategy and shared flow review readiness.
- Complete (`/docs/resources/apigee-shared-flow/completion`): Final delivery summary for the shared flow lifecycle.

## Manage an existing resource

- Resource details (`/docs/resources/apigee-shared-flow/view`): Inspect the saved resource context and lifecycle information before choosing your next action.
- Clone a resource (`/docs/resources/apigee-shared-flow/clone`): Create a separate resource using an existing resource as the starting point.
- Create a version (`/docs/resources/apigee-shared-flow/version`): Start a versioning operation from an existing resource while retaining its source relationship.
- Deployment history (`/docs/resources/apigee-shared-flow/deployments`): Inspect deployment records and event details to understand what was delivered and where.
- Code workspace (`/docs/resources/apigee-shared-flow/editor`): Inspect and edit resource source files in the code workspace supported by this resource type.
- Resource activity (`/docs/resources/apigee-shared-flow/activity`): Inspect resource activity to trace the work performed on an existing resource.

## Troubleshooting

| Issue | Recommended check |
| --- | --- |
| Resource missing | Check catalog filters, application context, and your permissions. |
| Step unavailable | Inspect prerequisite work and the resource’s recorded workflow state. |
| Connector error | Verify the selected connection and its access to the target service. |
| Delivery failed | Inspect deployment history and the latest execution details. |