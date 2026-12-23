# MCP Services: server security posture

*ForgeSphere documentation · MCP Access · `/docs/resources/mcp-services/security`*

Which protections are on for one server, which are off or only partly on, and where to switch each on.

## Overview

Which protections are on for one server, which are off or only partly on, and where to switch each on.

A server is only as safe as the protections switched on for it. The posture gives a score and the reasons for it, so you know what to fix first.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Protections | Request checks, personal data and prompt injection in answers, answer caps, rate limits, approvals, stored arguments, direct access, private network, and re-approval of changed tools. Each is On, Partly on, Off or Does not apply. |
| Why this score | The points each protection adds. |

## Step-by-step guide

1. Open the server and choose More, then Security posture.
2. Read the protections that are off or partly on.
3. Follow each one to the setting that switches it on.

## Checks and troubleshooting

- The posture is worked out from the settings in force, so switching one on changes it at once.
- For a third-party server, protections that apply only to servers built in ForgeSphere are marked as not applying.

## Related guides

- Organization security posture (`/docs/resources/mcp-config/security`)