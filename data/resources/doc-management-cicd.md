# CI/CD Automation

*ForgeSphere documentation · CI/CD · `/docs/management/cicd`*

Build reusable, resource-specific delivery profiles from verified connectors and bind active profile versions to applications.

## Overview

Build reusable, resource-specific delivery profiles from verified connectors and bind active profile versions to applications.

> **Managed centrally:** Delivery profiles, their versions and the application bindings are kept in the central ProbeStack console, shared by every product. ForgeSphere reads and changes the same ones, so a profile made in either place is there in both. You set them up once; an administrator who works in ForgeSphere can also create, edit and apply them here.

## From connection to application

*Figure: From connection to application*
- Connectors: Source control → Cloud → Secret manager
- Delivery profile: Identity → Configuration → Complete
- Application: Apply version → Code reviewers → Audit trail

## Before you start

- Who can view, edit and apply delivery profiles comes from the roles assigned to you. Whoever manages access in the ProbeStack console grants them, and ForgeSphere applies them to your own sign-in.
- Organization administrators have this access without a separate role.
- The connectors a profile uses must be verified, and you need access to them. Both are set in Connectors.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Overview | Review the current delivery-configuration state. |
| Delivery profiles | Create and inspect reusable delivery configuration. |
| Applications | Apply profiles and manage the selected version. |
| Code reviewers | Manage application-level reviewer membership. |
| Audit trail | Inspect configuration activity. |

## Step-by-step guide

1. Verify the required connections in Connectors.
2. Create or open a delivery profile.
3. Complete its resource-specific configuration.
4. Apply the intended profile version to the application.
5. Review application-level code reviewers and audit evidence.

## Checks and troubleshooting

- CI/CD access is enforced by the application’s CI/CD access boundary.
- Connection credentials are managed in the separate Connectors catalog.

## Related guides

- Connectors (`/docs/management/connectors`)
- Delivery profiles (`/docs/management/cicd/profiles`)
- Application bindings (`/docs/management/cicd/applications`)