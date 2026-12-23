# Sign-in from agents

Instead of a key, an agent can sign in: it opens your browser, you sign in and allow it, and it then acts with your ForgeSphere access and nothing more. Organizations choose which client applications may sign in and can use their own company sign-in.

## For a person

1. Once, connect your ForgeSphere account on Connect your ForgeSphere account.
2. Add the server’s address to your agent (Add to your agent gives the lines or a one-click link where the agent offers one).
3. Start the agent and sign in in the browser it opens; allow it.
4. See and change what each agent may use under Agents you allowed, and withdraw it at any time.

## For an organization

- Sign-in from agents chooses whether clients may register themselves and whether clients known by their address are let in, or only verified ones.
- Company sign-in providers let people and workloads use the organization’s own sign-in.
- Roles from company groups give MCP roles by group membership.
- People who signed in lists who has sessions open, with a way to end them.
- Customer sign-in organizations let a customer’s people sign in with their company login without a ForgeSphere account.

## Good to know

- An agent never gets more than your own access.
- Disconnecting your account ends your agents’ sessions at once; tokens already handed out keep working for a few minutes.
- Where sign-in is not switched on, use a key.

**In ForgeSphere:** documentation at `/docs/resources/mcp-config/sign-in`; the page itself opens from there with Open in platform.

**Related topics:** Agent keys and connecting an agent (`mcp-access-agent-keys`), MCP Access (`mcp-access-overview`)