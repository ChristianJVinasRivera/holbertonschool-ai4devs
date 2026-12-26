"""Preview a language-specific review or open it in the Codex terminal."""

import argparse
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build_prompt(source: Path, root: Path = ROOT) -> str:
    """Select the review policy for a saved file inside the project."""
    path = source.resolve(strict=True)
    if not path.is_file() or not path.is_relative_to(root):
        raise ValueError("Select a regular file inside the project folder.")
    config = json.loads((root / "settings.json").read_text(encoding="utf-8"))
    review = config["workflows"]["code_review"]
    if config["assistant"] != "codex" or review["enabled"] is not True:
        raise ValueError("The Codex review workflow is disabled.")
    for name, policy in config["languages"].items():
        if path.suffix.lower() in policy["extensions"]:
            return "\n".join(
                [
                    f"Review {json.dumps(path.relative_to(root).as_posix())} ({name}).",
                    "Focus on " + ", ".join(review["focus_areas"]) + ".",
                    "Style guide: " + policy["style_guide"],
                    *policy["rules"],
                    *review["instructions"],
                ]
            )
    raise ValueError("No review policy for this file extension.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--run", action="store_true", help="Open Codex interactively")
    args = parser.parse_args()
    try:
        prompt = build_prompt(args.source)
        if not args.run:
            print(prompt)
            return 0
        return subprocess.call(
            [
                "codex",
                "--sandbox",
                "read-only",
                "--ask-for-approval",
                "on-request",
                prompt,
            ],
            cwd=ROOT,
        )
    except (OSError, ValueError, KeyError, TypeError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    raise SystemExit(main())
