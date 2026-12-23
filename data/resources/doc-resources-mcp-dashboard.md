# MCP Dashboard

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-dashboard`*

The Dashboard shows how MCP servers are being used: volume, outcomes, latency, and who is behind it, for every server you can read.

## Overview

The Dashboard shows how MCP servers are being used: volume, outcomes, latency, and who is behind it, for every server you can read.

Owners and administrators need to see quickly whether agents are working, being refused, or slowing down, and which people, agents and tools are behind the figures.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Service and Time window | Narrow the figures to one server and a period. |
| Totals | Allowed, denied and failed calls, latency p95, people, agents and the number of tools used. |
| Calls over time and Outcomes | Click a slice for the calls behind it. |
| MCP clients | Claude, Cursor, Codex and the rest, by calls made through them. |
| Latency by tool | Average and 95th-percentile time of the most called tools. |
| Top lists | Most called tools, most read resources, most used prompts, busiest agents, most active people, busiest services and why calls were refused. |
| Estimated cost | Opens the estimate of what calls cost. |
| Overview and My calls | The two views of the page, chosen at the top right. |

## Step-by-step guide

1. Open Dashboard.
2. Choose a service, or All services, and the time window.
3. Read the totals, then click any figure or slice to see the calls behind it.
4. Use Why calls were refused to find access that is missing or blocked.

## Checks and troubleshooting

- The figures cover only servers you can read.
- A list fills in as calls are made; a new server shows nothing until agents use it.

## Related guides

- My calls (`/docs/resources/mcp-dashboard?view=my-calls`)
- Estimated cost (`/docs/resources/mcp-dashboard/cost`)