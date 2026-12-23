# MCP: distribution

*ForgeSphere documentation · MCP · `/docs/resources/mcp/distribute`*

Build a registry manifest from saved MCP settings and review package publishing.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Submit to MCP Registry | Build and download server.json using the saved version, transport, repository, and endpoint. |
| Publish the package | Preview only; package publishing is not available yet. |

## Step-by-step guide

1. Choose Submit to MCP Registry.
2. Save the server development settings if the manifest cannot be built.
3. Download and inspect server.json.
4. Complete namespace ownership proof and submission using the official publisher CLI outside ForgeSphere.

## Checks and troubleshooting

- Downloading a manifest does not submit it.
- ForgeSphere does not yet publish packages to npm, PyPI, or Maven Central.