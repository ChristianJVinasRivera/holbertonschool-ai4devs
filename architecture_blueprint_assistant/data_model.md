# Data Model – Recobro360

The selected modular monolith uses one PostgreSQL database. UUID primary keys identify records. Foreign keys prevent orphan records. The [Mermaid ER diagram](./data_model.mmd) uses a circle for optional participation, a bar for one and a fork for many.

## Entities and relationships

| Entity | Fields and responsibility | Relationship and rule |
| --- | --- | --- |
| STAFF | id, display_name, role, office_timezone, active | One staff member can register or own many cases. Disable accounts without deleting history. |
| RECOVERY_CASE | id, insurer_key, claim_key, region, status, approved_cents, clerk_id, owner_id | One registering clerk and at most one current owner. Enforce uniqueness on the normalized insurer and claim pair across regions. |
| EVIDENCE | id, case_id, kind, simulated_ref | Each item belongs to one case. Approval requires both expense and incident evidence. |
| RECEIPT | id, case_id, posted_by, reference, amount_cents, posted_at | Each receipt belongs to one case and one finance officer. Require positive cents and a globally unique, trimmed, lowercased reference. |
| FOLLOW_UP | id, case_id, actor_id, due_date, outcome, created_at | Store one initial reminder at assignment and append later actions. The latest entry supplies the next due date for an Active case. |
| AUDIT_EVENT | id, case_id, actor_id, action, occurred_at, change_summary | Append the first event with case creation and later events with each successful change. Record approval and closure actors here. |

## Transaction and reporting rules

Draft cases have a null approved amount. Approval sets a positive amount. Assignment requires an active analyst and moves Approved to Active. For a receipt, lock the case, require Active status, subtract posted cents from approved cents and reject amounts exceeding the remainder. Commit the receipt, updated status and audit event together. Pending Review requires zero outstanding cents. Only a supervisor can close the case after rechecking the balance.

R-104 starts with 120000 approved cents. Receipt A for 45000 leaves 75000. Repeating A changes nothing. Receipt B for 75000 moves the case to Pending Review. A draft with unknown approval must remain distinct from a settled balance. Aggregate receipts by case before joining evidence, since two documents would otherwise double a receipt total. Index receipts by case_id and follow-ups by case_id and created_at. Store timestamps in UTC and evaluate reminders in the owner's office time zone.

```mermaid
erDiagram
  STAFF ||--o{ RECOVERY_CASE : registers
  STAFF o|--o{ RECOVERY_CASE : owns
  RECOVERY_CASE ||--o{ EVIDENCE : contains
  RECOVERY_CASE ||--o{ RECEIPT : receives
  STAFF ||--o{ RECEIPT : posts
  RECOVERY_CASE ||--o{ FOLLOW_UP : schedules
  STAFF ||--o{ FOLLOW_UP : records
  RECOVERY_CASE ||--|{ AUDIT_EVENT : generates
  STAFF ||--o{ AUDIT_EVENT : performs
  STAFF {
    uuid id PK
    string display_name
    string role
    string office_timezone
    boolean active
  }
  RECOVERY_CASE {
    uuid id PK
    string insurer_key
    string claim_key
    string region
    string status
    bigint approved_cents
    uuid clerk_id FK
    uuid owner_id FK
  }
  EVIDENCE {
    uuid id PK
    uuid case_id FK
    string kind
    string simulated_ref
  }
  RECEIPT {
    uuid id PK
    uuid case_id FK
    uuid posted_by FK
    string reference UK
    bigint amount_cents
    timestamp posted_at
  }
  FOLLOW_UP {
    uuid id PK
    uuid case_id FK
    uuid actor_id FK
    date due_date
    string outcome
    timestamp created_at
  }
  AUDIT_EVENT {
    uuid id PK
    uuid case_id FK
    uuid actor_id FK
    string action
    timestamp occurred_at
    string change_summary
  }
```
