# MCP dashboard and estimated cost

The MCP dashboard shows how MCP servers are used: calls allowed, denied and failed, latency, people, agents, clients and tools, and why calls were refused. The cost view estimates what calls cost by server, person, day or tool.

## Reading the dashboard

1. Choose a service, or all services, and the time window.
2. Read the totals, then click any figure or slice for the calls behind it.
3. Use Why calls were refused to find access that is missing or blocked.

## Estimated cost

No source of actual cost is connected, so ForgeSphere estimates it from the calls answered, the seconds they took and the megabytes that crossed, using unit costs shown with the estimate.

## Good to know

- Figures cover only servers you can read.
- A new server shows nothing until agents use it.

**In ForgeSphere:** documentation at `/docs/resources/mcp-dashboard`; the page itself opens from there with Open in platform.

**Related topics:** Audit, usage and changes (`mcp-access-audit`), MCP Access (`mcp-access-overview`)