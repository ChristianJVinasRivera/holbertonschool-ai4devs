# Recobro360 User Stories

### User Story 1 – Register a case

As an intake clerk, I want to register a claim so that I can track recovery work under one reference.

**Acceptance Criteria**:

- Require insurer, claim reference and region before saving.
- A valid submission creates a unique case ID in Draft status.
- If the region is missing, show a field error and create no record.

**Priority**: MVP

### User Story 2 – Prevent duplicate intake

As an intake clerk, I want to locate a matching record so that two offices avoid pursuing the same claim.

**Acceptance Criteria**:

- Trim surrounding spaces and ignore case when comparing insurer and claim reference.
- If both fields match an existing case in any region, show its ID and block creation.
- Allow the same reference under a different insurer.

**Priority**: MVP

### User Story 3 – Review evidence

As a supervisor, I want to review the supporting documents so that outreach uses a verified amount.

**Acceptance Criteria**:

- List any missing expense statement or incident record and block approval until both are present.
- Reject an approved amount of zero or less.
- With both records and a positive USD amount, approval marks the case Approved and records the reviewer.

**Priority**: MVP

### User Story 4 – Assign ownership

As a supervisor, I want to assign an analyst so that responsibility for each approved case is clear.

**Acceptance Criteria**:

- Require an active analyst and a follow-up date to assign an Approved case.
- Assignment moves the case to Active and places it in the selected analyst’s queue.
- Reassignment removes it from the previous queue and preserves the previous owner in history.

**Priority**: MVP

### User Story 5 – Prioritize follow-ups

As a recovery analyst, I want to see overdue cases first so that I can address missed follow-ups.

**Acceptance Criteria**:

- Show only Active cases assigned to me.
- Mark dates before today in the office time zone as overdue. A case due today stays unflagged.
- Sort by earliest due date, breaking ties by case ID.

**Priority**: High

### User Story 6 – Prepare a recovery request

As a recovery analyst, I want to prepare a request for the current balance so that I avoid requesting money already received.

**Acceptance Criteria**:

- Only the assigned analyst can generate a draft for an Active case.
- Include the case ID, approved amount, total received and remaining balance.
- For R-104 with $1,200.00 approved and $450.00 received, a new draft requests $750.00.

**Priority**: MVP

### User Story 7 – Record follow-up

As a recovery analyst, I want to log an outreach outcome so that the next analyst can continue the conversation.

**Acceptance Criteria**:

- Require an outcome and a new follow-up date for an Active case.
- Reject a date earlier than the office’s current date without changing the existing reminder.
- Saving appends a dated note and updates the queue with the new date.

**Priority**: High

### User Story 8 – Post a receipt

As a finance officer, I want to record a payment so that the balance reflects the latest receipt.

**Acceptance Criteria**:

- Require an Active case, a unique receipt reference and a positive USD amount no greater than the balance.
- Reject a repeated receipt reference without changing the balance.
- Posting $450.00 against $1,200.00 leaves $750.00 and keeps the case Active.

**Priority**: MVP

### User Story 9 – Identify settled balances

As a finance officer, I want to route fully paid cases to review so that supervisors can verify settlement.

**Acceptance Criteria**:

- Posting the remaining $750.00 on R-104 produces a balance of $0.00.
- A zero balance moves the case to Pending Review and removes it from the active queue.
- Block further receipts while review is pending.

**Priority**: MVP

### User Story 10 – Approve closure

As a supervisor, I want to confirm settlement so that unpaid cases remain open.

**Acceptance Criteria**:

- Reject closure when any balance remains or the status is not Pending Review.
- Deny closure attempts by users without the supervisor role.
- Approval records the supervisor and timestamp, sets status to Closed and blocks new requests.

**Priority**: MVP

### User Story 11 – Audit case history

As a supervisor, I want to inspect the event history so that I can explain changes to a case.

**Acceptance Criteria**:

- Show approvals, assignments, follow-ups, receipts and closure in chronological order.
- Each entry includes the actor, timestamp and action.
- Reassigning a case preserves both assignment events and their respective owners.

**Priority**: High

### User Story 12 – Compare regional workloads

As a supervisor, I want to compare office workloads so that I can direct support to the teams with overdue work.

**Acceptance Criteria**:

- Group all cases except Closed by region and report their count.
- Count only Active cases with a past due date as overdue.
- For two Active cases with balances of $750.00 and $50.00 in one region, show $800.00 outstanding when no other cases exist there.

**Priority**: Medium
