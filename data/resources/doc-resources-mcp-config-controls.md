# MCP Config: Controls

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/controls`*

Stop or cap access at once, whatever was granted, and offboard people who left. Each change needs a reason and is recorded.

## Overview

Stop or cap access at once, whatever was granted, and offboard people who left. Each change needs a reason and is recorded.

When something goes wrong, such as a leaked key or an agent calling far too often, you need to stop it now, not edit every grant.

> **Who can use this page:** For organization administrators; MCP Access refuses anyone else.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Suspensions | Stop every call of the organization, a server, a person or an agent, on its next call. Lifting it gives access back as it was. |
| Blocks | Keep a person, a role or an agent from some tools, resources or prompts. A block always wins over a grant. |
| Limits | Cap calls a minute or a day of an agent, a server or the whole organization, beside the quota of each grant. |
| Someone left | Offboard a person: every agent key of theirs stops on its next call, on every server. Their grants stay; revoke those where they were given if they should go too. |

## Step-by-step guide

1. Open Config, then Stop or limit access.
2. Choose Suspend, Block or Set a limit, and say what it covers: server, issuer, role or person, environment.
3. Give a reason; it is recorded with the change.
4. To undo, lift the suspension or remove the block or limit, again with a reason.

## Checks and troubleshooting

- Changes hold from the next call.
- When nothing is listed, access is as the grants give it.