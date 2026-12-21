#!/usr/bin/env python3
"""Сравнение световых схем на одной голове (учебный лист).

Скрипт рендерит одну и ту же голову в четырёх схемах, чтобы видеть, что именно
делает каждая лампа. Это не «демо ради демо»: схемы взяты из
`docs/BLENDER-SCENE.md`, а выводы — те, ради которых пришлось переделывать сцену.

    python3 scripts/blender/lighting_study.py --char kai --out preview/blender/study

Схемы:
  1. `frontal` — один ключ прямо по оси камеры: лицо плоское, теней нет (ошибка).
  2. `single`  — один ключ off-axis, 46° в сторону и 30° вверх: уже читается форма.
  3. `three`   — ключ + заполняющий: теневая сторона не проваливается, но силуэт
                 ещё сливается с фоном.
  4. `full`    — + контровой и eye light: силуэт отрывается от фона, в глазу блик.
"""

from __future__ import annotations

import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import anime_head as ah  # noqa: E402  (поднимает bpy)
import scene_kit as sk  # noqa: E402

bpy = ah.bpy

SETUPS = {
    "1-frontal": dict(
        preset={"key": {"azimuth": 0.0, "elevation": 8.0, "energy": 6.0}},
        eye_light=False, rim_energy=0.0,
    ),
    "2-single": dict(
        preset={"key": {"azimuth": -46.0, "elevation": 30.0, "energy": 6.5}},
        eye_light=False, rim_energy=0.0,
    ),
    "3-three": dict(
        preset={"key": {"energy": 6.5}, "fill": {"energy": 2.5}},
        eye_light=False, rim_energy=0.0,
    ),
    "4-full": dict(
        preset={"key": {"energy": 6.5}, "fill": {"energy": 2.5}, "rim": {"energy": 8.0}},
        eye_light=True, rim_energy=None,
    ),
}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--out", default="preview/blender/study")
    ap.add_argument("--samples", type=int, default=18)
    ap.add_argument("--res", type=int, default=380)
    ap.add_argument("--yaw", type=float, default=18.0)
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    ah.build_character(args.char, ah.CAST[args.char])
    os.makedirs(args.out, exist_ok=True)
    center = (0.0, 0.0, ah.HEAD_H * 0.50)
    scale = ah.HEAD_H / 0.235

    for name, setup in SETUPS.items():
        preset = {k: dict(v) for k, v in setup["preset"].items()}
        rim = setup["rim_energy"]
        if rim is not None:
            preset.setdefault("rim", {})["energy"] = rim
        studio = sk.build_studio(
            bpy, center=center, scale=scale, ground_z=-0.10 * scale,
            preset=preset, eye_light=setup["eye_light"], exposure=0.0,
            bloom=False,   # сравнение схем — про свет, композ-глоу только мешает
            subject_objects=sk.subject_meshes(bpy),
        )
        sk.setup_cycles(bpy, samples=args.samples, res=args.res)
        sk.orbit(bpy, studio["camera"], args.yaw, studio["distance"], height=0.006, center=center)
        path = os.path.join(args.out, f"light-{args.char}-{name}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        print(f"схема {name} -> {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
