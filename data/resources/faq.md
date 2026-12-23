# Frequently asked questions

### What is ForgeSphere?
ProbeStack’s lifecycle product for APIs, MCP servers and AI agents. It takes each resource from application onboarding and an agreed contract through generated code, tests, review and deployment, and governs how agents reach MCP servers through MCP Access.

### Is ForgeSphere the same as the ProbeStack console?
No. The ProbeStack console is the central place where accounts, access, products, connectors and delivery profiles are managed for every ProbeStack product. ForgeSphere is the API, MCP and agentic AI lifecycle product, which uses what is managed there.

### What can I build or manage in ForgeSphere?
Microservices, Apigee proxies and shared flows, Kong gateway services, ForgeSphere gateway APIs and functions, and MCP servers. Each has its own catalog and lifecycle.

### Do I need a specification before I start?
No. You can upload one, import it from a link, build it in a designer, or, for APIs, generate a draft with AI from your requirements. A development template can also supply it.

### Why does ForgeSphere approve the contract before code is written?
Because changing a contract after implementation is expensive for every consumer. Validation, a mock to try and a recorded architect and consumer approval catch problems while they are cheap to fix.

### How many steps does the lifecycle have?
Eleven for the full contract-first lifecycle: onboarding, requirement, API design, validation, mock service, contract approval, development, test cases, code analysis, code review and complete. Deployment, promotion and monitoring follow. Shared flows and functions use a shorter workflow.

### What does MCP Access do?
It stands between AI agents and MCP servers. Each agent connects with its own key or by signing in; every call is checked against the access of the person behind it, limited, held for approval when the tool is risky, and recorded.

### Can an agent get more access than the person using it?
No. An agent never gets more than the access of the person it acts for, and can be limited to less, for example to read tools only.

### Can agents use MCP servers that we did not build?
Yes. Ready-made and public third-party servers can be added from the Gallery or by address. Each is approved before any agent can reach it, and its calls still go through MCP Access.

### In which languages can ForgeSphere generate MCP servers?
TypeScript, Python and Java, over Streamable HTTP, stdio or both (Java over Streamable HTTP only).

### We already have APIs running. Do we start again?
No. Migration brings existing microservices from repositories, Apigee proxies and Kong Konnect services into ForgeSphere’s lifecycle. An existing API can also become an MCP server without changing it.

### What is ProbeStack Atlas and what is the difference between its editions?
Atlas is a knowledge server that explains ProbeStack and ForgeSphere. The public edition answers overview questions without sign-in; the signed-in edition adds every ForgeSphere documentation page, step details, walkthroughs and troubleshooting.

### Why ProbeStack?
Enterprises now run hundreds of APIs and, increasingly, MCP servers and AI agents that call them. ProbeStack’s products give all of them the same discipline end to end: a designed contract, governed development, real tests, security controls, repeatable delivery and a clear inventory, with one sign-in and one account for every product. ForgeSphere, at the centre, takes each API or MCP server from its first requirement to live traffic.

### Who uses ProbeStack?
Enterprises that run many APIs, MCP servers and AI agents. In ForgeSphere, developers build and test resources, architects and consumers approve contracts, platform teams set up delivery once for many teams, security and governance review evidence and audit agent access, product owners follow what was delivered, and managers see the portfolio. The other products serve the teams that design, test, secure, inventory, deploy and migrate APIs, MCP servers and agents.

### Who uses ForgeSphere?
Developers design or import a contract, generate a service or MCP server and work through tests and review. Architects and consumers review and approve contracts before code is written. Platform teams set up connectors, delivery profiles, templates and workflows once for many teams. Security and governance enforce linting rules, review evidence, approve third-party MCP servers and audit agent access. Product owners let consumers try a contract’s mock before it is built. Managers see the portfolio, what is blocked and what is waiting for approval.

### Who uses MCP Access?
Everyone whose AI agents call MCP servers: each agent connects with a key of its own or by signing in, and never gets more access than the person it acts for. Grants say who may use which tools of a server; a second person approves calls to destructive or high-risk tools; security and governance approve third-party servers and audit every call; managers follow usage and estimated cost on the MCP dashboard.

### How do I connect an agent to an MCP server?
Through MCP Access. The agent calls the server’s MCP Access address with a key of its own, or by signing in from the browser with your ForgeSphere account; Connect an agent in ForgeSphere sets it up. Every call is then checked against the access of the person behind it, and recorded.

### My agent is refused when it calls an MCP server. What should I check?
Check, in order: that the server is live in the environment the agent uses; that the key has not expired or been replaced or revoked; that you have a grant for that tool in that environment (Check access shows it); that no block, suspension or limit under Config, Controls applies; that a third-party server is approved and its credential is set up; and, for sign-in tokens, that the client application is registered. The MCP dashboard’s Why calls were refused shows the reason of each refusal.

### I lost an agent key. Can I see it again?
No, a key is shown once. Replace it to get a new one; the old key stops working at once and other agents are not affected.

### My MCP server is not listed in MCP Services.
A server built in ForgeSphere appears there only once it is deployed: finish Generation & Deployment in the builder first. You also only see servers of applications you can read.

### Why is Template disabled when I create a resource?
Templates are offered only for a new draft, to someone with write access, in an application with published templates of that type, and not for migrated resources, ForgeSphere gateway APIs, shared flows or functions. The reason is shown beside the option.

### Why can I not promote a resource made from a template?
It is DEV only until its deferred steps (requirements, design, validation, mock and contract) are completed and the contract is approved. Use Continue deferred steps in the DEV only banner.

### A connector I need is missing from the list.
You have not been given access to it. Connector permissions are granted to roles centrally; ask your administrator instead of creating a duplicate.

### What happens if I change the specification after approval?
Validation, mock and approval have to be done again for the new contract; earlier results do not carry over.

### Who approves a third-party MCP server?
The application owner, or an organization administrator on their behalf. You cannot approve your own request unless you are an organization administrator, and that is recorded as your own request.

### What does MCP Access record about calls?
Who called, through which agent, which tool, and how it ended. Answers from servers are never recorded; arguments only while the server owner keeps them, and masked.

### Validation passed. Does that mean my API is correct?
No. Validation is evidence about the specification and the configured rules. The implementation is checked later by tests, code analysis and code review.

### Who decides who may use an MCP server?
The server’s owner gives and changes access per environment on the server’s page, and asks in access reviews whether each person and agent should keep it. The application owner, or an organization administrator on their behalf, decides on third-party servers. Organization administrators also register the client applications that may call with a token, and set up the sign-in or the shared key of Gallery servers.