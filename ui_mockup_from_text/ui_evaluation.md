# UI Evaluation

Scope: mockups_v3, three static 420 × 860 screens. Scale: 1 = blocks the task, 3 = usable with friction, 5 = clear in the reviewed state. This is an inspection, not a user test.

| Heuristic | Score (1–5) | Notes |
| --- | --- | --- |
| Visual hierarchy | 4 | Dashboard leads with $174 remaining and separates due dates from task names. The spending bar lacks its own label. Add “42% spent” beside it. |
| Learnability and flow | 4 | Add expense uses the same wording on Dashboard and History. The form includes Cancel and Save $24.00. A confirmation and undo state would close the loop. |
| Accessibility | 3 | The active tab has an underline as well as color. Date headings are small and the 24 px task squares need larger touch areas. Test zoom, focus order and screen reader labels in a working build. |
| Visibility of system status | 4 | History totals $32 + $18 + $48 + $28 = $126. Dashboard shows $300 − $126 = $174. The form previews $150 remaining after a pending $24 purchase. Show a saved indicator once committed. |
| Error prevention | 3 | The amount appears on the save button, giving a second chance to catch a typo. Add inline feedback for zero, invalid or duplicate amounts. |

Next test: ask a student to record printing against the correct task, then find the purchase in History. Observe whether they distinguish the projected balance from the current one.
