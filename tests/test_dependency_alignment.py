"""Verify that pip and uv declare the same direct dependencies."""

import re
import tomllib
import unittest
from pathlib import Path

from packaging.requirements import Requirement

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def parse_requirements(lines: list[str]) -> set[Requirement]:
    requirements = set()
    for line in lines:
        line = re.split(r"\s+#", line, maxsplit=1)[0].strip()
        if not line or line.startswith("#"):
            continue
        requirement = Requirement(line)
        if requirement in requirements:
            raise ValueError(f"Duplicate requirement: {requirement}")
        requirements.add(requirement)
    return requirements


class DependencyAlignmentTests(unittest.TestCase):
    def test_project_dependencies_match_requirements_in(self):
        with (PROJECT_ROOT / "pyproject.toml").open("rb") as project_file:
            project = tomllib.load(project_file)
        project_dependencies = parse_requirements(project["project"]["dependencies"])
        requirements = parse_requirements(
            (PROJECT_ROOT / "requirements.in").read_text(encoding="utf-8").splitlines()
        )

        self.assertSetEqual(
            project_dependencies,
            requirements,
            "Direct dependencies differ between pyproject.toml and requirements.in",
        )

    def test_equivalent_requirements_and_comments(self):
        self.assertEqual(
            parse_requirements(["# Comment", "Flask_Babel >= 5.0 # Comment", ""]),
            parse_requirements(["flask-babel>=5.0"]),
        )

    def test_version_constraints_and_markers_are_compared(self):
        self.assertNotEqual(
            parse_requirements(["example>=1; python_version >= '3.12'"]),
            parse_requirements(["example>=2; python_version >= '3.12'"]),
        )
        self.assertNotEqual(
            parse_requirements(["example; python_version >= '3.12'"]),
            parse_requirements(["example; python_version >= '3.13'"]),
        )

    def test_duplicate_requirements_are_rejected(self):
        with self.assertRaisesRegex(ValueError, "Duplicate requirement"):
            parse_requirements(["Flask-Babel", "flask_babel"])

    def test_unsupported_requirements_are_rejected(self):
        with self.assertRaises(ValueError):
            parse_requirements(["-r other-requirements.txt"])
