# Approvals in MCP Access

Three kinds of approval: access requests from people who need a server, third-party servers before anyone can use them, and single calls to destructive or high-risk tools before they run.

## Access requests

- Ask from the server with Ask for access: what you need, why, and optionally dates.
- The decider approves, gives less, or declines; every decision is recorded.
- An open request lapses if nobody decides in time.

## MCP call approvals

- Calls to destructive or high-risk tools wait in Approvals, MCP calls, with who sent them, through which agent and with what arguments.
- An approval covers that exact call once, if it is sent again within the time shown. Nothing runs by itself.
- After a denial the person can send the call again, which asks for a new approval.

## Third-party servers

See the third-party servers topic: the application owner, or an organization administrator, reviews who runs the server, its address, data sensitivity and credential before any agent can reach it.

**In ForgeSphere:** documentation at `/docs/management/approvals/mcp-calls`; the page itself opens from there with Open in platform.

**Related topics:** Third-party MCP servers (`mcp-access-third-party`), The approvals hub (`approvals-hub`), Grants: who may use what (`mcp-access-grants`)