# Recobro360 – Review and Refine Specifications

The original excerpts come from the [product idea](./product_idea.md), [user stories](./user_stories.md) and [technical specification](./tech_spec.md). Each proposed revision includes a check a reviewer can run against a future implementation.

## User Stories

### Intake across regions · Story 2

**Original**: Match the insurer and claim reference across offices before creating a record.

**Refined**: As an intake clerk, I want the system to compare the trimmed, case-insensitive insurer and claim reference across all regions so that a second office cannot duplicate a case.

**Acceptance criteria**: Given an existing North record for Demo and R-104, submitting South with insurer ` demo ` and reference `r-104` returns 409 and the existing case ID. The case count stays at one. A different insurer may reuse R-104.

**Reason**: Names the exact matching key and distinguishes a duplicate from a legitimate new claim.

### Work queue · Story 5

**Original**: Show only Active cases assigned to me.

**Refined**: As an analyst, I want my Active cases ordered by due date and then case ID so that I can handle overdue work first without seeing another analyst's assignments.

**Acceptance criteria**: Fix the analyst's local date at April 10. An April 9 reminder appears first and is overdue. April 10 is due today. A colleague's April 8 case is absent.

**Reason**: A fixed local date makes the boundary reproducible across time zones.

## APIs

### Receipt posting · Stories 8 and 9

**Original**: POST /cases/{id}/receipts

**Refined**: POST /v1/cases/{id}/receipts accepts a finance session and a JSON body with a unique reference and integer cents. For the Active case R-104, submit the following body using its UUID in the path.

```json
{"reference":"RC-001","amount_cents":45000}
```

**Acceptance criteria**: Starting from 120000 cents, return 201 with 75000 cents remaining. A simultaneous duplicate must return 409. Exactly one receipt and one successful posting event remain.

**Reason**: Makes the unit explicit and connects retry behavior to the ledger and audit history.

### Closure · Story 10

**Original**: POST /cases/{id}/close

**Refined**: POST /v1/cases/{id}/close derives the supervisor identity from the session. Lock the case, require Pending Review, recompute the balance and record closure only when it equals zero.

**Acceptance criteria**: A finance user receives 403. A supervisor with an outstanding balance receives 409. A valid closure returns 200 with Closed status, actor and UTC timestamp. A repeated closure returns 409 without a second event.

**Reason**: Separates authorization from financial eligibility and defines repeated requests.

## Reporting consistency · Story 12

**Original**: Group all cases except Closed by region and report their count.

**Refined**: Count Draft, Approved, Active and Pending Review as open. Count only past-due Active cases as overdue. Sum known balances once per case. Label missing approvals as unknown.

**Acceptance criteria**: For one Draft case, one overdue Active case owing $750 and one Pending Review case, report three open, one overdue and $750 outstanding. After the supervisor closes the settled case, only the open count changes to two.

**Reason**: Keeps case counts distinct from monetary totals and prevents a missing approval from looking like a paid claim.
