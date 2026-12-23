# Connectors

*ForgeSphere documentation · Connectors · `/docs/management/connectors`*

Create, verify, and inspect organization connections before selecting them in delivery profiles.

## Overview

Create, verify, and inspect organization connections before selecting them in delivery profiles.

> **Managed centrally:** Connectors are kept in the central ProbeStack console, which every product uses, and ForgeSphere reads them from there. Nothing is copied into ForgeSphere. They are set up once and used here as soon as they are verified. An administrator who works in ForgeSphere can also create, edit and delete connectors on this page; the change is saved in the same central place, so it shows in the ProbeStack console too.

## What a connection reaches

*Figure: What a connection reaches*
- Verified connection: Tested once, then selected in delivery profiles.
- Source control: GitHub, GitLab, Bitbucket
- Cloud: Google Cloud, AWS, Azure
- Clusters: Kubernetes, GKE, EKS, AKS, k3s, Rancher, OpenShift
- Artifacts: Nexus, JFrog
- Storage: Google Cloud Storage, Amazon S3, Azure Blob Storage, MinIO, Cloudflare R2, DigitalOcean Spaces, Backblaze B2, Wasabi, IBM Cloud Object Storage, S3-compatible storage
- Gateways: Apigee X, Apigee Edge, Kong Konnect, Kong Gateway
- Security: SonarQube, Snyk, Aqua, Fortify
- Databases: PostgreSQL, MySQL, MongoDB, MariaDB, SQL Server, Oracle
- Secret managers: Google Secret Manager, AWS Secrets Manager, Azure Key Vault, HashiCorp Vault

## Before you start

- What you can see and do with a connector comes from the access you have been given. Whoever manages access in the ProbeStack console grants connection permissions (view, use, manage) to a role, and ForgeSphere applies them to your own sign-in.
- Organization administrators have this access without a separate role.
- If a connector or a whole category is missing, you have not been given access to it. Ask your administrator instead of creating a duplicate.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Verified | Connections with a recorded successful verification. |
| Need attention | Connections whose returned state requires investigation. |
| Discovery | Inspect available discovery state and run it where supported. |
| Provider categories | Choose source control, cloud, clusters, gateway, security, artifacts, database, storage, or secret manager. |

## Step-by-step guide

1. Select the connector category.
2. Open a saved connection or choose New connection.
3. Supply the provider-specific configuration and credentials in the connector form.
4. Run Test and inspect the verified identity and access.
5. Use the verified connection in the intended delivery profile.

## Checks and troubleshooting

- A saved connection is not automatically a verified connection.
- Inspect the latest test error before retrying.
- Check usage before deleting a connection.

## Related guides

- Source control (`/docs/management/connectors?kind=scm`)
- Cloud (`/docs/management/connectors?kind=cloud`)
- Clusters (`/docs/management/connectors?kind=clusters`)
- Gateway (`/docs/management/connectors?kind=gateway`)
- Security (`/docs/management/connectors?kind=security`)
- Artifacts (`/docs/management/connectors?kind=artifacts`)
- Database (`/docs/management/connectors?kind=database`)
- Storage (`/docs/management/connectors?kind=storage`)
- Secret manager (`/docs/management/connectors?kind=secret-manager`)