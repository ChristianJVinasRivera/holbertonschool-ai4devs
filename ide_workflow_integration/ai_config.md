# AI assistant configuration

## Review the active file

The workflow uses **Codex CLI** in a terminal. The [project settings](settings.json) choose a language policy, [review.py](review.py) builds the instructions, and [VS Code Tasks](.vscode/tasks.json) provides a preview and an interactive review. A JupyterLab terminal can invoke the same launcher directly.

| Active file | What the assistant checks | Example regression test |
| --- | --- | --- |
| Python (.py) | Black style, type hints, valid quantities, atomic updates and parameterized SQL | Reject an order when the second item is unavailable and verify the first count stays unchanged. |
| JavaScript (.js, .mjs, .cjs) | ES2022 style, strict equality, safe integers, HTTP status and rejected promises | Simulate a 404 response and verify the caller does not report success. |

## Setup

1. Open `ide_workflow_integration` as the VS Code folder. This locates the project tasks in `.vscode/tasks.json`. In JupyterLab, open a terminal in the same folder.
2. Check `python3 --version` and `codex --version`. The verified workspace uses Python 3.12.16 and Codex CLI 0.172.0-alpha.2. The launcher uses the Python standard library. The preview works without an AI account.
3. For a live review, install the [Codex CLI](https://github.com/openai/codex#quickstart) if needed, run `codex login` and confirm with `codex login status`. Keep credentials outside the project.
4. Save a Python or JavaScript file inside this folder. Open **Terminal → Run Task → AI: Preview review prompt**. Check the displayed filename, language and focus areas.
5. For a file approved for AI review, choose **AI: Review active file**. Codex opens in the terminal with read-only sandboxing and on-request approvals. Decline requests for broader access. Review the proposed test and fix before making any changes.

### Try it from a terminal

```sh
python3 review.py review.py
```

The first lines identify the selected policy.

```text
Review "review.py" (python).
Focus on correctness, security, performance, missing tests.
Style guide: Black with 88 columns and PEP 8 naming
```

To start an interactive review of the same file, run `python3 review.py --run review.py`. The preview prints instructions only. A live session can read code, so exclude private data and secrets.

## Specialized workflow — code review

The launcher reads `settings.json` from the module root. This is the launcher's configuration file. It does not change global VS Code or GitHub Copilot preferences.

- `languages` maps extensions to style guides, validation rules and testing conventions. Adjust each language independently.
- `workflows.code_review.enabled` turns the workflow on or off. Set it to `false` to block both preview and review.
- `focus_areas` prioritizes correctness, security, performance and missing tests. The instructions request a line reference, triggering input, likely impact, minimal fix and regression test.
- The launcher rejects unsupported extensions, missing files and paths resolving outside this project. A read-only session still requires human review of any proposed change.

### Example finding from the baseline

In the [starter reservation function](../copilot_productivity_sprint/benchmark_tasks.md#task-3---fix-partial-order-reservations), the line `stock[sku] -= units` runs before the entire order has been checked. With five mugs and one bag, an order for two mugs and three bags returns false but leaves only three mugs. A regression test must check both the return value and the original inventory. Validate the whole order before subtracting units.

## Verify the integration

With pytest available, run `python3 -m pytest -q test_review.py` from the module folder. The [six offline checks](test_review.py) cover Python and JavaScript selection, unsupported files, external symlinks, disabled review and the arguments passed by both IDE tasks. All six passed in the project workspace. The launch test substitutes a mock for the CLI process. The preview ran directly. Live desktop interaction and AI output are outside those tests.

## References

- [Holberton specialized prompts](https://intranet.hbtn.io/concepts/1411) and [VS Code setup](https://intranet.hbtn.io/concepts/1412) informed the review checklist and task structure.
- [VS Code Tasks](https://code.visualstudio.com/docs/debugtest/tasks) provides the process integration. The [GitHub Copilot configuration guide](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/configure-in-ide?tool=vscode) describes the alternative extension approach.
- The [IntelliJ Platform SDK](https://plugins.jetbrains.com/docs/intellij/welcome.html) describes native plugins. The terminal launcher keeps the review policy usable across editors without a custom plugin.
