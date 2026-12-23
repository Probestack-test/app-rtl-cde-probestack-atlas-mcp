# MCP: connect an agent

*ForgeSphere documentation · MCP · `/docs/resources/mcp/connect`*

Connect an agent to an MCP server built in ForgeSphere: through MCP Access with a key of its own or by signing in, or, in development only, directly.

## Overview

Connect an agent to an MCP server built in ForgeSphere: through MCP Access with a key of its own or by signing in, or, in development only, directly.

Going through MCP Access means every call is checked against your access and recorded under your name, and each agent can be revoked on its own.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Connect an agent | Choose the agent, how it connects (Create key, or Sign in from the agent), its name, how long the key is valid and what it may use. The key works only for that agent, on this server, in this environment. |
| Connected agents | Each agent’s key, who it acts for, what it may use, its status and when it was last used. Replace or revoke one key without touching the others. |
| Other ways to connect | Without MCP Access, in development only: run the generated bundle on your own machine over stdio, or call the development deployment directly. These calls are not checked or recorded by MCP Access. |

## Step-by-step guide

1. Open the MCP server from the MCP catalog and choose Connect.
2. Choose the environment. If the server is not live behind MCP Access there, go live first; a server that is not deployed yet must be generated and deployed first.
3. Under Connect an agent, choose the agent and how it connects, then what it may use.
4. Copy the key, shown once, and paste the setup lines into the agent.
5. Check Connected agents once the agent has made its first call.

## Checks and troubleshooting

- A key never gives more than your own access.
- If the server is turned off in an environment, agents cannot reach it there until it is turned on again.

## Related guides

- MCP Services (`/docs/resources/mcp-services`)
- MCP credentials (`/docs/resources/mcp/credentials`)