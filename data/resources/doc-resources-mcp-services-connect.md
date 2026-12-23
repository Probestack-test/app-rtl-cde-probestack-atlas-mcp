# MCP Services: connect an agent to a server

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services/connect`*

Connect an agent to one server in one environment: choose the agent, get its key or let it sign in, and paste the setup it needs.

## Overview

Connect an agent to one server in one environment: choose the agent, get its key or let it sign in, and paste the setup it needs.

Each agent gets a key of its own, so one agent can be replaced or revoked without touching the others, and every call it makes is checked against your access and recorded under your name. A server built in ForgeSphere has the same page in the Builder, beside its other pages; a third-party server has it here.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Create key | A key of its own, shown once, valid for 7, 30, 90 or 180 days or 1 year, with a limit on what it may use. |
| Sign in from the agent | The agent opens a browser and you sign in; there is no key to copy. Offered where sign-in from agents is switched on. |
| What it may use | Everything I can use, Only some (the tools, resources and prompts you name), or Read tools only (tools classified as read; an unclassified tool counts as write). It never gets more than your own access. |
| Name | How the agent shows in the audit. |
| Connected agents | Each agent with the server, who it acts for, what it may use, its status (Active, Key expired, Revoked) and when it was last used. |

## Step-by-step guide

1. Open the server and choose Connect an agent, or open it from the server’s row in Services.
2. Choose the environment. If the server is not live there, go live first.
3. Choose the agent, how it connects, its name and what it may use.
4. Copy the key when it is shown; it is shown once. Paste the setup lines into the agent.
5. Check Connected agents: its status changes by itself when the agent first reaches the server.

## Checks and troubleshooting

- A third-party server that needs a credential shows Its credential comes first until that is set up.
- Replacing a key gives a new one, shown once, and the old key stops working at once.
- Revoking an agent stops its key at once; other agents keep working.

## Related guides

- Add to your agent (`/docs/resources/mcp-install`)
- One server (`/docs/resources/mcp-services/server`)