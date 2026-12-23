# MCP Server: Onboarding

*ForgeSphere documentation · MCP · `/docs/resources/mcp/onboarding`*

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

In Step 1, Creation mode and language offers Standard or Template. Standard follows the application workflow from the beginning. Template starts from a published template of the selected application and goes straight to a first DEV deployment.

- Create a resource from a template (`/docs/lifecycle/create-from-template`)

## Continue the lifecycle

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