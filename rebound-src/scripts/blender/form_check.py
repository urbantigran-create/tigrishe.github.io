"""Проверка формы: «глина» и силуэт — то, чем скульптор смотрит на работу.

Зачем: цветной рендер с кожей, бликом в глазу и ресницами льстит модели и прячет
главное — плоский череп, отсутствие скулы, челюсть без угла. Для этого нужны два
сухих прохода:

* **глина** — все материалы заменяются одним серым, мир тёмный: видно только
  форму и её плоскости, как на matcap;
* **силуэт** — белый мир и чёрная эмиссия вместо материала: остаётся только
  контур. В мелком размере и при плохом свете читается только он; если чёрная
  голова не узнаётся, детали не спасут.

Рендерим в Cycles: Workbench в контейнере без X/GPU падает на `XInitThreads`,
а Cycles CPU работает всегда.

    python3 scripts/blender/form_check.py --all --out preview/blender/form
    python3 scripts/blender/form_check.py --char mimi --views 0,45,90
    python3 scripts/blender/form_check.py --all --passes silhouette --res 320
"""

from __future__ import annotations

import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()

from mathutils import Vector  # noqa: E402

import scene_kit as sk  # noqa: E402
import head_sculpt as hs  # noqa: E402


def _material(name: str, kind: str):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != "OUTPUT_MATERIAL":
            nt.nodes.remove(n)
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    if kind in ("silhouette", "silhouette_white"):
        em = nt.nodes.new("ShaderNodeEmission")
        white = kind.endswith("white")
        em.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0) if white else (0.0, 0.0, 0.0, 1.0)
        em.inputs["Strength"].default_value = 1.0 if white else 0.0
        nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    else:
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bsdf.inputs["Base Color"].default_value = (0.72, 0.70, 0.68, 1.0)
        bsdf.inputs["Roughness"].default_value = 0.55
        if "Specular IOR Level" in bsdf.inputs:
            bsdf.inputs["Specular IOR Level"].default_value = 0.25
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return m


def apply_pass(kind: str, subjects):
    """Материалы — только персонажу; фон студии не трогаем.

    Именно на этом ловится ошибка: если перекрасить все меши сцены, в чёрную
    эмиссию уезжает и циклорама, и кадр становится полностью чёрным.
    """
    mat = _material(f"form_{kind}", kind)
    subj = set(subjects)
    for ob in bpy.context.scene.objects:
        if ob.type != "MESH":
            continue
        if ob not in subj:
            if kind == "silhouette":
                # фон — белая эмиссия, чтобы силуэт был чёрным на белом
                ob.data.materials.clear()
                ob.data.materials.append(_material("form_backdrop", "silhouette_white"))
            continue
        ob.data.materials.clear()
        ob.data.materials.append(mat)


def flat_world(color, strength: float = 1.0):
    """Простой мир без light-path трюков студии: он и даёт ровный белый фон."""
    w = bpy.data.worlds.new("form_world")
    w.use_nodes = True
    bg = next((n for n in w.node_tree.nodes if n.type == "BACKGROUND"), None)
    if bg:
        bg.inputs["Color"].default_value = (*color, 1.0)
        bg.inputs["Strength"].default_value = strength
    bpy.context.scene.world = w
    return w


def set_world(color, strength: float):
    world = bpy.context.scene.world
    if world is None or world.node_tree is None:
        return
    bg = next((n for n in world.node_tree.nodes if n.type == "BACKGROUND"), None)
    if bg:
        bg.inputs["Color"].default_value = (*color, 1.0)
        bg.inputs["Strength"].default_value = strength


def kill_lights():
    for ob in bpy.context.scene.objects:
        if ob.type == "LIGHT":
            ob.data.energy = 0.0


def setup_cycles(samples: int, res: int):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = int(res * 0.92)
    scene.render.resolution_y = int(res * 1.10)
    scene.render.film_transparent = False
    try:
        scene.view_settings.view_transform = "Standard"
    except TypeError:
        pass


def render_pass(studio, out_dir: str, name: str, views, kind: str, res: int,
                samples: int, subjects, margin: float = 1.02):
    apply_pass(kind, subjects)
    if kind == "silhouette":
        flat_world((1.0, 1.0, 1.0), 1.0)
        kill_lights()
        for ob in bpy.context.scene.objects:
            if ob.type == "MESH" and ob not in set(subjects):
                ob.hide_render = True
    else:
        set_world((0.18, 0.19, 0.21), 0.35)
    setup_cycles(samples, res)
    paths = []
    for yaw in views:
        sk.orbit(bpy, studio["camera"], yaw, studio["distance"] * margin, 0.006,
                 center=(0.0, 0.0, 0.125))
        path = os.path.join(out_dir, f"form-{name}-{kind}-{yaw:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        paths.append(path)
        print(f"{kind} -> {path}")
    return paths


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--out", default="preview/blender/form")
    ap.add_argument("--views", default="0,35,90")
    ap.add_argument("--res", type=int, default=440)
    ap.add_argument("--samples", type=int, default=16)
    ap.add_argument("--sil-samples", type=int, default=4)
    ap.add_argument("--passes", default="clay,silhouette")
    args = ap.parse_args()

    names = list(hs.CAST) if args.all else [args.char]
    views = tuple(int(v) for v in args.views.split(","))
    passes = [p.strip() for p in args.passes.split(",") if p.strip()]
    os.makedirs(args.out, exist_ok=True)

    for name in names:
        clean_scene(bpy)
        parts, cfg = hs.build_character(name)
        print(f"{name}: объектов {len(parts)}")
        subjects = sk.subject_meshes(bpy)
        studio = sk.build_studio(bpy, center=(0.0, 0.0, 0.125), scale=1.0,
                                 subject_objects=subjects, bloom=False)
        for p in passes:
            samples = args.sil_samples if p == "silhouette" else args.samples
            render_pass(studio, args.out, name, views, p, args.res, samples, subjects)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
