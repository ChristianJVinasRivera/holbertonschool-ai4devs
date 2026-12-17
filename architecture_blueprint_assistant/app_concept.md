# Recobro360 | Application concept

## Problem and purpose

Two regional offices can receive the same recovery claim. If each creates a file, supervisors may count the same balance twice. Recobro360 is an internal web application that gives staff one case history from intake through closure. This pilot uses synthetic records, records receipts without moving money and treats due dates as work reminders.

## Target users and core features

| User | Actions | Boundary |
| --- | --- | --- |
| Clerk | Register a claim and attach simulated expense and incident references | Cannot approve an amount |
| Supervisor | Approve, assign, review history, compare regions and close cases | Must verify a zero balance before closure |
| Analyst | View a personal queue, draft requests and record follow-ups | Assigned Active cases only |
| Finance officer | Post receipts and check remaining balances | Cannot close a case |

## Workflow and data requirements

1. Compare the trimmed, lowercased insurer and claim reference across regions. Reject duplicates with HTTP 409. A different insurer can reuse the same claim reference.
2. Move Draft to Approved only after both evidence types exist and a supervisor sets a positive amount. Assignment activates the case. Sort the queue by due date and case ID. Only dates before today in the analyst's office time zone are overdue.
3. Store USD amounts as integer cents. Each receipt reference must be unique across the pilot after trimming and case folding. Reject nonpositive amounts and overpayments.
4. A full receipt moves the case to Pending Review. The supervisor verifies the balance and closes it. Closed cases are read-only and excluded from open totals. Unknown amounts stay out of sums.

## Acceptance scenario and constraints

For Active case R-104, start with 120000 cents. Submit RC-001 for 45000 twice concurrently. Expect one 201, one 409, one posting audit event and 75000 remaining. RC-002 for 75000 leaves zero. Finance receives 403 on closure. A supervisor receives 200 once and 409 on repetition.

Both designs must preserve these outcomes under retries, protect staff sessions, record every successful mutation atomically and keep reporting load from starving intake. Compare the [monolith](monolith_description.md) with [microservices](microservices_description.md) against the [original API contract](../ai_specification_writer/tech_spec.md).
