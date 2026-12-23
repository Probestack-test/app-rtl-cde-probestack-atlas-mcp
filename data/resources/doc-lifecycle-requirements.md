# Requirement

*ForgeSphere documentation · Lifecycle · `/docs/lifecycle/requirements`*

Business behavior, quality targets, and access controls.

## Shared purpose

Business behavior, quality targets, and access controls.

Read this topic once, then choose a resource below for its applicable controls and implementation details. Only resource types with this documented operation are included.

## Resource-specific guide

### Microservice, Apigee Proxy, Kong, Gateway API (Microservice, Apigee Proxy, Kong, Gateway API)

#### Define the intended behavior

Capture what the API or tool must do, the quality expectations it must meet, and the access controls required by its consumers. These requirements provide the context for the contract and implementation that follow.

#### Capture requirements

1. Open the resource and select Requirement.
2. Review the business context and capture the expected behavior and quality targets.
3. Review the access-control expectations for the intended consumers.
4. Use the specification source options available in the panel: Spec Library, ForgeCatalog, or SwaggerHub.
5. Save the requirements and proceed to API Design.

> **Make requirements testable:** Prefer observable outcomes, such as the expected response for a missing field, over statements such as “handle errors correctly.” Record assumptions that reviewers need to validate.

#### Review before continuing

- Each consumer use case has a clear expected outcome.
- Quality and access requirements can be verified during testing.
- The selected specification source represents the intended API.

### MCP Server (MCP Server)

#### Choose where the server comes from

MCP Behavior & Access (Requirements & Source) decides what the server is built from. The choice sets the source the design step opens with.

| Source | What it does |
| --- | --- |
| New MCP Definition | An MCP server without an existing REST API. Define its tools, resources and prompts, then how each one runs. Import a definition from a file or a link, create it, or import an MCP discovery export. |
| Microservice | A deployed ForgeSphere microservice. Choose operations from its OpenAPI contract to expose as tools; the server calls that service. |
| Upload OpenAPI | The contract of a REST API outside ForgeSphere. Choose operations to expose as tools. This makes an MCP adapter; it does not create the API. |
| Enhance & Find Specs | Describe the server you need; AI drafts an MCP Server Definition with tools, schemas, resources, prompts and proposed bindings. Review and complete the bindings before generation. |
| Kong Service | A deployed Kong Konnect gateway service. Choose routes to expose as tools; the server calls the service through the gateway. |
| Apigee Proxy | A deployed Apigee X proxy. Choose operations to expose as tools; the server calls the proxy through the gateway. |

#### Step-by-step guide

1. Choose the source.
2. Fill in its details: pick the service or proxy, upload or link the specification, or create the definition.
3. Check the specification preview and, for a new definition, the starter components.
4. Save and go on to the MCP Specification Designer.

#### Checks

- An MCP definition file or discovery export must be 10 MB or smaller.
- A New MCP Definition must be a ForgeSphere MCP Server Definition, not an OpenAPI document.