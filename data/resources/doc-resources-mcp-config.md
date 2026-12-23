# MCP Config

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config`*

Config explains how agents reach MCP servers and what they are let in with, and opens the pages for your own agents and accounts, your organization and, for platform administrators, every organization.

## Overview

Config explains how agents reach MCP servers and what they are let in with, and opens the pages for your own agents and accounts, your organization and, for platform administrators, every organization.

Most teams need nothing here: an agent gets its key on the server’s own page. Config is for the settings that apply to many servers at once, such as sign-in from agents, limits, alerts and trusted sign-in providers.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Two ways an agent is let in | A key of its own, made on the server’s page with Connect an agent (Claude Code, Codex, Cursor, VS Code); or a sign-in token issued by a trusted identity provider to a registered client application (backends, and agents that sign in themselves). Either way the agent does only what its person was given, and every call is recorded. |
| Where agents connect | Each server has its own address in each environment, over Streamable HTTP. The last part is the server’s id. |
| Virtual servers | One address that offers tools of several servers. |
| Your agents and accounts | Agents you allowed, and your third-party accounts. |
| Your organization | Controls, Security posture, Alerts, Quarantine, Changes; and, where sign-in from agents is on, Sign-in from agents, Agents of the organization, Company sign-in providers, Roles from company groups and People who signed in. |
| Every organization | Platform administrators only: Customer sign-in organizations and Records with no organization. |
| Trusted identity providers | Whose sign-in tokens are accepted. They are set where MCP Access is deployed and cannot be changed here. |
| Client applications | The applications that may call with a token, by the client id in it. Organization administrators register a client for chosen environments, or revoke it, which stops everybody who calls through it. |

## Step-by-step guide

1. Open Config.
2. Read Two ways an agent is let in to choose between a key and sign-in.
3. Open the page you need from the cards: your own, your organization’s or every organization’s.

## Checks and troubleshooting

- Cards for administrators are shown only to them; MCP Access checks again on every page.
- Client secrets stay with the identity provider and are never shown or stored here.
- Until a client application is registered, calls with a sign-in token are refused; agents with a key of their own are not affected.

## Related guides

- Controls (`/docs/resources/mcp-config/controls`)
- Sign-in from agents (`/docs/resources/mcp-config/sign-in`)