# Merge request inbox

*ForgeSphere documentation · Approvals · `/docs/management/approvals/merge-requests`*

Review implementation changes across resources, including requests awaiting review, changes requested, approved work, and conflicts.

## Merge request statuses

*Figure: Merge request statuses*
- Awaiting review → Changes requested (Needs changes)
- Changes requested → Awaiting review (New commits)
- Awaiting review → Conflicts (Branches diverge)
- Conflicts → Awaiting review (Resolved)
- Awaiting review → Approved (Approvals met)
- Approved → Merged (Merge)
- Conflicts → Closed (Close request)

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Search | Find a resource, repository, branch, or person. |
| Assigned to me / Sent by me | Choose incoming or outgoing review work. |
| Status | Focus on Awaiting review, Changes requested, Approved, or Conflicts. |

## Step-by-step guide

1. Choose an inbox and filter the requests.
2. Open the resource or its pull-request list.
3. Check source and target branches before reviewing changes.
4. Use the review workspace to inspect files, commits, checks, conversation, and timeline.

## Checks and troubleshooting

- Resolve conflicts before assuming a request can be merged.
- An approval is separate from successful deployment.