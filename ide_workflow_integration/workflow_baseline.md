# Workflow Baseline

## Current IDE Setup

The starting point is the [previous sprint environment](../copilot_productivity_sprint/setup_notes.md) in a Linux x86-64 workspace. This snapshot covers the project environment and repository activity through [c829b3c](https://github.com/ChristianJVinasRivera/holbertonschool-ai4devs/commit/c829b3c46266bc23375d8e02da1a7191b3116866), before adding the IDE review tasks.

| Tool | Current use |
| --- | --- |
| JupyterLab 4.7.0 | Edit Python files and run tests in the integrated terminal |
| jupyterlab-lsp 5.3.0, jupyter-lsp 2.3.1 and python-lsp-server 1.15.0 | Provide completion and diagnostics |
| CPython 3.12.16, pytest 9.2.0 and pytest-cov 7.1.0 | Run examples, regression tests and coverage checks |
| Codex CLI 0.172.0-alpha.2 | Request a review from a separate terminal session |
| Git 2.56.1, GitHub and Holberton | Compare changes, save revisions and check submissions |

## Current workflow

1. Read the task and list the required inputs, outputs and failure cases.
2. Edit a source file, save it and run the corresponding pytest command from the terminal.
3. Inspect the first failure and reproduce it with a small input. When using AI, supply the file, relevant language rules and expected behavior manually.
4. Edit the implementation and rerun the same tests. Inspect the diff before committing.
5. Verify the files on GitHub and run the Holberton correction separately.

## Pain Points

| Friction | Consequence | Change to evaluate |
| --- | --- | --- |
| The review prompt has to be assembled for each language. | A JavaScript review can inherit Python assumptions or miss an async failure. | Select the policy from the active file extension. |
| Test commands and source paths are entered by hand. | A green result may belong to a different file. | Preview the precise target before review and keep its regression test next to it. |
| A return value alone can hide a partial write. | A rejected order can still reduce inventory. | Ask for a failing input and assert the complete state after rejection. |
| Git history and school grading are separate. | A commit alone cannot establish that the submission passed. | Record the revision and the checker outcome independently. |

## Productivity Metrics

| Metric | Observed baseline | Measurement |
| --- | --- | --- |
| Average time per validation task | 1.164 seconds | Five full pytest processes against the unchanged starter, timed from launch through exit |
| Initial test pass rate | 3/8 (37.5%) | Eight distinct reservation cases, with five failures reproduced on each run |
| Bug fix rate in the exercise | 5/5 failed cases resolved (100%) | A temporary correction passed 8/8 cases on five runs. Several cases share one cause. |
| Commits per week | 6 commits | Seven calendar dates, December 20–26, 2026 UTC, through the snapshot above. One UI revision, three API revisions and two sprint revisions. |

### How the measurements were collected

The [reservation exercise](../copilot_productivity_sprint/benchmark_tasks.md#task-3---fix-partial-order-reservations) supplied the starter. In a temporary directory, the test suite checked a successful order, an empty order, an unknown SKU, insufficient stock on the second line and four invalid quantities (zero, negative, fractional and boolean). Rejected orders had to leave both inputs unchanged.

The starter deducted two mugs before discovering a shortage of bags. The temporary fix validated every item before updating stock. Python's `time.perf_counter()` measured `python -m pytest -q test_reservation.py` including process startup.

| Run | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Starter, seconds | 1.042 | 0.919 | 0.946 | 1.277 | 1.638 |
| Temporary fix, seconds | 1.064 | 0.851 | 0.843 | 0.646 | 0.738 |

The weekly count comes from GitHub commit history. To reproduce it in a full clone, run the following command from the repository root.

```sh
git rev-list --count --since="2026-12-20T00:00:00Z" c829b3c46266bc23375d8e02da1a7191b3116866
```

These are repository and test measurements. They do not measure a person's coding speed or establish an AI productivity gain. Passing tests also produce less failure output. For a future comparison, time the same review from opening the source to confirming a regression test, record any missed defects and compare equivalent tasks under the same conditions.

The [MSR conference](https://dl.acm.org/conference/msr) and its [technical track](https://conf.researchr.org/track/msr-2026/msr-2026-technical-papers) informed the choice to combine repository evidence with test results.
