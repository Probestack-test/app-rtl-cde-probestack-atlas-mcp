# MCP Config: Roles from company groups

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-config/role-mappings`*

Which MCP roles people get for the groups your company sign-in puts them in. Somebody who leaves a group loses its roles too.

## Overview

Which MCP roles people get for the groups your company sign-in puts them in. Somebody who leaves a group loses its roles too.

Giving access by group, not by person, keeps it right as people join, move and leave.

> **Who can use this page:** For organization administrators.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Group or role of the company | Exactly as your company sign-in writes it, capital letters included. |
| MCP roles it gives | Such as mcp.reader, mcp.editor. |

## Step-by-step guide

1. Open Config, then Roles from company groups.
2. Add a group and the MCP roles it gives, and save.
3. Give or block access by those roles on each server.

## Checks and troubleshooting

- A role gives nothing by itself: you name it where you give or block access to a server.
- Changes count from each person’s next access token.
- If someone changed the list at the same time, nothing is saved; look at it again and repeat your change.