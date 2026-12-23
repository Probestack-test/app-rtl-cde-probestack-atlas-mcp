# MCP Config: Company sign-in providers

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/company-sign-in`*

Your company’s own sign-in, which says who your people are, and the places your agents run. MCP sign-in takes their word and nobody else’s.

## Overview

Your company’s own sign-in, which says who your people are, and the places your agents run. MCP sign-in takes their word and nobody else’s.

Organizations that already run their own sign-in want their people and workloads to use it with MCP servers, without a second account.

> **Who can use this page:** For organization administrators. A platform administrator other than the person who set a provider up approves it before it gives anyone access.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Sign-in provider | What your organization calls it. |
| Issuer | Exactly as the provider writes it in its tokens, a slash at the end included. |
| Address of its public keys (JWK Set) | New keys published there are used without changing anything here. |
| Scopes and audience | Left empty: every scope MCP sign-in offers, and the address of MCP sign-in. |
| Status | Needs no approval, Waiting for approval, or approved. |

## Step-by-step guide

1. Open Config, then Company sign-in providers.
2. Add the provider’s issuer and the address of its public keys. Nothing secret is asked for.
3. Wait for a platform administrator to approve it; providers waiting are listed for them on the same page.

## Checks and troubleshooting

- Changing a provider takes its approval away until it is approved again.
- Removing it means MCP sign-in no longer takes its word.