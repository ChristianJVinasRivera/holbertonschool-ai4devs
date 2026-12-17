# Technical Specification – Recobro360

This proposed pilot implements the [twelve user stories](./user_stories.md) using synthetic records. It records receipts without moving money. Dates represent staff reminders.

## System Components

- **API gateway and identity checks** validate the staff session and enforce role and case permissions on every request.
- **Case workflow** manages intake, simulated evidence, approval, assignment, reminders, draft requests and closure.
- **Receipt ledger** validates receipts and computes balances in integer USD cents.
- **Regional reporting** reads a consistent snapshot of cases and receipts. It groups balances by region and excludes Closed cases.
- **Audit writer** appends actor, action, case, timestamp and changed fields in the same PostgreSQL transaction as each change. Failed writes roll back together.

[Architecture source](./system_architecture.mmd)

```mermaid
graph TD
  A[Staff web app] --> B[API gateway]
  B --> C[Identity and role checks]
  C --> D[Case workflow]
  C --> E[Receipt ledger]
  C --> F[Regional reporting]
  D --> G[(PostgreSQL)]
  E --> G
  F -->|Read only| G
  D --> H[Audit writer]
  E --> H
  H --> G
```

## Data Models

| Core model | Fields and constraints |
| --- | --- |
| User | id (UUID primary key), display_name (text), role (Clerk, Analyst, Finance or Supervisor), active (boolean), office_timezone (IANA name) |
| RecoveryCase | id (UUID primary key), insurer, claim_ref, region (required text), status (enum), evidence_refs (JSON), approved_cents (positive integer or null), reviewer_id and owner_id (nullable User references), due_date (local date), closed_at (UTC timestamp), closed_by (User reference) |
| Receipt | id (UUID primary key), case_id (RecoveryCase reference), reference (unique text), amount_cents (positive integer), posted_by (User reference), posted_at (UTC timestamp) |

One analyst may own many cases. Each case has zero or more receipts. Enforce a unique pair of trimmed, lowercased insurer and claim reference across regions. Trim receipt references and compare them case-insensitively across the pilot. Store notes in append-only audit entries. Unapproved amounts display as unknown and are excluded from totals.

## API Endpoints

All paths use the /v1 prefix. The path parameter {id} is a case UUID. GET parameters are query fields. Other parameters are JSON body fields. The server derives the actor from the session. Return 401 for missing authentication, 403 for denied actions, 404 for unknown cases, 409 for duplicates or state conflicts and 422 for invalid values. Errors contain code and message.

| Method and path | Role | Parameters | Success |
| --- | --- | --- | --- |
| POST /cases | Clerk | insurer, claim_ref, region | 201 with id and Draft status |
| POST /cases/{id}/evidence | Clerk | kind, simulated_ref | 201 with updated evidence list |
| POST /cases/{id}/approve | Supervisor | approved_cents | 200 Approved after both expense and incident records exist |
| PUT /cases/{id}/owner | Supervisor | owner_id, due_date | 200 Active with one active analyst, preserving any prior assignment in history |
| GET /queue | Analyst | page, limit | 200 with own Active cases sorted by due_date then id |
| POST /cases/{id}/drafts | Assigned analyst | none | 201 with active case ID, approved, received and outstanding cents |
| POST /cases/{id}/follow-ups | Assigned analyst | outcome, due_date | 201 with Active case note and updated reminder |
| POST /cases/{id}/receipts | Finance | reference, amount_cents | 201 with receipt ID, balance_cents and status |
| POST /cases/{id}/close | Supervisor | none | 200 Closed with actor and UTC timestamp |
| GET /cases/{id}/history | Supervisor | page, limit | 200 with events ordered by UTC time then event ID |
| GET /reports/regions | Supervisor | region (optional) | 200 with open count, overdue count and outstanding cents per region |

## State transitions and checks

Only Draft cases accept evidence and approval. Assignment moves Approved to Active. Reassignment requires Active. A reminder is overdue strictly before today in the assigned analyst's office time zone. Reject past follow-up dates. Only overdue Active cases contribute to overdue totals.

Lock the case row before posting a receipt. Require Active status and an unused reference. Recompute the balance as approved cents minus the sum of posted cents. Reject zero, negative or excessive payments. Insert the receipt and audit event atomically with the status change. A positive remainder keeps the case Active. Zero moves it to Pending Review. Closure requires Pending Review and a verified zero balance. Closed cases are read-only.

## Acceptance example – R-104

Starting with 120000 approved cents, posting receipt A for 45000 leaves 75000. Replaying A returns 409 without altering the balance. Posting B for 75000 moves the case to Pending Review. A finance user attempting closure receives 403. A supervisor can then close it.
