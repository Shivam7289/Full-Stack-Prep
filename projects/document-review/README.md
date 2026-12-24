# Document review queue

Planned personal project. Use fictional metadata and no real files.

- Build a TypeScript and React interface for submitting, filtering and reviewing items.
- Store document IDs, owner, status and review events with ASP.NET Core and PostgreSQL.
- Verify persistence, access control, retry handling and simultaneous reviewer decisions.
- Document setup, tests and measured performance before presenting the project.

The demo should show two reviewers racing to decide on one document. Only one decision and its audit event should persist.
