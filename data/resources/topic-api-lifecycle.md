# The API lifecycle in ForgeSphere

A resource moves through eleven steps, from onboarding to a delivery summary, and delivery carries on after them: deploy to development, promote, monitor and trace. A rejected contract goes back to design; a rejected merge request goes back to development.

## The eleven steps

| Step | What happens | Leaves behind |
| --- | --- | --- |
| 1. Onboarding | The resource is tied to the application that owns it. | Owners and consumers |
| 2. Requirement | What the resource must do, how well, and who may use it. | A linked requirement |
| 3. API design | The contract the resource will keep is imported, created or generated. | A specification |
| 4. Validation | The specification is linted against the organisation’s rules. | Lint findings and a score |
| 5. Mock service | A service is made from the contract, before any code, so consumers can try it. | A mock service |
| 6. Contract approval | Architects and consumers test the contract and approve or reject it. | An approved contract |
| 7. Development | The service, proxy or MCP server is generated, pushed to its repository and built. | Generated code and a pipeline run |
| 8. Test cases | Generated tests are checked for readiness and run. | Test results and coverage |
| 9. Code analysis | Static analysis and the governance scan of the code. | Findings |
| 10. Code review | A merge request is raised and a reviewer decides. | An approved merge request |
| 11. Complete | A summary of the whole lifecycle, for hand-off. | A delivery summary |

## After the steps

- Deploy to development: the first release goes to the development environment.
- Promote: move it to a higher environment once it is approved there.
- Monitor and trace: watch it run and follow individual requests.

## Not every resource uses every step

Microservices, Apigee proxies, Kong services, ForgeSphere gateway APIs and MCP servers use the full contract-first sequence. Apigee shared flows and ForgeSphere functions use a shorter workflow focused on development and review. An application’s workflow decides which steps a particular resource has.

**In ForgeSphere:** documentation at `/docs/lifecycle`; the page itself opens from there with Open in platform.

**Related topics:** From onboarding to deployment (`resource-journey`), Resource types (`resource-types`), Bringing in or building a specification (`spec-sources`), Quality checks across the lifecycle (`quality-overview`), Delivery: CI/CD, connectors and deployment (`delivery-overview`)