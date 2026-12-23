# Grants: who may use what

Access to an MCP server is given per environment and per tool. A grant names a person, an MCP role or a workload, what it covers, and optional limits and dates. Roles from company groups, a shared credential and blocks narrow it further.

## Giving access

1. Open the server from MCP Services and choose the environment.
2. Under Who may use it, choose Give access.
3. Pick a person, an MCP role from sign-in tokens, or a person or workload by id.
4. Choose Nothing for now, Every tool, Everything, or Only some (the tools, resources and prompts you name).
5. Optionally add a daily call limit and a start and end date.

## What else decides

- Tool classes: each tool is Read, Change, Delete or overwrite, or High risk; an unclassified tool counts as a change. Agents limited to read tools can use only Read tools.
- A shared credential: when the server calls its API with one credential for everyone, a tool that credential does not allow is refused whatever the grant.
- Blocks and suspensions under Config, Controls always win over a grant.
- Roles from company groups give MCP roles to the people in a group, and remove them when someone leaves the group.

## Checking it

- Check access shows what a person, agent or token may do, tool by tool, without calling anything.
- Roles and tools shows the full matrix of who may call what.
- Access reviews ask, by a date, whether each person and agent should keep access; unconfirmed access ends on that date.
- Revoking access ends it at once for the person and every agent they connected.

**In ForgeSphere:** documentation at `/docs/resources/mcp-services/server`; the page itself opens from there with Open in platform.

**Related topics:** MCP Access (`mcp-access-overview`), Controls: suspensions, blocks and limits (`mcp-access-controls`), Approvals in MCP Access (`mcp-access-approvals`)