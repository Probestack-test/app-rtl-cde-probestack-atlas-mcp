# Review a third-party MCP server

*ForgeSphere documentation · Approvals · `/docs/management/approvals/third-party-mcp/server`*

One third-party server as it was sent: its address, what is sent with every call, who runs it, its data sensitivity, the credential it needs, and its history.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Address and Sent with every call | The https address and the part after “?”. Approving the server approves it as written; no caller can change it. |
| Data sensitivity | Public, Internal, Confidential or Restricted. It decides how answers are checked. |
| Credential it needs | None, API key or OAuth. A credential is set up in each environment on its page in MCP Services; until then calls to it are refused. |
| Decisions | Approve, Reject, Suspend or Restore, each with a note for the history. |

## Step-by-step guide

1. Open the server from Third-party MCP servers.
2. Check the details and the data and credential section.
3. Approve it for a number of days, or reject it with a reason.
4. Later, suspend it to stop every call at once, or restore it.

## Checks and troubleshooting

- Once approved, it is live in the environments it was approved for, but nobody can call it until they are given access.
- Agents never call the server directly: they connect to MCP Access, which checks every call first.

## Related guides

- MCP Services (`/docs/resources/mcp-services`)