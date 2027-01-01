#!/usr/bin/env python3
"""يتأكد إن كل كلمة في اللعبة ليها عربي وإنجليزي.

Checks the STR table in game.js:
  - every key in the Arabic table is in the English one, and the other way round
  - every key used with tx('...') in game.js exists
  - every data-t / data-t-aria key in index.html exists

Usage:  python3 tools/check_translations.py
Exits with 1 and lists the problems if anything is missing.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def strip_strings(code: str) -> str:
    """Blank out '...' string literals so words inside them are not read as keys."""
    return re.sub(r"'(?:\\.|[^'\\])*'", "''", code)


def keys_of(block: str) -> set[str]:
    """All object keys (name:) in a block of JS, nested ones included."""
    return set(re.findall(r"(?<![\w.$])([A-Za-z_]\w*)\s*:(?!:)", strip_strings(block)))


def main() -> int:
    js = (ROOT / "game.js").read_text(encoding="utf-8")
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    start = js.index("const STR={")
    ar_at = js.index(" ar:{", start)
    en_at = js.index(" en:{", ar_at)
    end = js.index("const tx=", en_at)
    ar, en = keys_of(js[ar_at + 5:en_at]), keys_of(js[en_at + 5:end])

    problems = []
    for k in sorted(ar - en):
        problems.append(f"'{k}' is in Arabic but missing in English")
    for k in sorted(en - ar):
        problems.append(f"'{k}' is in English but missing in Arabic")

    both = ar & en
    for k in sorted(set(re.findall(r"tx\('(\w+)'", js)) - both):
        problems.append(f"game.js uses tx('{k}') but it is not in both tables")
    for k in sorted(set(re.findall(r'data-t(?:-aria)?="(\w+)"', html)) - both):
        problems.append(f"index.html uses data-t=\"{k}\" but it is not in both tables")

    if problems:
        print("✗ translation problems:")
        for p in problems:
            print("  -", p)
        return 1
    print(f"✓ {len(both)} keys, Arabic and English match")
    return 0


if __name__ == "__main__":
    sys.exit(main())
