# Who does what in MCP Access

MCP Access is used by the people who connect agents, the owners of MCP servers, application owners, organization administrators and the owners of agents that run with no person. Each has a part of their own: using servers through agents, giving and reviewing access, deciding on third-party servers, and setting up what the whole organization shares.

## Who uses it

| Who | What they do in MCP Access |
| --- | --- |
| People who use agents | Connect an agent with a key of its own or by signing in; ask for access to a server they need with Ask for access; see their own calls, made themselves or through their agents, under My calls. |
| Owners of an MCP server | See on the server’s page who can do what in each environment, and change it; ask in an access review, by a date, whether each person and agent should keep access; choose whether the arguments of calls are kept, always masked; set the unit costs that estimates use. |
| Application owners | Decide on third-party MCP servers for their application, and, like organization administrators, record what a server’s shared credential allows. |
| Organization administrators | Decide on third-party servers on an application owner’s behalf; after approval, set up the sign-in or the organization’s key of a Gallery server; hide Gallery cards; register or revoke the client applications that may call with a token; offer a virtual server of every server of the organization. |
| Owners of an agent of the organization | Answer for what a scheduled job or another agent with no person does; its calls still have an identity, an owner and limits. |
| A second person | Approves a single call to a destructive or high-risk tool before it runs; the approval covers that exact call once. |
| Owners and administrators | Follow on the MCP dashboard whether agents are working, being refused or slowing down, and which people, agents and tools are behind the figures. |

## Good to know

- An agent never gets more access than the person it acts for, and can be limited to less.
- Nobody approves their own third-party server request, except an organization administrator, and that is recorded as their own request.
- Revoking someone’s access ends it at once for them and for every agent they connected.

**In ForgeSphere:** documentation at `/docs/resources/mcp-services`; the page itself opens from there with Open in platform.

**Related topics:** MCP Access (`mcp-access-overview`), Grants: who may use what (`mcp-access-grants`), Approvals in MCP Access (`mcp-access-approvals`), Third-party MCP servers (`mcp-access-third-party`), Audit, usage and changes (`mcp-access-audit`), MCP dashboard and estimated cost (`mcp-access-dashboard`), Who uses ProbeStack and what each of them gets (`who-uses-probestack`)