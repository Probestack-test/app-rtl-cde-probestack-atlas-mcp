# Building MCP servers

An MCP server in ForgeSphere starts from what you already have, an API or nothing at all, and goes through design, validation, mock, contract approval, generation and deployment, testing, code analysis and code review and release.

## Where a server can come from

- A deployed ForgeSphere microservice, an OpenAPI document of any REST API, a Kong Konnect service or an Apigee X proxy: chosen operations become tools.
- A new MCP definition, with its own tools, resources and prompts, created in the MCP designer or imported.
- A described need, from which a draft MCP Server Definition is produced for review.
- A development template of the application.

## What you get

- A generated server in TypeScript, Python or Java, over Streamable HTTP and/or stdio, with its repository, tests and pipeline.
- Keys and credentials per environment, managed in ForgeSphere.
- A place in MCP Services, where access is given and agents connect through MCP Access.

**In ForgeSphere:** documentation at `/docs/resources/mcp`; the page itself opens from there with Open in platform.

**Related topics:** MCP in ForgeSphere (`mcp-overview`), MCP Builder: generation, credentials, connecting and distribution (`mcp-builder`), MCP Access (`mcp-access-overview`), Resource types (`resource-types`)