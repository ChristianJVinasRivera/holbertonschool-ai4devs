# Prompt Patterns Library

## Introduction

This library collects twelve reusable prompts for software development. Choose a task below or browse the [use case index](./prompt_use_cases.md) to compare the inputs and deliverables before opening a template.

## Categories


### Code Quality

Improve existing code while protecting its behavior.

- [Refactoring](./prompts/refactoring.md) — Simplify nested branches without changing observable behavior or the public API.
- [Style Enforcement](./prompts/style_enforcement.md) — Apply the supplied naming and formatting rules.
- [Code Optimization](./prompts/code_optimization.md) — Identify repeated work and reduce it while preserving output order.

### Debugging

Choose a template based on whether parsing fails, a result is wrong or an exception interrupts execution.

- [Syntax Errors](./prompts/syntax_errors.md) — Locate the earliest syntax error and explain the grammar rule behind it.
- [Logic Errors](./prompts/logic_errors.md) — Trace the failing input and identify the first point where the computed value diverges from the intended behavior.
- [Runtime Errors](./prompts/runtime_errors.md) — Match the exception to the failing operation.

### Documentation

Explain behavior to users, maintainers or learners.

- [README Generation](./prompts/readme_generation.md) — Document setup and first use from the supplied project facts.
- [Docstring Generation](./prompts/docstring_generation.md) — Write a Google-style docstring based on the function body.
- [Code Explanation](./prompts/code_explanation.md) — Explain the function at the requested level and demonstrate how one input moves through it.

### Testing

Turn a contract or coverage report into checks for specific behavior.

- [Unit Testing](./prompts/unit_testing.md) — Write deterministic tests for normal, boundary and invalid inputs.
- [Edge Cases](./prompts/edge_cases.md) — Identify boundary conditions and invalid values using the specified input constraints.
- [Test Coverage](./prompts/test_coverage.md) — Map uncovered branches to missing scenarios and prioritize tests by impact.

## Example Usage

1. Open [Logic Errors](./prompts/logic_errors.md) and copy the template into your AI assistant.
2. Replace the code field with `def passes(score): return score > 70`. Supply `passes(70)` as the failing input, `True` as expected and `False` as observed. State that 70 is a passing score.
3. Check the proposed fix against 69, 70 and 71. The expected results are false, true and true respectively.

See [prompt_examples.md](./prompts/prompt_examples.md) for five worked examples with AI responses and feedback. Remove credentials and personal data from any code or logs before sharing them.
