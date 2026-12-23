# Specification library and data models

The Spec Library holds the organisation’s reusable contracts, organised by business domain and published through review; the data model catalog holds reusable schemas.

## Spec Library

- Library Specs are grouped by domain; each has its Versions and the resources that depend on it.
- Changes are proposed, reviewed under Review specification submissions, then published.
- A design that uses a Library Spec keeps a link to its version; a newer version can be applied later and needs validation and approval again.

## Data models

- Create and find reusable schemas with ownership and revision information.
- Use a model in a specification as a named component, or map it to an endpoint’s request or response, then review the resulting contract changes.

**In ForgeSphere:** documentation at `/docs/specs/library`; the page itself opens from there with Open in platform.

**Related topics:** Bringing in or building a specification (`spec-sources`), Linting and validation rules (`linting-and-validation`)