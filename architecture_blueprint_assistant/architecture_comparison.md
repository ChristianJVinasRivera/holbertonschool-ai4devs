# Architecture Comparison – Recobro360

Both designs support the same five-office pilot. The comparison assumes one small team, a shared release schedule and a strict requirement to prevent duplicate receipts. These are architectural judgments, not benchmark results.

| Aspect | Monolith | Microservices | Winner & Why |
| --- | --- | --- | --- |
| Scalability | Replicate the entire backend when reports become expensive. | Add reporting workers without adding ledger instances. | **Microservices** because regional reporting can grow independently. |
| Deployment | One version, migration plan and rollback procedure. | Coordinate service versions, event contracts and compatible migrations. | **Monolith** because one release is easier to reverse for this team. |
| Operational complexity | Follow a request through one process and database. | Correlate requests, retries and event deliveries across processes. | **Monolith** because investigating a missing receipt requires fewer logs. |
| Cost | One application runtime and shared storage. | Multiple runtimes, monitoring, broker and separate stores. | **Monolith** because the pilot has less idle infrastructure to maintain. |
| Fault tolerance | A reporting crash can interrupt other modules in the process. | A reporting outage can leave the ledger running while events wait. | **Microservices** because isolated reporting failures need not block payments. |
| Data consistency | Commit receipt, status and history together. | Local commits propagate through replayable events and consumers. | **Monolith** because users can read all three changes immediately after commit. |
| Latency | Approval checks use local calls. | Evidence and settlement checks cross the network. | **Monolith** because fewer network hops reduce coordination time. |
| Team autonomy | Independent modules still share a release. | Separate teams can deploy compatible service updates on their own. | **Microservices** because reporting changes can ship without redeploying finance. |

## Decision

Start with the [modular monolith](./monolith_description.md). Protect the ledger boundary and expose read-only reporting queries. Revisit the [service design](./microservices_description.md) if profiling shows reporting repeatedly pushes queue latency above the pilot target despite indexing and query tuning. Extract reporting first, compare totals during replay and switch reads only after reconciliation.
