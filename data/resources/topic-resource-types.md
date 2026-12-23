# Resource types

ForgeSphere manages seven kinds of resource. Each has its own catalog and workflow, and each belongs to an application.

## The seven types

| Type | What it is | Workflow |
| --- | --- | --- |
| Microservice | A REST service generated from an OpenAPI contract. | Full contract-first lifecycle |
| Apigee Proxy | An Apigee API proxy with routing, security policies and tests. | Full contract-first lifecycle |
| Apigee Shared Flow | Reusable Apigee policies shared by proxies. | Short: development and review |
| Kong Gateway Service | A Kong service with routes and plugins. | Full contract-first lifecycle |
| ForgeSphere Gateway API | An API on the ForgeSphere gateway, with contract and policies. | Full contract-first lifecycle |
| ForgeSphere Function | A reusable ForgeSphere handler. | Short: development and review |
| MCP Server | A server that gives AI agents tools, resources and prompts. | Full lifecycle, with MCP-specific steps |

## Working with any resource

- Start in the type’s catalog and look for an existing resource before creating one.
- Edit continues a resource, Clone makes a separate one from it, and Version starts a new version that keeps its link to the original.
- Deployment history, the code workspace and the activity record are available for each resource.

**In ForgeSphere:** documentation at `/docs/lifecycle`; the page itself opens from there with Open in platform.

**Related topics:** Microservices (`microservices`), Gateways and proxies (`gateways-and-proxies`), Building MCP servers (`mcp-servers`), The API lifecycle in ForgeSphere (`api-lifecycle`)