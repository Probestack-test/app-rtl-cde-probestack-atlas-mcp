# MCP Config: Sign-in from agents

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/sign-in`*

Which agents may sign in from a browser, with no key, and what was changed. People still sign in themselves and allow each agent.

## Overview

Which agents may sign in from a browser, with no key, and what was changed. People still sign in themselves and allow each agent.

Signing in from the agent avoids copying keys around, but only clients your organization trusts should be let in.

> **Who can use this page:** For organization administrators; MCP sign-in refuses anyone else.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Clients that register themselves | Dynamic Client Registration: allowed or not, or the default. |
| Clients known by their address | Client ID Metadata Documents: allowed or not, or only the verified clients listed, one address per line. |
| Recent changes | Settings changed, sessions ended and consents withdrawn, newest first. |

## Step-by-step guide

1. Open Config, then Sign-in from agents.
2. Choose whether clients may register themselves and whether clients known by their address are let in.
3. List the verified client addresses if you allow only those.
4. Save; the change is recorded and holds from the next sign-in.

## Checks and troubleshooting

- If MCP sign-in does not offer a way, no client can use it, whatever is chosen here.
- Sign-in sessions are shown only on the deployed ForgeSphere; a copy running on your own machine cannot read them.