# Monolithic Architecture

The browser calls one backend. Eight internal modules share a PostgreSQL database and a release cycle. Module calls stay inside the process. Each module owns its writes even though a transaction can span tables.

## Components

1. **Authentication and access** resolves the staff identity and checks permissions on each operation.
2. **Case management** enforces the insurer and claim key, assignment rules and case transitions.
3. **Evidence review** checks for an expense statement and incident record before approval.
4. **Follow-up scheduling** orders reminders by local due date and case identifier.
5. **Receipt ledger** validates amounts and unique references and computes balances.
6. **Internal notifications** displays due reminders without sending external messages.
7. **Audit history** appends the actor, action and timestamp for each successful mutation.
8. **Regional reporting** reads a consistent snapshot and aggregates balances once per case.

## Interfaces and data flow

The staff web portal submits a receipt over HTTPS. After authorization, the ledger locks the case row in shared PostgreSQL, verifies Active status and checks the outstanding amount. It inserts a receipt, moves a settled case to Pending Review and appends an audit event in one transaction. A failed insert rolls everything back. The browser receives confirmation only after commit. A separate supervisor action closes the reviewed case.

[Mermaid source](./monolith_architecture.mmd)

```mermaid
graph TD
  UI[Staff web portal] --> A
  subgraph Backend[Recobro360 single deployment]
    A[Authentication and access] --> B[Case management]
    A --> E[Receipt ledger]
    A --> H[Regional reporting]
    B --> C[Evidence review]
    B --> D[Follow-up scheduling]
    D --> F[Internal notifications]
    E --> B
    E --> G[Audit history]
    B --> G
  end
  B --> DB[(Shared PostgreSQL)]
  C --> DB
  D --> DB
  E --> DB
  F --> DB
  G --> DB
  H --> DB
  A --> DB
```
