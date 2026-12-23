# Apigee proxy migration: Progress and history

*ForgeSphere documentation · Migration · `/docs/migration/proxy?stage=progress`*

Monitor progress and inspect terminal results. Use the history view to investigate prior activity. If a live update is interrupted, check the existing job before starting another migration.

## Progress and history

Monitor progress and inspect terminal results. Use the history view to investigate prior activity. If a live update is interrupted, check the existing job before starting another migration.

## Step-by-step guide

1. Monitor the existing migration job and its resource-level outcomes.
2. Inspect failures and returned activity details before retrying.
3. If live updates stop, inspect the existing job before submitting new work.
4. Use migration history to review previous operations.
5. Confirm the resulting resources and their application ownership.

## Keep the migration context intact

> **Continue the existing discovery:** Verify the source profile, discovery, selected resources, and application context before continuing. A direct stage link does not complete the prerequisite work. Open in platform returns to this stage with the current query context.

## Other proxy migration stages

- Proxy migration overview (`/docs/migration/proxy`)
- Source (`/docs/migration/proxy?stage=source`): Select the source profile, organization, environment, and resource types. Run discovery and inspect its result before selecting resources.
- Resources (`/docs/migration/proxy?stage=proxies`): Search the discovered inventory and select the resources you intend to migrate. Review dependencies and resource types in the returned groups before proceeding.
- Ownership (`/docs/migration/proxy?stage=destination`): Map the selected resources to the intended application ownership. Confirm the organizational context so the migrated resources appear under the correct application.
- Delivery (`/docs/migration/proxy?stage=connector`): Review the delivery connector and run the available validation. If the selected resources change, revisit delivery validation before submitting.
- Review (`/docs/migration/proxy?stage=review`): Review the selected source, resources, ownership, and delivery context. Submit only when the displayed plan matches the intended migration.