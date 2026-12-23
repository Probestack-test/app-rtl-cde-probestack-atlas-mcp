# MCP Builder: generation, credentials, connecting and distribution

After design and approval, the MCP Builder generates and deploys the server, keeps its keys and credentials per environment, writes the setup for agents, and builds a registry manifest.

## Generation & Deployment

- Choose language and runtime, transport, MCP protocol version and identity (server name, which also names the repository and package).
- Point it at the target API and choose how it authenticates there; secret values never go into the design.
- Choose how clients authenticate: OAuth 2.0 resource server, API key, or none for development and stdio.
- Choose tools and test assets, save every section and generate; the pipeline commits, builds, tests and deploys.

## Credentials

The Credentials page holds, per environment, the access keys clients use, the runtime identity of the deployed server, the credential for the API it calls and the microservice credentials it signs in with. Changes apply within seconds, with no redeploy.

## Connect an agent and distribute

- Connect an agent through MCP Access with a key of its own or by signing in; directly only in development.
- Distribution builds a registry manifest (server.json) from the saved settings to download and submit with the registry’s own publisher tool. Package publishing is not available yet.

**In ForgeSphere:** documentation at `/docs/resources/mcp/credentials`; the page itself opens from there with Open in platform.

**Related topics:** Building MCP servers (`mcp-servers`), Step 7: Development and generation (`step-development`), Agent keys and connecting an agent (`mcp-access-agent-keys`)