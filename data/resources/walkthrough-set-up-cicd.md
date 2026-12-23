# Set up CI/CD for an application

Prepare an application so its resources can be generated, built and deployed.

1. **Verify connectors** (`/management/connectors`): Create or open the source control, cloud, cluster and gateway connections you need and run Test.
2. **Create a delivery profile** (`/management/cicd/profiles/new`): Complete Profile, Source control, Deployment, Environments, Database, Tools and Branching.
3. **Apply it to the application** (`/management/cicd/applications`): Bind the application to the profile’s active version and review the change.
4. **Assign code reviewers** (`/management/cicd/code-reviewers`): Choose reviewers from members with access to the application.
5. **Check the audit trail** (`/management/cicd/audit`): Confirm the configuration changes were recorded as expected.

An application whose resources can be generated, pushed, built and deployed the same way every time.