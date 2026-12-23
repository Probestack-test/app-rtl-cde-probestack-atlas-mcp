# ForgeSphere Function: Resource activity

*ForgeSphere documentation · Proxy · `/docs/resources/forgesphere-function/activity`*

Inspect resource activity to trace the work performed on an existing resource.

## Resource activity

Inspect resource activity to trace the work performed on an existing resource.

Start from an existing resource so the application can load the correct context. If you opened this guide from that resource, Open in platform returns to its concrete route.

## Step-by-step guide

1. Open the resource activity page from the available resource actions.
2. Review events and their context to locate the operation you are investigating.
3. Correlate the activity with the source-control or deployment evidence where available.

## Verify the outcome

- Confirm that the operation refers to the intended application, resource, and version.
- Read the returned state or error before assuming the operation completed.
- Check downstream testing, review, and delivery evidence when an operation changes source or configuration.

## Related guides

- ForgeSphere Function overview (`/docs/resources/forgesphere-function`)
- Application onboarding (`/docs/onboard`)