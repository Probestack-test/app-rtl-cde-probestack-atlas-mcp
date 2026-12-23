# Dashboard

*ForgeSphere documentation · Dashboard · `/docs/dashboard`*

Understand your API portfolio, identify work that needs attention, and move from a portfolio metric to the resource behind it.

## A command center for your portfolio

The dashboard brings resource inventory, delivery status, approvals, activity, and quality signals into one workspace. Use it to decide what to investigate next, then open a resource without losing your portfolio context.

The portfolio reflects the resources returned for your access scope. A missing resource is not necessarily a deleted resource: first check your business-unit filter and application access.

## Set your working context

| Control | How to use it |
| --- | --- |
| Time range | Choose 30 days, 90 days, or 12 months to change the time window used by trend views. |
| Resource type | Narrow the portfolio to the resource kinds you want to compare. |
| Business unit | Focus the dashboard on a specific business unit available to your account. |
| Refresh | Reload the snapshot and check the updated timestamp before interpreting a change. |

> **Compare like for like:** Keep the same filters when comparing figures. A change in scope can change the counts without any resource changing status.

## Read delivery and quality signals

Unavailable data should not be interpreted as a passing result or a zero count. Open the underlying resource and check the source evidence before making a release decision.

| Area | What it helps you understand |
| --- | --- |
| Portfolio and delivery status | How resources are distributed across lifecycle and delivery states. |
| Approvals | Contract and merge-request work waiting for action or sent for review. |
| Attention | Resources that merit investigation before work can proceed. |
| Quality and delivery health | Available quality and delivery evidence for the selected portfolio. |
| Activity and trends | Resource creation and contributor activity over time. |

## Go from a metric to a resource

1. Select a count, status, resource-kind chart, or business-unit segment to open the related resource list.
2. Search or page through the side panel to locate a resource.
3. Select the resource to inspect its details, lifecycle progress, environments, and available actions.
4. Use the resource action to continue in its workspace. Close the panel to return to the dashboard context.

- Portfolio (`#filters`): Choose your scope
- Signal (`#signals`): Find the work
- Resource (`/docs/resources/microservice`): Continue the lifecycle

## When the dashboard looks incomplete

- Clear resource-type and business-unit filters before investigating a missing resource.
- Use Refresh after completing work elsewhere; dashboard data is a snapshot.
- If the dashboard reports a loading error, retry before interpreting the displayed totals.
- If an action is unavailable, check the resource state and your application permissions.

## Continue your work

- Application onboarding (`/docs/onboard`): Understand application ownership and access.
- Microservice lifecycle (`/docs/resources/microservice`): Take a service from contract to delivery.
- Open dashboard (`/dashboard`): Explore your current portfolio.