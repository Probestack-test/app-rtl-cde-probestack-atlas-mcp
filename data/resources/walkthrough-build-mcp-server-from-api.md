# Turn an existing API into an MCP server

Expose chosen operations of an existing API as MCP tools that agents can call through MCP Access.

1. **Open the MCP Server catalog** (`/resources/mcp`): Start onboarding a new MCP server and select the application.
2. **Choose the source** (`/resources/mcp/requirements`): In MCP Behavior & Access choose Microservice, Upload OpenAPI, Kong Service or Apigee Proxy, and pick the API.
3. **Design the tools** (`/resources/mcp/design`): In the MCP Specification Designer choose the operations to expose and check names, descriptions and schemas.
4. **Validate, mock and approve** (`/resources/mcp/validation`): Run design validation, generate the mock and get the contract approved.
5. **Generate and deploy** (`/resources/mcp/development`): Choose language, transport, target API authentication and client authentication; generate and follow the pipeline.
6. **Test, analyse and release** (`/resources/mcp/review`): Run tests and code analysis, then complete Code Review & Release.
7. **Go live in MCP Access** (`/resources/mcp-services/server`): Open the server in MCP Services, go live in the environment, classify its tools and give access.

A deployed MCP server whose tools call the existing API, reachable by agents through MCP Access.