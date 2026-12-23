# Virtual servers and workspaces

A virtual server is one address offering tools of several MCP servers; it grants nothing by itself. A workspace offers a team’s repositories as one MCP server, made on demand, behind the same access checks and audit.

## Virtual servers

- Offer chosen tools from several servers, each under the name you give it, or every server of the organization (administrators only), with tools named server id, two underscores, tool name.
- Each person sees only the tools they already have access to.
- A key for a virtual server works at that address only. Deleting it stops its agents; nobody loses access to any server.

## Workspaces

- Choose a team, a source-control connection and repositories, optionally a branch.
- Choose what agents may do: read only, change files, make commits, push (push needs commits and a connection).
- A workspace stops when idle and starts again on the next call. Deleting it removes every change not pushed.
- Team managers make workspaces, where workspaces are switched on for the organization.

**In ForgeSphere:** documentation at `/docs/resources/mcp-config/virtual-servers`; the page itself opens from there with Open in platform.

**Related topics:** MCP Access (`mcp-access-overview`), Grants: who may use what (`mcp-access-grants`)