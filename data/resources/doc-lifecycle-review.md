# Code Review

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/review`*

Branching strategy and code review readiness.

## Shared purpose

Branching strategy and code review readiness.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP (Microservice, Apigee Proxy, Shared Flow, Kong, Gateway API, Function, MCP)

#### Review the implementation

Code Review brings the source branch and review context together so the implementation can be checked before delivery. Inspect the actual diff and supporting quality evidence, not only the lifecycle status.

#### Complete a code review

1. Confirm the repository and source and target branches.
2. Open the available review workspace and inspect changed files.
3. Review test and analysis evidence for the implementation being considered.
4. Resolve comments and conflicts using the workflow available to your role.
5. Confirm the final review state before continuing to Complete.

#### Before finalizing

- The reviewed changes belong to the intended resource version.
- Requested changes and conflicts have been resolved.
- The source-control review state supports the next delivery action.

> **Review and deployment are distinct:** A completed review does not by itself confirm that a deployment succeeded. Inspect deployment history for runtime delivery evidence.