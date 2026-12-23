# Audit, usage and changes

MCP Access records every call (who, through which agent, which tool, how it ended) and every change to access. What a server sends back is never recorded; arguments only when the owner keeps them, masked.

## Where to look

| Page | Shows |
| --- | --- |
| A server’s Usage and audit | Who used what, through which agent, and how it ended. |
| My calls | Your own calls, made yourself or through your agents, per agent and one by one. |
| Server activity | The calls one server received. |
| Changes | Every change made in MCP Access, newest first: who, from where, and the record before and after. |
| Audit logs | Operational audit messages across ForgeSphere, for investigations. |

## What is and is not kept

- Answers from servers are never recorded.
- Arguments are kept only while the server’s owner chooses to keep them, and masked.
- Quarantine keeps masked copies of stopped requests and answers for 30 days, for administrators to investigate.

**In ForgeSphere:** documentation at `/docs/resources/mcp-services/activity`; the page itself opens from there with Open in platform.

**Related topics:** MCP dashboard and estimated cost (`mcp-access-dashboard`), Security posture, alerts and request checks (`mcp-access-security`), Audit logs and activity (`audit-and-activity`)