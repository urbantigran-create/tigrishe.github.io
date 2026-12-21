"""Замер тела по скелету и силуэту: цифры вместо «на глаз».

Зачем: «тело похоже на оригинал» — это не вкус, а отношения. Рост в головах,
размах плеч в головах, ширина таза, высота промежности, колена и локтя — всё
это можно снять с готовой модели и сравнить с каноном из docs/BLENDER-BODY.md.
Тогда правки идут по числам, а не «показалось длинновато».

Почему по костям, а не по силуэту: модель стоит в T-позе, руки вытянуты, и
любой срез на уровне груди меряет размах рук, а не плечи. Кости дают ровно те
ориентиры, о которых говорит анатомия: сустав бедра, колено, лодыжка, плечо.
Силуэт нужен только для глубины торса (срез без рук) и для промежности.

Ориентиры (значения — доли роста):

* голова — от макушки до подбородка; подбородок считаем через глаза:
  глаза стоят на середине головы, значит chin = 2*eye_z - top_z;
* плечи — размах между головками плечевых костей (`upperarm01`);
* таз — размах между головками бедренных костей (`upperarm01` у ног — `upperleg01`);
* промежность — самый высокий срез, где силуэт распадается на две ноги;
* локоть, запястье, колено, лодыжка — из костей.

    python3 scripts/blender/body_audit.py --ids kai,mimi,noah
    python3 scripts/blender/body_audit.py --all --out preview/blender/body-audit.md
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()

BODY_DIR = "public/models/mh"
CAST = ("kai", "mimi", "noah")

# канон из docs/BLENDER-BODY.md: (рост в головах, плечи в головах, бёдра/плечи)
CANON = {
    "kai": (7.55, 1.75, 0.86),
    "mimi": (7.10, 1.45, 1.05),
    "noah": (8.25, 1.90, 0.84),
}


def load_model(path: str):
    clean_scene(bpy)
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(path))
    arm = next((o for o in bpy.context.scene.objects if o.type == "ARMATURE"), None)
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    # служебные сферы (икосаэдры-маркеры) в габарит не берём
    body = max(meshes, key=lambda o: len(o.data.vertices)) if meshes else None
    verts = []
    if body:
        mw = body.matrix_world
        verts = [mw @ v.co for v in body.data.vertices]
    bones = {}
    if arm:
        mw = arm.matrix_world
        for b in arm.data.bones:
            bones[b.name] = (mw @ b.head_local, mw @ b.tail_local)
    return verts, bones


def bone(bones, *names):
    for n in names:
        if n in bones:
            return bones[n][0]
    return None


def torso_depth(verts, z_lo, z_hi, x_max=0.16):
    """Глубина торса: срез без рук (|x| < x_max)."""
    best = 0.0
    ys = [v.y for v in verts if z_lo <= v.z <= z_hi and abs(v.x) < x_max]
    if ys:
        best = max(ys) - min(ys)
    return best


def width_at(verts, z, band, x_max=None):
    """Ширина силуэта в срезе (без рук, если задан x_max)."""
    xs = [v.x for v in verts
          if abs(v.z - z) < band and (x_max is None or abs(v.x) < x_max)]
    return (max(xs) - min(xs)) if xs else 0.0


def crotch_fraction(verts, z_top, z_bottom, height):
    """Промежность: где силуэт ниже таза распадается на две ноги."""
    for i in range(60):
        z = z_top - (z_top - z_bottom) * i / 60.0
        xs = sorted(v.x for v in verts if abs(v.z - z) < height * 0.004)
        if not xs:
            continue
        gap = [(a, b) for a, b in zip(xs, xs[1:]) if b - a > 0.012 and abs(0.5 * (a + b)) < 0.05]
        if gap:
            return (z - z_bottom) / height
    return 0.0


def audit(path: str) -> dict:
    verts, bones = load_model(path)
    if not verts:
        return {}
    z_bottom = min(v.z for v in verts)
    z_top = max(v.z for v in verts)
    height = z_top - z_bottom
    eye = bone(bones, "eye.L", "eye.R")
    chin_z = (2.0 * eye.z - z_top) if eye else z_top - 0.20
    head_h = z_top - chin_z
    heads = height / head_h if head_h else 0.0

    sh_l = bone(bones, "upperarm01.L", "upperarm01_l", "def_upperarm.L")
    hip_l = bone(bones, "upperleg01.L")
    knee_l = bone(bones, "lowerleg01.L")
    ankle_l = bone(bones, "foot.L")
    elbow_l = bone(bones, "lowerarm01.L")
    wrist_l = bone(bones, "lowerarm02.L", "hand.L")

    shoulders = 2.0 * abs(sh_l.x) if sh_l else 0.0
    hips = 2.0 * abs(hip_l.x) if hip_l else 0.0
    frac = lambda p: ((p.z - z_bottom) / height) if p else 0.0

    return dict(
        name=os.path.basename(path).replace(".glb", ""),
        height=height,
        head=head_h,
        heads=heads,
        shoulders=shoulders,
        shoulder_head=(shoulders / head_h) if head_h else 0.0,
        hips=hips,
        hip_head=(hips / head_h) if head_h else 0.0,
        hip_shoulder=(hips / shoulders) if shoulders else 0.0,
        crotch=crotch_fraction(verts, hip_l.z if hip_l else z_bottom + height * 0.55, z_bottom, height),
        knee=frac(knee_l),
        ankle=frac(ankle_l),
        elbow=frac(elbow_l),
        wrist=frac(wrist_l),
        chest=frac(bone(bones, "spine02")),
        depth=torso_depth(verts, z_bottom + height * 0.62, z_bottom + height * 0.76),
        waist=min(width_at(verts, z_bottom + height * f, height * 0.008, x_max=0.20)
                  for f in (0.55, 0.58, 0.60, 0.62, 0.65)),
        hip_visual=width_at(verts, z_bottom + height * 0.44, height * 0.01, x_max=0.20),
        shoulder_visual=shoulders + 0.055,   # размах суставов + дельта с двух сторон
    )


HEAD = ("| модель | рост, м | голова | голов | плечи* | плечи в головах | талия | бёдра | "
        "бёдра/плечи | промежность | колено | лодыжка | локоть | глубина торса |")
SEP = "|" + "---|" * 14


def report(rows: list[dict]) -> str:
    out = [HEAD, SEP]
    for r in rows:
        out.append(
            f"| {r['name']} | {r['height']:.3f} | {r['head']:.3f} | {r['heads']:.2f} | "
            f"{r['shoulder_visual']:.3f} | {r['shoulder_visual'] / r['head']:.2f} | "
            f"{r['waist']:.3f} | {r['hip_visual']:.3f} | "
            f"{r['hip_visual'] / r['shoulder_visual']:.2f} | {r['crotch']:.0%} | "
            f"{r['knee']:.0%} | {r['ankle']:.0%} | {r['elbow']:.0%} | {r['depth']:.3f} |"
        )
    out.append("")
    out.append("| модель | голов по канону | плечи в головах по канону | таз/плечи по канону |")
    out.append("|---|---|---|---|")
    for r in rows:
        canon = CANON.get(r["name"])
        if canon:
            out.append(f"| {r['name']} | {canon[0]:.2f} | {canon[1]:.2f} | {canon[2]:.2f} |")
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", default=",".join(CAST))
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--dir", default=BODY_DIR)
    ap.add_argument("--out", default="")
    ap.add_argument("--json", default="")
    args = ap.parse_args()

    if args.all:
        paths = sorted(glob.glob(os.path.join(args.dir, "*.glb")))
    else:
        paths = [os.path.join(args.dir, f"{i.strip()}.glb") for i in args.ids.split(",")]

    rows = [audit(p) for p in paths if os.path.exists(p)]
    rows = [r for r in rows if r]
    text = report(rows)
    print(text)
    if args.out:
        os.makedirs(os.path.dirname(args.out), exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(text + "\n")
        print(f"\n-> {args.out}")
    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(rows, fh, ensure_ascii=False, indent=2)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
