# CI/CD automation and connectors

Connectors hold verified connections to providers; delivery profiles are built from them, versioned, and applied to applications. Access to both comes from roles granted centrally.

## Connectors

1. Choose a category: source control, cloud, clusters, gateway, security, artifacts, database, storage or secret manager.
2. Open a saved connection or choose New connection, and fill in the provider’s configuration and credentials.
3. Run Test and inspect the verified identity and access.
4. Use the verified connection in a delivery profile.

## Delivery profiles

A profile is completed in a wizard of sections: Profile, Source control, Deployment, Environments, Database, Tools, Branching and Complete. Its active version is then applied to applications under Applications, and reviewers are set under Code reviewers.

## Good to know

- A saved connection is not a verified one until its test succeeds; read the latest test error before retrying.
- If a connector or category is missing, you were not given access to it: ask an administrator instead of creating a duplicate.
- Check where a connection is used before deleting it.
- The CI/CD audit trail records configuration activity by action, person and identifier.

**In ForgeSphere:** documentation at `/docs/management/connectors`; the page itself opens from there with Open in platform.

**Related topics:** Delivery: CI/CD, connectors and deployment (`delivery-overview`), Deployment and promotion (`deployment-and-promotion`), Gateway and source-control configuration (`gateway-configuration`)