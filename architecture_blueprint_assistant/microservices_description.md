# Recobro360 | Microservices architecture

## Service boundaries and data ownership

```mermaid
flowchart TD
    UI["Staff web client"] -->|HTTPS| GW["API gateway"]
    GW -->|Validate session| Auth["Identity service"]
    Auth --> Users[("User database")]
    GW -->|Commands and history| Core["Recovery service"]
    Core --> DB[("Cases, receipts, audit and outbox")]
    DB --> Relay["Outbox relay"]
    Relay -->|Publish| Bus["Durable message broker"]
    Bus -->|CaseChanged| Reporting["Reporting service"]
    GW -->|Regional queries| Reporting
    Reporting --> View[("Report database")]
    Reporting -->|Check version| Core
    Bus -->|Exhausted retries| DLQ["Dead letter queue"]
```

[Mermaid source](microservices_architecture.mmd)

| Component | Responsibility and interface | Private data |
| --- | --- | --- |
| API gateway | Route HTTPS requests, enforce deadlines and attach a request ID | No case records |
| Identity service | Validate sessions and supply active roles and office time zones | Users and sessions |
| Recovery service | Enforce permissions and handle cases, assignments, receipts, closure and history | PostgreSQL cases, receipts, audit and outbox |
| Reporting service | Serve supervisor-only GET /v1/reports/regions | Regional projections and processed event IDs |

Services deploy independently. Only an owning service accesses its database. Keeping cases and receipts together lets one local transaction protect the balance and closure rule. The gateway strips client-supplied identity headers. Services verify trusted identity claims and enforce resource permissions. If identity cannot be verified, deny access.

## Synchronous APIs and asynchronous events

1. Finance calls `POST /v1/cases/{id}/receipts`. Recovery locks the Active case, checks the amount and enforces a unique normalized receipt reference. Posting RC-001 for 45000 against 120000 returns 201 with 75000 remaining. A concurrent duplicate returns 409.
2. The same transaction writes the receipt, status, audit and an outbox row. A relay publishes a versioned `CaseChanged` event after commit. Each event carries an event ID, case ID, case version, region, status, balance, due date and office time zone. Omit evidence and staff notes.
3. Reporting applies a full case snapshot and records its event ID in one local transaction before acknowledging delivery. Ignore duplicate IDs and older case versions. Keep a version marker for Closed cases to prevent late events from reopening them. Compute overdue counts at query time.
4. For a current report, compare a contiguous projection watermark with Recovery's committed change sequence. If behind, request a consistent read-only snapshot from Recovery under a concurrency limit. Return 503 if freshness cannot be established. Only Recovery handles supervisor `POST /v1/cases/{id}/close` under lock after verifying Pending Review and zero balance.

## Failure handling and scalability

A broker outage leaves committed rows available for replay. Use bounded exponential backoff with jitter, alert on the oldest pending row and isolate repeatedly failing deliveries in a dead letter queue. Track request IDs across services. Scale reporting consumers by queue lag and API replicas by latency. Separate deployments increase monitoring, network and versioning costs. Maintain backward-compatible event schemas and test consumers before producer changes.

**Failure exercise.** Stop the broker, post RC-002 for 75000 and confirm Pending Review. Restart delivery and replay both events in reverse order. Expect a single zero balance, no second receipt and no automatic closure. A Finance closure attempt returns 403. A supervisor closes once.

## Design references

- [System Design Primer](https://github.com/donnemartin/system-design-primer) — load balancing, queues and consistency trade-offs.
- [Martin Fowler's microservices guide](https://martinfowler.com/microservices/) — service boundaries and independent deployment.
- [Netflix outage lessons](https://netflixtechblog.com/lessons-netflix-learned-from-the-aws-outage-deefe5fd0c04) — testing degraded operation.
- [AWS Architecture Center](https://aws.amazon.com/architecture/) — reliability and operational review.
