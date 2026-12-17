# Recobro360 | Monolithic architecture

## Components and responsibilities

A single application exposes a REST API to the staff web client. The load balancer distributes HTTPS requests among identical instances. The API checks the session, role and assignment before calling an internal module. All instances share PostgreSQL.

```mermaid
flowchart TD
    UI["Staff web client"] -->|HTTPS| LB["Load balancer"]
    subgraph App["Recobro360 - one deployable application"]
        API["REST API and role checks"] --> Cases["Case workflow"]
        API --> Ledger["Receipt ledger"]
        API --> Reports["Regional reporting"]
        Ledger -->|Update status| Cases
        Cases --> Audit["Audit writer"]
        Ledger --> Audit
    end
    LB --> API
    Cases --> DB[("Shared PostgreSQL")]
    Ledger --> DB
    Audit --> DB
    Reports -->|Read snapshot| DB
```

[Mermaid source](monolith_architecture.mmd)

- **Case workflow** owns intake, evidence, approval, assignment, reminders, drafts and closure. A unique database index on normalized insurer and claim reference prevents competing regional inserts.
- **Receipt ledger** owns receipt validation and balance calculation. It calls the workflow module to change status within the same transaction.
- **Audit writer** appends actor, case ID, action, changed fields and UTC time. It shares the caller's transaction. An audit failure rolls back the entire change.
- **Regional reporting** reads a consistent snapshot with read-only credentials. It excludes Closed cases and counts only overdue Active cases as overdue.

## API and data flow

A clerk calls `POST /v1/cases`. After approval and assignment, the analyst reads `GET /v1/queue`. Finance submits `POST /v1/cases/{id}/receipts` with `{"reference":"RC-001","amount_cents":45000}`. The server derives the actor from the session.

Lock R-104, verify Active status, recompute the outstanding amount and insert the globally unique receipt. Commit the receipt, status and audit entry together. Return 201 with 75000 cents remaining from 120000. A concurrent replay returns 409. On a lost response, reconcile by reference before trying again. Never generate a new reference for a retry.

At zero, require Pending Review and a fresh locked balance check for supervisor-only `POST /v1/cases/{id}/close`. A regional report cannot authorize closure.

## Advantages, disadvantages and scalability

One deployment simplifies debugging and atomic writes. A faulty release can affect every module, and even a reporting bottleneck requires scaling the entire application. Limit report concurrency with a separate connection pool, index queue lookups by owner, status, date and ID, and monitor lock waits and request latency. Use rolling releases, readiness checks and backward-compatible migrations. A shared database remains a failure point. Test backup restoration and reject writes during an outage.

**Pilot decision.** Start here. If repeated load tests show regional reports still delaying intake after query tuning, extract reporting first. Keep receipt posting and closure together.

**Failure exercise.** Force the audit insert to fail during RC-001. Expect no receipt, no successful event and 120000 cents outstanding. Restore the writer and retry once.
