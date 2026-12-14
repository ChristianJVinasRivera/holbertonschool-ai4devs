# Fix Validation

Python 3, Node.js, and GCC (C11 with warnings treated as errors) were used. Each program executes three test cases.

## Bug 1 – bug1_fixed.py
- **Original exit code**: 1
- **Original output/error**: `SyntaxError: expected ':'`
- **Corrected exit code**: 0
- **Manual tweaks**: None beyond the targeted AI suggestion.

| Input | Expected Output | Actual Output | Result |
|---|---|---|---|
| `50` | `50` | `50` | PASS |
| `100` | `90.0` | `90.0` | PASS |
| `200` | `180.0` | `180.0` | PASS |

## Bug 2 – bug2_fixed.js
- **Original exit code**: 0
- **Original output/error**: `'67.5\n21\n0'`
- **Corrected exit code**: 0
- **Manual tweaks**: None beyond the targeted AI suggestion.

| Input | Expected Output | Actual Output | Result |
|---|---|---|---|
| `[80, 90, 100]` | `90` | `90` | PASS |
| `[42]` | `42` | `42` | PASS |
| `[0, 0]` | `0` | `0` | PASS |

## Bug 3 – bug3_fixed.c
- **Original exit code**: 0
- **Original output/error**: `'16\n0\n0'`
- **Corrected exit code**: 0
- **Manual tweaks**: None beyond the targeted AI suggestion.

| Input | Expected Output | Actual Output | Result |
|---|---|---|---|
| `[4, 7, 9], count=3` | `20` | `20` | PASS |
| `[4, 7, 9], count=1` | `4` | `4` | PASS |
| `[4, 7, 9], count=0` | `0` | `0` | PASS |

## Bug 4 – bug4_fixed.py
- **Original exit code**: 1
- **Original output/error**: `ZeroDivisionError: division by zero`
- **Corrected exit code**: 0
- **Manual tweaks**: None beyond the targeted AI suggestion.

| Input | Expected Output | Actual Output | Result |
|---|---|---|---|
| `total=90, people=3` | `30.0` | `30.0` | PASS |
| `total=0, people=2` | `0.0` | `0.0` | PASS |
| `total=100, people=0` | `0` | `0` | PASS |

## Bug 5 – bug5_fixed.js
- **Original exit code**: 0
- **Original output/error**: `'01020\n02.53.25\n0'`
- **Corrected exit code**: 0
- **Manual tweaks**: None beyond the targeted AI suggestion.

| Input | Expected Output | Actual Output | Result |
|---|---|---|---|
| `["10", "20"]` | `30` | `30` | PASS |
| `["2.5", "3.25"]` | `5.75` | `5.75` | PASS |
| `[]` | `0` | `0` | PASS |
