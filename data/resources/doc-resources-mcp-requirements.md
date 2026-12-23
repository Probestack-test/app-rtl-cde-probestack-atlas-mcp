# MCP Server: MCP Behavior & Access

*ForgeSphere documentation · MCP · `/docs/resources/mcp/requirements`*

Tool behavior, quality targets, and access controls.

## Choose where the server comes from

MCP Behavior & Access (Requirements & Source) decides what the server is built from. The choice sets the source the design step opens with.

| Source | What it does |
| --- | --- |
| New MCP Definition | An MCP server without an existing REST API. Define its tools, resources and prompts, then how each one runs. Import a definition from a file or a link, create it, or import an MCP discovery export. |
| Microservice | A deployed ForgeSphere microservice. Choose operations from its OpenAPI contract to expose as tools; the server calls that service. |
| Upload OpenAPI | The contract of a REST API outside ForgeSphere. Choose operations to expose as tools. This makes an MCP adapter; it does not create the API. |
| Enhance & Find Specs | Describe the server you need; AI drafts an MCP Server Definition with tools, schemas, resources, prompts and proposed bindings. Review and complete the bindings before generation. |
| Kong Service | A deployed Kong Konnect gateway service. Choose routes to expose as tools; the server calls the service through the gateway. |
| Apigee Proxy | A deployed Apigee X proxy. Choose operations to expose as tools; the server calls the proxy through the gateway. |

## Step-by-step guide

1. Choose the source.
2. Fill in its details: pick the service or proxy, upload or link the specification, or create the definition.
3. Check the specification preview and, for a new definition, the starter components.
4. Save and go on to the MCP Specification Designer.

## Checks

- An MCP definition file or discovery export must be 10 MB or smaller.
- A New MCP Definition must be a ForgeSphere MCP Server Definition, not an OpenAPI document.

## Continue the lifecycle

- Onboarding (`/docs/resources/mcp/onboarding`): Application context, consumers, and connector readiness.
- MCP Specification Designer (`/docs/resources/mcp/design`): Selected source contract and protocol settings.
- MCP Design Validation (`/docs/resources/mcp/validation`): Contract readiness and linting outcome.
- Mock Service (`/docs/resources/mcp/mock`): Mock provider identity and generation state.
- Contract Testing & Approval (`/docs/resources/mcp/contract`): Architect and consumer contract approvals.
- Generation & Deployment (`/docs/resources/mcp/development`): Generate the MCP bundle or generate/push it and follow the development deployment pipeline.
- Testing (`/docs/resources/mcp/testing`): MCP readiness, generated executable tests, execution results, and test coverage.
- Code Analysis (`/docs/resources/mcp/analysis`): Static analysis target, run state, and findings.
- Code Review & Release (`/docs/resources/mcp/review`): Raise and review the release pull request, then follow the release pipeline.
- Complete (`/docs/resources/mcp/completion`): Final lifecycle summary; connect, register consumers, and publish from MCP Catalog actions.