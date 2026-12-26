# Copilot Productivity Sprint | Environment setup

This sprint compares the same three Python tasks with and without an AI coding assistant. The configured assistant is OpenAI Codex CLI. Running it in a separate terminal makes it possible to turn assistance off while keeping the IDE, diagnostics and test runner identical.

## Verified tools and versions

| Component | Version | Role |
| --- | --- | --- |
| IDE | JupyterLab 4.7.0 | Edit Python files and run commands in the integrated terminal |
| IDE extensions | jupyterlab-lsp 5.3.0, jupyter-lsp 2.3.1 | Connect the editor to language services |
| Python language server | python-lsp-server 1.15.0 | Standard completions and diagnostics in both series |
| AI assistant | Codex CLI 0.172.0-alpha.2 | Review code and suggest tests in Series B |
| Runtime | CPython 3.12.16, pip 26.3 | Run the exercises in a virtual environment |
| Tests | pytest 9.2.0, pytest-cov 7.1.0, coverage 7.18.0 | Check behavior and statement coverage |
| Timing | Python 3.12.16, time.perf_counter | Measure elapsed time, including review and debugging |
| Version control | Git 2.56.1 and GitHub | Save separate revisions for each attempt |

The verification environment was a Linux x86-64 workspace. The commands below use a POSIX shell. No desktop IDE or browser extension is required.

## 1. Install the IDE, extensions and test tools

From the repository root, use Python 3.12 and keep the virtual environment out of version control.

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install jupyterlab==4.7.0 jupyterlab-lsp==5.3.0 \
  jupyter-lsp==2.3.1 python-lsp-server==1.15.0 \
  pytest==9.2.0 pytest-cov==7.1.0 coverage==7.18.0
python -m pip check
jupyter labextension list
jupyter server extension list
git --version
```

Check that the JupyterLab LSP extension and the server extension both report enabled and OK. Keep the same versions throughout both series.

## 2. Configure the coding assistant

Codex was already installed and signed in through ChatGPT in the workspace. On a fresh machine with npm, use the [official installation instructions](https://github.com/openai/codex#quickstart) or run `npm install -g @openai/codex`. Run `codex login` if needed. Record the installed version before testing because the default release may differ.

Create a launcher in the active virtual environment. It starts in the current exercise directory and requests read-only operation. The developer reviews suggestions and applies edits manually.

```sh
cat > "$VIRTUAL_ENV/bin/sprint-review" <<'SH'
#!/bin/sh
exec codex --cd "$PWD" --sandbox read-only --ask-for-approval on-request "$@"
SH
chmod +x "$VIRTUAL_ENV/bin/sprint-review"
sprint-review --version
sprint-review login status
cd copilot_productivity_sprint
jupyter lab --no-browser --ip=127.0.0.1
```

Open the local URL printed by JupyterLab on the machine running it. In the launcher, choose **Text File** for a Python source file and **Terminal** for commands. Use the activated environment in the terminal. Keep credentials and Jupyter access URLs out of Git.

## 3. Check the setup before timing

In a temporary directory with the environment active, run this small check independently of the benchmark.

```sh
printf 'def double(n):\n    return 2 * n\n' > probe.py
printf 'from probe import double\n\ndef test_double():\n    assert double(4) == 8\n' > test_probe.py
python -m pytest -q --cov=probe --cov-report=term-missing test_probe.py
```

**Observed checks.** JupyterLab started on loopback and was stopped after startup verification. Both LSP components reported OK. The launcher returned the Codex version and confirmed an authenticated session. Dependency checks passed. The single smoke test passed and covered both statements in `probe.py`. These checks measure setup readiness only.

## 4. Keep the comparison consistent

1. **Series A, manual.** Start each [benchmark](benchmark_tasks.md) in a clean directory. Close AI chats and do not start Codex. Standard editor diagnostics, Python documentation and pytest are available.
2. **Series B, assisted.** Start again from the identical instructions and starter material in a separate clean directory. Exclude prior solutions from the working context. Start a fresh `sprint-review` session for each exercise. Decline requests to modify files or expand access. Log prompts and suggestions used.
3. **Time each attempt.** In a second terminal run the command below. Press Enter when starting work and again when every criterion passes or 30 minutes elapse. Include prompts, review, fixes and tests. Mark incomplete attempts at the time limit.
4. Save the source, tests and measured results separately for each task and series. Record the commit ID. Repeating a task may improve speed through practice, so report that limitation.

```sh
python -c 'import time; input("Start [Enter] "); start=time.perf_counter(); input("Stop [Enter] "); print(round(time.perf_counter()-start, 2), "seconds")'
```

**Example prompt for Series B**

> Review this Python 3.12 function against the attached task. Here are the input, expected output, actual output and failing pytest assertion. Identify the smallest reproducible failure, explain the cause, suggest one minimal change and propose a regression test. Leave the acceptance criteria unchanged.

## Design references

The [Holberton sample tasks](https://intranet.hbtn.io/concepts/1410) informed the two series. The [debugging prompts](https://intranet.hbtn.io/concepts/1398) informed the failure report above. The [GitHub productivity study](https://blog.github.com/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/) and [Microsoft Research SPACE framework](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/) motivated tracking correctness and focus alongside time.
