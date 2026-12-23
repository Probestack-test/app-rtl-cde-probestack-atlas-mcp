# MCP Services

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services`*

Services lists the MCP servers that agents reach through MCP Access: servers built in ForgeSphere once they are deployed, and third-party servers once they are approved. Every call is checked before it reaches a server.

## Overview

Services lists the MCP servers that agents reach through MCP Access: servers built in ForgeSphere once they are deployed, and third-party servers once they are approved. Every call is checked before it reaches a server.

An agent such as Claude Code or Cursor can call any MCP server it is given an address for. MCP Access stands between the agent and the server, so each call is checked against what the person behind the agent was given, and recorded. Services is where you see every server that is reachable this way, add new ones and open each one to manage who may use it.

## From a server to a checked call

*Figure: From a server to a checked call*
- Add a server: Build one in the MCP Builder, pick one in the Gallery, or add a third-party server by its https address.
- Go live or get it approved: A server built in ForgeSphere goes live in an environment. A third-party server is approved first.
- Give access: People, MCP roles or workloads get the tools, resources and prompts they may use.
- Connect an agent: Each agent gets a key of its own, or signs in from a browser.
- Every call is checked: MCP Access allows, refuses or holds each call for approval, and records it.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Server | The server’s name and the id agents use. |
| Status | Live, Not live yet, Turned off, Needs its credential, Awaiting approval, Approval ran out, Not approved here, or Suspended, for the environment chosen at the top. |
| Agents connect to | The MCP Access address of the server in that environment. It shows Not reachable yet while the server is not live there. |
| Application | The application the server belongs to. |
| Forwards to | Where MCP Access sends allowed calls: the deployed server or the third-party address. |
| Answers are checked for | Which checks run on what the server sends back, such as personal data. |
| Add server | From Gallery (ready-made and public third-party servers), Third-party by address (sent for approval), Build a new one (opens the MCP Builder), and New workspace while workspaces are switched on for your organization. |
| Connect an agent | Opens the page with the exact setup lines for each agent. |

## Step-by-step guide

1. Open MCP Services and choose the environment at the top.
2. Search by name, id, address or application to find a server.
3. Open a server to manage it, or right-click its row for quick actions: Go live, Open in MCP Builder, Connect an agent, Who may use it, Activity, Approval and history, and Copy the address agents use.
4. To add a server, choose Add server and one of its options.
5. For a third-party server, fill in its address, who runs it, the responsible person, its data sensitivity, the credential it needs and the environments it may be used in. It is sent for approval; nobody can use it until it is approved.

## Checks and troubleshooting

- A server built in ForgeSphere appears here only once it is deployed. If it is missing, finish Generation & Deployment in the Builder first.
- A status of Needs its credential means calls are refused until the credential is set up under the server’s Accounts or Settings.
- Changing a third-party server’s address, data sensitivity, credential or environments sends it for approval again.
- You only see servers of applications you can read.

## Related guides

- One server (`/docs/resources/mcp-services/server`)
- Gallery (`/docs/resources/mcp-gallery`)
- Third-party MCP server approvals (`/docs/management/approvals/third-party-mcp`)
- Connect an agent (`/docs/resources/mcp-install`)