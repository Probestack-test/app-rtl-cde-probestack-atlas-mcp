# Apigee proxy migration

*ForgeSphere documentation · Migration · `/docs/migration/proxy`*

Discover Apigee runtime resources, map their ownership, validate delivery, and monitor migration into ForgeSphere.

## The Apigee proxy migration flow

This flow discovers resources from an Apigee runtime. It has its own source, resource selection, ownership, delivery, validation, and progress stages, separate from repository-based microservice migration. Select a stage to open its guide.

- Source (`/docs/migration/proxy?stage=source`): Select the source profile, organization, environment, and resource types. Run discovery and inspect its result before selecting resources.
- Resources (`/docs/migration/proxy?stage=proxies`): Search the discovered inventory and select the resources you intend to migrate. Review dependencies and resource types in the returned groups before proceeding.
- Ownership (`/docs/migration/proxy?stage=destination`): Map the selected resources to the intended application ownership. Confirm the organizational context so the migrated resources appear under the correct application.
- Delivery (`/docs/migration/proxy?stage=connector`): Review the delivery connector and run the available validation. If the selected resources change, revisit delivery validation before submitting.
- Review (`/docs/migration/proxy?stage=review`): Review the selected source, resources, ownership, and delivery context. Submit only when the displayed plan matches the intended migration.
- Progress and history (`/docs/migration/proxy?stage=progress`): Monitor progress and inspect terminal results. Use the history view to investigate prior activity. If a live update is interrupted, check the existing job before starting another migration.

## 1. Source

Select the source profile, organization, environment, and resource types. Run discovery and inspect its result before selecting resources.

## 2. Resources

Search the discovered inventory and select the resources you intend to migrate. Review dependencies and resource types in the returned groups before proceeding.

## 3. Ownership

Map the selected resources to the intended application ownership. Confirm the organizational context so the migrated resources appear under the correct application.

## 4. Delivery

Review the delivery connector and run the available validation. If the selected resources change, revisit delivery validation before submitting.

## 5. Review

Review the selected source, resources, ownership, and delivery context. Submit only when the displayed plan matches the intended migration.

## 6. Progress and history

Monitor progress and inspect terminal results. Use the history view to investigate prior activity. If a live update is interrupted, check the existing job before starting another migration.

## Navigate between stages

This workflow uses the stage query parameter: source, proxies, destination, connector, review, and progress. Contextual documentation links retain the query string when returning to the app.

> **Keep discovery context intact:** Opening a later stage without the required discovery and selection context does not prepare the migration. Start at Source for new work.