# Problems ForgeSphere solves

The concrete problems ForgeSphere removes, in short and for each role.

## In short

- Scattered tooling: one place for a resource’s contract, code, approvals, tests and deployments.
- Late breaking changes: contracts are validated, mocked and approved by architects and consumers before code exists.
- Inconsistent delivery: delivery profiles and connectors are set up once and applied to applications, so every resource deploys the same way.
- Slow starts: development templates and code generation give a new resource a working first deployment quickly.
- Unclear quality: linting scores, test runs, code analysis and code review are recorded as evidence, not as a status someone set.
- Ungoverned agents: MCP Access gives each agent its own key or sign-in, per-tool access, limits, approvals for risky calls and a full audit.
- Legacy estates: migration flows bring existing microservices, Apigee proxies and Kong services into the managed lifecycle.

## For developers

- Import, create or generate a specification and get a generated service or MCP server, pipeline and tests from it.
- Start from a development template so the first DEV deployment needs only a name and the CI/CD setup.
- Open the code workspace, raise the merge request and follow the deployment without leaving the resource.

## For architects

- Review contracts against linting rules with a mock to try, and approve or reject them with a recorded decision.
- Reuse specifications and data models from the library instead of redefining them.

## For platform teams

- Define connectors, delivery profiles, workflows and templates once, for many applications.
- See every connection’s verified identity and where it is used.

## For security

- Every agent call is checked against the access of the person behind it and recorded; blocks and suspensions stop access at once.
- Third-party MCP servers are approved before any agent reaches them; destructive tools can wait for a second person.
- Audit logs, change history and quarantined requests support investigations.

## For product owners

- Consumers can review a contract, and try its mock, before it is built.
- The resource view shows what was delivered, where and when.

## For managers

- The dashboard shows the portfolio, what needs attention and what waits for approval, by business unit.
- The MCP dashboard shows how agents use MCP servers and an estimate of what they cost.

**Related topics:** What ForgeSphere is (`forgesphere-overview`), Why ForgeSphere exists (`forgesphere-why`), MCP Access (`mcp-access-overview`)