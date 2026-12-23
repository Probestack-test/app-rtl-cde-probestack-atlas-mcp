# Migration overview

*ForgeSphere documentation · Migration · `/docs/migration`*

Bring existing assets into ForgeSphere with source discovery, assessment, ownership mapping, and traceable migration progress.

## Choose a migration path

Migration starts with an existing asset, while resource onboarding starts a resource lifecycle. Choose the path that matches the asset you already have and verify which capabilities are enabled.

*Figure: From existing services to ForgeSphere services*
- Existing services (GitHub, GitLab, Bitbucket, Apigee proxies)
- Detect: The services that already exist are found. (leaves: Services detected)
- Governance rules: Your own rules, applied to every service.
- Standards: Enterprise and compliance standards.
- Assess: Every selected service is scanned. (leaves: Findings recorded)
- Enhance: Improvements that can be fixed automatically are. (leaves: Source improved)
- Review in the IDE: The branch and changed files are checked. (leaves: Source reviewed)
- Register: Each service becomes a ForgeSphere resource. (leaves: Service registered)
- ForgeSphere service (Under the project application, Checked against your rules, Traceable history)

## Current migration availability

| Asset type | Current application state |
| --- | --- |
| Microservice | Available: discovery, assessment, enhancements, IDE, and migration registration. |
| Proxy | Available: dedicated Apigee discovery and migration workflow. |
| Shared Flow | Dedicated migration entry is marked Soon. |
| MCP | Migration is marked Soon; creating a new MCP server is a separate supported lifecycle. |
| Kong Service | Available: Kong Konnect discovery, resource mapping, OpenAPI, CI/CD, bundles, review, and finalization. |

> **Preview is not an enabled capability:** Some planned entries allow navigation into a shell. Their presence does not mean that discovery or migration is available for that asset type.

## Select a source connection

1. For repository-based migration, choose GitHub, GitLab, or Bitbucket on the landing page.
2. Select an existing connection, or use source-control configuration to add the required connection.
3. Choose the asset type you want to migrate.
4. Verify the connection inside the workflow before running discovery.

> **Apigee discovery uses its own context:** Proxy migration starts by selecting its Apigee source profile, organization, and environment. The repository connection on the landing page is not a substitute for that runtime context.

- Open source-control configuration (`/config/scm`)

## Start with a guide

- Microservice migration (`/docs/migration/microservice`): Discover, assess, enhance, and register existing services.
- Apigee proxy migration (`/docs/migration/proxy`): Map discovered runtime resources into ForgeSphere.
- Create an MCP server (`/docs/resources/mcp`): Use the creation lifecycle while MCP migration is planned.