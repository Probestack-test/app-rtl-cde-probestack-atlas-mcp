# Deployment workspace

*ForgeSphere documentation · Deployment · `/docs/publish/deploy/resource`*

Follow the selected resource through Prepare, Dispatch, and Deploy, checking the evidence at each stage.

## Prepare, dispatch, deploy

*Figure: Prepare, dispatch, deploy*
- Deployment: Prepare → Dispatch → Deploy
- Evidence: Inputs validated → Operation accepted → Terminal status

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Prepare | Validate the deployment inputs. |
| Dispatch | Submit the prepared delivery operation. |
| Deploy | Track pipeline or runtime results. |

## Step-by-step guide

1. Confirm the selected resource, artifact, and environment.
2. Resolve any preparation errors.
3. Dispatch the intended deployment once the inputs are ready.
4. Monitor the resulting execution and inspect terminal status and details.

## Checks and troubleshooting

- If the response is interrupted, inspect the existing execution before starting another.
- A generated artifact and a successfully deployed artifact are different states.