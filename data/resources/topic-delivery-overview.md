# Delivery: CI/CD, connectors and deployment

Delivery in ForgeSphere is set up once and reused: connectors reach source control, clouds, clusters and gateways; delivery profiles describe how a type of resource is built and deployed; profiles are applied to applications; resources then deploy to DEV and are promoted.

## The chain

1. Connectors: verified connections to source control, cloud, clusters, gateways, security tools, artifact stores, databases, storage and secret managers.
2. Delivery profiles: reusable, versioned delivery configuration for each resource type.
3. Applications: each application is bound to a profile version, with its code reviewers.
4. Deployment: a resource’s first release goes to DEV; it is then promoted to higher environments once approved there.

## Shared with the other products

Connectors and delivery profiles are kept centrally in the ProbeStack console and used by every product, so they are set up once.

**In ForgeSphere:** documentation at `/docs/management/cicd`; the page itself opens from there with Open in platform.

**Related topics:** CI/CD automation and connectors (`cicd-and-connectors`), Deployment and promotion (`deployment-and-promotion`), The API lifecycle in ForgeSphere (`api-lifecycle`)