# Risk assessment — jQuery 1.12.4

## Priority and scope

This assessment concerns a migration of the [reviewed distribution](codebase_overview.md). The risks describe possible effects on a consuming application. No production incident is assumed. Priorities reflect impact and how easily a change can escape routine tests.

- **High** — address before switching traffic. The change can silently lose data, block completion or leave the application on an unsupported release.
- **Medium** — mitigate before converting the affected feature. A focused test or a compatibility adapter can contain the change.
- **Low** — resolve during maintenance. The immediate effect is on developer effort.

## Risk table

| Priority | Risk | Severity | Evidence and consequence | Mitigation and verification |
| --- | --- | --- | --- | --- |
| 1 | Unsupported release | High | The [support policy](https://jquery.com/support/) excludes 1.x. Applications that stay on it cannot rely on ongoing upstream maintenance. | Inventory browser and plugin requirements. Stage an upgrade to a supported version and verify essential user journeys in each required browser. |
| 2 | Partial results discarded | High | [T5](behavior.test.cjs#L63-L74) returns a value and status in one slot. A single-value conversion could silently discard the status or associate it with the wrong request. | Convert each response to a named record before combining operations. Resolve inputs out of order and compare every field. |
| 3 | Workflow stuck in progress | High | [T7–T8](behavior.test.cjs#L85-L116) show that one unfinished queue keeps the collection pending. A missed handoff could leave an interface waiting indefinitely. | Define one completion path per step. Test cancellation, exceptions and multiple elements. Flag unfinished jobs without reporting false success. |
| 4 | Different callback timing | Medium | [T4](behavior.test.cjs#L54-L61) captures synchronous replay. Moving to native promises could cause a view to read stale data before a handler runs. | Move dependent work inside the completion path. Compare the event trace and final displayed value before rollout. |
| 5 | Notifications repeated or lost | Medium | [T1–T2](behavior.test.cjs#L18-L38) distinguish first-event replay from a stopped event. A simplified listener list may repeat an action or omit a late notification. | Keep tests for duplicate firings, late subscribers and explicit false. Check callback counts as well as final state. |
| 6 | Late work after group failure | Medium | [T6](behavior.test.cjs#L76-L83) shows that one input stays pending after its group rejects. A later result might update a screen that already shows an error. | Ignore stale results using a request identifier or cancel work when supported. Test a late success after a rejection. |
| 7 | Hard-to-read state wiring | Low | The [Deferred table](https://github.com/jquery/jquery/blob/1.12.4/dist/jquery.js#L3440-L3457) pairs channels by numeric index. Maintainers must reconstruct the mapping during review. | Document the pairings or use named channels in a wrapper. Retain T3 and add a rejection-first case before refactoring. |

## Decision and validation

Start with a single consumer behind a reversible switch. Capture the old result values, callback order and queue completion states using the [eight characterization tests](behavior.test.cjs). Compare the candidate adapter against those observations before moving another consumer. For a deliberate timing change, obtain agreement on the new contract and add a corresponding test.

Stop rollout if a result disappears, an operation finishes twice or a queue remains pending after all work completes. Restore the previous adapter while investigating. The existing checks establish the legacy reference only. Real-browser compatibility, cancellation and the new adapter still need separate validation.
