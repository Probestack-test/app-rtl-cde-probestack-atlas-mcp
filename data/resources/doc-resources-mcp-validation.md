# MCP Server: MCP Design Validation

*ForgeSphere documentation · MCP · `/docs/resources/mcp/validation`*

Contract readiness and linting outcome.

## Validate design readiness

API Design Validation checks the selected specification and presents the linting outcome. Use the findings to resolve contract issues before asking consumers to rely on the design.

## Run and review validation

1. Confirm that API Design contains the intended saved specification.
2. Run the available validation action.
3. Review the run state and findings, including the affected locations and rule information when provided.
4. Correct the specification or resolve the rule concern with the responsible team.
5. Run validation again and inspect the latest outcome before continuing.

## Interpret the evidence

- A failed request is not a successful validation with zero findings.
- Check that the result belongs to the current specification.
- Review unresolved findings before moving to contract approval.

> **A passing check has a defined scope:** Design validation is evidence about the specification and configured rules. It does not prove that a deployed implementation behaves correctly or that every security requirement has been met.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.