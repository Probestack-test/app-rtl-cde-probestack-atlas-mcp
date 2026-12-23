# Application onboarding

*ForgeSphere documentation · Onboarding · `/docs/onboard`*

Establish the application context that connects resources to their business unit, owners, consumers, and delivery responsibilities.

## Applications come before resources

The onboarding catalog lists applications from onboarding master data. An application supplies the organizational and ownership context used when creating a microservice, proxy, shared flow, function, or MCP server.

Application onboarding and resource onboarding serve different purposes. Register and maintain the application first, then select that application inside the resource workflow.

## Where application onboarding fits

*Figure: Application first, then resource*
- Onboarding console: Register application → Owners and contacts
- ForgeSphere: Find the application → Confirm context → Create a resource

## Find an application

1. Open Onboarding and select Active or Archived.
2. Search for the application, then use pagination to browse the matching records.
3. Open the application details to confirm the business unit, project, owner, and contacts.
4. Use Refresh to retrieve changes made in the onboarding console.

| Action | Behavior |
| --- | --- |
| New Onboarding | Opens the configured onboarding console in a new tab. |
| View | Opens the application detail page within ForgeSphere. |
| Edit | Continues maintenance in the configured onboarding console. |
| Archive / Restore | Requests confirmation before changing the application status. |
| Permissions | Shows the access information available for the selected application. |

## Prepare for resource onboarding

- Confirm that the intended application is active and visible to your account.
- Check the organization, business unit, and project association.
- Verify the owner, SME, testing contact, and support information.
- Review consumers and the connector context required for the resource you plan to create.

> **Application access still applies:** Documentation links do not grant access. The destination page continues to enforce the application and feature permissions configured for your account.

## Manage the application status

Use Archive when an application should leave the active catalog, and Restore to return an archived application to Active. Review the selected application in the confirmation dialog before continuing.

Archiving an application is not a deployment operation. Do not assume that it stops an already running service or removes its resources.

## Resolve common issues

| Symptom | Next step |
| --- | --- |
| Application not listed | Check Active versus Archived, clear the search, refresh, and verify access. |
| Onboarding opens another site | This is expected: New Onboarding uses the configured onboarding console. |
| Changes do not appear | Complete the change in the onboarding console and refresh the catalog. |
| Status update fails | Read the error, confirm your permissions, and retry only after resolving the cause. |

## Next steps

- Application details (`/docs/onboard/application`): Learn what each information group contains.
- Resource lifecycle (`/docs/lifecycle`): Choose the appropriate resource workflow.