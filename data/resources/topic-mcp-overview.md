# MCP in ForgeSphere

The Model Context Protocol (MCP) lets AI agents use tools, read resources and follow prompts offered by MCP servers. ForgeSphere builds MCP servers with the same lifecycle as APIs, and MCP Access governs how agents reach them.

## What MCP is

MCP is an open protocol between AI agents (clients) and servers. A server offers tools an agent can call, resources it can read and prompts it can use. Agents connect over Streamable HTTP or stdio.

## ForgeSphere’s two roles

| Part | What it does |
| --- | --- |
| MCP Server resource (MCP Builder) | Builds an MCP server from an existing API or its own MCP definition, then designs, validates, mocks, approves, generates, tests, reviews and deploys it. |
| MCP Access | Stands between agents and every MCP server, built in ForgeSphere or third-party: checks each call against the access of the person behind the agent, applies limits and approvals, and records it. |

**In ForgeSphere:** documentation at `/docs/resources/mcp`; the page itself opens from there with Open in platform.

**Related topics:** Building MCP servers (`mcp-servers`), MCP Access (`mcp-access-overview`), MCP Gallery and catalog (`mcp-gallery`)