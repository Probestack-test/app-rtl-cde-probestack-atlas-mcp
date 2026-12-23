# MCP Services: one server

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services/server`*

A server’s page shows everything about one MCP server in one environment: where it runs, who may use it, the agents connected to it, what its tools do and every call it received.

## Overview

A server’s page shows everything about one MCP server in one environment: where it runs, who may use it, the agents connected to it, what its tools do and every call it received.

Access to an MCP server is given per environment and per tool. Keeping the server’s environments, access, agents and audit on one page lets the owner see at a glance who can do what, and change it without hunting through settings.

## Sections of the page

| Option | Purpose and usage |
| --- | --- |
| Overview | Live in, people with access, connected agents and the latest figures: allowed, denied and usual time. Server identity shows its name, the id agents use, who made it, its version and where it is deployed. |
| Where it runs | Each environment and its address. Agents use the address of the environment they work in. |
| Who may use it | Grants: who may use which tools, resources and prompts, with conditions, who gave them and their status (Active, Starts later, Ended, Revoked). Give access or revoke it here. |
| Access reviews | The owner asks, by a date, whether each person and agent with access should keep it. Access that is not confirmed by then ends on that date. |
| Check access | What a person, a connected agent or a sign-in token may do here, tool by tool, and whether one call would go through. Nothing is called. |
| Connected agents | Each agent connected with a key of its own, and agents allowed through sign-in. Replace or revoke one key without touching the others. |
| What its tools do | Each tool’s class: Read, Change, Delete or overwrite, or High risk. A tool nobody classified counts as a change. |
| Tools waiting for approval | Third-party servers only: new tools, and tools listed differently from what was approved, are held until approved. |
| Connections it uses | Servers built in ForgeSphere only: give it a connection your organization already set up instead of a credential of its own. |
| Usage and audit | Who used what, through which agent, and how it ended. What came back is never recorded; what was sent only while the owner keeps arguments, masked. |
| Its approval, Accounts and Settings | Third-party servers only: what was checked before approval and until when it holds; whose account its calls use; whether it is on in this environment, the credential sent to it and how its answers are checked. |
| Request and answer checks | Servers built in ForgeSphere only: whether requests carrying a secret are warned about, refused or kept in quarantine, and how personal data and text written to steer the model are handled in answers. |

## Step-by-step guide

1. Open the server from MCP Services and choose the environment at the top.
2. If it is not live there yet, choose Go live. You confirm the id agents use, the environment and the deployed address, and can choose what you may use yourself.
3. Under Who may use it, choose Give access. Pick a person, an MCP role from sign-in tokens, or a person or workload by id; then choose Nothing for now, Every tool, Everything, or Only some; optionally add a daily call limit and a start and end date.
4. Classify each tool under What its tools do, so agents limited to read tools can use the tools that only read.
5. Use Check access to confirm what someone may do before they try.
6. Use Roles and tools at the top for the full matrix of who may call what, and More for Security posture and Estimated cost.

## Open a section directly

The server page opens on a section given in its address: ?tab=access, ?tab=usage or ?tab=settings, and ?environment= for the environment. The Docs link of the page keeps these values, so Open in platform returns to the same section.

## Checks and troubleshooting

- Only people given access can use the server, themselves or through an agent. Calls their access covers go through without asking anyone.
- A block or suspension under Config, Controls wins over any grant.
- If Check access says Not known yet, MCP Access has not seen the server list its tools yet: check one call by the tool’s name.
- Revoking access ends it at once for the person and for every agent they connected.

## Related guides

- Roles and tools (`/docs/resources/mcp-services/roles`)
- Server activity (`/docs/resources/mcp-services/activity`)
- Server security posture (`/docs/resources/mcp-services/security`)
- Connect an agent to a server (`/docs/resources/mcp-services/connect`)