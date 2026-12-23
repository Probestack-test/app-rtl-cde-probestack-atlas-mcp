# Onboard a new microservice from scratch

Take a new REST service from nothing to its first DEV deployment.

1. **Choose the workspace** (`/workspace/select`): Select the business unit, project and application.
2. **Open the Microservice catalog** (`/resources/microservice`): Check that the service does not exist already, then start onboarding.
3. **Onboarding** (`/resources/microservice/onboarding`): Select the application and give the API name, base path and version; set the CI/CD context.
4. **Requirement** (`/resources/microservice/requirements`): Record expected behaviour, quality targets and access expectations as testable outcomes.
5. **API Design** (`/resources/microservice/design`): Import, create or generate the OpenAPI specification and select it under Select API Spec.
6. **Validation** (`/resources/microservice/validation`): Run validation and fix findings until the score passes.
7. **Mock Service** (`/resources/microservice/mock`): Generate the mock and share it with consumers.
8. **Contract approval** (`/resources/microservice/contract`): Send the contract for architect and consumer approval and resolve requested changes.
9. **API Development** (`/resources/microservice/development`): Complete the six development sections, save and generate; follow the pipeline to DEV.
10. **Tests, analysis and review** (`/resources/microservice/testing`): Run the readiness scan and coverage, run code analysis, then raise and complete the merge request.
11. **Complete** (`/resources/microservice/completion`): Check the delivery summary and deployment history, then promote when approved.

An approved contract, a generated and reviewed service in its repository, and a DEV deployment ready for promotion.