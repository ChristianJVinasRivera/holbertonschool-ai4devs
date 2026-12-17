# Reflection on AI-Assisted Specification Writing

## Introduction

Can a case have a zero balance and still be open? That question became the most useful way to review Recobro360, a proposed tool for insurance recovery teams. The project started with a familiar coordination problem. Two regional offices might work on the same claim while looking at different payment records. The assignment was to describe how a shared system should behave before anyone builds it. AI helped turn that idea into a set of decisions that a developer, a finance officer and a supervisor could examine together.

## AI Strengths

AI was particularly helpful at organizing work by role. The initial idea included intake, evidence review, follow-up, receipts and reporting. Writing separate stories for a clerk, analyst, finance officer and supervisor exposed the handoffs between them. A clerk can collect evidence, for example, while a supervisor decides whether the amount is ready for outreach. That distinction gave the technical specification a concrete reason to check permissions on each operation.

Another strength was the ability to carry a small example through several documents. In case R-104, an approved amount of $1,200 and a first payment of $450 leave $750 outstanding. The same example appears in the request draft, the receipt workflow and the closure checks. Expressing the amounts in cents for the API made it possible to compare the numbers across documents without ambiguity.

## AI Weaknesses

An early instruction to reject duplicate receipts sounded complete. Reading it from the perspective of two offices exposed a gap. What happens when both submit the same receipt before either sees the other's entry? A check performed before saving could allow both requests to proceed. The revised specification combines a unique reference with a transaction and describes the expected result. One request succeeds, the other receives a conflict response, and the balance changes once.

A more surprising issue appeared in reporting. Both an unapproved draft and a fully paid file could appear to contribute nothing to a regional total. The first amount is unknown. The second is known to be zero. Showing both as paid would give a supervisor a misleading picture of the workload. A worked example with three cases helped clarify the difference between counting files and summing money.

## Human Role

The decision to reserve closure for a supervisor is a workflow choice. A finance officer can confirm that the final receipt brings the balance to zero, but the supervisor still needs to review the record. This explains why Pending Review exists and why a settled file remains in the open count. Before deployment, the people responsible for that process would need to confirm the division of duties.

Human review also defines the limits of the product. An operational reminder is a date selected by staff. Calculating a legal deadline would require separate expertise and validation. Keeping those responsibilities distinct prevents a convenient scheduling feature from making a promise the pilot cannot support.

## Lessons Learned

For future projects, I would give AI one ordinary case, one boundary case and one conflicting action before asking for a full specification. I would then ask a person from each role to walk through those examples and identify any decision they could not make from the written instructions.

The most useful review question is what should remain unchanged after a rejected action. A duplicate receipt must leave the balance and successful posting history intact. A denied closure must leave the case available for review. Those statements give developers concrete behavior to implement and testers a way to detect errors. They also make clear which claims still need verification once working software exists.
