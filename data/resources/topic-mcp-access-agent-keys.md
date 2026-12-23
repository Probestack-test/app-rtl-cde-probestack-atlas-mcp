# Agent keys and connecting an agent

Each agent connects to a server with a key of its own, or by signing in from the browser. A key is shown once, expires, can be limited to part of your access, and can be replaced or revoked without touching other agents.

## Creating a key

| Option | Meaning |
| --- | --- |
| Validity | 7, 30, 90 or 180 days, or 1 year. |
| What it may use | Everything I can use, Only some (named tools, resources and prompts), or Read tools only. Never more than your own access. |
| Name | How the agent appears in the audit. |
| Shown once | Copy it when it is shown; replacing a key gives a new one and stops the old one at once. |

## Connect an agent

1. Open the server (or Services) and choose Connect an agent.
2. Choose the environment; if the server is not live there, go live first.
3. Choose the agent, how it connects (key or sign-in), its name and what it may use.
4. Paste the setup lines into the agent. Add to your agent writes the exact lines for common agents.
5. Check Connected agents: the status changes when the agent first reaches the server.

## Agents with no person

Agents of the organization, such as a scheduled job, act as themselves: an organization administrator registers each with its name, owner, the servers it may call, its public keys (the private key stays where it runs) and optional limits. Its tool access still comes from grants, and it starts with read tools only.

**In ForgeSphere:** documentation at `/docs/resources/mcp-services/connect`; the page itself opens from there with Open in platform.

**Related topics:** Sign-in from agents (`mcp-access-sign-in`), Grants: who may use what (`mcp-access-grants`), MCP Builder: generation, credentials, connecting and distribution (`mcp-builder`)