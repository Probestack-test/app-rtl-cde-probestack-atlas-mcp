# Audit logs

*ForgeSphere documentation · Audit Logs · `/docs/management/audit-logs`*

Search operational audit messages and inspect the available event evidence for an investigation.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Search | Find matching log messages. |
| Auto refresh | Off, every 30 seconds, or every minute. |
| Event details | Inspect the returned event context and timestamps. |

## Step-by-step guide

1. Open Audit Logs with audit-read access.
2. Set the available filters and search for a relevant message.
3. Inspect the matching event and correlate it with the resource or operation.
4. Enable auto refresh while investigating live activity, then disable it when finished.

## Checks and troubleshooting

- Check the selected filters before concluding an event is missing.
- Allow for the refresh interval when viewing new activity.
- Audit messages describe recorded events; confirm delivery status in the corresponding execution history.