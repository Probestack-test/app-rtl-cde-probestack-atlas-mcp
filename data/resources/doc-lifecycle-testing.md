# Test Cases

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/testing`*

Generated test assets and execution readiness.

## Shared purpose

Generated test assets and execution readiness.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## Readiness and coverage by resource

| Resource | What the testing step checks |
| --- | --- |
| Microservice and MCP | Scan test readiness and run supported test coverage. Inspect the completed run and failures before continuing. |
| Apigee Proxy, Shared Flow, and Kong | Configuration bundles use readiness checks, without a unit-test bundle run or line-coverage report. The stage is shown only where it exists in the resource workflow. |
| ForgeSphere Gateway API | The shared testing implementation supports readiness and coverage execution; inspect the actual run result rather than assuming coverage from generated assets. |

## Resource-specific guide

### Microservice, Gateway API, MCP (Microservice, Gateway API, MCP)

#### Inspect test readiness

Run a readiness scan for the current resource and inspect the findings. Resolve blocking issues and confirm the latest scan state before continuing.

1. Confirm the resource and its current development output.
2. Run the readiness scan and resolve blocking findings.
3. Start coverage execution when ready and inspect its terminal result.
4. Continue only when the workspace readiness and applicable coverage requirements are satisfied.

> **Test coverage:** Use the coverage action to queue an actual test execution. Inspect the completed run, failures, and available coverage evidence. Generated tests alone do not establish passing coverage.

### Apigee Proxy, Kong (Apigee Proxy, Kong)

#### Inspect test readiness

Run a readiness scan for the current resource and inspect the findings. Resolve blocking issues and confirm the latest scan state before continuing.

1. Confirm the resource and its current development output.
2. Run the readiness scan and resolve blocking findings.
3. Continue only when the workspace readiness and applicable coverage requirements are satisfied.

> **Configuration bundle:** This resource uses configuration readiness checks. Its testing workspace does not run a unit-test bundle or display line coverage.