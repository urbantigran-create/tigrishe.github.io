"""Fetch the CC0 MakeHuman base assets (mesh, rig, morph targets).

Everything here comes from `makehumancommunity/makehuman`, whose assets are
explicitly released as CC0 (see LICENSE.ASSETS.md in that repo). The files are
cached under `preview/mh/` so they never enter git — `preview/` is ignored.

    python3 scripts/blender/mh-fetch.py --base
    python3 scripts/blender/mh-fetch.py --target macrodetails/caucasian-male-young --rig

Requires the `gh` CLI (already authenticated in this sandbox).
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import subprocess
import sys

REPO = "makehumancommunity/makehuman"
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CACHE = os.path.join(ROOT, "preview", "mh")

_TREE = None


def tree() -> dict[str, dict]:
    """path -> blob metadata for the whole repo, fetched once."""
    global _TREE
    if _TREE is None:
        out = subprocess.run(
            ["gh", "api", f"repos/{REPO}/git/trees/master?recursive=1"],
            check=True, capture_output=True, text=True,
        ).stdout
        _TREE = {t["path"]: t for t in json.loads(out)["tree"] if t["type"] == "blob"}
    return _TREE


def fetch(repo_path: str, local: str) -> str:
    meta = tree().get(repo_path)
    if not meta:
        raise SystemExit(f"нет файла в репозитории: {repo_path}")
    dest = os.path.join(CACHE, local)
    if os.path.exists(dest) and os.path.getsize(dest) == meta["size"]:
        return dest
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    blob = subprocess.run(
        ["gh", "api", f"repos/{REPO}/git/blobs/{meta['sha']}", "--jq", ".content"],
        check=True, capture_output=True, text=True,
    ).stdout
    with open(dest, "wb") as fh:
        fh.write(base64.b64decode(blob))
    print(f"  {meta['size'] // 1024:>5} KB  {local}")
    return dest


def target_path(name: str) -> str:
    """Accepts `height/male-tall`, `caucasian-male-young` or a full repo path."""
    if "/" in name:
        return f"makehuman/data/targets/{name}.target"
    hits = [p for p in tree() if p.endswith(f"/{name}.target")]
    if not hits:
        raise SystemExit(f"таргет не найден: {name}")
    return hits[0]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", action="store_true", help="base.obj (the CC0 body mesh)")
    ap.add_argument("--rig", action="store_true", help="skeleton + skin weights")
    ap.add_argument("--target", action="append", default=[])
    ap.add_argument("--list-targets", default="", help="list targets below this folder")
    args = ap.parse_args()

    if args.list_targets:
        prefix = f"makehuman/data/targets/{args.list_targets.strip('/')}/"
        for p in sorted(tree()):
            if p.startswith(prefix) and p.endswith(".target"):
                print(p[len(prefix):-len(".target")])
        return 0

    if args.base:
        fetch("makehuman/data/3dobjs/base.obj", "base.obj")
    if args.rig:
        fetch("makehuman/data/rigs/default.mhskel", "default.mhskel")
        fetch("makehuman/data/rigs/default_weights.mhw", "default_weights.mhw")
    for name in args.target:
        fetch(target_path(name), os.path.join("targets", f"{name.replace('/', '-')}.target"))
    if not (args.base or args.rig or args.target):
        ap.print_help()
    return 0


if __name__ == "__main__":
    sys.exit(main())
