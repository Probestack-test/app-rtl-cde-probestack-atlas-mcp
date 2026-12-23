# MCP Config: connect an agent to a virtual server

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/virtual-servers/connect`*

Connect an agent to one virtual server. The key is good at that address only.

## Step-by-step guide

1. Open the virtual server’s Connect page.
2. Choose the agent and create its key, or sign in from the agent where offered.
3. Paste the setup lines into the agent.

## Checks and troubleshooting

- Anyone who can see a virtual server may connect an agent to it; MCP Access checks their grants on every call.
- An agent limit chosen here cannot pick tools: choose tools in the virtual server instead.