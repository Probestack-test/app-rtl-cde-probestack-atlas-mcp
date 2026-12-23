# Collection runs

*ForgeSphere documentation · Testing · `/docs/publish/test/collection-run`*

Run a selected collection of requests and inspect per-request outcomes in a controlled sequence.

## Options and information

| Option | Purpose and usage |
| --- | --- |
| Selected requests | Review which operations belong to the run. |
| Move up / Move down | Adjust request order where the collection editor permits it. |
| Run results | Inspect individual request outcomes as well as the overall result. |

## Step-by-step guide

1. Select the resource and collection context.
2. Review the request list, order, and required inputs.
3. Start the collection run.
4. Inspect failures at request level and rerun only after correcting their cause.

## Checks and troubleshooting

- Request order can affect stateful APIs.
- Check that authorization and environment inputs apply to every request.