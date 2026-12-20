"""Headless Blender without system libraries.

The sandbox image has no X/GL stack, so `import bpy` normally dies on
`libXrender.so.1`. Blender only needs those libraries at load time (the
loader resolves DT_NEEDED eagerly), not for mesh/material work.

We therefore:
  1. build tiny placeholder .so files whose only job is to satisfy DT_NEEDED,
  2. register them in the global symbol scope with ctypes,
  3. flip Python's dlopen to RTLD_LAZY so unused symbols are never resolved,
  4. import bpy.

Cycles CPU rendering and glTF export both work this way. Anything that asks
for a real GL context (EEVEE, viewport) will not.
"""

from __future__ import annotations

import ctypes
import os
import shutil
import subprocess
import sys

STUB_DIR = os.environ.get(
    "BLENDER_STUB_DIR",
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".blender-stubs"),
)
STUB_DIR = os.path.abspath(STUB_DIR)

# sonames reported by the loader when bpy is imported on this image
NEEDED = [
    "libXrender.so.1",
    "libXfixes.so.3",
    "libXi.so.6",
    "libXxf86vm.so.1",
    "libXrandr.so.2",
    "libXcursor.so.1",
    "libXinerama.so.1",
    "libXext.so.6",
    "libX11.so.6",
    "libXau.so.6",
    "libXdmcp.so.6",
    "libxcb.so.1",
    "libxkbcommon.so.0",
    "libSM.so.6",
    "libICE.so.6",
    "libGL.so.1",
    "libGLX.so.0",
    "libGLdispatch.so.0",
    "libEGL.so.1",
    "libdbus-1.so.3",
    "libgomp.so.1",
]

_C_SOURCE = "int tigris_blender_stub = 0;\n"


def _build_stubs() -> list[str]:
    os.makedirs(STUB_DIR, exist_ok=True)
    src = os.path.join(STUB_DIR, "stub.c")
    if not os.path.exists(src):
        with open(src, "w", encoding="utf-8") as fh:
            fh.write(_C_SOURCE)
    cc = shutil.which("gcc") or shutil.which("cc")
    if not cc:
        raise RuntimeError("gcc is required to build Blender library stubs")
    built = []
    for soname in NEEDED:
        out = os.path.join(STUB_DIR, soname)
        if os.path.exists(out):
            built.append(out)
            continue
        subprocess.run(
            [cc, "-shared", "-fPIC", f"-Wl,-soname,{soname}", "-o", out, src],
            check=True,
        )
        built.append(out)
    return built


def boot():
    """Import bpy and return it, with the loader patched for this image."""
    if "bpy" in sys.modules:
        return sys.modules["bpy"]

    for path in _build_stubs():
        try:
            ctypes.CDLL(path, mode=ctypes.RTLD_GLOBAL)
        except OSError:
            pass

    flags = os.RTLD_LAZY | os.RTLD_GLOBAL
    try:
        old = sys.getdlopenflags()
        sys.setdlopenflags(flags)
    except AttributeError:  # not CPython on Linux
        old = None
    try:
        import bpy  # noqa: PLC0415
    finally:
        if old is not None:
            sys.setdlopenflags(old)
    return bpy


def clean_scene(bpy):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    return scene
