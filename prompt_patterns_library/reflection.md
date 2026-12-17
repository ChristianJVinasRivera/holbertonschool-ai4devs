# Reflection on Prompt Design

## Introduction

The smallest change in this project was a single equals sign. A Python function counted values above a limit, but the requirement included values equal to that limit. Both versions ran without raising an exception. The difference became visible only when the example included the boundary and specified what should happen there. That experience shaped how I evaluated the twelve templates in this library. A useful prompt should give the reader a way to check the answer.

## Easy vs Hard Prompt Types

Syntax repair was the easiest task to generalize. The interpreter already provides a location and a description of the problem. In the double function, the message pointed to a missing colon. Asking for the smallest correction kept the response focused on the function header. A compilation check confirmed that Python could read the revised code. Calling the function with 4 answered a separate question about whether it actually returned 8.

Logic errors were harder because the same expression can be correct under different requirements. Counting values strictly above five makes sense in one application. Counting values of five or more makes sense in another. A reusable template needs room for the developer to explain that distinction. Performance questions pose a similar challenge. An optimization that saves time on large inputs may consume extra memory, so a recommendation needs a workload and a way to measure the tradeoff.

## Key Elements

The role helped define what kind of attention the task needed. A language tutor could explain why a colon introduces a function body. A test engineer needed to translate a contract into assertions that another developer could run. Tone mattered most when describing uncertainty. A direct explanation made the syntax correction easy to follow, while a qualified statement was more appropriate when the input type was unclear.

The placeholders carried the details that made each response useful. Separating the failing input, expected result and actual result forced the counting example to state its requirement explicitly. The requested trace table then made it possible to see exactly where the two totals began to differ.

## Impact on Output

The refactoring example showed why I would keep an equivalence test in the output format. The original function always returned a Boolean. Python allows a conjunction to return one of its operands, so a shorter expression could accidentally return a string. The suggested solution wrapped the conjunction in bool. All sixteen comparisons passed, including cases with an empty string and a nonempty string. Those cases made the test more informative than a check using only True and False.

The docstring example exposed a limitation. The function returned the item at index zero, and the generated documentation described a sequence. That explanation worked for a list and a string. An empty list raised the documented IndexError. A dictionary without a zero key, however, would raise KeyError. The function body alone could not establish which types the author intended to support. I would ask for an explicit input contract before publishing that documentation.

## Future Work

I would add an optional assumptions field and a small set of reference inputs for each template. For the counting function, I would include an empty list, repeated boundary values and a case where every value exceeds the limit. I would then compare successive prompt versions on the same inputs and record which assertions passed, which assumptions remained unsupported and how much editing the response needed. That record would help future contributors decide whether a change actually improved the library.
