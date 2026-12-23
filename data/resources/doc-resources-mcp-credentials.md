# MCP: credentials

*ForgeSphere documentation · MCP · `/docs/resources/mcp/credentials`*

A server’s Credentials page, per environment: the access keys clients use, the runtime identity the deployed server uses, the credential for the API it calls, and the microservice credentials it signs in with.

## Overview

A server’s Credentials page, per environment: the access keys clients use, the runtime identity the deployed server uses, the credential for the API it calls, and the microservice credentials it signs in with.

When Step 7 says keys are made in ForgeSphere, or the credential comes from ForgeSphere, this is where they are kept. Changes apply within seconds, with no redeploy.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Access keys | Keys MCP clients send to the server. Create one with a name, such as Claude Desktop; show it again at any time; rotate it (the old value stops within a few seconds) or revoke it. |
| Runtime identity | What the deployed server uses to fetch its access keys and upstream credential from ForgeSphere. Deployments from ForgeSphere use it automatically; elsewhere set FORGESPHERE_CREDENTIALS_URL, FORGESPHERE_RUNTIME_CLIENT_ID and FORGESPHERE_RUNTIME_CLIENT_SECRET. |
| Upstream credential | Found by ForgeSphere from the API the server was made from: the Apigee app allowed to call the proxy, or the client of the generated microservice. Its value is given to the running server only and never shown. |
| Microservice credentials | What the server signs in to ForgeSphere microservices with, in this environment. |

## Step-by-step guide

1. Open the MCP server and choose Credentials.
2. Choose the environment.
3. Issue the runtime identity if the environment has none yet.
4. Create an access key for each client and copy it to the client.
5. Rotate or revoke keys as people and clients change.

## Checks and troubleshooting

- Rotating the runtime secret stops the old one at once. A deployed server keeps its last credentials for about a minute, then refuses access keys until it runs with the new secret: deploy it again, or update the secret where you run it.
- If no upstream credential is found, the deployment supplies it as UPSTREAM_* settings.
- A server that belongs to no application has no credentials page.

## Related guides

- MCP: Generation & Deployment (`/docs/resources/mcp/development#security`)