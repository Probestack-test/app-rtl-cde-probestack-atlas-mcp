# MCP Server: Generation & Deployment

*ForgeSphere documentation · MCP · `/docs/resources/mcp/development`*

Generate the MCP bundle or generate/push it and follow the development deployment pipeline.

## Generate and deploy the server

Generation & Deployment configures the server built from the saved MCP definition, then generates the bundle, or generates it, pushes it to the repository and follows the development deployment pipeline. Settings are grouped in six sections: Server metadata, Infrastructure, Runtime and target API, Security & logging, Tools & tests, and Providers & consumers.

## Server metadata and language

| Option | Available choices |
| --- | --- |
| Language | TypeScript (Node.js 22 or 20), Python (3.12 or 3.11) or Java (21 or 17). |
| Transport | Streamable HTTP, stdio, or HTTP + stdio. Java runs over Streamable HTTP only. |
| MCP protocol version | 2026-07-28 (recommended) or 2025-06-18 (legacy HTTP). Keys and credentials made in ForgeSphere need 2026-07-28. |
| Identity | Server name (also the repository and package name), display name, version, MCP path and description. |

> **From a template:** A server made from a development template shows the template’s values: fixed ones are locked and approved options offer only the allowed values.

## Infrastructure and target API

Infrastructure shows source control and cloud context, with Cloud Run or GKE as the deployment target. Runtime and target API points the server at the API its tools call: leave the Target API URL empty to use the server URL from the specification.

| Setting | Behaviour |
| --- | --- |
| Authentication to the target API | None, API key, or OAuth client credentials. Credential from ForgeSphere gives the server the Apigee app or microservice client at runtime; off, the deployment supplies it from secret references. |
| Secret reference | A reference only, such as a secret-manager path. The CI/CD profile resolves the value at deployment; no key is stored in the design or bundle. |
| Extra headers | A secret from the environment, a fixed value, or a correlation id per call. |
| Resiliency and observability | Timeouts, retry, circuit breaker, health checks, metrics, a Prometheus endpoint and distributed tracing; central exception handling. |

## Security and logging

| Server authentication | Behaviour |
| --- | --- |
| OAuth 2.0 resource server | Leave the JWKS URL empty for self-issued OAuth, or set it, or choose an identity provider connection, to validate tokens from your own authorization server. Resource URL, issuer, audience, scopes and introspection URL can be set. |
| API key | Clients send the key in the configured header. Keys made in ForgeSphere are managed on the server’s Credentials page, per environment; off, the deployment supplies them from a secret reference. |
| None (development/stdio) | Allowed for stdio, or for explicitly non-production HTTP development. Deploying needs a repository variable set first. |

> **Protect credentials:** No key or secret value is stored in the design. Share connection details through your team’s approved credential process, not in documentation or tickets.

## Tools, tests and delivery

1. Choose the tools and capabilities the client can use.
2. Choose the test assets: unit tests, MCP protocol tests, and the Positive, Negative and Performance categories. Performance tests are generated only for protocol 2025-06-18.
3. Confirm the providers and consumers.
4. Save every section, then generate. The pipeline generates the server, commits and pushes it, starts GitHub Actions, builds, runs tests and checks, publishes the container image and deploys it.
5. Inspect the generated summary: repository, branch, version, files, and the build and delivery profile. Download the server archive or the server.json manifest.

## Not possible yet

- Publishing the package to npm, PyPI or Maven Central.
- Submitting to the official MCP Registry from ForgeSphere: the manifest can be downloaded, but submission needs the official publisher CLI.

## Open a specific development section

The developmentSection query values are metadata, infrastructure, runtime, securityLogging, integrationsTesting and parties. Contextual documentation links preserve them.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Behavior & Access (`/docs/resources/mcp/requirements`): Tool behavior, quality targets, and access controls.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.