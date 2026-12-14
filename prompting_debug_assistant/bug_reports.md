# Structured Bug Reports

## Bug Report – bug1.py
- **Summary**: Syntax error; observed SyntaxError: expected ':'.
- **Root Cause**: The if statement lacks a colon, preventing Python from parsing the file.
- **Resolution**: Add the colon after the condition. AI-generated patch; no additional manual changes were needed for the defined cases.
- **Lesson Learned**: A syntax check should precede functional testing.
- **Validation**: Three matching outputs and exit code 0 in `bug1_fixed.py`.

## Bug Report – bug2.js
- **Summary**: Logical error; observed '67.5\n21\n0'.
- **Root Cause**: The denominator adds one to the number of grades, producing a smaller mean without an exception.
- **Resolution**: Divide by grades.length instead of grades.length + 1. AI-generated patch; no additional manual changes were needed for the defined cases.
- **Lesson Learned**: Check numerical invariants and simple known answers.
- **Validation**: Three matching outputs and exit code 0 in `bug2_fixed.js`.

## Bug Report – bug3.c
- **Summary**: Off-by-one / loop logic; observed '16\n0\n0'.
- **Root Cause**: The loop begins at index 1, so index 0 is never included.
- **Resolution**: Initialize the index to zero while keeping i < count. AI-generated patch; no additional manual changes were needed for the defined cases.
- **Lesson Learned**: Test a single element and an empty logical range as well as ordinary arrays.
- **Validation**: Three matching outputs and exit code 0 in `bug3_fixed.c`.

## Bug Report – bug4.py
- **Summary**: Runtime exception; observed ZeroDivisionError: division by zero.
- **Root Cause**: Division by zero raises ZeroDivisionError when the number of people is zero.
- **Resolution**: Handle the zero-person case before division. AI-generated patch; no additional manual changes were needed for the defined cases.
- **Lesson Learned**: Define the expected behavior for zero denominators before implementing a guard.
- **Validation**: Three matching outputs and exit code 0 in `bug4_fixed.py`.

## Bug Report – bug5.js
- **Summary**: Data type misuse; observed '01020\n02.53.25\n0'.
- **Root Cause**: The reduce callback adds raw strings to a numeric accumulator; JavaScript coerces the accumulator to a string and concatenates.
- **Resolution**: Convert each validated string with Number(value) before adding. AI-generated patch; no additional manual changes were needed for the defined cases.
- **Lesson Learned**: Validate input at the boundary and distinguish numeric addition from concatenation.
- **Validation**: Three matching outputs and exit code 0 in `bug5_fixed.js`.
