# MCP Services: server activity

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services/activity`*

Activity lists every call to one server: who made it, through which agent, and how it ended.

## Overview

Activity lists every call to one server: who made it, through which agent, and how it ended.

When an agent did something unexpected, or a person cannot use a tool, the call record says exactly what happened and why.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Outcome | Allowed, denied or failed. |
| Person and kind of agent | Narrow the list to one person or one kind of agent. |
| Tool, resource or prompt | Filter by what was called. |
| Call details | What happened, the person, where it was called from, the agent, the limit applied, timing, the reason code and the trace id. |

## Step-by-step guide

1. Open the server’s Activity, from its row in Services or from the server page.
2. Choose the environment and an outcome.
3. Click anything in a row to narrow the list to it.
4. Open a call for all that was recorded about it.

## Checks and troubleshooting

- What the server sent back is never recorded.
- What was sent is kept only while the server’s owner keeps arguments, and it is masked.

## Related guides

- Dashboard (`/docs/resources/mcp-dashboard`)