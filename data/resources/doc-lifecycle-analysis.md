# Code Analysis

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/analysis`*

Static analysis target, run state, and findings.

## Shared purpose

Static analysis target, run state, and findings.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## The same for every resource type

### Microservice, Apigee Proxy, Kong, Gateway API, MCP (Microservice, Apigee Proxy, Kong, Gateway API, MCP)

#### Inspect code quality findings

Code Analysis records the static-analysis target, run state, and findings. Use it to identify implementation concerns before completing code review.

#### Run a targeted analysis

1. Confirm the source repository, branch, and generated or updated code.
2. Review the analysis configuration available for the resource.
3. Start the analysis and monitor its status.
4. Inspect findings in the relevant files and resolve issues or follow your team’s exception process.
5. Run analysis again when the source changes and review the latest result.

#### When analysis cannot complete

| Problem | What to verify |
| --- | --- |
| Source unavailable | Repository access, selected branch, and connector configuration. |
| Run fails | The returned error and any available execution details. |
| Unexpected findings | The scanned revision and configured analysis scope. |
| No result | Whether the run is still in progress or the service request failed. |