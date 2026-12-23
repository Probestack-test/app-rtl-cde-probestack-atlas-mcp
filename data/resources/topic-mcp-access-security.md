# Security posture, alerts and request checks

MCP Access shows which protections are on for the organization and each server, raises alerts on unusual calls, checks requests for secrets and answers for personal data and text written to steer the model, and quarantines what it stops.

## Pages

| Page | Use it to |
| --- | --- |
| Security posture | See a score and its reasons: which protections are on, off or partly on, and where to switch each on. |
| Alerts | Decide whether unusual calls raise alerts, where they go, the rules, and see recent alerts. |
| Request and answer checks | For servers built in ForgeSphere: warn about, refuse or quarantine requests carrying a secret, and handle personal data and steering text in answers. |
| Quarantine | Read masked copies of what the checks stopped, kept for 30 days, and mark them as seen. |

## Good to know

- Repeated refusals or bursts of calls are often the first sign of a misconfigured agent.
- Nothing can be released from quarantine yet.

**In ForgeSphere:** documentation at `/docs/resources/mcp-config/security`; the page itself opens from there with Open in platform.

**Related topics:** Controls: suspensions, blocks and limits (`mcp-access-controls`), Audit, usage and changes (`mcp-access-audit`)