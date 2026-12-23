# MCP Services: roles and tools

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services/roles`*

Roles and tools shows what each MCP role, and each person with access of their own, may call on a server: the same decision a real call gets.

## Overview

Roles and tools shows what each MCP role, and each person with access of their own, may call on a server: the same decision a real call gets.

Grants, roles and a shared credential each narrow access in their own way. This page puts them side by side, so you can see the result for every tool before anyone calls it.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Who may call what | One row for each MCP role and each person with access of their own; one column for each tool. |
| What the shared credential allows | When the server calls its API with one credential for everyone, a tool that credential does not allow is refused, whatever a person was given. Record what the credential allows by tool, or fill it from the access read of a connection. |

## Step-by-step guide

1. Open the server and choose Roles and tools.
2. Choose the environment and read the matrix row by row.
3. If the server uses one shared credential, record what it allows under What the shared credential allows.
4. Change grants on the server page under Who may use it.

## Checks and troubleshooting

- Until anything is recorded for the shared credential, grants alone decide.
- Only the application’s owner or an organization administrator can record what the credential allows.

## Related guides

- One server (`/docs/resources/mcp-services/server#options`)