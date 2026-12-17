# Prompt Testing Examples

The five ChatGPT responses below were checked with Python 3. Each prompt uses the concrete input immediately below it. Feedback records a separate check.

## Example 1 – Refactoring Prompt

**Prompt** ([source](./refactoring.md)): Act as a senior developer. Simplify nested branches without changing observable behavior or the public API. Return the following format. Revised code, a short rationale and one equivalence test.

**Input**:

```text
Language: Python 3
Code:
def allowed(active, owner):
    if active:
        if owner:
            return True
    return False
```

**AI Output**:

Save the original as `original` before running the comparison. The conjunction keeps short-circuit evaluation. `bool` preserves the Boolean return type.

```python
def allowed(active, owner):
    return bool(active and owner)

for a in (False, True, 2, ""):
    for b in (False, True, "yes", None):
        assert allowed(a, b) is original(a, b)
```

**Feedback**: All 16 comparisons passed. Returning `active and owner` alone would leak values such as `"yes"`. The sample does not cover objects with custom truth methods.

## Example 2 – Syntax Errors Prompt

**Prompt** ([source](./syntax_errors.md)): Act as a language tutor. Locate the earliest syntax error and explain the grammar rule behind it. Make the smallest correction possible. Return the following format. Offending line, corrected snippet and a syntax check command.

**Input**:

```text
Language version: Python 3.11
Error message: SyntaxError: expected ':'
Code:
def double(n)
    return n * 2
```

**AI Output**:

Line 1 needs a colon after the parameter list to introduce the function suite. Save the correction as `double.py` and run `python3 -m py_compile double.py`.

```python
def double(n):
    return n * 2
```

**Feedback**: The original failed to parse on line 1. The fix compiled, and `double(4)` returned 8. Compilation alone would miss an incorrect multiplier.

## Example 3 – Logic Errors Prompt

**Prompt** ([source](./logic_errors.md)): Act as a debugging specialist. Trace the failing input and identify the first point where the computed value diverges from the intended behavior. Return the following format. Brief trace table, minimal fix and a regression test.

**Input**:

```text
Failing input: count([2, 5, 8], 5)
Expected result: 2 (include the threshold)
Actual result: 1
Code:
def count(values, limit):
    return sum(x > limit for x in values)
```

**AI Output**:

| x | Original contribution | Required contribution |
|---|---|---|
| 2 | 0 | 0 |
| 5 | 0 | 1 |
| 8 | 1 | 1 |

The first divergence occurs at 5. Include equality in the comparison.

```python
def count(values, limit):
    return sum(x >= limit for x in values)

assert count([2, 5, 8], 5) == 2
```

**Feedback**: The regression test failed on the original and passed after the one-character fix. The expected result clarified whether equality counted.

## Example 4 – Docstring Generation Prompt

**Prompt** ([source](./docstring_generation.md)): Act as a python developer. Write a Google-style docstring based on the function body. Include only supported behavior. Return the following format. Insertable docstring with summary, arguments, return value and applicable exceptions.

**Input**:

```text
Python function:
def first(items):
    return items[0]
```

**AI Output**:

```python
"""Return the element at index zero.

Args:
    items: A sequence supporting integer indexing.

Returns:
    The first element of the sequence.

Raises:
    IndexError: If the sequence is empty.
"""
```

**Feedback**: Verified with a list, a string and an empty list. This describes sequences accurately. A mapping without key 0 raises `KeyError`, so the sequence assumption should remain explicit.

## Example 5 – Unit Testing Prompt

**Prompt** ([source](./unit_testing.md)): Act as a test engineer. Write deterministic tests for normal, boundary and invalid inputs. Isolate external services. Return the following format. Runnable test code with explicit assertions and a command to run it.

**Input**:

```text
Contract: Return the last character of a nonempty string. Raise ValueError for an empty string.
Test framework: Python unittest
Function:
def last(text):
    if not text:
        raise ValueError("empty")
    return text[-1]
```

**AI Output**:

Place these tests below the function in `test_last.py`. Run `python3 -m unittest -v test_last`.

```python
import unittest

class LastTests(unittest.TestCase):
    def test_word(self):
        self.assertEqual(last("code"), "e")

    def test_single(self):
        self.assertEqual(last("x"), "x")

    def test_empty(self):
        with self.assertRaises(ValueError):
            last("")
```

**Feedback**: All three tests passed. The single-character case checks the shortest valid input. The contract says nothing about non-string values, so the tests leave that behavior open.
