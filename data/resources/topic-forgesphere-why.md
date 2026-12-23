# Why ForgeSphere exists

APIs and MCP servers are usually built with a dozen disconnected tools, and agents now call them directly. ForgeSphere exists so that every interface follows one governed path, with its evidence in one place, and so that agents get the same controls people do.

## The situation it was made for

In most organisations a contract lives in one tool, code in another, reviews in a third and deployments in a fourth. Nobody can answer quickly whether an API’s contract was approved, which version is live or who changed it.

At the same time, AI agents have started to call APIs through MCP servers. Without care, an agent ends up with a shared key, more access than the person behind it, and no record of what it did.

## The idea

- Contract first: agree the interface, test it with a mock and approve it before implementation starts.
- One workflow per resource type, the same for every team, configured once by the platform team.
- Evidence over status: each step records the run, review or delivery result it is based on, so a ticked box is never mistaken for a passed check.
- Agents as first-class callers: every agent call goes through MCP Access, checked against the access of the person it acts for, and recorded.

**In ForgeSphere:** documentation at `/docs`; the page itself opens from there with Open in platform.

**Related topics:** What ForgeSphere is (`forgesphere-overview`), Problems ForgeSphere solves (`forgesphere-problems`)