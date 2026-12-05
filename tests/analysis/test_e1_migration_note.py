"""
tests/analysis/test_e1_migration_note.py
========================================
#403: the #401 migration-robustness note (docs/epic-c/401-geo-signoff.md F6 + 401-domain-signoff.md
D1) is carried by the E1 generator, not hand-edited into the generated findings doc, and it is
rendered directly below the #381 correction note at the top of the doc.
"""

from __future__ import annotations

import ast
from pathlib import Path

from analysis import e1_regressions as e1

E1_PATH = Path(__file__).resolve().parents[2] / "analysis" / "e1_regressions.py"


def test_note_text_is_f6_plus_d1() -> None:
    (note,) = e1.MIGRATION_NOTES_TOP
    assert note.startswith("**Migration robustness (December 2026, #401).** These results count")
    assert "H1 OLS (OA) in Section 1 (NOT SIGNIFICANT to CONTRADICTED)" in note
    assert "H3a Cross-lagged (OA) k=1 in Section 3 (NOT SIGNIFICANT to SUPPORTED;" in note
    assert note.endswith(
        "The labels are the scripts' directional-test labels for the pre-registered sign. "
        "They do not show that commercial change precedes or causes social change, and they say "
        "nothing about any area."
    )


def test_note_rendered_directly_below_381_note() -> None:
    """In write_report, the MIGRATION write is the statement right after the CORRECTION_TOP one."""
    tree = ast.parse(E1_PATH.read_text(encoding="utf-8"))
    writes = [
        ast.unparse(node)
        for node in ast.walk(tree)
        if isinstance(node, ast.Call) and ast.unparse(node.func) == "f.write"
    ]
    top = "f.write(render_correction_notes(CORRECTION_NOTES_TOP))"
    mig = "f.write(render_correction_notes(MIGRATION_NOTES_TOP))"
    assert writes.count(top) == 1
    assert writes.count(mig) == 1
    src = E1_PATH.read_text(encoding="utf-8")
    assert src.index(top) < src.index(mig)
    between = src[src.index(top) + len(top) : src.index(mig)]
    assert between.strip() == ""


def test_rendered_block_order() -> None:
    rendered = e1.render_correction_notes(e1.CORRECTION_NOTES_TOP) + e1.render_correction_notes(
        e1.MIGRATION_NOTES_TOP
    )
    assert rendered.index("#381") < rendered.index("**Migration robustness")
