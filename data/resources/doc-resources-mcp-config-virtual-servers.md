# MCP Config: Virtual servers

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/virtual-servers`*

One address that offers tools of several MCP servers: tools you choose, or those of every server of the organization. It gives nobody access: each person sees only the tools they already have.

## Overview

One address that offers tools of several MCP servers: tools you choose, or those of every server of the organization. It gives nobody access: each person sees only the tools they already have.

An agent set up with one address is simpler to manage than one set up with ten.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Name, description, application | How the virtual server is known. |
| Chosen tools | Tools you pick from several servers, each under the name you give it. |
| Every server of the organization | The tools of all its servers, each named <server id>__<tool>; servers added later are included. Only organization administrators can offer this. |
| Let agents find and call tools | Lets agents discover and call the tools at this address. |

## Step-by-step guide

1. Open Config, then Virtual servers, and create one.
2. Choose tools from several servers, or every server of the organization.
3. Copy the address to connect to, or open its Connect page.

## Checks and troubleshooting

- Deleting a virtual server stops the agents connected to it; nobody loses access to any server.

## Related guides

- Connect an agent to a virtual server (`/docs/resources/mcp-config/virtual-servers/connect`)