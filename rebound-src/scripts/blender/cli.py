"""Blender-compatible command line for the `bpy` wheel.

The PyPI wheel ships Blender as a Python module: there is no `blender` binary,
so `blender --background --python script.py` cannot run as typed. This shim
accepts the same arguments and executes the script against the module, which
makes every Blender tutorial command work verbatim.

    scripts/blender/blender --background --python script.py -- --my-arg 1

Or put it on PATH once per session:

    export PATH="$PWD/scripts/blender:$PATH"
    blender -b --python scripts/blender/head.py -- --all
"""

from __future__ import annotations

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot  # noqa: E402

USAGE = """usage: blender [--background|-b] [--python|-P FILE] [--python-expr EXPR]
               [--version] [--] [args...]

Runs the PyPI `bpy` module with Blender's own flags. Flags that belong to the
full Blender binary (--render-frame, --factory-startup, ...) are ignored."""


def main(argv: list[str]) -> int:
    bpy = boot()
    jobs: list[tuple[str, str]] = []
    passthrough: list[str] = []

    i = 0
    while i < len(argv):
        arg = argv[i]
        if arg in ("-b", "--background", "--factory-startup", "--python-use-system-env",
                   "--disable-autoexec", "-noaudio", "--no-window-focus"):
            i += 1
        elif arg in ("--python", "-P"):
            if i + 1 >= len(argv):
                print("blender: --python needs a file", file=sys.stderr)
                return 2
            jobs.append(("file", argv[i + 1]))
            i += 2
        elif arg == "--python-expr":
            if i + 1 >= len(argv):
                print("blender: --python-expr needs code", file=sys.stderr)
                return 2
            jobs.append(("expr", argv[i + 1]))
            i += 2
        elif arg in ("--version", "-v"):
            print(f"Blender {bpy.app.version_string}")
            print(f"  (bpy module, python {sys.version.split()[0]})")
            return 0
        elif arg in ("--help", "-h"):
            print(USAGE)
            return 0
        elif arg == "--":
            passthrough = argv[i + 1 :]
            break
        elif arg.endswith(".blend"):
            bpy.ops.wm.open_mainfile(filepath=os.path.abspath(arg))
            i += 1
        elif arg.startswith("-"):
            i += 1  # unknown Blender-only flag: ignore, same as Blender ignores garbage
        else:
            passthrough.append(arg)
            i += 1

    # Blender keeps the whole command line in sys.argv, so scripts can do
    # sys.argv[sys.argv.index("--") + 1:] exactly as in the real binary.
    sys.argv = ["blender", *argv]

    for kind, payload in jobs:
        if kind == "file":
            path = os.path.abspath(payload)
            if not os.path.exists(path):
                print(f"blender: cannot open {payload}", file=sys.stderr)
                return 1
            # exec instead of runpy: runpy rewrites sys.argv[0], Blender does not
            sys.path.insert(0, os.path.dirname(path))
            with open(path, "r", encoding="utf-8") as fh:
                code = compile(fh.read(), path, "exec")
            scope = {"__name__": "__main__", "__file__": path, "__builtins__": __builtins__}
            exec(code, scope)
        else:
            exec(compile(payload, "<python-expr>", "exec"),
                 {"__name__": "__main__", "bpy": bpy})

    if not jobs:
        # interactive-ish: nothing to do, report what we are
        print(f"Blender {bpy.app.version_string} (bpy module) — no --python/--python-expr given",
              file=sys.stderr)
        print(USAGE, file=sys.stderr)
        return 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
