# Apply profiles to applications

*ForgeSphere documentation · CI/CD · `/docs/management/cicd/applications`*

Associate an application with the intended delivery profile and active version, and review changes before updating an existing binding.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Apply / Change profile | Select the delivery profile for an application. |
| Change version | Select a different profile version when the action is available. |
| Review profile changes | Inspect the change summary before confirming. |
| Deactivate | Disable the selected application binding through its confirmation flow. |
| Code reviewers | Open reviewer management for the application. |

## Step-by-step guide

1. Find the application and inspect its existing binding.
2. Choose Apply profile, Change profile, or Change version as appropriate.
3. Review the profile changes and destination version.
4. Confirm the operation and verify the resulting application row.

## Checks and troubleshooting

- A binding changes the application everywhere, because applications and bindings are central and not specific to ForgeSphere.
- Check the application identity before changing a binding.
- Deactivating a binding is not the same as deleting the application or stopping its running resources.