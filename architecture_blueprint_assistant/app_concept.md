# Application Concept – Recobro360

## Application Overview

Recobro360 is a web application for coordinating insurance recovery cases across regional offices. A team can tell who owns a case, what evidence is missing, how much remains unpaid and when to follow up. The pilot records receipts from simulated sources and never transfers funds.

## Core Features

- Find an existing claim across offices using insurer and claim reference.
- Check expense and incident evidence before approving an amount.
- Assign one analyst and schedule reminders using the office time zone.
- Post a receipt once, calculate the balance in cents and route settled cases to review.
- Record supervisor closure, retain change history and aggregate regional totals.

## User Types

- **Intake clerks** register claims and attach simulated evidence.
- **Recovery analysts** manage assigned cases, follow-ups and request drafts.
- **Finance officers** record receipts but cannot close cases.
- **Supervisors** approve amounts, assign owners, review settlements and compare workloads.

## Constraints

- **Scalability** — Proposed pilot target of 100 concurrent staff across five offices. Test the 95th percentile queue response against a two-second target. These are design assumptions, not measured results.
- **Compliance and privacy** — Use synthetic identifiers, restrict access by role and retain an append-only audit trail. Obtain privacy and retention requirements before handling real claims.
- **Platforms** — Support current desktop browsers over HTTPS. The server must confirm receipt writes before showing success. No offline posting.
- **Integrity** — Reject duplicate receipt references across regions and prevent overpayment. Operational reminders do not calculate legal deadlines.
