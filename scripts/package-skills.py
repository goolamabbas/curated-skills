#!/usr/bin/env python3
"""Package each skill folder into a deterministic single-skill ZIP and SHA256SUMS."""

from __future__ import annotations

import hashlib
import pathlib
import re
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS_DIR = ROOT / "skills"
OUT_DIR = ROOT / "dist"
FIXED_ZIP_TIME = (2026, 1, 1, 0, 0, 0)
SKIP_NAMES = {".DS_Store", "Thumbs.db"}


def check_frontmatter_name(skill_dir: pathlib.Path) -> None:
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.is_file():
        raise SystemExit(f"Missing SKILL.md in {skill_dir}")
    if not (skill_dir / "LICENSE").is_file():
        raise SystemExit(f"Missing LICENSE in {skill_dir}")
    text = skill_md.read_text(encoding="utf-8")
    match = re.search(r"^---\n([\s\S]*?)\n---\n", text)
    if not match:
        raise SystemExit(f"Missing YAML frontmatter in {skill_md}")
    name_match = re.search(r"^name:\s*([^\s#]+)\s*$", match.group(1), re.MULTILINE)
    if not name_match or name_match.group(1) != skill_dir.name:
        found = name_match.group(1) if name_match else "<missing>"
        raise SystemExit(
            f"Frontmatter name mismatch in {skill_md}: expected {skill_dir.name!r}, got {found!r}"
        )


def collect_files(skill_dir: pathlib.Path) -> list[pathlib.Path]:
    files: list[pathlib.Path] = []
    for path in sorted(skill_dir.rglob("*")):
        if any(part.startswith(".") or part in SKIP_NAMES for part in path.relative_to(skill_dir).parts):
            continue
        if path.is_symlink():
            raise SystemExit(f"Refusing to package symlink: {path}")
        if path.is_file():
            files.append(path)
    return files


def build_zip(skill_dir: pathlib.Path, zip_path: pathlib.Path) -> str:
    files = collect_files(skill_dir)
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for file_path in files:
            arcname = f"{skill_dir.name}/{file_path.relative_to(skill_dir).as_posix()}"
            info = zipfile.ZipInfo(arcname, date_time=FIXED_ZIP_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, file_path.read_bytes())
    digest = hashlib.sha256(zip_path.read_bytes()).hexdigest()
    return digest


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for old in OUT_DIR.glob("*.zip"):
        old.unlink()
    sums_path = OUT_DIR / "SHA256SUMS"
    if sums_path.exists():
        sums_path.unlink()

    skill_dirs = sorted(p for p in SKILLS_DIR.iterdir() if p.is_dir() and not p.name.startswith("."))
    if not skill_dirs:
        raise SystemExit(f"No skill directories found in {SKILLS_DIR}")

    checksum_lines: list[str] = []
    for skill_dir in skill_dirs:
        check_frontmatter_name(skill_dir)
        zip_name = f"{skill_dir.name}.zip"
        zip_path = OUT_DIR / zip_name
        digest = build_zip(skill_dir, zip_path)
        checksum_lines.append(f"{digest}  {zip_name}")
        print(f"Packaged {zip_name} ({zip_path.stat().st_size} bytes)  {digest[:12]}")

    sums_path.write_text("\n".join(checksum_lines) + "\n", encoding="utf-8")
    print(f"Wrote {sums_path.relative_to(ROOT)} ({len(checksum_lines)} entries)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
