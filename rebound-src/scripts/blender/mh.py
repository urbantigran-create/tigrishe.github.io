"""Turn the CC0 MakeHuman base mesh into a cast body, headlessly.

The base mesh is a properly topologised human (quads, UVs, named joint groups).
Morph targets are plain `index dx dy dz` deltas over that same vertex order, so
a character is just the base plus a weighted set of targets — the way MakeHuman
itself works, minus the GUI.

    python3 scripts/blender/mh.py --char kai --render preview/mh/out
    python3 scripts/blender/mh.py --char noah --target macrodetails/asian-male-young --glb preview/mh/noah.glb

Assets are fetched by scripts/blender/mh-fetch.py (CC0, cached in preview/mh).
"""

from __future__ import annotations

import argparse
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()
from mathutils import Vector  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CACHE = os.path.join(ROOT, "preview", "mh")

# ── cast: a macro target plus the extra morphs that make them individuals ────
CAST = {
    "kai":   dict(base="macrodetails/caucasian-male-young", height=0.62, muscle=0.45, weight=0.35,
                  head="head/head-short"),      # placeholder names are filtered at load
    "noah":  dict(base="macrodetails/caucasian-male-young", height=0.88, muscle=0.65, weight=0.40),
    "chips": dict(base="macrodetails/african-male-young", height=0.78, muscle=0.75, weight=0.55),
    "mimi":  dict(base="macrodetails/caucasian-female-young", height=0.24, muscle=0.20, weight=0.35),
    "van":   dict(base="macrodetails/caucasian-male-young", height=1.0, muscle=0.85, weight=0.55),
    "dawn":  dict(base="macrodetails/african-male-young", height=0.70, muscle=0.40, weight=0.45),
}


def parse_obj(path: str, only_group: str = "body"):
    """Minimal OBJ reader: keeps the `body` group and drops helper surfaces.

    Returns (verts, uvs, faces) where faces are pairs of vertex and uv indices.
    Vertices stay in file space (Y-up) because the morph targets are authored
    there; build_body does the Z-up conversion when it creates the mesh.
    """
    verts: list[Vector] = []
    uvs: list[Vector] = []
    faces: list[tuple[list[int], list[int], str]] = []
    group = ""
    with open(path, "r", encoding="utf-8", errors="ignore") as fh:
        for line in fh:
            if not line.strip() or line.startswith("#"):
                continue
            tag, _, rest = line.partition(" ")
            if tag == "v":
                x, y, z = (float(t) for t in rest.split()[:3])
                verts.append(Vector((x, y, z)))            # file space, Y-up
            elif tag == "vt":
                u, v = (float(t) for t in rest.split()[:2])
                uvs.append(Vector((u, v, 0.0)))
            elif tag in ("g", "o"):
                group = rest.strip()
            elif tag == "f":
                vi, ti = [], []
                for chunk in rest.split():
                    bits = chunk.split("/")
                    vi.append(int(bits[0]) - 1)
                    ti.append(int(bits[1]) - 1 if len(bits) > 1 and bits[1] else 0)
                faces.append((vi, ti, group))
    keep = [f for f in faces if not only_group or f[2] == only_group]
    print(f"  OBJ: {len(verts)} вершин, {len(faces)} граней, из них тело — {len(keep)}")
    return verts, uvs, keep


def read_target(path: str) -> dict[int, Vector]:
    deltas: dict[int, Vector] = {}
    with open(path, "r", encoding="utf-8", errors="ignore") as fh:
        for line in fh:
            if line.startswith("#") or not line.strip():
                continue
            parts = line.split()
            if len(parts) < 4:
                continue
            deltas[int(parts[0])] = Vector((float(parts[1]), float(parts[2]), float(parts[3])))
    return deltas


def find_target(name: str) -> str | None:
    """Locate a cached target file by its short name."""
    folder = os.path.join(CACHE, "targets")
    if not os.path.isdir(folder):
        return None
    for f in os.listdir(folder):
        if f == f"{name.replace('/', '-')}.target":
            return os.path.join(folder, f)
    return None


def build_body(path: str, verts: list[Vector], uvs: list[Vector], faces) -> object:
    used: dict[int, int] = {}
    out_v: list[tuple[float, float, float]] = []
    out_uv: list[tuple[float, float]] = []
    out_f: list[tuple[int, ...]] = []
    for vi, ti, _grp in faces:
        poly = []
        uv_poly = []
        for k, index in enumerate(vi):
            if index not in used:
                used[index] = len(out_v)
                p = verts[index]
                out_v.append((p.x, -p.z, p.y))             # Y-up → Z-up (+90° about X)
                uv_poly.append(ti[k])
            poly.append(used[index])
        out_f.append(tuple(poly))
        for uvi in uv_poly:
            uv = uvs[uvi] if uvi < len(uvs) else Vector((0.0, 0.0, 0.0))
            out_uv.append((uv.x, uv.y))

    me = bpy.data.meshes.new("mh_body")
    me.from_pydata(out_v, [], out_f)
    me.update()
    ob = bpy.data.objects.new("mh_body", me)
    bpy.context.scene.collection.objects.link(ob)
    uv_layer = me.uv_layers.new(name="UVMap")
    li = 0
    for poly in me.polygons:
        for loop in poly.loop_indices:
            if li < len(out_uv):
                uv_layer.data[loop].uv = out_uv[li]
            li += 1
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.shade_smooth()
    print(f"  тело: {len(out_v)} вершин, {len(me.polygons)} граней, UV: {'да' if out_uv else 'нет'}")
    return ob


def normalise(ob, height: float = 1.8):
    """Decimetres → metres and feet on the floor (build_body already did Z-up)."""
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.context.view_layer.update()
    zs = [(ob.matrix_world @ Vector(c)).z for c in ob.bound_box]
    span = max(1e-6, max(zs) - min(zs))
    k = height / span
    ob.scale = (k, k, k)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bpy.context.view_layer.update()
    zs = [(ob.matrix_world @ Vector(c)).z for c in ob.bound_box]
    ob.location.z -= min(zs)
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    print(f"  итог: {tuple(round(v, 2) for v in ob.dimensions)} м")
    return ob


def apply_targets(ob, targets: list[tuple[str, float]]) -> int:
    verts = ob.data.vertices
    applied = 0
    for name, weight in targets:
        path = find_target(name)
        if not path:
            print(f"  target не скачан, пропускаю: {name}")
            continue
        deltas = read_target(path)
        for index, delta in deltas.items():
            if index < len(verts):
                verts[index].co += delta * weight
        applied += 1
        print(f"  target {name} × {weight:+.2f} — {len(deltas)} вершин")
    return applied


def stage(samples: int = 24, res: int = 520):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = res
    scene.render.resolution_y = int(res * 1.35)
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = -0.3

    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.16, 0.18, 0.22, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 50
    cam = bpy.data.objects.new("cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    target = bpy.data.objects.new("target", None)
    target.location = (0.0, 0.0, 0.9)
    scene.collection.objects.link(target)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"

    for lname, energy, size, loc, rot in (
        ("key", 26, 1.9, (2.1, -2.6, 2.9), (56, 0, 36)),
        ("fill", 11, 2.6, (-2.6, -1.9, 1.6), (74, 0, -34)),
        ("rim", 19, 1.4, (-1.4, 2.9, 2.4), (118, 0, 205)),
    ):
        light = bpy.data.lights.new(lname, "AREA")
        light.energy = energy
        light.size = size
        lo = bpy.data.objects.new(lname, light)
        lo.location = loc
        lo.rotation_euler = tuple(math.radians(a) for a in rot)
        scene.collection.objects.link(lo)

    mat = bpy.data.materials.new("skin")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.78, 0.58, 0.45, 1)
    bsdf.inputs["Roughness"].default_value = 0.55
    return cam, mat


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--target", action="append", default=[])
    ap.add_argument("--render", default="")
    ap.add_argument("--glb", default="")
    ap.add_argument("--views", default="0,35,90")
    ap.add_argument("--samples", type=int, default=24)
    ap.add_argument("--res", type=int, default=520)
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    spec = CAST.get(args.char, CAST["kai"])
    base = os.path.join(CACHE, "base.obj")
    if not os.path.exists(base):
        raise SystemExit("нет base.obj — запусти python3 scripts/blender/mh-fetch.py --base")

    clean_scene(bpy)
    verts, uvs, faces = parse_obj(base)

    targets = [(spec["base"], 1.0)]
    for extra in args.target:
        targets.append((extra, 1.0))
    applied = 0
    for name, weight in targets:
        path = find_target(name)
        if not path:
            print(f"  target не скачан, пропускаю: {name}")
            continue
        deltas = read_target(path)
        for index, delta in deltas.items():
            if index < len(verts):
                verts[index] = verts[index] + delta * weight
        applied += 1
        print(f"  target {name} × {weight:+.2f} — {len(deltas)} вершин")
    if not applied:
        print("  ни один target не применён — тело будет базовым")

    ob = build_body(base, verts, uvs, faces)
    normalise(ob, 1.8)

    cam, mat = stage(samples=args.samples, res=args.res)
    ob.data.materials.append(mat)

    if args.render:
        os.makedirs(args.render, exist_ok=True)
        for v in (int(x) for x in args.views.split(",") if x.strip()):
            yaw = math.radians(v)
            cam.location = (math.sin(yaw) * 4.6, math.cos(yaw) * 4.6, 1.0)
            bpy.context.view_layer.update()
            path = os.path.join(args.render, f"mh-{args.char}-{v:03d}.png")
            bpy.context.scene.render.filepath = path
            bpy.ops.render.render(write_still=True)
            print(f"[{args.char}] render -> {path}")

    if args.glb:
        os.makedirs(os.path.dirname(args.glb), exist_ok=True)
        for name in ("cam", "key", "fill", "rim", "target"):
            found = bpy.data.objects.get(name)
            if found:
                bpy.data.objects.remove(found, do_unlink=True)
        bpy.ops.export_scene.gltf(filepath=args.glb, export_format="GLB", export_apply=True, export_yup=True)
        print(f"[{args.char}] glb {os.path.getsize(args.glb) // 1024} KB -> {args.glb}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
