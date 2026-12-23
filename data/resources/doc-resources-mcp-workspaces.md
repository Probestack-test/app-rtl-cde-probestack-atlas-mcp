# MCP workspaces

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-workspaces`*

A workspace is your team’s repositories offered as one MCP server, made on demand. Agents read them and, as far as you allow, change files, commit and push.

## Overview

A workspace is your team’s repositories offered as one MCP server, made on demand. Agents read them and, as far as you allow, change files, commit and push.

Agents often need a team’s code, not one API. A workspace gives them copies of the chosen repositories behind MCP Access, so the same access checks and audit apply as to any other server.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Name and team | The workspace and the application (team) it is for. |
| GitHub connection and repositories | Choose a connection to reach private repositories, or none for public ones only; then choose the repositories and, optionally, a branch. |
| Change files | Lets agents write and make files and folders in the copies. Off: agents only read. |
| Make git commits | Lets agents stage and commit in the copies; nothing leaves the workspace. |
| Push | Pushes commits to origin with the connection’s token. Needs commits allowed and a connection. |
| Disk size (GiB) | Left empty, the organization’s default size. |

## Step-by-step guide

1. Open Services, choose Add server, then New workspace; or open Workspaces.
2. Name it, choose the team, the connection and the repositories.
3. Choose what agents may do: read only, change files, commit, push.
4. Create it, then add its address to your agent with the lines for that agent.

## Checks and troubleshooting

- A workspace stops when idle; the next call from an agent starts it again, which takes a moment.
- Deleting a workspace removes its disk with every change not pushed, stops the agents connected to it and ends the access given to it.
- Managers of the team make workspaces. The option is shown only while workspaces are switched on for your organization.

## Related guides

- Connect an agent (`/docs/resources/mcp-install`)