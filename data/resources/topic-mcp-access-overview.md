# MCP Access

MCP Access stands between AI agents and MCP servers. Every call an agent makes is checked against the access of the person (or workload) it acts for, held for approval when the tool is risky, limited when it is too frequent, and recorded.

## Why it exists

An agent can call any MCP server it has an address for. Without a control point it would use a shared key, get more access than its user and leave no trace. MCP Access gives each agent its own identity, never more access than the person behind it, and a record of each call.

## How a call goes through

1. The agent calls the server’s MCP Access address with its own key, or with a token from signing in.
2. MCP Access works out who the agent acts for and checks suspensions, blocks, the grants on that server and tool, and the limits.
3. A call to a destructive or high-risk tool waits for a second person to approve it.
4. An allowed call is forwarded to the server, built in ForgeSphere or an approved third-party server, and the answer is checked on the way back.
5. The call is recorded: who, through which agent, which tool, and how it ended.

## Its parts

| Part | What it does |
| --- | --- |
| Services | Every MCP server agents can reach, with who may use it, connected agents and usage. |
| Grants | Who may use which tools, resources and prompts of a server, per environment. |
| Agent keys and sign-in | Each agent connects with a key of its own or by signing in from the browser. |
| Controls | Suspensions, blocks and limits that win over any grant. |
| Approvals | Access requests, third-party server approvals and approvals of risky calls. |
| Audit and dashboard | Every call and every change recorded; usage, refusals, latency and estimated cost. |
| Gallery | Ready-made and public third-party servers to add. |
| Virtual servers and workspaces | One address for tools of many servers; team repositories offered as a server. |

**In ForgeSphere:** documentation at `/docs/resources/mcp-services`; the page itself opens from there with Open in platform.

**Related topics:** MCP in ForgeSphere (`mcp-overview`), Grants: who may use what (`mcp-access-grants`), Agent keys and connecting an agent (`mcp-access-agent-keys`), Approvals in MCP Access (`mcp-access-approvals`), Audit, usage and changes (`mcp-access-audit`), MCP Gallery and catalog (`mcp-gallery`)