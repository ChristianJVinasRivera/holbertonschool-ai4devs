# Architecture Blueprint – Recobro360

## Application overview

Recobro360 helps regional insurance teams answer a deceptively simple question. How much should the next recovery request ask for? A clerk may have just added evidence in one office while a finance officer in another recorded a partial payment. Sending a request based on yesterday's spreadsheet could overstate the amount owed.

The [application concept](./app_concept.md) defines a browser-based pilot for clerks, analysts, finance officers and supervisors. Clerks register a claim once across regions. Supervisors review the supporting evidence and assign a recovery analyst. Analysts prepare requests and record follow-ups. Finance officers post receipts. A supervisor makes the final closure decision. The pilot uses synthetic records and tracks money already received. It has no authority to transfer funds or determine legal deadlines.

## Monolithic vs microservices

The [monolithic design](./monolith_description.md) places eight modules inside a single backend. The [monolith diagram](./monolith_architecture.mmd) shows where those modules share PostgreSQL. The most important boundary is the receipt transaction. A successful posting must leave the balance, case status and audit history in agreement. Keeping those writes together lets the database roll back a partially completed operation.

The [microservices design](./microservices_description.md) gives eight services separate deployment cycles. Its [service diagram](./microservices_architecture.mmd) distinguishes direct requests from messages sent through a durable broker. Finance can accept a valid payment during a reporting outage. When reporting recovers, it must process pending updates without counting a replayed event twice. A supervisor needs to see when a report was last updated to judge whether its figures are current.

## Architecture decision and comparison insights

The [comparison matrix](./architecture_comparison.md) evaluates eight trade-offs. For a small team running a five-office pilot, the modular monolith offers simpler releases and a shorter path for investigating disputed balances. We would keep the ledger behind a dedicated interface so that other modules cannot change receipts directly.

The first candidate for independent scaling is regional reporting. If a monthly report slows the analyst queue, first measure query time and inspect the indexes. If performance still misses the proposed target, a separate reporting service could build a read model from committed changes. Before switching users to that service, compare its totals with the original ledger across a full reporting period.

## Data model

The [data model notes](./data_model.md) and [entity relationship diagram](./data_model.mmd) connect staff, cases, evidence, receipts, follow-ups and audit events. Consider fictional case R-104. A payment of $450 against an approved $1,200 leaves $750. A retry with the same reference must leave that figure unchanged. A second valid payment of $750 brings the balance to zero. The case remains open for supervisory review. This distinction matters when an office reports both its workload and its outstanding dollars.

## Lessons learned from AI assistance

AI helped translate the same workflow into two diagrams and identify which communication paths changed. The most useful review involved asking what happens when two offices submit the same reference simultaneously. A diagram with an arrow labeled payment could hide that race. The design needs a unique receipt constraint and a transaction that protects the remaining balance.

Another lesson concerns the difference between a proposed target and an observed result. AI can supply plausible traffic figures, but only a workload test can establish whether the system meets them. The next engineering step would be to test concurrent receipts, replay a reporting event and verify that a failed closure leaves the case available for review.
