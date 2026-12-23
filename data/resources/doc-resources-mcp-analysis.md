# MCP Server: Code Analysis

*ForgeSphere documentation · MCP · `/docs/resources/mcp/analysis`*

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

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.