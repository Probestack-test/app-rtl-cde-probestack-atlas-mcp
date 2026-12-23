# Controls: suspensions, blocks and limits

Organization administrators can stop or cap access at once, whatever was granted: suspend, block, set limits and offboard people who left. Each change needs a reason and is recorded.

## The controls

| Control | Effect |
| --- | --- |
| Suspension | Stops every call of the organization, a server, a person or an agent on its next call; lifting it restores access as it was. |
| Block | Keeps a person, role or agent from some tools, resources or prompts. A block always wins over a grant. |
| Limit | Caps calls a minute or a day for an agent, a server or the organization, beside each grant’s own quota. |
| Someone left | Offboards a person: every agent key of theirs stops on its next call, on every server. Their grants stay until revoked. |

## Good to know

- Changes hold from the next call.
- With nothing listed, access is as the grants give it.
- Only organization administrators can use Controls.

**In ForgeSphere:** documentation at `/docs/resources/mcp-config/controls`; the page itself opens from there with Open in platform.

**Related topics:** Grants: who may use what (`mcp-access-grants`), Security posture, alerts and request checks (`mcp-access-security`)