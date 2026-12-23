# Migrate Apigee proxies

Bring proxies that already run on Apigee into ForgeSphere’s lifecycle.

1. **Source** (`/migration/proxy?stage=source`): Choose the source profile, organization, environment and resource types; run discovery.
2. **Resources** (`/migration/proxy?stage=proxies`): Search the discovered inventory and select proxies, checking dependencies.
3. **Ownership** (`/migration/proxy?stage=destination`): Map them to the intended application.
4. **Delivery** (`/migration/proxy?stage=connector`): Review the delivery connector and run validation.
5. **Review and submit** (`/migration/proxy?stage=review`): Submit when the plan matches the intended migration.
6. **Follow progress** (`/migration/proxy?stage=progress`): Watch the job and check its final result in history.

The selected proxies registered under the right application and managed in ForgeSphere.