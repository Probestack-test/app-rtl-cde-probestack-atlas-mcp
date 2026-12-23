# MCP Config: Alerts

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/alerts`*

Whether MCP Access raises alerts on unusual calls, where it sends them, its rules, and the latest alerts of your organization.

## Overview

Whether MCP Access raises alerts on unusual calls, where it sends them, its rules, and the latest alerts of your organization.

Repeated refusals or bursts of calls are often the first sign of a misconfigured or misbehaving agent.

> **Who can use this page:** For organization administrators; MCP Access refuses anyone else.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Where alerts go | Whether alerts are on and the webhook they are sent to. The operator of MCP Access sets these. |
| Alert rules | Refused again and again, Burst of calls, Limit used up, Suspended caller still calling, Gateway credential failed, Audit backlog. Each is judged on every audited call; a rule with threshold 0 is off. |
| Latest alerts | Newest first, with the server, the caller and what happened. |

## Step-by-step guide

1. Open Config, then Alerts.
2. Check that alerts are on and where they go.
3. Read the rules and the latest alerts; follow a caller or server to its activity.

## Checks and troubleshooting

- Only recent alerts are kept: the list starts again when MCP Access restarts.
- Every alert is sent, however often the same cause repeats.

## Not possible yet

- Alert rules and the webhook cannot be changed from this page.