# Third-party MCP servers

A third-party MCP server runs outside your organization and may see your data, so it is approved before any agent can reach it through MCP Access, and approval runs out on a date.

## Adding one

1. In MCP Services choose Add server, then Third-party by address, or pick a public server in the Gallery.
2. Fill in its https address, who runs it, the responsible person, its data sensitivity, the credential it needs and the environments it may be used in.
3. It is sent for approval; nobody can use it until it is approved.
4. After approval set up its credential, and connect your own account where its calls act as each person.

## The approval

- The application owner decides, or an organization administrator on their behalf. You cannot approve your own request, except as an organization administrator, which is recorded as such.
- Approval runs out on the date given; data sensitivity sets the most days allowed.
- Changing the address, data sensitivity, credential or environments sends it for approval again.
- New tools, and tools listed differently from what was approved, are held until approved.

**In ForgeSphere:** documentation at `/docs/management/approvals/third-party-mcp`; the page itself opens from there with Open in platform.

**Related topics:** MCP Gallery and catalog (`mcp-gallery`), Approvals in MCP Access (`mcp-access-approvals`), MCP Access (`mcp-access-overview`)