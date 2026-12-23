# MCP Config: Agents of the organization

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/agents`*

Agents that act as themselves, with no person signed in, such as a scheduled job. Each proves who it is with its own key, for the servers named, within the limits set here.

## Overview

Agents that act as themselves, with no person signed in, such as a scheduled job. Each proves who it is with its own key, for the servers named, within the limits set here.

A nightly job has no person to sign in for it, but its calls still need an identity, an owner and limits.

> **Who can use this page:** For organization administrators; MCP sign-in refuses anyone else.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Name, owner, team, workflow | Left empty, you own it. The owner answers for what it does. |
| MCP servers it may call | One address per line. |
| Its keys | Public keys given here (a JWK Set, 1 to 10 keys, with the signing algorithm), or read from an https address. The private key stays where the agent runs. |
| Tokens an hour and Works until | Optional limits. Left empty, it works until it is turned off. |

## Step-by-step guide

1. Open Config, then Agents of the organization.
2. Choose Add an agent of the organization and fill in its name, owner and servers.
3. Give its public keys, or the https address where they are published.
4. Set limits if needed and save. Turn it off at any time.

## Checks and troubleshooting

- A file or text with a private key is refused and not kept.
- New keys published at the https address are used without changing anything here.
- Its access to tools still comes from grants on each server; an unattended agent starts with read tools only.