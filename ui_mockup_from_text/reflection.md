# Reflection on AI in UI Design

## Where AI helped most

TaskFlow began with a practical question. Can a student buying supplies for a class project tell whether a purchase fits the budget without leaving the task list? AI helped turn that question into three connected views. The dashboard explains the current position, the expense form previews a decision, and history provides the records behind the total.

The most useful part of generating the screens in code was the ability to reuse one layout across revisions. A change to the navigation could appear in all three views at once. That made it easier to compare the effect of a particular prompt while keeping the example purchases, screen size and language stable.

## Where the designs struggled

The first version exposed a weakness in the brief. Asking for a simple list produced a readable set of rows, but the amount already spent looked much like an ordinary line of text. The reader still had to work out how much money was available. In the second version the large blue panel gave the linked task the strongest emphasis on the form. That looked consistent with the other screens, yet it drew attention away from the amount a person was about to save.

## How iteration improved the flow

The third prompt described the decision in concrete terms. With a $300 budget and $126 in recorded expenses, the dashboard shows $174 available. Entering $24 for printing previews a balance of $150. Repeating the amount on the save button gives the user another opportunity to notice an error. Grouping purchases by date also removes repeated text from the history list.

## Lessons for the next prototype

A useful prompt specifies the information a person needs before acting. It also helps to carry one realistic example through every screen and check the arithmetic independently. The pending purchase should appear in history only after the user saves it.

Static images leave several questions open. Can someone enlarge the text without losing the amount? Can a keyboard user cancel an entry? What happens after a duplicate purchase? The next prototype should include validation, confirmation and undo. Observing someone complete the printing example would provide stronger evidence of usability than assigning a higher score to a polished screen.
