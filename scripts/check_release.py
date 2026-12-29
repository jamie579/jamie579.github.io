#!/usr/bin/env python3
"""Check filenames in a branch-based Pages checkout and its generated output.

No contents are read. Do not print the names of potential exports to CI logs.
This cannot protect a public commit or an independent Pages deployment.
"""
import os
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
BLOCKED = (".docx.txt", ".zip", ".tar", ".tar.gz", ".tgz", ".tar.bz2", ".tar.xz", ".7z", ".rar")


def check(root):
    def fail(error):
        raise error

    if not (root / "public" / "index.html").is_file():
        print("BLOCKED. Build the site in public/ first.")
        return 1
    hits = 0
    for folder, dirs, files in os.walk(root, onerror=fail, followlinks=False):
        if Path(folder) == root:
            dirs[:] = [item for item in dirs if item not in (".git", "node_modules")]
        for name in files:
            if name.lower().endswith(BLOCKED) or (
                name.lower() == "resume.pdf" and Path(folder).name.lower() == "uploads"
            ):
                hits += 1
    if hits:
        print(f"BLOCKED. {hits} potential exports, archives or sample documents. Review privately.")
        return 1
    print("PASS. No blocked filenames in checkout or generated output.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(check(ROOT))
    except OSError:
        sys.exit("BLOCKED. Could not complete the filename check.")
