# MCP Config: Quarantine

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/quarantine`*

Masked copies of requests and answers the checks stopped, kept for 30 days.

## Overview

Masked copies of requests and answers the checks stopped, kept for 30 days.

When a check stops a request that carried a secret, or an answer with personal data, someone has to see what was stopped to fix its cause.

> **Who can use this page:** For organization administrators; MCP Access refuses anyone else. The copies may contain personal data.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| What was stopped, Server, Person, Kept for | The columns of the list. |
| Include the ones already seen | Lists copies already marked as seen. |
| Mark as seen | Records what you found. |

## Step-by-step guide

1. Open Config, then Quarantine.
2. Open an entry to read its masked copy.
3. Mark it as seen, with what you found.

## Checks and troubleshooting

- Nothing is kept when no server is set to quarantine, or the checks stopped nothing.
- A copy is deleted 30 days after it was kept.

## Not possible yet

- Nothing can be released from quarantine.