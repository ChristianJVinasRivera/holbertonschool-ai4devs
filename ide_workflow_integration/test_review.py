"""Offline checks for the IDE review launcher."""

import json
import sys
from pathlib import Path
from unittest.mock import patch

import pytest

import review


@pytest.fixture
def project(tmp_path: Path) -> Path:
    root = tmp_path / "demo"
    root.mkdir()
    (root / "settings.json").write_bytes((review.ROOT / "settings.json").read_bytes())
    return root


@pytest.mark.parametrize(
    "suffix, expected, unrelated",
    [(".py", "pytest", "node:test"), (".js", "node:test", "pytest")],
)
def test_select_policy(
    project: Path, suffix: str, expected: str, unrelated: str
) -> None:
    source = project / ("sample file" + suffix)
    source.write_text("PRIVATE_SAMPLE", encoding="utf-8")
    prompt = review.build_prompt(source, project)
    assert expected in prompt and unrelated not in prompt
    assert source.name in prompt and "PRIVATE_SAMPLE" not in prompt
    assert "security" in prompt and "performance" in prompt


def test_reject_unsupported_file(project: Path) -> None:
    with pytest.raises(ValueError, match="extension"):
        review.build_prompt(project / "settings.json", project)


def test_reject_external_target(project: Path) -> None:
    external = project.parent / "outside.py"
    external.touch()
    link = project / "linked.py"
    link.symlink_to(external)
    with pytest.raises(ValueError, match="inside"):
        review.build_prompt(link, project)


def test_disabled_workflow(project: Path) -> None:
    config = project / "settings.json"
    settings = json.loads(config.read_text(encoding="utf-8"))
    settings["workflows"]["code_review"]["enabled"] = False
    config.write_text(json.dumps(settings), encoding="utf-8")
    source = project / "sample.py"
    source.touch()
    with pytest.raises(ValueError, match="disabled"):
        review.build_prompt(source, project)


def test_ide_tasks(capsys: pytest.CaptureFixture[str]) -> None:
    root = review.ROOT
    tasks = json.loads((root / ".vscode/tasks.json").read_text(encoding="utf-8"))
    preview, run = tasks["tasks"]

    def argv(task: dict) -> list[str]:
        return [
            arg.replace("${workspaceFolder}", str(root)).replace("${file}", __file__)
            for arg in task["args"]
        ]

    with patch("review.subprocess.call", return_value=0) as launch:
        with patch.object(sys, "argv", argv(preview)):
            assert review.main() == 0
        launch.assert_not_called()
        prompt = capsys.readouterr().out.rstrip()
        with patch.object(sys, "argv", argv(run)):
            assert review.main() == 0
        launch.assert_called_once_with(
            [
                "codex",
                "--sandbox",
                "read-only",
                "--ask-for-approval",
                "on-request",
                prompt,
            ],
            cwd=root,
        )
