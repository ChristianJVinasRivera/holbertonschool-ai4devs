# Microservices Architecture

The gateway routes HTTPS requests to eight independently deployable services. Each service owns its data and exposes an API or publishes events. The diagram shows the two stores involved in settlement. Other stores are omitted for clarity.

## Services and interactions

1. **Identity service** owns staff identities and roles. The gateway validates sessions through it. Each downstream service checks action permissions.
2. **Case service** owns claim keys, assignments and lifecycle state. It checks evidence via REST and publishes activation with the approved amount.
3. **Evidence service** stores simulated document references, answers completeness queries and emits evidence changes.
4. **Follow-up service** consumes case assignments and status changes, stores reminders and emits due events.
5. **Ledger service** consumes activation once, owns approved financial limits and receipts, serializes writes per case and publishes balance changes. It rejects posting until activation arrives.
6. **Notification service** converts reminder events into inbox entries keyed by event ID.
7. **Audit service** collects immutable copies of domain events with actor and timestamp. Identity and inbox access logs stay with their owners.
8. **Reporting service** maintains a regional read model from case and ledger events and exposes its last processed time.

## Failure handling

Each publisher saves an outgoing event alongside its local change in one database transaction. A worker retries delivery through the durable broker. Consumers ignore previously processed event IDs and reject stale versions. A zero balance event moves the case to Pending Review. On supervisor closure, the case service verifies settlement with a direct ledger request. If the ledger is unavailable, the case remains pending. No service writes another service's tables.

[Mermaid source](./microservices_architecture.mmd)

```mermaid
graph TD
  UI[Staff web portal] --> GW[API gateway]
  GW --> A[Identity service]
  GW --> B[Case service]
  GW --> C[Evidence service]
  GW --> D[Follow-up service]
  GW --> E[Ledger service]
  GW --> H[Reporting service]
  B -->|Verify evidence| C
  B -->|Check settlement| E
  B -->|Case events| Q[Durable event broker]
  E -->|Receipt events| Q
  D -->|Reminder events| Q
  C -->|Evidence events| Q
  Q --> B
  Q --> D
  Q --> F[Notification service]
  Q --> G[Audit service]
  Q --> H
  E --> L[(Ledger database)]
  B --> K[(Case database)]
```
