# Step 2: Requirement

Record what the resource must do, the quality it must reach and who may use it, so the contract and tests can be checked against it. For an MCP server this step is MCP Behavior & Access, where you choose what the server is built from.

## For APIs

1. Capture the expected behaviour and quality targets as observable outcomes, such as the response to a missing field.
2. Record the access-control expectations of the consumers.
3. Choose the specification source offered in the panel: Spec Library, ForgeCatalog or SwaggerHub.
4. Save and continue to API Design.

## For MCP servers: where the server comes from

| Source | Use it when |
| --- | --- |
| New MCP Definition | There is no REST API: define tools, resources and prompts and how each runs. |
| Microservice | A deployed ForgeSphere microservice already exists: its operations become tools. |
| Upload OpenAPI | A REST API outside ForgeSphere: its operations become tools of an MCP adapter. |
| Enhance & Find Specs | Describe the server; a draft MCP Server Definition is produced for you to review and complete. |
| Kong Service | A deployed Kong Konnect service: its routes become tools, called through the gateway. |
| Apigee Proxy | A deployed Apigee X proxy: its operations become tools, called through the gateway. |

**In ForgeSphere:** documentation at `/docs/lifecycle/requirements`; the page itself opens from there with Open in platform.

**Related topics:** Step 3: API design (`step-design`), Building MCP servers (`mcp-servers`)