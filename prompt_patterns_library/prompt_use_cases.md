# Prompt Use Cases

Choose a use case, open its template and replace each bracketed field with your own data. Remove secrets and personal information before sharing examples.

## Code Quality

- **Refactoring** ([template](prompts/refactoring.md))
  - **Goal**: Simplify nested branches without changing observable behavior or the public API.
  - **Input**: [LANGUAGE] [CODE_BLOCK]
  - **Output**: Revised code, a short rationale and one equivalence test.

- **Style Enforcement** ([template](prompts/style_enforcement.md))
  - **Goal**: Apply the supplied naming and formatting rules. Preserve exported names and flag ambiguous rules.
  - **Input**: [CODE_BLOCK] [STYLE_GUIDE]
  - **Output**: Formatted code and a list of changes grouped by rule.

- **Code Optimization** ([template](prompts/code_optimization.md))
  - **Goal**: Identify repeated work and reduce it while preserving output order. Distinguish estimates from measurements.
  - **Input**: [LANGUAGE] [CODE_BLOCK] [INPUT_SIZE]
  - **Output**: Revised function, before-and-after time and space complexity, and a benchmark plan.

## Debugging

- **Syntax Errors** ([template](prompts/syntax_errors.md))
  - **Goal**: Locate the earliest syntax error and explain the grammar rule behind it. Make the smallest correction possible.
  - **Input**: [LANGUAGE_VERSION] [CODE_BLOCK] [ERROR_MESSAGE]
  - **Output**: Offending line, corrected snippet and a syntax check command.

- **Logic Errors** ([template](prompts/logic_errors.md))
  - **Goal**: Trace the failing input and identify the first point where the computed value diverges from the intended behavior.
  - **Input**: [CODE_BLOCK] [FAILING_INPUT] [EXPECTED_RESULT] [ACTUAL_RESULT]
  - **Output**: Brief trace table, minimal fix and a regression test.

- **Runtime Errors** ([template](prompts/runtime_errors.md))
  - **Goal**: Match the exception to the failing operation. Address its cause without suppressing unrelated exceptions.
  - **Input**: [CODE_BLOCK] [STACK_TRACE] [TRIGGER_INPUT]
  - **Output**: Likely cause with supporting evidence, patch and reproduction steps.

## Documentation

- **README Generation** ([template](prompts/readme_generation.md))
  - **Goal**: Document setup and first use from the supplied project facts. Mark missing commands as unverified.
  - **Input**: [PROJECT_SUMMARY] [DEPENDENCIES] [COMMANDS]
  - **Output**: Markdown README with overview, installation, example usage and tests.

- **Docstring Generation** ([template](prompts/docstring_generation.md))
  - **Goal**: Write a Google-style docstring based on the function body. Include only supported behavior.
  - **Input**: [PYTHON_FUNCTION]
  - **Output**: Insertable docstring with summary, arguments, return value and applicable exceptions.

- **Code Explanation** ([template](prompts/code_explanation.md))
  - **Goal**: Explain the function at the requested level and demonstrate how one input moves through it.
  - **Input**: [CODE_BLOCK] [EXAMPLE_INPUT] [AUDIENCE_LEVEL]
  - **Output**: Plain-language summary, worked example and one common misconception.

## Testing

- **Unit Testing** ([template](prompts/unit_testing.md))
  - **Goal**: Write deterministic tests for normal, boundary and invalid inputs. Isolate external services.
  - **Input**: [FUNCTION] [CONTRACT] [TEST_FRAMEWORK]
  - **Output**: Runnable test code with explicit assertions and a command to run it.

- **Edge Cases** ([template](prompts/edge_cases.md))
  - **Goal**: Identify boundary conditions and invalid values using the specified input constraints. Flag undefined behavior.
  - **Input**: [FUNCTION_SPEC] [INPUT_CONSTRAINTS]
  - **Output**: Table of inputs, expected outcomes and reasons for each case.

- **Test Coverage** ([template](prompts/test_coverage.md))
  - **Goal**: Map uncovered branches to missing scenarios and prioritize tests by impact. Avoid claiming coverage gains before a rerun.
  - **Input**: [SOURCE_CODE] [EXISTING_TESTS] [COVERAGE_REPORT]
  - **Output**: Ranked list of gaps, proposed tests and instructions to verify coverage.
