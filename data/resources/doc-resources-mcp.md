# MCP Server

*ForgeSphere documentation · MCP · `/docs/resources/mcp`*

Create and manage MCP servers from API contracts or their own MCP definition, configure their tools and runtime behavior, and review the evidence needed for delivery.

## Working with mcp server

Create and manage MCP servers from API contracts or their own MCP definition, configure their tools and runtime behavior, and review the evidence needed for delivery.

Start in the catalog to review existing resources before creating new work. A resource is associated with an application, so verify the organizational context and your access before onboarding.

## Before you start

- An application accessible to your account with the correct ownership and consumers.
- A clear resource identity and, where the workflow includes design, an API contract.
- The connectors, source-control access, and runtime configuration required for development and delivery.

- Prepare an application (`/docs/onboard`)

## Use the resource catalog

1. Open the MCP Server catalog and review existing resources.
2. Search and use the available filters to find the resource you need.
3. Open an existing resource to inspect its context, or start onboarding to create one.
4. Use the available actions to edit, clone, version, or inspect deployment history.

> **Actions depend on context:** The available actions depend on the resource state and your access. Opening a documentation page does not change a resource or bypass its permissions.

## Explore the lifecycle

Select a stage to read its guide. The sequence below follows this resource’s workflow; the application determines which stages are available for a particular resource.

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.

## Manage an existing resource

- Resource details (`/docs/resources/mcp/view`): Inspect the saved resource context and lifecycle information before choosing your next action.
- Clone a resource (`/docs/resources/mcp/clone`): Create a separate resource using an existing resource as the starting point.
- Create a version (`/docs/resources/mcp/version`): Start a versioning operation from an existing resource while retaining its source relationship.
- Deployment history (`/docs/resources/mcp/deployments`): Inspect deployment records and event details to understand what was delivered and where.
- Code workspace (`/docs/resources/mcp/editor`): Inspect and edit resource source files in the code workspace supported by this resource type.
- Resource activity (`/docs/resources/mcp/activity`): Inspect resource activity to trace the work performed on an existing resource.
- Connect an agent (`/docs/resources/mcp/connect`)
- Credentials (`/docs/resources/mcp/credentials`)
- Distribute an MCP server (`/docs/resources/mcp/distribute`)
- MCP Services (`/docs/resources/mcp-services`)

## Troubleshooting

| Issue | Recommended check |
| --- | --- |
| Resource missing | Check catalog filters, application context, and your permissions. |
| Step unavailable | Inspect prerequisite work and the resource’s recorded workflow state. |
| Connector error | Verify the selected connection and its access to the target service. |
| Delivery failed | Inspect deployment history and the latest execution details. |